import { useExpenses, useIncomes } from '../api/queries'
import { spendingAndSavings } from '../lib/expenses'
import { formatCents, sumCents } from '../lib/money'
import { cardClass } from './styles'

/**
 * What came in, what was spent and what is left this month, counted like the "Radiografía
 * financiera": savings are not spending, so they are part of what is left (ADR 0014). It reads
 * the same cached queries as the lists below, so it adds no requests of its own.
 */
export function MonthSummary({ month }: { month: string }) {
  const incomes = useIncomes(month)
  const expenses = useExpenses(month)

  // The lists show loading and errors; the summary only appears once both totals are known.
  if (!incomes.isSuccess || !expenses.isSuccess) return null

  const income = sumCents(incomes.data)
  const { spentCents, savedCents } = spendingAndSavings(expenses.data)
  const left = income - spentCents

  return (
    <section aria-label="Resumen del mes" className={`p-4 text-center ${cardClass}`}>
      <div className="grid grid-cols-3 gap-2">
        <Figure label="Ingresos" cents={income} className="text-emerald-700" />
        <Figure label="Gastos" cents={spentCents} />
        <Figure
          label="Te sobra"
          cents={left}
          className={left < 0 ? 'text-red-600' : 'text-emerald-700'}
        />
      </div>
      {savedCents > 0 && (
        <p className="mt-3 border-t border-gray-100 pt-3 text-sm text-gray-500">
          De lo que te sobra, {formatCents(savedCents)} a ahorro e inversión
        </p>
      )}
    </section>
  )
}

type FigureProps = { label: string; cents: number; className?: string }

function Figure({ label, cents, className = '' }: FigureProps) {
  return (
    <div className="min-w-0">
      <p className="text-xs font-medium uppercase tracking-wide text-gray-500">{label}</p>
      <p className={`truncate font-semibold tabular-nums sm:text-lg ${className}`}>
        {formatCents(cents)}
      </p>
    </div>
  )
}
