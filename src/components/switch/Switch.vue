<template>
  <div
    class="switch"
    :class="[
      `switch--${size}`,
      { 'is-checked': modelValue, 'is-disabled': disabled },
    ]"
    @click="handleClick"
  >
    <input
      type="checkbox"
      :checked="modelValue"
      :disabled="disabled"
      :name="name"
      class="switch-input"
      @change="handleChange"
    />
    <span class="switch-core" :style="coreStyle">
      <span class="switch-button"></span>
    </span>
    <span v-if="activeText || inactiveText" class="switch-label">
      <span v-if="modelValue" class="switch-label-left">{{ activeText }}</span>
      <span v-else class="switch-label-right">{{ inactiveText }}</span>
    </span>
  </div>
</template>

<script lang="ts">
export default {
  name: 'PeiSwitch',
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import type { SwitchProps } from './type'

const props = withDefaults(defineProps<SwitchProps>(), {
  size: 'default',
  disabled: false,
  activeColor: '#409eff',
  inactiveColor: '#c0c4cc',
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'change', value: boolean): void
}>()

const coreStyle = computed(() => {
  return {
    backgroundColor: props.modelValue
      ? props.activeColor
      : props.inactiveColor,
  }
})

const handleClick = () => {
  if (props.disabled) return
  const newValue = !props.modelValue
  emit('update:modelValue', newValue)
  emit('change', newValue)
}

const handleChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.checked)
  emit('change', target.checked)
}
</script>

<style scoped>
.switch {
  display: inline-flex;
  align-items: center;
  position: relative;
  font-size: 14px;
  line-height: 20px;
  vertical-align: middle;
  cursor: pointer;
}

.switch.is-disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

.switch-input {
  position: absolute;
  width: 0;
  height: 0;
  opacity: 0;
  margin: 0;
}

.switch-core {
  position: relative;
  display: inline-block;
  width: 40px;
  height: 20px;
  border-radius: 10px;
  background-color: #c0c4cc;
  transition: background-color var(--el-transition-duration);
  vertical-align: middle;
  cursor: pointer;
}

.switch-core::after {
  content: '';
  position: absolute;
  top: 2px;
  left: 2px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background-color: var(--el-color-white);
  transition: transform var(--el-transition-duration);
}

.switch.is-checked .switch-core::after {
  transform: translateX(20px);
}

.switch-button {
  display: none;
}

.switch-label {
  margin-left: 10px;
  font-size: 14px;
  color: var(--el-text-color-regular);
}

.switch-label-left {
  color: var(--el-color-primary);
}

.switch--large .switch-core {
  width: 46px;
  height: 24px;
}

.switch--large .switch-core::after {
  width: 20px;
  height: 20px;
}

.switch--large.is-checked .switch-core::after {
  transform: translateX(22px);
}

.switch--small .switch-core {
  width: 32px;
  height: 16px;
}

.switch--small .switch-core::after {
  width: 12px;
  height: 12px;
}

.switch--small.is-checked .switch-core::after {
  transform: translateX(16px);
}
</style>

