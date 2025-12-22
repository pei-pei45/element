<template>
  <button
    ref="_ref"
    class="button"
    :class="[
      `button--${type}`,
      `button--${size}`,
      { 'button--plain': plain },
      { 'button--round': round },
      { 'button--circle': circle },
      { 'button--disabled': disabled || loading },
      { 'button--loading': loading }
    ]"
    :disabled="disabled || loading"
    :autofocus="autofocus"
    :type="nativeType"
  >
    <span v-if="loading" class="button-loading"></span>
    <span v-if="icon && !loading" class="button-icon" :class="icon"></span>
    <span v-if="$slots.default" class="button-text"><slot></slot></span>
  </button>
</template>

<script lang="ts">
export default {
  name: 'PeiButton'
}
</script>

<script setup lang="ts">
import { ref, toRefs } from 'vue'
import type { ButtonProps } from './type'

const props = withDefaults(defineProps<ButtonProps>(), {
  nativeType: 'button',
  type: 'default',
  size: 'default',
  plain: false,
  round: false,
  circle: false,
  disabled: false,
  loading: false,
  icon: '',
  autofocus: false
})

const { type, size, plain, round, circle, disabled, loading, icon, autofocus, nativeType } =
  toRefs(props)

const _ref = ref<HTMLButtonElement | null>(null)

defineExpose({
  _ref
})
</script>
<style>
.button {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 0 16px;
  height: 36px;
  font-size: 14px;
  color: var(--el-text-color-regular);
  background-color: var(--el-color-white);
  border: 1px solid var(--el-border-color);
  border-radius: var(--el-border-radius-base);
  cursor: pointer;
  transition: all var(--el-transition-duration) ease;
  user-select: none;
  outline: none;
}

.button:hover {
  color: var(--el-color-primary);
  border-color: var(--el-color-primary-border);
  background-color: var(--el-color-primary-light);
}

.button:active {
  border-color: var(--el-color-primary);
}

.button:focus-visible {
  box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.2);
}

.button--large {
  height: 40px;
  padding: 0 20px;
  font-size: 15px;
}

.button--small {
  height: 32px;
  padding: 0 12px;
  font-size: 13px;
}

.button--round {
  border-radius: 20px;
}

.button--circle {
  padding: 0;
  border-radius: 50%;
  width: 36px;
}

.button--circle.button--large {
  width: 40px;
}

.button--circle.button--small {
  width: 32px;
}

.button--primary {
  color: var(--el-color-white);
  background-color: var(--el-color-primary);
  border-color: var(--el-color-primary);
}

.button--primary:hover {
  background-color: #66b1ff;
  border-color: #66b1ff;
}

.button--primary:active {
  background-color: #3a8ee6;
  border-color: #3a8ee6;
}

.button--success {
  color: var(--el-color-white);
  background-color: var(--el-color-success);
  border-color: var(--el-color-success);
}

.button--success:hover {
  background-color: #85ce61;
  border-color: #85ce61;
}

.button--success:active {
  background-color: #5daf34;
  border-color: #5daf34;
}

.button--warning {
  color: var(--el-color-white);
  background-color: var(--el-color-warning);
  border-color: var(--el-color-warning);
}

.button--warning:hover {
  background-color: #ebb563;
  border-color: #ebb563;
}

.button--warning:active {
  background-color: #cf9236;
  border-color: #cf9236;
}

.button--danger {
  color: var(--el-color-white);
  background-color: var(--el-color-danger);
  border-color: var(--el-color-danger);
}

.button--danger:hover {
  background-color: #f78989;
  border-color: #f78989;
}

.button--danger:active {
  background-color: #dd6161;
  border-color: #dd6161;
}

.button--info {
  color: var(--el-color-white);
  background-color: var(--el-color-info);
  border-color: var(--el-color-info);
}

.button--info:hover {
  background-color: #a6a9ad;
  border-color: #a6a9ad;
}

.button--info:active {
  background-color: #82848a;
  border-color: #82848a;
}

.button--plain {
  background-color: var(--el-color-white);
}

.button--primary.button--plain {
  color: var(--el-color-primary);
  background-color: var(--el-color-primary-light);
  border-color: var(--el-color-primary-border);
}

.button--primary.button--plain:hover {
  color: var(--el-color-white);
  background-color: var(--el-color-primary);
  border-color: var(--el-color-primary);
}

.button--success.button--plain {
  color: var(--el-color-success);
  background-color: var(--el-color-success-light);
  border-color: var(--el-color-success-border);
}

.button--success.button--plain:hover {
  color: var(--el-color-white);
  background-color: var(--el-color-success);
  border-color: var(--el-color-success);
}

.button--warning.button--plain {
  color: var(--el-color-warning);
  background-color: var(--el-color-warning-light);
  border-color: var(--el-color-warning-border);
}

.button--warning.button--plain:hover {
  color: var(--el-color-white);
  background-color: var(--el-color-warning);
  border-color: var(--el-color-warning);
}

.button--danger.button--plain {
  color: var(--el-color-danger);
  background-color: var(--el-color-danger-light);
  border-color: var(--el-color-danger-border);
}

.button--danger.button--plain:hover {
  color: var(--el-color-white);
  background-color: var(--el-color-danger);
  border-color: var(--el-color-danger);
}

.button--info.button--plain {
  color: var(--el-color-info);
  background-color: var(--el-color-info-light);
  border-color: var(--el-color-info-border);
}

.button--info.button--plain:hover {
  color: var(--el-color-white);
  background-color: var(--el-color-info);
  border-color: var(--el-color-info);
}

.button--disabled {
  color: #c0c4cc;
  background-color: #f5f7fa;
  border-color: var(--el-border-color-light);
  cursor: not-allowed;
  box-shadow: none;
}

.button--disabled:hover,
.button--disabled:active {
  color: #c0c4cc;
  background-color: #f5f7fa;
  border-color: var(--el-border-color-light);
}

.button--plain.button--disabled {
  color: #c0c4cc;
  background-color: #f8f8f8;
  border-color: var(--el-border-color);
}

.button--loading {
  pointer-events: none;
}

.button-loading {
  display: inline-block;
  width: 14px;
  height: 14px;
  border: 2px solid currentColor;
  border-top-color: transparent;
  border-right-color: transparent;
  border-radius: 50%;
  animation: button-rotate 1s linear infinite;
}

.button-icon {
  font-size: 16px;
}

.button-text {
  display: inline-block;
}

@keyframes button-rotate {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>
