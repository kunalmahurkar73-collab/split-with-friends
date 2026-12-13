-- No direct public table access. Only the code-checked API below is exposed.
create table public.trips (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 1 and 80),
  link_code text not null unique, -- SHA-256 of the 256-bit random link code
  version bigint not null default 0,
  created_at timestamptz not null default now()
);
create table public.friends (
  id uuid primary key default gen_random_uuid(),
  trip_id uuid not null references public.trips(id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 1 and 50),
  position bigint generated always as identity,
  unique (id,trip_id)
);
create unique index friends_unique_name on public.friends(trip_id,lower(btrim(name)));
create table public.expenses (
  id uuid primary key default gen_random_uuid(),
  trip_id uuid not null references public.trips(id) on delete cascade,
  purpose text not null check (char_length(btrim(purpose)) between 1 and 100),
  paid_by uuid not null,
  amount_rupees bigint not null check (amount_rupees between 1 and 1000000000),
  created_at timestamptz not null default now(),
  unique (id,trip_id),
  foreign key (paid_by,trip_id) references public.friends(id,trip_id)
);
create table public.expense_shares (
  expense_id uuid not null,
  trip_id uuid not null,
  friend_id uuid not null,
  share_rupees bigint not null check (share_rupees>=0),
  primary key (expense_id,friend_id),
  foreign key (expense_id,trip_id) references public.expenses(id,trip_id) on delete cascade,
  foreign key (friend_id,trip_id) references public.friends(id,trip_id)
);
create index expenses_trip on public.expenses(trip_id,created_at);
create index expenses_payer on public.expenses(paid_by,trip_id);
create index shares_friend on public.expense_shares(friend_id,trip_id);
create index shares_trip on public.expense_shares(trip_id);
alter table public.trips enable row level security;
alter table public.friends enable row level security;
alter table public.expenses enable row level security;
alter table public.expense_shares enable row level security;
revoke all on public.trips,public.friends,public.expenses,public.expense_shares from public,anon,authenticated;
revoke all on sequence public.friends_position_seq from public,anon,authenticated;

create function public.trip_api(p_action text,p_code text default null,p_data jsonb default '{}',p_version bigint default null)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  t public.trips%rowtype;
  v_code text := p_code;
  v_self uuid;
  v_id uuid;
  v_payer uuid;
  v_name text;
  v_amount bigint;
  v_people uuid[];
  v_count integer;
