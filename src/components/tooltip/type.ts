export type TooltipPlacement =
  | 'top'
  | 'top-start'
  | 'top-end'
  | 'bottom'
  | 'bottom-start'
  | 'bottom-end'
  | 'left'
  | 'left-start'
  | 'left-end'
  | 'right'
  | 'right-start'
  | 'right-end'

export interface TooltipProps {
  content?: string
  placement?: TooltipPlacement
  disabled?: boolean
  effect?: 'dark' | 'light'
  showAfter?: number
  hideAfter?: number
  trigger?: 'hover' | 'click' | 'focus'
}

