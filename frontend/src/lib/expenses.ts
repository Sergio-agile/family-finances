import type { ExpenseRead } from '../api/generated'

/**
 * What a list of expenses adds up to, split like the "Radiografía financiera": savings and
 * investment are money kept, not spent, so they stay out of the spending total (ADR 0014).
 */
export function spendingAndSavings(expenses: ExpenseRead[]): {
  spentCents: number
  savedCents: number
} {
  let spentCents = 0
  let savedCents = 0
  for (const expense of expenses) {
    if (expense.spending_type?.is_savings) savedCents += expense.amount_cents
    else spentCents += expense.amount_cents
  }
  return { spentCents, savedCents }
}
