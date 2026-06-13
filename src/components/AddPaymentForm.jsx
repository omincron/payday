import { useState, useEffect } from 'react'

const today = () => new Date().toISOString().slice(0, 10)

export default function AddPaymentForm({ onAdd, onEdit, editTarget, onCancelEdit }) {
  const [name, setName] = useState('')
  const [amount, setAmount] = useState('')
  const [dueDate, setDueDate] = useState(today())

  useEffect(() => {
    if (editTarget) {
      setName(editTarget.name)
      setAmount(String(editTarget.amount))
      setDueDate(editTarget.dueDate)
    }
  }, [editTarget])

  function reset() {
    setName('')
    setAmount('')
    setDueDate(today())
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!name.trim() || !amount || !dueDate) return
    if (editTarget) {
      onEdit(editTarget.id, name.trim(), amount, dueDate)
      onCancelEdit()
    } else {
      onAdd(name.trim(), amount, dueDate)
    }
    reset()
  }

  function handleCancel() {
    onCancelEdit()
    reset()
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-200 p-4">
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          placeholder="Payment name"
          value={name}
          onChange={e => setName(e.target.value)}
          required
          className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={e => setAmount(e.target.value)}
          min="0"
          step="0.01"
          required
          className="w-full sm:w-28 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <input
          type="date"
          value={dueDate}
          onChange={e => setDueDate(e.target.value)}
          required
          className="w-full sm:w-36 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <button
          type="submit"
          className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg px-4 py-2 text-sm font-medium transition-colors"
        >
          {editTarget ? 'Save' : '+ Add'}
        </button>
        {editTarget && (
          <button
            type="button"
            onClick={handleCancel}
            className="border border-gray-300 hover:bg-gray-50 text-gray-600 rounded-lg px-4 py-2 text-sm font-medium transition-colors"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}
