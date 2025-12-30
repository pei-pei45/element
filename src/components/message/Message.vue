<template>
  <Transition name="message-fade">
    <div
      v-show="visible"
      class="message"
      :class="[`message--${type}`]"
      @mouseenter="clearTimer"
      @mouseleave="startTimer"
    >
      <span class="message-icon">{{ iconText }}</span>
      <span class="message-content">{{ message }}</span>
      <span v-if="showClose" class="message-close" @click="close">✕</span>
    </div>
  </Transition>
</template>

<script lang="ts">
export default {
  name: 'PeiMessage',
}
</script>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import type { MessageOptions, MessageType } from './type'

const props = withDefaults(
  defineProps<{
    message?: string
    type?: MessageType
    duration?: number
    showClose?: boolean
    onClose?: () => void
  }>(),
  {
    type: 'info',
    duration: 3000,
    showClose: false,
  },
)

const visible = ref(false)
let timer: ReturnType<typeof setTimeout> | null = null

const iconText = {
  success: '✓',
  warning: '⚠',
  info: 'ℹ',
  error: '✕',
}[props.type]

const close = () => {
  visible.value = false
  props.onClose?.()
}

const startTimer = () => {
  if (props.duration > 0) {
    timer = setTimeout(() => {
      close()
    }, props.duration)
  }
}

const clearTimer = () => {
  if (timer) {
    clearTimeout(timer)
    timer = null
  }
}

onMounted(() => {
  visible.value = true
  startTimer()
})

onUnmounted(() => {
  clearTimer()
})
</script>

<style scoped>
.message {
  min-width: 380px;
  box-sizing: border-box;
  border-radius: 4px;
  border-width: 1px;
  border-style: solid;
  border-color: var(--el-border-color-light);
  position: fixed;
  left: 50%;
  top: 20px;
  transform: translateX(-50%);
  background-color: var(--el-color-white);
  transition: opacity var(--el-transition-duration),
    transform var(--el-transition-duration), top var(--el-transition-duration);
  padding: 15px 15px 15px 20px;
  display: flex;
  align-items: center;
  z-index: 3000;
}

.message-icon {
  font-size: 16px;
  margin-right: 10px;
}

.message-content {
  flex: 1;
  font-size: 14px;
  color: var(--el-text-color-regular);
}

.message-close {
  margin-left: 10px;
  font-size: 16px;
  color: var(--el-text-color-regular);
  cursor: pointer;
  transition: color var(--el-transition-duration);
}

.message-close:hover {
  color: var(--el-text-color);
}

.message--success {
  background-color: var(--el-color-success-light);
  border-color: var(--el-color-success-border);
}

.message--success .message-icon {
  color: var(--el-color-success);
}

.message--warning {
  background-color: var(--el-color-warning-light);
  border-color: var(--el-color-warning-border);
}

.message--warning .message-icon {
  color: var(--el-color-warning);
}

.message--info {
  background-color: var(--el-color-info-light);
  border-color: var(--el-color-info-border);
}

.message--info .message-icon {
  color: var(--el-color-info);
}

.message--error {
  background-color: var(--el-color-danger-light);
  border-color: var(--el-color-danger-border);
}

.message--error .message-icon {
  color: var(--el-color-danger);
}

.message-fade-enter-active {
  transition: opacity var(--el-transition-duration),
    transform var(--el-transition-duration);
}

.message-fade-leave-active {
  transition: opacity var(--el-transition-duration),
    transform var(--el-transition-duration);
}

.message-fade-enter-from {
  opacity: 0;
  transform: translate(-50%, -100%);
}

.message-fade-leave-to {
  opacity: 0;
  transform: translate(-50%, -100%);
}
</style>

