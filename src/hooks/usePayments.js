import { useState, useEffect } from 'react'

function storageKey(year, month) {
  return `payments_${year}-${String(month).padStart(2, '0')}`
}

function loadPayments(year, month) {
  try {
    const raw = localStorage.getItem(storageKey(year, month))
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function savePayments(year, month, payments) {
  localStorage.setItem(storageKey(year, month), JSON.stringify(payments))
}

function sortByDueDate(payments) {
  return [...payments].sort((a, b) => a.dueDate.localeCompare(b.dueDate))
}

export function usePayments() {
  const now = new Date()
  const [year, setYear] = useState(now.getFullYear())
  const [month, setMonth] = useState(now.getMonth() + 1)
  const [payments, setPayments] = useState(() => loadPayments(now.getFullYear(), now.getMonth() + 1))

  useEffect(() => {
    setPayments(loadPayments(year, month))
  }, [year, month])

  useEffect(() => {
    savePayments(year, month, payments)
  }, [year, month, payments])

  function addPayment(name, amount, dueDate) {
    const entry = {
      id: crypto.randomUUID(),
      name,
      amount: parseFloat(amount),
      dueDate,
      paid: false,
    }
    setPayments(prev => sortByDueDate([...prev, entry]))
  }

  function editPayment(id, name, amount, dueDate) {
    setPayments(prev =>
      sortByDueDate(
        prev.map(p => p.id === id ? { ...p, name, amount: parseFloat(amount), dueDate } : p)
      )
    )
  }

  function deletePayment(id) {
    setPayments(prev => prev.filter(p => p.id !== id))
  }

  function togglePaid(id) {
    setPayments(prev =>
      prev.map(p => p.id === id ? { ...p, paid: !p.paid } : p)
    )
  }

  function prevMonth() {
    if (month === 1) {
      setYear(y => y - 1)
      setMonth(12)
    } else {
      setMonth(m => m - 1)
    }
  }

  function nextMonth() {
    if (month === 12) {
      setYear(y => y + 1)
      setMonth(1)
    } else {
      setMonth(m => m + 1)
    }
  }

  function exportCSV() {
    const header = 'Name,Amount,Due Date,Paid'
    const rows = payments.map(p =>
      `"${p.name}",${p.amount},${p.dueDate},${p.paid ? 'Yes' : 'No'}`
    )
    const csv = [header, ...rows].join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `payments_${year}-${String(month).padStart(2, '0')}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  const totalAmount = payments.reduce((s, p) => s + p.amount, 0)
  const paidAmount = payments.filter(p => p.paid).reduce((s, p) => s + p.amount, 0)
  const leftAmount = totalAmount - paidAmount

  return {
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
  }
}
