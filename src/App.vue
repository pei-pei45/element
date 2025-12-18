<script setup lang="ts">
import { ref } from 'vue'
import Button from './components/button/MyButton.vue'
import type { ButtonInstance } from './components/button/type'

const buttonRef = ref<ButtonInstance | null>(null)
</script>

<template>
  <main class="demo">
    <h1>Button 按钮</h1>

    <section class="demo-block">
      <h2>基础用法</h2>
      <div class="demo-row">
        <Button ref="buttonRef">默认按钮</Button>
        <Button type="primary">主要按钮</Button>
        <Button type="success">成功按钮</Button>
        <Button type="warning">警告按钮</Button>
        <Button type="danger">危险按钮</Button>
        <Button type="info">信息按钮</Button>
      </div>
    </section>

    <section class="demo-block">
      <h2>朴素按钮</h2>
      <div class="demo-row">
        <Button plain>默认按钮</Button>
        <Button type="primary" plain>主要按钮</Button>
        <Button type="success" plain>成功按钮</Button>
        <Button type="warning" plain>警告按钮</Button>
        <Button type="danger" plain>危险按钮</Button>
        <Button type="info" plain>信息按钮</Button>
      </div>
    </section>

    <section class="demo-block">
      <h2>圆角与圆形</h2>
      <div class="demo-row">
        <Button round>圆角按钮</Button>
        <Button type="primary" round>主要按钮</Button>
        <Button type="success" round>成功按钮</Button>
        <Button type="warning" round>警告按钮</Button>
        <Button type="danger" round>危险按钮</Button>
        <Button type="info" round>信息按钮</Button>
      </div>
      <div class="demo-row">
        <Button circle>O</Button>
        <Button type="primary" circle>P</Button>
        <Button type="success" circle>S</Button>
        <Button type="warning" circle>W</Button>
        <Button type="danger" circle>D</Button>
        <Button type="info" circle>I</Button>
      </div>
    </section>

    <section class="demo-block">
      <h2>禁用与加载</h2>
      <div class="demo-row">
        <Button disabled>默认禁用</Button>
        <Button type="primary" disabled>主要禁用</Button>
        <Button type="success" disabled>成功禁用</Button>
        <Button type="warning" disabled>警告禁用</Button>
        <Button type="danger" disabled>危险禁用</Button>
        <Button type="info" disabled>信息禁用</Button>
      </div>
      <div class="demo-row">
        <Button plain disabled>朴素禁用</Button>
        <Button type="primary" plain disabled>主要禁用</Button>
        <Button type="success" plain disabled>成功禁用</Button>
        <Button type="warning" plain disabled>警告禁用</Button>
        <Button type="danger" plain disabled>危险禁用</Button>
        <Button type="info" plain disabled>信息禁用</Button>
      </div>
      <div class="demo-row">
        <Button loading>加载中</Button>
        <Button type="primary" loading>加载中</Button>
        <Button type="success" loading>加载中</Button>
        <Button type="warning" loading>加载中</Button>
        <Button type="danger" loading>加载中</Button>
        <Button type="info" loading>加载中</Button>
      </div>
    </section>

    <section class="demo-block">
      <h2>不同尺寸</h2>
      <div class="demo-row">
        <Button size="large" type="primary">大型按钮</Button>
        <Button type="primary">默认按钮</Button>
        <Button size="small" type="primary">小型按钮</Button>
      </div>
      <div class="demo-row">
        <Button size="large" plain>大型按钮</Button>
        <Button plain>默认按钮</Button>
        <Button size="small" plain>小型按钮</Button>
      </div>
    </section>
  </main>
</template>

<style>
.demo h1 {
  margin: 0 0 20px;
  font-size: 26px;
  font-weight: 600;
}

.demo-block + .demo-block {
  margin-top: 28px;
}

.demo-block h2 {
  margin: 0 0 12px;
  font-size: 18px;
  font-weight: 500;
  color: var(--el-text-color);
}

.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}
</style>
