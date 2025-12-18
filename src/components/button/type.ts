// 定义 button 组件的类型

import type { Component } from 'vue'

// 定义 button 的属性
// type是按钮类型，size是大小，plain是是否是朴素按钮，round是是否是圆角按钮，circle是是否是圆形按钮
// disabled是是否是禁用按钮，autofocus是是否是自动聚焦按钮，nativeType是原生的按钮类型
// loading是是否是加载状态，icon是按钮图标

export interface ButtonProps {
    type?: 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'default'
    size?: 'large' | 'small' | 'default'
    plain?: boolean
    round?: boolean
    circle?: boolean
    disabled?: boolean
    loading?: boolean
    icon?: string
    autofocus?: boolean
    nativeType?: 'button' | 'submit' | 'reset'
}

// 定义 button 组件的实例
// 组件可以被ref获取到，通过ref可以调用组件的方法
// 这里的 _ref 是指 button 组件的根元素

export type ButtonInstance = {
    _ref: HTMLElement | null
}