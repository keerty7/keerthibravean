# Architecture rules
- Keep reception seating assignments in a separate admin-managed table and expose only exact-name results through an edge function; guest contact details must not be publicly readable.
- Keep the seating route unlisted and token-linked, independent of household access; a QR URL is shareable, not a substitute for authentication.
- Define numbered reception tables once in the frontend domain module and test their ordering and floor-plan grouping.
- Represent the reception head table with number 0 in seating storage and selectors, separately from the numbered floor-plan tables, so place-card imports retain head-table assignments.