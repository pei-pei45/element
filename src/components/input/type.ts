export interface InputProps {
  modelValue?: string | number
  type?: 'text' | 'textarea' | 'password' | 'number' | 'email' | 'url' | 'tel'
  size?: 'large' | 'small' | 'default'
  placeholder?: string
  disabled?: boolean
  readonly?: boolean
  clearable?: boolean
  showPassword?: boolean
  maxlength?: number
  minlength?: number
  autofocus?: boolean
  form?: string
  autocomplete?: string
  name?: string
}

