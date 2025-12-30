<template>
  <div
    ref="tooltipRef"
    class="tooltip"
    @mouseenter="handleMouseEnter"
    @mouseleave="handleMouseLeave"
    @click="handleClick"
    @focus="handleFocus"
    @blur="handleBlur"
  >
    <div class="tooltip-trigger">
      <slot />
    </div>
    <Teleport to="body">
      <Transition name="tooltip-fade">
        <div
          v-show="visible"
          ref="popperRef"
          class="tooltip-popper"
          :class="[`tooltip-popper--${effect}`, `tooltip-popper--${placement}`]"
          :style="popperStyle"
        >
          <div class="tooltip-arrow"></div>
          <div class="tooltip-content">{{ content }}</div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script lang="ts">
export default {
  name: 'PeiTooltip',
}
</script>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import type { TooltipProps } from './type'

const props = withDefaults(defineProps<TooltipProps>(), {
  placement: 'top',
  disabled: false,
  effect: 'dark',
  showAfter: 0,
  hideAfter: 0,
  trigger: 'hover',
})

const tooltipRef = ref<HTMLDivElement | null>(null)
const popperRef = ref<HTMLDivElement | null>(null)
const visible = ref(false)
let showTimer: ReturnType<typeof setTimeout> | null = null
let hideTimer: ReturnType<typeof setTimeout> | null = null

const popperStyle = computed(() => {
  if (!tooltipRef.value || !visible.value) return {}
  const rect = tooltipRef.value.getBoundingClientRect()
  const placement = props.placement
  let top = 0
  let left = 0

  if (placement.startsWith('top')) {
    top = rect.top - (popperRef.value?.offsetHeight || 0) - 8
    left = rect.left + rect.width / 2
  } else if (placement.startsWith('bottom')) {
    top = rect.bottom + 8
    left = rect.left + rect.width / 2
  } else if (placement.startsWith('left')) {
    top = rect.top + rect.height / 2
    left = rect.left - (popperRef.value?.offsetWidth || 0) - 8
  } else if (placement.startsWith('right')) {
    top = rect.top + rect.height / 2
    left = rect.right + 8
  }

  return {
    top: `${top}px`,
    left: `${left}px`,
    transform: placement.startsWith('top') || placement.startsWith('bottom')
      ? 'translateX(-50%)'
      : 'translateY(-50%)',
  }
})

const show = () => {
  if (props.disabled) return
  clearTimers()
  if (props.showAfter > 0) {
    showTimer = setTimeout(() => {
      visible.value = true
    }, props.showAfter)
  } else {
    visible.value = true
  }
}

const hide = () => {
  clearTimers()
  if (props.hideAfter > 0) {
    hideTimer = setTimeout(() => {
      visible.value = false
    }, props.hideAfter)
  } else {
    visible.value = false
  }
}

const clearTimers = () => {
  if (showTimer) {
    clearTimeout(showTimer)
    showTimer = null
  }
  if (hideTimer) {
    clearTimeout(hideTimer)
    hideTimer = null
  }
}

const handleMouseEnter = () => {
  if (props.trigger === 'hover') {
    show()
  }
}

const handleMouseLeave = () => {
  if (props.trigger === 'hover') {
    hide()
  }
}

const handleClick = () => {
  if (props.trigger === 'click') {
    visible.value = !visible.value
  }
}

const handleFocus = () => {
  if (props.trigger === 'focus') {
    show()
  }
}

const handleBlur = () => {
  if (props.trigger === 'focus') {
    hide()
  }
}

const handleClickOutside = (event: MouseEvent) => {
  if (
    props.trigger === 'click' &&
    tooltipRef.value &&
    !tooltipRef.value.contains(event.target as Node) &&
    popperRef.value &&
    !popperRef.value.contains(event.target as Node)
  ) {
    visible.value = false
  }
}

onMounted(() => {
  if (props.trigger === 'click') {
    document.addEventListener('click', handleClickOutside)
  }
})

onUnmounted(() => {
  clearTimers()
  document.removeEventListener('click', handleClickOutside)
})
</script>

<style scoped>
.tooltip {
  display: inline-block;
}

.tooltip-trigger {
  display: inline-block;
}

.tooltip-popper {
  position: fixed;
  z-index: 2000;
  padding: 8px 12px;
  font-size: 12px;
  line-height: 1.5;
  word-wrap: break-word;
  border-radius: 4px;
  pointer-events: none;
}

.tooltip-popper--dark {
  background-color: #303133;
  color: var(--el-color-white);
}

.tooltip-popper--light {
  background-color: var(--el-color-white);
  color: var(--el-text-color-regular);
  border: 1px solid var(--el-border-color-light);
}

.tooltip-arrow {
  position: absolute;
  width: 0;
  height: 0;
  border-style: solid;
}

.tooltip-popper--top .tooltip-arrow {
  bottom: -6px;
  left: 50%;
  transform: translateX(-50%);
  border-width: 6px 6px 0;
  border-color: #303133 transparent transparent;
}

.tooltip-popper--top.tooltip-popper--light .tooltip-arrow {
  border-color: var(--el-border-color-light) transparent transparent;
}

.tooltip-popper--bottom .tooltip-arrow {
  top: -6px;
  left: 50%;
  transform: translateX(-50%);
  border-width: 0 6px 6px;
  border-color: transparent transparent #303133;
}

.tooltip-popper--bottom.tooltip-popper--light .tooltip-arrow {
  border-color: transparent transparent var(--el-border-color-light);
}

.tooltip-popper--left .tooltip-arrow {
  right: -6px;
  top: 50%;
  transform: translateY(-50%);
  border-width: 6px 0 6px 6px;
  border-color: transparent transparent transparent #303133;
}

.tooltip-popper--left.tooltip-popper--light .tooltip-arrow {
  border-color: transparent transparent transparent var(--el-border-color-light);
}

.tooltip-popper--right .tooltip-arrow {
  left: -6px;
  top: 50%;
  transform: translateY(-50%);
  border-width: 6px 6px 6px 0;
  border-color: transparent #303133 transparent transparent;
}

.tooltip-popper--right.tooltip-popper--light .tooltip-arrow {
  border-color: transparent var(--el-border-color-light) transparent transparent;
}

.tooltip-content {
  position: relative;
  z-index: 1;
}

.tooltip-fade-enter-active,
.tooltip-fade-leave-active {
  transition: opacity var(--el-transition-duration);
}

.tooltip-fade-enter-from,
.tooltip-fade-leave-to {
  opacity: 0;
}
</style>

