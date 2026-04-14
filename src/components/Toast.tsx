import type { ToastData } from '../hooks/useToast'

interface Props {
  toast: ToastData
  onDismiss: () => void
  onUndo: () => void
}

export function Toast({ toast, onDismiss, onUndo }: Props) {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-slide-up">
      <div className="flex items-center gap-3 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 px-5 py-3 rounded-xl shadow-2xl">
        <span className="text-sm font-medium">{toast.message}</span>
        <button
          onClick={onUndo}
          className="text-blue-400 dark:text-blue-600 font-semibold text-sm hover:underline"
        >
          Undo
        </button>
        <button
          onClick={onDismiss}
          className="text-gray-400 dark:text-gray-500 hover:text-gray-200 dark:hover:text-gray-700 ml-1"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  )
}
