<template>
  <div class="input-wrapper" :class="[`input--${size}`, { 'is-disabled': disabled }]">
    <input
      v-if="type !== 'textarea'"
      ref="inputRef"
      :type="inputType"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :maxlength="maxlength"
      :minlength="minlength"
      :autofocus="autofocus"
      :form="form"
      :autocomplete="autocomplete"
      :name="name"
      class="input"
      :class="{ 'is-clearable': clearable && modelValue }"
      @input="handleInput"
      @focus="handleFocus"
      @blur="handleBlur"
      @keydown="handleKeydown"
    />
    <textarea
      v-else
      ref="inputRef"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :maxlength="maxlength"
      :minlength="minlength"
      :autofocus="autofocus"
      :form="form"
      :autocomplete="autocomplete"
      :name="name"
      class="input textarea"
      :class="{ 'is-clearable': clearable && modelValue }"
      @input="handleInput"
      @focus="handleFocus"
      @blur="handleBlur"
      @keydown="handleKeydown"
    ></textarea>
    <span
      v-if="clearable && modelValue && !disabled"
      class="input-suffix input-clear"
      @click="handleClear"
    >
      ✕
    </span>
    <span
      v-if="type === 'password' && showPassword"
      class="input-suffix input-password"
      @click="togglePassword"
    >
      {{ passwordVisible ? '👁️' : '👁️‍🗨️' }}
    </span>
  </div>
</template>

<script lang="ts">
export default {
  name: 'PeiInput',
}
</script>

<script setup lang="ts">
import { ref, computed } from 'vue'
import type { InputProps } from './type'

const props = withDefaults(defineProps<InputProps>(), {
  type: 'text',
  size: 'default',
  disabled: false,
  readonly: false,
  clearable: false,
  showPassword: false,
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number): void
  (e: 'focus', event: FocusEvent): void
  (e: 'blur', event: FocusEvent): void
  (e: 'clear'): void
  (e: 'keydown', event: KeyboardEvent): void
}>()

const inputRef = ref<HTMLInputElement | HTMLTextAreaElement | null>(null)
const passwordVisible = ref(false)

const inputType = computed(() => {
  if (props.type === 'password') {
    return passwordVisible.value ? 'text' : 'password'
  }
  return props.type
})

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement | HTMLTextAreaElement
  emit('update:modelValue', target.value)
}

const handleFocus = (event: FocusEvent) => {
  emit('focus', event)
}

const handleBlur = (event: FocusEvent) => {
  emit('blur', event)
}

const handleKeydown = (event: KeyboardEvent) => {
  emit('keydown', event)
}

const handleClear = () => {
  emit('update:modelValue', '')
  emit('clear')
  inputRef.value?.focus()
}

const togglePassword = () => {
  passwordVisible.value = !passwordVisible.value
}

defineExpose({
  inputRef,
  focus: () => inputRef.value?.focus(),
  blur: () => inputRef.value?.blur(),
})
</script>

<style scoped>
.input-wrapper {
  position: relative;
  display: inline-block;
  width: 100%;
  vertical-align: middle;
}

.input {
  width: 100%;
  padding: 0 15px;
  height: 40px;
  font-size: 14px;
  color: var(--el-text-color-regular);
  background-color: var(--el-color-white);
  border: 1px solid var(--el-border-color);
  border-radius: var(--el-border-radius-base);
  outline: none;
  transition: border-color var(--el-transition-duration);
}

.input:hover:not(.is-disabled) {
  border-color: var(--el-border-color-light);
}

.input:focus {
  border-color: var(--el-color-primary);
}

.input.is-disabled {
  background-color: #f5f7fa;
  border-color: var(--el-border-color-light);
  color: #c0c4cc;
  cursor: not-allowed;
}

.input--large {
  height: 40px;
  font-size: 15px;
}

.input--small {
  height: 32px;
  padding: 0 12px;
  font-size: 13px;
}

.textarea {
  min-height: 60px;
  padding: 8px 15px;
  resize: vertical;
  line-height: 1.5;
}

.input-wrapper {
  position: relative;
}

.input-suffix {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;
  color: var(--el-text-color-regular);
  font-size: 14px;
  user-select: none;
  transition: color var(--el-transition-duration);
}

.input-suffix:hover {
  color: var(--el-text-color);
}

.input-clear {
  font-size: 16px;
  line-height: 1;
}

.input-password {
  font-size: 16px;
}

.input.is-clearable {
  padding-right: 35px;
}
</style>

