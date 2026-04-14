import { useState, useCallback, useRef } from 'react'

export interface ToastData {
  message: string
  onUndo: () => void
}

export function useToast() {
  const [toast, setToast] = useState<ToastData | null>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout>>()

  const showToast = useCallback((message: string, onUndo: () => void) => {
    if (timerRef.current) clearTimeout(timerRef.current)
    setToast({ message, onUndo })
    timerRef.current = setTimeout(() => setToast(null), 5000)
  }, [])

  const dismissToast = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current)
    setToast(null)
  }, [])

  const handleUndo = useCallback(() => {
    if (toast) {
      toast.onUndo()
      dismissToast()
    }
  }, [toast, dismissToast])

  return { toast, showToast, dismissToast, handleUndo }
}
