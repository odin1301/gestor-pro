import * as React from "react"

type ToastProps = {
  title?: string
  description?: string
  variant?: "default" | "destructive"
}

type ToasterToast = ToastProps & {
  id: string
  open: boolean
}

const listeners: Array<(state: { toasts: ToasterToast[] }) => void> = []
let memoryState: { toasts: ToasterToast[] } = { toasts: [] }

function dispatch(toast: ToasterToast) {
  memoryState.toasts = [...memoryState.toasts, toast]
  listeners.forEach((listener) => listener(memoryState))
  
  setTimeout(() => {
    memoryState.toasts = memoryState.toasts.filter((t) => t.id !== toast.id)
    listeners.forEach((listener) => listener(memoryState))
  }, 3000)
}

export function useToast() {
  const [state, setState] = React.useState<{ toasts: ToasterToast[] }>(memoryState)

  React.useEffect(() => {
    listeners.push(setState)
    return () => {
      const index = listeners.indexOf(setState)
      if (index > -1) {
        listeners.splice(index, 1)
      }
    }
  }, [])

  return {
    toasts: state.toasts,
    toast: ({ title, description, variant = "default" }: ToastProps) => {
      const id = Date.now().toString()
      dispatch({ id, title, description, variant, open: true })
    },
    dismiss: (toastId: string) => {
      memoryState.toasts = memoryState.toasts.filter((t) => t.id !== toastId)
      listeners.forEach((listener) => listener(memoryState))
    },
  }
}
