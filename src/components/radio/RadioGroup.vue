<template>
  <div class="radio-group">
    <slot />
  </div>
</template>

<script lang="ts">
import type { InjectionKey, Ref } from 'vue'

export interface RadioGroupContext {
  modelValue: Ref<string | number | undefined>
  disabled: Ref<boolean>
  size: Ref<string>
  updateValue: (value: string | number) => void
}

export const radioGroupKey: InjectionKey<RadioGroupContext> = Symbol(
  'PeiRadioGroup',
)

export default {
  name: 'PeiRadioGroup',
}
</script>

<script setup lang="ts">
import { provide, ref, watch } from 'vue'
import type { RadioGroupProps } from './type'

const props = withDefaults(defineProps<RadioGroupProps>(), {
  size: 'default',
  disabled: false,
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number): void
  (e: 'change', value: string | number): void
}>()

const modelValue = ref<string | number | undefined>(props.modelValue)

watch(
  () => props.modelValue,
  (val) => {
    modelValue.value = val
  },
)

const updateValue = (value: string | number) => {
  modelValue.value = value
  emit('update:modelValue', value)
  emit('change', value)
}

provide(radioGroupKey, {
  modelValue,
  disabled: ref(props.disabled),
  size: ref(props.size),
  updateValue,
})
</script>

<style scoped>
.radio-group {
  display: inline-block;
  font-size: 0;
}
</style>

