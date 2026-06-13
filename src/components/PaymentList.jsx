import PaymentItem from './PaymentItem'

export default function PaymentList({ payments, monthLabel, onToggle, onEdit, onDelete }) {
  if (payments.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        <p className="text-4xl mb-3">💸</p>
        <p className="text-sm">No payments yet for {monthLabel}.</p>
        <p className="text-sm">Add one above.</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-2">
      {payments.map(payment => (
        <PaymentItem
          key={payment.id}
          payment={payment}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}
