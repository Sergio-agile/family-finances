import { describe, expect, it } from 'vitest'
import type { ExpenseRead } from '../api/generated'
import { spendingAndSavings } from './expenses'

const basic = { id: 1, name: 'Gastos básicos', is_savings: false }
const savings = { id: 5, name: 'Ahorro/Inversión', is_savings: true }

function expense(amount_cents: number, spending_type: ExpenseRead['spending_type']) {
  return { amount_cents, spending_type } as ExpenseRead
}

describe('spendingAndSavings', () => {
  it('is zero for no expenses', () => {
    expect(spendingAndSavings([])).toEqual({ spentCents: 0, savedCents: 0 })
  })

  it('keeps savings out of spending, and counts unclassified expenses as spending', () => {
    const totals = spendingAndSavings([
      expense(180000, basic),
      expense(30000, savings),
      expense(2500, null),
    ])

    expect(totals).toEqual({ spentCents: 182500, savedCents: 30000 })
  })
})