begin
  if p_action='create' then
    v_name:=btrim(coalesce(p_data->>'name',''));
    if char_length(v_name) not between 1 and 80 or char_length(btrim(coalesce(p_data->>'selfName',''))) not between 1 and 50 then
      raise exception 'Enter a trip name and your name.' using errcode='P0001';
    end if;
    v_code:=encode(extensions.gen_random_bytes(32),'hex');
    insert into public.trips(name,link_code) values(v_name,encode(extensions.digest(v_code,'sha256'),'hex')) returning * into t;
    insert into public.friends(trip_id,name) values(t.id,btrim(p_data->>'selfName')) returning id into v_self;
  else
    if v_code is null or v_code !~ '^[0-9a-f]{64}$' then
      raise exception 'Trip not found. Check the full shared link.' using errcode='P0001';
    end if;
    select * into t from public.trips where link_code=encode(extensions.digest(v_code,'sha256'),'hex') for update;
    if not found then raise exception 'Trip not found. Check the full shared link.' using errcode='P0001'; end if;
    if p_action<>'get' then
      if p_version is null or p_version<>t.version then
        raise exception 'This trip changed on another device. Refresh the trip, then try again.' using errcode='P0001';
      end if;
      case p_action
      when 'add_friend' then
        if (select count(*) from public.friends where trip_id=t.id)>=100 then raise exception 'This trip already has 100 friends.'; end if;
        v_name:=btrim(coalesce(p_data->>'name',''));
        if char_length(v_name) not between 1 and 50 then raise exception 'Enter a friend name of 1 to 50 characters.'; end if;
        insert into public.friends(trip_id,name) values(t.id,v_name) returning id into v_self;
      when 'rename_friend' then
        v_name:=btrim(coalesce(p_data->>'name',''));
        if char_length(v_name) not between 1 and 50 then raise exception 'Enter a friend name of 1 to 50 characters.'; end if;
        update public.friends set name=v_name where trip_id=t.id and id=(p_data->>'id')::uuid;
        if not found then raise exception 'Friend not found in this trip.'; end if;
      when 'remove_friend' then
        delete from public.friends where trip_id=t.id and id=(p_data->>'id')::uuid;
        if not found then raise exception 'Friend not found in this trip.'; end if;
      when 'rename_trip' then
        v_name:=btrim(coalesce(p_data->>'name',''));
        if char_length(v_name) not between 1 and 80 then raise exception 'Enter a trip name of 1 to 80 characters.'; end if;
        update public.trips set name=v_name where id=t.id;
      when 'save_expense' then
        if coalesce(p_data->>'amount','') !~ '^[0-9]{1,10}$' then raise exception 'Enter a positive whole-rupee amount.'; end if;
        v_amount:=(p_data->>'amount')::bigint;
        if v_amount not between 1 and 1000000000 then raise exception 'Amount must be between 1 and 1000000000 rupees.'; end if;
        v_name:=btrim(coalesce(p_data->>'purpose',''));
        if char_length(v_name) not between 1 and 100 then raise exception 'Enter what the expense was for (up to 100 characters).'; end if;
        v_payer:=(p_data->>'payer')::uuid;
        if not exists(select 1 from public.friends where trip_id=t.id and id=v_payer) then raise exception 'Choose a payer from this trip.'; end if;
        if jsonb_typeof(p_data->'between') is distinct from 'array' then raise exception 'Choose at least one friend to split with.'; end if;
        select array_agg(value::uuid) into v_people from jsonb_array_elements_text(p_data->'between');
        v_count:=coalesce(cardinality(v_people),0);
        if v_count=0 then raise exception 'Choose at least one friend to split with.'; end if;
        if v_count<>(select count(distinct x) from unnest(v_people) x) or v_count<>(select count(*) from public.friends where trip_id=t.id and id=any(v_people)) then
          raise exception 'Every participant must be a different friend in this trip.';
        end if;
        if nullif(p_data->>'id','') is not null then
          v_id:=(p_data->>'id')::uuid;
          update public.expenses set purpose=v_name,paid_by=v_payer,amount_rupees=v_amount where id=v_id and trip_id=t.id;
          if not found then raise exception 'Expense not found in this trip.'; end if;
          delete from public.expense_shares where expense_id=v_id;
        else
          if (select count(*) from public.expenses where trip_id=t.id)>=10000 then raise exception 'This trip already has 10000 expenses.'; end if;
          insert into public.expenses(trip_id,purpose,paid_by,amount_rupees) values(t.id,v_name,v_payer,v_amount) returning id into v_id;
        end if;
        insert into public.expense_shares(expense_id,trip_id,friend_id,share_rupees)
        select v_id,t.id,f.id,v_amount/v_count+case when row_number() over(order by f.position)<=v_amount%v_count then 1 else 0 end
        from public.friends f where f.trip_id=t.id and f.id=any(v_people);
      when 'delete_expense' then
        delete from public.expenses where trip_id=t.id and id=(p_data->>'id')::uuid;
        if not found then raise exception 'Expense not found in this trip.'; end if;
      else raise exception 'This action is not available.';
      end case;
      update public.trips set version=version+1 where id=t.id returning * into t;
    end if;
  end if;
  return jsonb_build_object(
    'id',v_code,'name',t.name,'version',t.version,'newFriendId',v_self,
    'friends',coalesce((select jsonb_agg(jsonb_build_object('id',f.id,'name',f.name) order by f.position) from public.friends f where f.trip_id=t.id),'[]'::jsonb),
    'expenses',coalesce((select jsonb_agg(jsonb_build_object('id',e.id,'purpose',e.purpose,'payer',e.paid_by,'amount',e.amount_rupees,
      'between',(select jsonb_agg(s.friend_id order by f.position) from public.expense_shares s join public.friends f on f.id=s.friend_id where s.expense_id=e.id),
      'shares',(select jsonb_object_agg(s.friend_id::text,s.share_rupees) from public.expense_shares s where s.expense_id=e.id)) order by e.created_at,e.id)
      from public.expenses e where e.trip_id=t.id),'[]'::jsonb)
  );
exception
  when unique_violation then raise exception 'That name is already in the crew. Choose the existing friend or use a different name.' using errcode='P0001';
  when foreign_key_violation then raise exception 'This friend is part of an expense. Update or delete those expenses first.' using errcode='P0001';
  when invalid_text_representation then raise exception 'Some details are invalid. Refresh the trip and try again.' using errcode='P0001';
end;
$$;
revoke all on function public.trip_api(text,text,jsonb,bigint) from public,anon,authenticated;
grant execute on function public.trip_api(text,text,jsonb,bigint) to anon;
comment on function public.trip_api(text,text,jsonb,bigint) is 'Intentional anonymous capability API: create is public; every other operation validates a 256-bit trip code. No listing or whole-trip deletion. All writes lock the trip and check its version.';
