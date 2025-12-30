<template>
  <div
    ref="selectRef"
    class="select"
    :class="[
      `select--${size}`,
      { 'is-disabled': disabled, 'is-focus': isOpen, 'is-multiple': multiple },
    ]"
    @click="toggleDropdown"
  >
    <div class="select-input">
      <div class="select-placeholder" v-if="!hasValue && !multiple">
        {{ placeholder }}
      </div>
      <div v-else class="select-selected">
        <template v-if="multiple">
          <span
            v-for="(val, index) in selectedLabels"
            :key="index"
            class="select-tag"
          >
            {{ val }}
            <span class="select-tag-close" @click.stop="removeTag(val)">×</span>
          </span>
        </template>
        <span v-else>{{ selectedLabel }}</span>
      </div>
      <span
        v-if="clearable && hasValue && !disabled"
        class="select-close"
        @click.stop="handleClear"
      >
        ✕
      </span>
      <span class="select-arrow" :class="{ 'is-reverse': isOpen }">▼</span>
    </div>
    <transition name="select-dropdown">
      <div v-show="isOpen" class="select-dropdown" @click.stop>
        <div
          v-for="option in options"
          :key="option.value"
          class="select-option"
          :class="{
            'is-selected': isSelected(option.value),
            'is-disabled': option.disabled,
          }"
          @click="selectOption(option)"
        >
          <span v-if="multiple" class="select-checkbox">
            <span
              class="select-checkbox-inner"
              :class="{ 'is-checked': isSelected(option.value) }"
            ></span>
          </span>
          <span>{{ option.label }}</span>
        </div>
      </div>
    </transition>
  </div>
</template>

<script lang="ts">
export default {
  name: 'PeiSelect',
}
</script>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import type { SelectProps, SelectOption } from './type'

const props = withDefaults(defineProps<SelectProps>(), {
  size: 'default',
  disabled: false,
  clearable: false,
  multiple: false,
  placeholder: '请选择',
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number | (string | number)[]): void
  (e: 'change', value: string | number | (string | number)[]): void
  (e: 'clear'): void
}>()

const selectRef = ref<HTMLDivElement | null>(null)
const isOpen = ref(false)

const hasValue = computed(() => {
  if (props.multiple) {
    return Array.isArray(props.modelValue) && props.modelValue.length > 0
  }
  return props.modelValue !== undefined && props.modelValue !== ''
})

const selectedLabel = computed(() => {
  if (!props.modelValue || props.multiple) return ''
  const option = props.options?.find((opt) => opt.value === props.modelValue)
  return option?.label || ''
})

const selectedLabels = computed(() => {
  if (!props.multiple || !Array.isArray(props.modelValue)) return []
  return (
    props.modelValue
      .map((val) => props.options?.find((opt) => opt.value === val)?.label)
      .filter(Boolean) as string[]
  )
})

const isSelected = (value: string | number) => {
  if (props.multiple) {
    return (
      Array.isArray(props.modelValue) && props.modelValue.includes(value)
    )
  }
  return props.modelValue === value
}

const toggleDropdown = () => {
  if (props.disabled) return
  isOpen.value = !isOpen.value
}

const selectOption = (option: SelectOption) => {
  if (option.disabled) return

  if (props.multiple) {
    const current = Array.isArray(props.modelValue) ? [...props.modelValue] : []
    const index = current.indexOf(option.value)
    if (index > -1) {
      current.splice(index, 1)
    } else {
      current.push(option.value)
    }
    emit('update:modelValue', current)
    emit('change', current)
  } else {
    emit('update:modelValue', option.value)
    emit('change', option.value)
    isOpen.value = false
  }
}

const removeTag = (label: string) => {
  if (!props.multiple) return
  const option = props.options?.find((opt) => opt.label === label)
  if (option) {
    const current = Array.isArray(props.modelValue) ? [...props.modelValue] : []
    const index = current.indexOf(option.value)
    if (index > -1) {
      current.splice(index, 1)
      emit('update:modelValue', current)
      emit('change', current)
    }
  }
}

