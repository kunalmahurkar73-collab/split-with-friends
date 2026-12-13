/* Public connection details, not an administrator credential. */
(function(root){
  const url='https://zkukdtbfcotzzstirziq.supabase.co';
  const key='sb_publishable_6tVo7CaKjQSA7o03kmfogQ_YNwxx0I_';
  async function call(action,code=null,data={},version=null){
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),20000);
    try{
      const response=await fetch(url+'/rest/v1/rpc/trip_api',{
        method:'POST',headers:{apikey:key,'Content-Type':'application/json'},
        body:JSON.stringify({p_action:action,p_code:code,p_data:data,p_version:version}),signal:controller.signal
      });
      const result=await response.json();
      if(!response.ok)throw new Error(result.message||'Could not open the trip. Please try again.');
      return result;
    }catch(error){
      if(error instanceof TypeError||error.name==='AbortError')throw new Error('Connection interrupted. We could not confirm the result. Refresh the trip before trying again.');
      throw error;
    }finally{clearTimeout(timer);}
  }
  root.TripStore={call};
})(typeof window!=='undefined'?window:globalThis);
