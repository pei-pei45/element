export interface TagProps {
  type?: 'success' | 'info' | 'warning' | 'danger'
  closable?: boolean
  disableTransitions?: boolean
  hit?: boolean
  color?: string
  size?: 'large' | 'small' | 'default'
  effect?: 'dark' | 'light' | 'plain'
}