const handleClear = () => {
  const value = props.multiple ? [] : undefined
  emit('update:modelValue', value as any)
  emit('change', value as any)
  emit('clear')
}

const handleClickOutside = (event: MouseEvent) => {
  if (selectRef.value && !selectRef.value.contains(event.target as Node)) {
    isOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

<style scoped>
.select {
  position: relative;
  display: inline-block;
  width: 100%;
  vertical-align: middle;
}

.select-input {
  position: relative;
  display: flex;
  align-items: center;
  padding: 0 30px 0 15px;
  height: 40px;
  font-size: 14px;
  color: var(--el-text-color-regular);
  background-color: var(--el-color-white);
  border: 1px solid var(--el-border-color);
  border-radius: var(--el-border-radius-base);
  cursor: pointer;
  transition: border-color var(--el-transition-duration);
}

.select-input:hover:not(.is-disabled) {
  border-color: var(--el-border-color-light);
}

.select.is-focus .select-input {
  border-color: var(--el-color-primary);
}

.select.is-disabled .select-input {
  background-color: #f5f7fa;
  border-color: var(--el-border-color-light);
  color: #c0c4cc;
  cursor: not-allowed;
}

.select-placeholder {
  color: #c0c4cc;
}

.select-selected {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.select-tag {
  display: inline-block;
  margin-right: 6px;
  padding: 0 8px;
  height: 24px;
  line-height: 24px;
  font-size: 12px;
  color: var(--el-color-primary);
  background-color: var(--el-color-primary-light);
  border-radius: 4px;
}

.select-tag-close {
  margin-left: 4px;
  cursor: pointer;
  font-size: 14px;
}

.select-tag-close:hover {
  color: var(--el-color-primary);
}

.select-arrow {
  position: absolute;
  right: 10px;
  font-size: 12px;
  color: var(--el-text-color-regular);
  transition: transform var(--el-transition-duration);
}

.select-arrow.is-reverse {
  transform: rotate(180deg);
}

.select-close {
  position: absolute;
  right: 30px;
  font-size: 14px;
  color: var(--el-text-color-regular);
  cursor: pointer;
  z-index: 1;
}

.select-close:hover {
  color: var(--el-text-color);
}

.select--large .select-input {
  height: 40px;
  font-size: 15px;
}

.select--small .select-input {
  height: 32px;
  padding: 0 28px 0 12px;
  font-size: 13px;
}

.select-dropdown {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  right: 0;
  z-index: 1000;
  max-height: 274px;
  overflow-y: auto;
  background-color: var(--el-color-white);
  border: 1px solid var(--el-border-color-light);
  border-radius: var(--el-border-radius-base);
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.select-option {
  display: flex;
  align-items: center;
  padding: 8px 15px;
  font-size: 14px;
  color: var(--el-text-color-regular);
  cursor: pointer;
  transition: background-color var(--el-transition-duration);
}

.select-option:hover:not(.is-disabled) {
  background-color: #f5f7fa;
}

.select-option.is-selected {
  color: var(--el-color-primary);
  background-color: var(--el-color-primary-light);
}

.select-option.is-disabled {
  color: #c0c4cc;
  cursor: not-allowed;
}

.select-checkbox {
  margin-right: 8px;
  width: 14px;
  height: 14px;
  border: 1px solid var(--el-border-color);
  border-radius: 2px;
  position: relative;
}

.select-checkbox-inner {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%) scale(0);
  width: 8px;
  height: 8px;
  background-color: var(--el-color-primary);
  border-radius: 1px;
  transition: transform var(--el-transition-duration);
}

.select-checkbox-inner.is-checked {
  transform: translate(-50%, -50%) scale(1);
}

.select-dropdown-enter-active,
.select-dropdown-leave-active {
  transition: opacity var(--el-transition-duration),
    transform var(--el-transition-duration);
}

.select-dropdown-enter-from,
.select-dropdown-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>

