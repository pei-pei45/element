export interface CheckboxProps {
  modelValue?: boolean | (string | number)[]
  label?: string | number
  value?: string | number
  disabled?: boolean
  indeterminate?: boolean
  size?: 'large' | 'small' | 'default'
  name?: string
}

export interface CheckboxGroupProps {
  modelValue?: (string | number)[]
  disabled?: boolean
  size?: 'large' | 'small' | 'default'
  name?: string
}

