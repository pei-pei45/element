<template>
  <label
    class="checkbox"
    :class="[
      `checkbox--${size}`,
      {
        'is-checked': isChecked,
        'is-disabled': isDisabled,
        'is-indeterminate': indeterminate && !isChecked,
      },
    ]"
  >
    <span class="checkbox-input">
      <input
        type="checkbox"
        class="checkbox-original"
        :checked="isChecked"
        :disabled="isDisabled"
        :name="name"
        :value="label"
        @change="handleChange"
      />
      <span class="checkbox-inner"></span>
    </span>
    <span v-if="$slots.default || label" class="checkbox-label">
      <slot>{{ label }}</slot>
    </span>
  </label>
</template>

<script lang="ts">
export default {
  name: 'PeiCheckbox',
}
</script>

<script setup lang="ts">
import { computed, inject } from 'vue'
import type { CheckboxProps } from './type'
import { checkboxGroupKey } from './CheckboxGroup.vue'

const props = withDefaults(defineProps<CheckboxProps>(), {
  size: 'default',
  disabled: false,
  indeterminate: false,
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean | (string | number)[]): void
  (e: 'change', value: boolean | (string | number)[]): void
}>()

const checkboxGroup = inject(checkboxGroupKey, null)

const isChecked = computed(() => {
  if (checkboxGroup) {
    return (
      Array.isArray(checkboxGroup.modelValue.value) &&
      checkboxGroup.modelValue.value.includes(props.label!)
    )
  }
  return !!props.modelValue
})

const isDisabled = computed(() => {
  return props.disabled || checkboxGroup?.disabled.value || false
})

const handleChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  const checked = target.checked

  if (checkboxGroup) {
    const current = [...(checkboxGroup.modelValue.value || [])]
    const index = current.indexOf(props.label!)
    if (checked && index === -1) {
      current.push(props.label!)
    } else if (!checked && index > -1) {
      current.splice(index, 1)
    }
    checkboxGroup.updateValue(current)
  } else {
    emit('update:modelValue', checked)
    emit('change', checked)
  }
}
</script>

<style scoped>
.checkbox {
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  user-select: none;
  margin-right: 30px;
}

.checkbox.is-disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

.checkbox-input {
  position: relative;
  display: inline-block;
  white-space: nowrap;
  vertical-align: middle;
  cursor: pointer;
}

.checkbox-original {
  position: absolute;
  opacity: 0;
  margin: 0;
  width: 0;
  height: 0;
}

.checkbox-inner {
  display: inline-block;
  position: relative;
  width: 14px;
  height: 14px;
  border: 1px solid var(--el-border-color);
  border-radius: 2px;
  background-color: var(--el-color-white);
  transition: border-color var(--el-transition-duration),
    background-color var(--el-transition-duration);
}

.checkbox-inner::after {
  content: '';
  position: absolute;
  left: 4px;
  top: 1px;
  width: 4px;
  height: 8px;
  border: solid var(--el-color-white);
  border-width: 0 2px 2px 0;
  transform: rotate(45deg) scaleY(0);
  transition: transform var(--el-transition-duration);
}

.checkbox.is-checked .checkbox-inner {
  background-color: var(--el-color-primary);
  border-color: var(--el-color-primary);
}

.checkbox.is-checked .checkbox-inner::after {
  transform: rotate(45deg) scaleY(1);
}

.checkbox.is-indeterminate .checkbox-inner {
  background-color: var(--el-color-primary);
  border-color: var(--el-color-primary);
}

.checkbox.is-indeterminate .checkbox-inner::after {
  content: '';
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%) scaleY(1);
  width: 8px;
  height: 2px;
  border: none;
  background-color: var(--el-color-white);
  border-radius: 1px;
}

.checkbox-label {
  padding-left: 8px;
  font-size: 14px;
  color: var(--el-text-color-regular);
}

.checkbox--large .checkbox-inner {
  width: 16px;
  height: 16px;
}

.checkbox--small .checkbox-inner {
  width: 12px;
  height: 12px;
}
</style>

