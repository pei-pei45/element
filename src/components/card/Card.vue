<template>
  <div class="card" :class="[`is-${shadow}-shadow`]">
    <div v-if="$slots.header || header" class="card-header">
      <slot name="header">{{ header }}</slot>
    </div>
    <div class="card-body" :style="bodyStyle">
      <slot />
    </div>
  </div>
</template>

<script lang="ts">
export default {
  name: 'PeiCard',
}
</script>

<script setup lang="ts">
import type { CardProps } from './type'

const props = withDefaults(defineProps<CardProps>(), {
  shadow: 'always',
})
</script>

<style scoped>
.card {
  border-radius: 4px;
  border: 1px solid var(--el-border-color-light);
  background-color: var(--el-color-white);
  overflow: hidden;
  color: var(--el-text-color-regular);
  transition: box-shadow var(--el-transition-duration);
}

.card.is-always-shadow {
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.card.is-hover-shadow:hover {
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.card.is-never-shadow {
  box-shadow: none;
}

.card-header {
  padding: 18px 20px;
  border-bottom: 1px solid var(--el-border-color-light);
  box-sizing: border-box;
  font-size: 16px;
  font-weight: 500;
  color: var(--el-text-color);
}

.card-body {
  padding: 20px;
}
</style>

