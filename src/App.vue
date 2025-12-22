<script setup lang="ts">
import { ref } from 'vue'
import Button from './components/button/MyButton.vue'
import type { ButtonInstance } from './components/button/type'
import Collapse from './components/collapse/Collapse.vue'
import CollapseItem from './components/collapse/CollapseItem.vue'

const buttonRef = ref<ButtonInstance | null>(null)

// collapse
const activeNames = ref<Array<string | number>>(['1'])
const accordionActiveName = ref<string | number>('1')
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

    <section class="demo-block">
      <h2>Collapse 折叠面板</h2>

      <h3 class="demo-subtitle">基础用法</h3>
      <Collapse v-model="activeNames">
        <CollapseItem name="1" title="一致性">
          <p>与现实生活一致：与现实生活的流程、逻辑保持一致，遵循用户习惯的语言和概念。</p>
        </CollapseItem>
        <CollapseItem name="2" title="反馈">
          <p>控制反馈：通过界面样式和交互动效让用户可以清晰的感知自己的操作。</p>
        </CollapseItem>
        <CollapseItem name="3" title="效率">
          <p>简化流程：设计简洁直观的操作流程，让用户快速完成目标。</p>
        </CollapseItem>
      </Collapse>

      <h3 class="demo-subtitle">手风琴效果</h3>
      <Collapse v-model="accordionActiveName" accordion>
        <CollapseItem name="1" title="面板一">
          <p>手风琴模式下，同时只能展开一个面板。</p>
        </CollapseItem>
        <CollapseItem name="2" title="面板二">
          <p>再次点击当前面板标题可以将其收起。</p>
        </CollapseItem>
        <CollapseItem name="3" title="禁用面板" :disabled="true">
          <p>这个面板被禁用，无法展开或收起。</p>
        </CollapseItem>
      </Collapse>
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

.demo-subtitle {
  margin: 16px 0 8px;
  font-size: 14px;
  font-weight: 500;
  color: var(--el-text-color-regular);
}

.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  margin: 10px;
}
</style>
