<template>
  <div
    class="collapse-item"
    :class="{
      'is-active': isActive,
      'is-disabled': disabled,
    }"
  >
    <div class="collapse-item__header" @click="handleHeaderClick">
      <span class="collapse-item__arrow">▶</span>
      <span class="collapse-item__title">
        <slot name="title">{{ title }}</slot>
      </span>
    </div>
    <div v-show="isActive" class="collapse-item__wrap">
      <div class="collapse-item__content">
        <slot />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
export default {
  name: 'PeiCollapseItem',
}
</script>

<script setup lang="ts">
import { computed, inject } from 'vue'
import type { CollapseItemProps } from './type'
import { collapseInjectionKey } from './type'

const props = withDefaults(defineProps<CollapseItemProps>(), {
  disabled: false,
})

const collapse = inject(collapseInjectionKey, null)

const isActive = computed(() => {
  if (!collapse) return false
  return collapse.activeNames.value.includes(props.name)
})

const handleHeaderClick = () => {
  if (props.disabled || !collapse) return
  collapse.toggleItem(props.name)
}
</script>

<style>
.collapse-item {
  border-top: 1px solid var(--el-border-color-light);
}

.collapse-item:first-of-type {
  border-top: none;
}

.collapse-item__header {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  cursor: pointer;
  color: var(--el-text-color-regular);
  background-color: var(--el-color-white);
  user-select: none;
  transition:
    background-color var(--el-transition-duration),
    color var(--el-transition-duration);
}

.collapse-item__header:hover {
  background-color: #f5f7fa;
}

.collapse-item__arrow {
  display: inline-block;
  margin-right: 8px;
  font-size: 12px;
  transition: transform var(--el-transition-duration);
  transform: rotate(0deg);
}

.collapse-item.is-active .collapse-item__arrow {
  transform: rotate(90deg);
}

.collapse-item__title {
  font-size: 14px;
}

.collapse-item.is-disabled .collapse-item__header {
  color: #c0c4cc;
  cursor: not-allowed;
}

.collapse-item__wrap {
  overflow: hidden;
  background-color: #fff;
}

.collapse-item__content {
  padding: 12px 16px;
  font-size: 14px;
  color: var(--el-text-color-regular);
  border-top: 1px solid var(--el-border-color-light);
}
</style>


