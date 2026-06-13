import { useState } from 'react'
import { usePayments } from './hooks/usePayments'
import Summary from './components/Summary'
import AddPaymentForm from './components/AddPaymentForm'
import PaymentList from './components/PaymentList'

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December']

export default function App() {
  const {
    payments,
    year,
    month,
    prevMonth,
    nextMonth,
    addPayment,
    editPayment,
    deletePayment,
    togglePaid,
    exportCSV,
    totalAmount,
    paidAmount,
    leftAmount,
  } = usePayments()

  const [editTarget, setEditTarget] = useState(null)

  const monthLabel = `${MONTHS[month - 1]} ${year}`

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 py-8">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-bold text-gray-900">Monthly Payments</h1>
          <div className="flex items-center gap-2">
            <button
              onClick={prevMonth}
              className="p-2 rounded-lg hover:bg-gray-200 text-gray-500 transition-colors"
              title="Previous month"
            >
              ‹
            </button>
            <span className="text-sm font-semibold text-gray-700 w-32 text-center">
              {monthLabel}
            </span>
            <button
              onClick={nextMonth}
              className="p-2 rounded-lg hover:bg-gray-200 text-gray-500 transition-colors"
              title="Next month"
            >
              ›
            </button>
          </div>
        </div>

        {/* Summary */}
        <div className="mb-4">
          <Summary total={totalAmount} paid={paidAmount} left={leftAmount} />
        </div>

        {/* Form + CSV export */}
        <div className="mb-4">
          <AddPaymentForm
            onAdd={addPayment}
            onEdit={editPayment}
            editTarget={editTarget}
            onCancelEdit={() => setEditTarget(null)}
          />
        </div>

        {/* CSV export button */}
        {payments.length > 0 && (
          <div className="flex justify-end mb-4">
            <button
              onClick={exportCSV}
              className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-indigo-600 border border-gray-200 hover:border-indigo-300 rounded-lg px-3 py-1.5 transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Export CSV
            </button>
          </div>
        )}

        {/* Payment list */}
        <PaymentList
          payments={payments}
          monthLabel={monthLabel}
          onToggle={togglePaid}
          onEdit={p => setEditTarget(p)}
          onDelete={deletePayment}
        />
      </div>
    </div>
  )
}
