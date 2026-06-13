const fmt = amount => `€${amount.toFixed(2)}`

export default function Summary({ total, paid, left }) {
  return (
    <div className="grid grid-cols-3 gap-2 bg-white rounded-xl border border-gray-200 p-4 text-center">
      <div>
        <p className="text-xs text-gray-400 uppercase tracking-wide">Total</p>
        <p className="text-lg font-semibold text-gray-800">{fmt(total)}</p>
      </div>
      <div>
        <p className="text-xs text-gray-400 uppercase tracking-wide">Paid</p>
        <p className="text-lg font-semibold text-green-600">{fmt(paid)}</p>
      </div>
      <div>
        <p className="text-xs text-gray-400 uppercase tracking-wide">Left</p>
        <p className="text-lg font-semibold text-orange-500">{fmt(left)}</p>
      </div>
    </div>
  )
}
