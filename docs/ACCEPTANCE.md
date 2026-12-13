# Version 1 acceptance checks

1. When I try to create a trip with a name containing only spaces for myself, I should see a request for my name and no new trip.
2. When I create trip "Goa" as Asha and add Ravi and Meera, I should see an empty trip, three friends, Asha labelled You, ?0 spending, and Add first expense.
3. When I use trip "Goa", friends Asha, Ravi, Meera. Asha pays 3000 for the hotel and Ravi pays 600 for dinner, both split between all three. I should see: Meera pays Asha 1200, Ravi pays Asha 600.
4. When I add a ?300 taxi paid by Asha and split only between Ravi and Meera, I should see total spending ?3900, Asha gets back ?2100, Ravi owes ?750, and Meera owes ?1350.
5. When I add ?100 snacks paid by Asha and split between all three, I should see the leftover rupee assigned to Asha: her share ?34, Ravi's ?33, Meera's ?33; balances become Asha gets back ?2166, Ravi owes ?783, Meera owes ?1383.
6. When I try saving an expense with no friends selected, I should see a clear request to select at least one friend and no new expense.
7. When I refresh Goa, I should see the same four expenses, ?4000 total, and my identity as Asha (You).
8. When I edit the taxi to ?600 and then delete it, I should see total spending change to ?4300 and then ?3700, with final balances Asha gets back ?1866, Ravi owes ?633, and Meera owes ?1233.
