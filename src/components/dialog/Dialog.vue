<template>
  <Teleport to="body" v-if="appendToBody">
    <Transition name="dialog-fade">
      <div
        v-show="modelValue"
        class="dialog-wrapper"
        @click.self="handleModalClick"
      >
        <div
          class="dialog"
          :class="{ 'is-center': center }"
          :style="dialogStyle"
        >
          <div class="dialog-header" v-if="title || showClose || $slots.header">
            <slot name="header">
              <span class="dialog-title">{{ title }}</span>
            </slot>
            <button
              v-if="showClose"
              class="dialog-headerbtn"
              @click="handleClose"
            >
              ✕
            </button>
          </div>
          <div class="dialog-body">
            <slot />
          </div>
          <div class="dialog-footer" v-if="$slots.footer">
            <slot name="footer" />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
  <Transition v-else name="dialog-fade">
    <div v-show="modelValue" class="dialog-wrapper" @click.self="handleModalClick">
      <div class="dialog" :class="{ 'is-center': center }" :style="dialogStyle">
        <div class="dialog-header" v-if="title || showClose || $slots.header">
          <slot name="header">
            <span class="dialog-title">{{ title }}</span>
          </slot>
          <button
            v-if="showClose"
            class="dialog-headerbtn"
            @click="handleClose"
          >
            ✕
          </button>
        </div>
        <div class="dialog-body">
          <slot />
        </div>
        <div class="dialog-footer" v-if="$slots.footer">
          <slot name="footer" />
        </div>
      </div>
    </div>
  </Transition>
</template>

<script lang="ts">
export default {
  name: 'PeiDialog',
}
</script>

<script setup lang="ts">
import { computed, watch, onMounted, onUnmounted } from 'vue'
import type { DialogProps } from './type'

const props = withDefaults(defineProps<DialogProps>(), {
  width: '50%',
  top: '15vh',
  modal: true,
  appendToBody: true,
  lockScroll: true,
  closeOnClickModal: true,
  closeOnPressEscape: true,
  showClose: true,
  center: false,
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'close'): void
  (e: 'closed'): void
  (e: 'opened'): void
}>()

const dialogStyle = computed(() => {
  const width =
    typeof props.width === 'number' ? `${props.width}px` : props.width
  return {
    width,
    marginTop: props.top,
  }
})

const handleClose = () => {
  emit('update:modelValue', false)
  emit('close')
}

const handleModalClick = () => {
  if (props.closeOnClickModal) {
    handleClose()
  }
}

const handleEscape = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && props.closeOnPressEscape && props.modelValue) {
    handleClose()
  }
}

const lockBodyScroll = () => {
  if (props.lockScroll && props.modelValue) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
}

watch(
  () => props.modelValue,
  (val) => {
    lockBodyScroll()
    if (val) {
      emit('opened')
    } else {
      emit('closed')
    }
  },
)

onMounted(() => {
  document.addEventListener('keydown', handleEscape)
  lockBodyScroll()
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleEscape)
  document.body.style.overflow = ''
})
</script>

<style scoped>
.dialog-wrapper {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  overflow: auto;
  z-index: 2000;
  background-color: rgba(0, 0, 0, 0.5);
}

.dialog {
  position: relative;
  margin: 0 auto;
  background: var(--el-color-white);
  border-radius: 4px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  box-sizing: border-box;
}

.dialog.is-center {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.dialog-header {
  padding: 20px 20px 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.dialog-title {
  font-size: 18px;
  font-weight: 500;
  color: var(--el-text-color);
  line-height: 24px;
}

.dialog-headerbtn {
  position: absolute;
  top: 20px;
  right: 20px;
  padding: 0;
  background: transparent;
  border: none;
  outline: none;
  cursor: pointer;
  font-size: 16px;
  color: var(--el-text-color-regular);
  transition: color var(--el-transition-duration);
}

.dialog-headerbtn:hover {
  color: var(--el-text-color);
}

.dialog-body {
  padding: 30px 20px;
  color: var(--el-text-color-regular);
  font-size: 14px;
  word-break: break-word;
}

.dialog-footer {
  padding: 10px 20px 20px;
  text-align: right;
  box-sizing: border-box;
}

.dialog-fade-enter-active {
  transition: opacity var(--el-transition-duration);
}

.dialog-fade-leave-active {
  transition: opacity var(--el-transition-duration);
}

.dialog-fade-enter-from,
.dialog-fade-leave-to {
  opacity: 0;
}

.dialog-fade-enter-active .dialog,
.dialog-fade-leave-active .dialog {
  transition: transform var(--el-transition-duration);
}

.dialog-fade-enter-from .dialog,
.dialog-fade-leave-to .dialog {
  transform: translateY(-20px);
}
</style>

