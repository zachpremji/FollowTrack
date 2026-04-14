import { useRef } from 'react'
import type { User } from '../types/user'
import { parseCSV, exportToCSV } from '../utils/csvParser'

interface Props {
  users: User[]
  onImport: (users: User[]) => void
  onReset: () => void
}

export function ImportExport({ users, onImport, onReset }: Props) {
  const fileRef = useRef<HTMLInputElement>(null)

  function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (ev) => {
      const text = ev.target?.result as string
      const parsed = parseCSV(text)
      if (parsed.length > 0) onImport(parsed)
    }
    reader.readAsText(file)
    if (fileRef.current) fileRef.current.value = ''
  }

  function handleExport() {
    const csv = exportToCSV(users)
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'followiq-export.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="flex items-center gap-2">
      <input
        ref={fileRef}
        type="file"
        accept=".csv"
        onChange={handleImport}
        className="hidden"
      />
      <button
        onClick={() => fileRef.current?.click()}
        className="px-3 py-1.5 text-xs font-medium border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 transition-colors"
      >
        Import CSV
      </button>
      <button
        onClick={handleExport}
        className="px-3 py-1.5 text-xs font-medium border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 transition-colors"
      >
        Export CSV
      </button>
      <button
        onClick={onReset}
        className="px-3 py-1.5 text-xs font-medium border border-red-300 dark:border-red-700 rounded-lg hover:bg-red-50 dark:hover:bg-red-950 text-red-600 dark:text-red-400 transition-colors"
      >
        Reset Data
      </button>
    </div>
  )
}
