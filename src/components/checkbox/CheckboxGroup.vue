<template>
  <div class="checkbox-group">
    <slot />
  </div>
</template>

<script lang="ts">
import type { InjectionKey, Ref } from 'vue'

export interface CheckboxGroupContext {
  modelValue: Ref<(string | number)[]>
  disabled: Ref<boolean>
  size: Ref<string>
  updateValue: (value: (string | number)[]) => void
}

export const checkboxGroupKey: InjectionKey<CheckboxGroupContext> = Symbol(
  'PeiCheckboxGroup',
)

export default {
  name: 'PeiCheckboxGroup',
}
</script>

<script setup lang="ts">
import { provide, ref, watch } from 'vue'
import type { CheckboxGroupProps } from './type'

const props = withDefaults(defineProps<CheckboxGroupProps>(), {
  size: 'default',
  disabled: false,
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: (string | number)[]): void
  (e: 'change', value: (string | number)[]): void
}>()

const modelValue = ref<(string | number)[]>(props.modelValue || [])

watch(
  () => props.modelValue,
  (val) => {
    modelValue.value = val || []
  },
)

const updateValue = (value: (string | number)[]) => {
  modelValue.value = value
  emit('update:modelValue', value)
  emit('change', value)
}

provide(checkboxGroupKey, {
  modelValue,
  disabled: ref(props.disabled),
  size: ref(props.size),
  updateValue,
})
</script>

<style scoped>
.checkbox-group {
  display: inline-block;
  font-size: 0;
}
</style>

