# 14. Savings are not spending

Date: 2026-12-03 · Status: accepted

## Context

The family reviews its money with a spreadsheet, the "Radiografía financiera", that the monthly report will replicate. In it, "Ahorro e inversión" is one of the five columns, but it is **not** counted as spending: "Total gastos" adds up the other four, and "Lo que te sobra" is income minus that total, so money moved to savings is part of what is left.

Until now the home screen's summary subtracted every expense, savings included, from income. Same month, two different answers: the spreadsheet would say 700 € left, the app 400 €.

## Decision

- Count like the spreadsheet everywhere: **spending excludes savings**, and **what is left = income − spending**. The home summary shows *Ingresos · Gastos · Te sobra*, plus a line with how much of what is left went to savings, when there is any.
- Mark the savings type with a boolean **`spending_types.is_savings`** (default `false`), exposed in `SpendingTypeRead`. A migration sets it on the seeded "Ahorro/Inversión" row, and the seed sets it for new databases.
- Expenses without a spending type still count as spending: until someone says otherwise, money that went out was spent.

## Alternatives considered

- **Compare the name** (`name === 'Ahorro/Inversión'`) in the frontend: no migration, but it breaks silently if the type is renamed, and the report's SQL would need the same string.
- **A `kind` enum on spending types** (essential, optional, savings…): more general, but only savings needs special treatment today.
- **Keep the home summary as it was** and only change the report: two screens answering "what is left?" differently for the same month.

## Consequences

- The monthly report can filter savings in SQL (`WHERE NOT spending_types.is_savings`), with no names in code.
- "Te sobra" no longer means "what is left in the current account": money moved to savings is still inside it. The savings line under the figures says how much.
