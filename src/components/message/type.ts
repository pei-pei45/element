export type MessageType = 'success' | 'warning' | 'info' | 'error'

export interface MessageOptions {
  message?: string
  type?: MessageType
  duration?: number
  showClose?: boolean
  onClose?: () => void
}

export interface MessageInstance {
  close: () => void
}

