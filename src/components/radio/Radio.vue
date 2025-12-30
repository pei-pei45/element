<template>
  <label
    class="radio"
    :class="[
      `radio--${size}`,
      { 'is-checked': isChecked, 'is-disabled': isDisabled },
    ]"
  >
    <span class="radio-input">
      <input
        type="radio"
        class="radio-original"
        :checked="isChecked"
        :disabled="isDisabled"
        :name="name"
        :value="label"
        @change="handleChange"
      />
      <span class="radio-inner"></span>
    </span>
    <span v-if="$slots.default || label" class="radio-label">
      <slot>{{ label }}</slot>
    </span>
  </label>
</template>

<script lang="ts">
export default {
  name: 'PeiRadio',
}
</script>

<script setup lang="ts">
import { computed, inject } from 'vue'
import type { RadioProps } from './type'
import { radioGroupKey } from './RadioGroup.vue'

const props = withDefaults(defineProps<RadioProps>(), {
  size: 'default',
  disabled: false,
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number): void
  (e: 'change', value: string | number): void
}>()

const radioGroup = inject(radioGroupKey, null)

const isChecked = computed(() => {
  if (radioGroup) {
    return radioGroup.modelValue.value === props.label
  }
  return props.modelValue === props.label
})

const isDisabled = computed(() => {
  return props.disabled || radioGroup?.disabled.value || false
})

const handleChange = () => {
  if (isDisabled.value) return

  if (radioGroup) {
    radioGroup.updateValue(props.label!)
  } else {
    emit('update:modelValue', props.label!)
    emit('change', props.label!)
  }
}
</script>

<style scoped>
.radio {
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  user-select: none;
  margin-right: 30px;
}

.radio.is-disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

.radio-input {
  position: relative;
  display: inline-block;
  white-space: nowrap;
  vertical-align: middle;
  cursor: pointer;
}

.radio-original {
  position: absolute;
  opacity: 0;
  margin: 0;
  width: 0;
  height: 0;
}

.radio-inner {
  display: inline-block;
  position: relative;
  width: 14px;
  height: 14px;
  border: 1px solid var(--el-border-color);
  border-radius: 50%;
  background-color: var(--el-color-white);
  transition: border-color var(--el-transition-duration);
}

.radio-inner::after {
  content: '';
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%) scale(0);
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: var(--el-color-primary);
  transition: transform var(--el-transition-duration);
}

.radio.is-checked .radio-inner {
  border-color: var(--el-color-primary);
}

.radio.is-checked .radio-inner::after {
  transform: translate(-50%, -50%) scale(1);
}

.radio-label {
  padding-left: 8px;
  font-size: 14px;
  color: var(--el-text-color-regular);
}

.radio--large .radio-inner {
  width: 16px;
  height: 16px;
}

.radio--large .radio-inner::after {
  width: 8px;
  height: 8px;
}

.radio--small .radio-inner {
  width: 12px;
  height: 12px;
}

.radio--small .radio-inner::after {
  width: 4px;
  height: 4px;
}
</style>

