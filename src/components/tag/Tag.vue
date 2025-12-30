<template>
  <Transition name="tag-fade" :appear="!disableTransitions">
    <span
      class="tag"
      :class="[
        `tag--${type}`,
        `tag--${size}`,
        `tag--${effect}`,
        { 'is-hit': hit, 'is-closable': closable },
      ]"
      :style="tagStyle"
    >
      <slot />
      <span v-if="closable" class="tag-close" @click="handleClose">✕</span>
    </span>
  </Transition>
</template>

<script lang="ts">
export default {
  name: 'PeiTag',
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import type { TagProps } from './type'

const props = withDefaults(defineProps<TagProps>(), {
  type: '',
  size: 'default',
  effect: 'light',
  closable: false,
  disableTransitions: false,
  hit: false,
})

const emit = defineEmits<{
  (e: 'close'): void
}>()

const tagStyle = computed(() => {
  if (props.color) {
    return {
      backgroundColor: props.effect === 'dark' ? props.color : `${props.color}15`,
      borderColor: props.color,
      color: props.effect === 'dark' ? '#fff' : props.color,
    }
  }
  return {}
})

const handleClose = (event: MouseEvent) => {
  event.stopPropagation()
  emit('close')
}
</script>

<style scoped>
.tag {
  display: inline-block;
  padding: 0 10px;
  height: 24px;
  line-height: 22px;
  font-size: 12px;
  color: var(--el-text-color-regular);
  border: 1px solid var(--el-border-color-light);
  border-radius: 4px;
  background-color: var(--el-color-white);
  white-space: nowrap;
  box-sizing: border-box;
}

.tag.is-hit {
  border-color: var(--el-color-primary);
}

.tag--success {
  background-color: var(--el-color-success-light);
  border-color: var(--el-color-success-border);
  color: var(--el-color-success);
}

.tag--info {
  background-color: var(--el-color-info-light);
  border-color: var(--el-color-info-border);
  color: var(--el-color-info);
}

.tag--warning {
  background-color: var(--el-color-warning-light);
  border-color: var(--el-color-warning-border);
  color: var(--el-color-warning);
}

.tag--danger {
  background-color: var(--el-color-danger-light);
  border-color: var(--el-color-danger-border);
  color: var(--el-color-danger);
}

.tag--dark {
  color: var(--el-color-white);
  border-color: transparent;
}

.tag--dark.tag--success {
  background-color: var(--el-color-success);
}

.tag--dark.tag--info {
  background-color: var(--el-color-info);
}

.tag--dark.tag--warning {
  background-color: var(--el-color-warning);
}

.tag--dark.tag--danger {
  background-color: var(--el-color-danger);
}

.tag--plain {
  background-color: var(--el-color-white);
}

.tag--plain.tag--success {
  color: var(--el-color-success);
  border-color: var(--el-color-success);
}

.tag--plain.tag--info {
  color: var(--el-color-info);
  border-color: var(--el-color-info);
}

.tag--plain.tag--warning {
  color: var(--el-color-warning);
  border-color: var(--el-color-warning);
}

.tag--plain.tag--danger {
  color: var(--el-color-danger);
  border-color: var(--el-color-danger);
}

.tag--large {
  height: 32px;
  padding: 0 15px;
  font-size: 14px;
  line-height: 30px;
}

.tag--small {
  height: 20px;
  padding: 0 8px;
  font-size: 12px;
  line-height: 18px;
}

.tag-close {
  margin-left: 5px;
  cursor: pointer;
  font-size: 12px;
  transition: color var(--el-transition-duration);
}

.tag-close:hover {
  color: var(--el-text-color);
}

.tag-fade-enter-active,
.tag-fade-leave-active {
  transition: opacity var(--el-transition-duration);
}

.tag-fade-enter-from,
.tag-fade-leave-to {
  opacity: 0;
}
</style>

