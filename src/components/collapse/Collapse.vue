<template>
  <div class="collapse">
    <slot />
  </div>
</template>

<script lang="ts">
export default {
  name: 'PeiCollapse',
}
</script>

<script setup lang="ts">
import { provide, ref, watch } from 'vue'
import type { CollapseModelValue, CollapseName } from './type'
import { collapseInjectionKey } from './type'

const props = withDefaults(
  defineProps<{
    modelValue?: CollapseModelValue
    accordion?: boolean
  }>(),
  {
    accordion: false,
  },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: CollapseModelValue): void
  (e: 'change', value: CollapseModelValue): void
}>()

const normalizeToArray = (
  value: CollapseModelValue | undefined,
): CollapseName[] => {
  if (value == null) return []
  return Array.isArray(value) ? [...value] : [value]
}

const activeNames = ref<CollapseName[]>(normalizeToArray(props.modelValue))

watch(
  () => props.modelValue,
  (val) => {
    activeNames.value = normalizeToArray(val)
  },
)

const updateValue = (names: CollapseName[]) => {
  const value: CollapseModelValue = props.accordion
    ? names[0] ?? ''
    : names
  emit('update:modelValue', value)
  emit('change', value)
}

const toggleItem = (name: CollapseName) => {
  const current = activeNames.value
  let next: CollapseName[] = []

  if (props.accordion) {
    next = current[0] === name ? [] : [name]
  } else {
    const index = current.indexOf(name)
    if (index > -1) {
      next = current.filter((n) => n !== name)
    } else {
      next = [...current, name]
    }
  }

  activeNames.value = next
  updateValue(next)
}

provide(collapseInjectionKey, {
  activeNames,
  toggleItem,
})
</script>

<style>
.collapse {
  border-radius: 4px;
  border: 1px solid var(--el-border-color-light);
  background-color: var(--el-color-white);
  overflow: hidden;
}
</style>


