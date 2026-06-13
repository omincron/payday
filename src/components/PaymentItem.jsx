const fmt = amount => `€${amount.toFixed(2)}`

function formatDate(dateStr) {
  const [, m, d] = dateStr.split('-')
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  return `${months[parseInt(m, 10) - 1]} ${parseInt(d, 10)}`
}

function isOverdue(dueDate, paid) {
  if (paid) return false
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return new Date(dueDate) < today
}

export default function PaymentItem({ payment, onToggle, onEdit, onDelete }) {
  const overdue = isOverdue(payment.dueDate, payment.paid)

  function handleDelete() {
    if (window.confirm(`Delete "${payment.name}"?`)) {
      onDelete(payment.id)
    }
  }

  return (
    <div
      className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-colors ${
        payment.paid
          ? 'bg-gray-50 border-gray-100 opacity-60'
          : overdue
          ? 'bg-red-50 border-red-200'
          : 'bg-white border-gray-200'
      }`}
    >
      <button
        onClick={() => onToggle(payment.id)}
        className={`w-6 h-6 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-colors ${
          payment.paid
            ? 'bg-green-500 border-green-500 text-white'
            : overdue
            ? 'border-red-400 hover:border-red-500'
            : 'border-gray-300 hover:border-indigo-400'
        }`}
        title={payment.paid ? 'Mark unpaid' : 'Mark paid'}
      >
        {payment.paid && (
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      <span
        className={`flex-1 text-sm font-medium ${
          payment.paid ? 'line-through text-gray-400' : overdue ? 'text-red-700' : 'text-gray-800'
        }`}
      >
        {payment.name}
        {overdue && <span className="ml-2 text-xs text-red-500 font-normal">overdue</span>}
      </span>

      <span className={`text-sm font-semibold ${payment.paid ? 'text-gray-400' : overdue ? 'text-red-600' : 'text-gray-700'}`}>
        {fmt(payment.amount)}
      </span>

      <span className="text-xs text-gray-400 w-12 text-right">
        {formatDate(payment.dueDate)}
      </span>

      <div className="flex gap-1">
        <button
          onClick={() => onEdit(payment)}
          className="p-1.5 rounded-lg text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
          title="Edit"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536M9 13l6.586-6.586a2 2 0 112.828 2.828L11.828 15.828a2 2 0 01-1.414.586H9v-2a2 2 0 01.586-1.414z" />
          </svg>
        </button>
        <button
          onClick={handleDelete}
          className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
          title="Delete"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7h6m2 0a1 1 0 00-1-1H9a1 1 0 00-1 1m10 0H5" />
          </svg>
        </button>
      </div>
    </div>
  )
}
