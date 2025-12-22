import type { InjectionKey, Ref } from 'vue'

export type CollapseName = string | number

export type CollapseModelValue = CollapseName | CollapseName[]

export interface CollapseProps {
  modelValue?: CollapseModelValue
  accordion?: boolean
}

export interface CollapseItemProps {
  name: CollapseName
  title?: string
  disabled?: boolean
}

export interface CollapseContext {
  activeNames: Ref<CollapseName[]>
  toggleItem: (name: CollapseName) => void
}

export const collapseInjectionKey: InjectionKey<CollapseContext> =
  Symbol('PeiCollapse')


