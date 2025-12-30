<script setup lang="ts">
import { ref } from 'vue'
import Button from './components/button/MyButton.vue'
import type { ButtonInstance } from './components/button/type'
import Collapse from './components/collapse/Collapse.vue'
import CollapseItem from './components/collapse/CollapseItem.vue'
import Input from './components/input/Input.vue'
import Select from './components/select/Select.vue'
import Switch from './components/switch/Switch.vue'
import Checkbox from './components/checkbox/Checkbox.vue'
import CheckboxGroup from './components/checkbox/CheckboxGroup.vue'
import Radio from './components/radio/Radio.vue'
import RadioGroup from './components/radio/RadioGroup.vue'
import Dialog from './components/dialog/Dialog.vue'
import message from './components/message'
import Tooltip from './components/tooltip/Tooltip.vue'
import Tag from './components/tag/Tag.vue'
import Card from './components/card/Card.vue'

const buttonRef = ref<ButtonInstance | null>(null)

// collapse
const activeNames = ref<Array<string | number>>(['1'])
const accordionActiveName = ref<string | number>('1')

// input
const inputValue = ref('Hello')
const passwordValue = ref('')
const textareaValue = ref('多行输入示例')

// select
const selectValue = ref<string | number>('beijing')
const selectMultiple = ref<Array<string | number>>(['shanghai'])
const selectOptions = [
  { label: '北京', value: 'beijing' },
  { label: '上海', value: 'shanghai' },
  { label: '广州', value: 'guangzhou' },
  { label: '深圳', value: 'shenzhen' },
]

// switch
const switchValue = ref(true)

// checkbox
const checkboxValue = ref(false)
const checkboxGroupValue = ref<Array<string | number>>(['Apple'])

// radio
const radioValue = ref<string | number>('Option1')

// dialog
const dialogVisible = ref(false)
const openDialog = () => {
  dialogVisible.value = true
}
const closeDialog = () => {
  dialogVisible.value = false
}

// message
const showMessage = (type: 'success' | 'warning' | 'info' | 'error') => {
  message[type]({
    message: `这是一条 ${type} 消息`,
    showClose: true,
  })
}

// tooltip
const tooltipContent = '提示内容'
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

    <h1>表单组件</h1>

    <section class="demo-block">
      <h2>Input 输入框</h2>
      <div class="demo-row column">
        <Input v-model="inputValue" placeholder="请输入内容" clearable />
        <Input v-model="passwordValue" type="password" showPassword placeholder="密码" />
        <Input v-model="textareaValue" type="textarea" placeholder="多行输入" />
      </div>
    </section>

    <section class="demo-block">
      <h2>Select 选择器</h2>
      <div class="demo-row column">
        <Select v-model="selectValue" :options="selectOptions" placeholder="请选择城市" clearable />
        <Select
          v-model="selectMultiple"
          multiple
          :options="selectOptions"
          placeholder="多选城市"
          clearable
        />
      </div>
    </section>

    <section class="demo-block">
      <h2>Switch 开关</h2>
      <div class="demo-row">
        <Switch v-model="switchValue" activeText="开" inactiveText="关" />
        <Switch v-model="switchValue" size="small" />
      </div>
    </section>

    <section class="demo-block">
      <h2>Checkbox 复选框</h2>
      <div class="demo-row">
        <Checkbox v-model="checkboxValue" label="单个复选框" />
      </div>
      <div class="demo-row">
        <CheckboxGroup v-model="checkboxGroupValue">
          <Checkbox label="Apple" />
          <Checkbox label="Banana" />
          <Checkbox label="Pear" />
        </CheckboxGroup>
      </div>
    </section>

    <section class="demo-block">
      <h2>Radio 单选框</h2>
      <div class="demo-row">
        <RadioGroup v-model="radioValue">
          <Radio label="Option1">选项一</Radio>
          <Radio label="Option2">选项二</Radio>
          <Radio label="Option3">选项三</Radio>
        </RadioGroup>
      </div>
    </section>

    <h1>反馈与展示</h1>

    <section class="demo-block">
      <h2>Dialog 对话框</h2>
      <div class="demo-row">
        <Button type="primary" @click="openDialog">打开 Dialog</Button>
      </div>
      <Dialog v-model="dialogVisible" title="提示" width="30%">
        <span>这是一段对话框内容。</span>
        <template #footer>
          <Button @click="closeDialog">取消</Button>
          <Button type="primary" @click="closeDialog">确定</Button>
        </template>
      </Dialog>
    </section>

    <section class="demo-block">
      <h2>Message 消息提示</h2>
      <div class="demo-row">
        <Button type="success" @click="showMessage('success')">成功</Button>
        <Button type="warning" @click="showMessage('warning')">警告</Button>
        <Button type="info" @click="showMessage('info')">信息</Button>
        <Button type="danger" @click="showMessage('error')">错误</Button>
      </div>
    </section>

    <section class="demo-block">
      <h2>Tooltip 文字提示</h2>
      <div class="demo-row">
        <Tooltip :content="tooltipContent">
          <Button>悬停显示</Button>
        </Tooltip>
        <Tooltip content="点击触发" trigger="click">
          <Button type="primary">点击显示</Button>
        </Tooltip>
      </div>
    </section>

    <section class="demo-block">
      <h2>Tag 标签</h2>
      <div class="demo-row">
        <Tag>默认</Tag>
        <Tag type="success">成功</Tag>
        <Tag type="info">信息</Tag>
        <Tag type="warning">警告</Tag>
        <Tag type="danger" closable>可关闭</Tag>
      </div>
    </section>

    <section class="demo-block">
      <h2>Card 卡片</h2>
      <div class="card-grid">
        <Card header="普通卡片">
          这是卡片内容区域，可放置文字、图片或自定义元素。
        </Card>
        <Card header="悬停阴影" shadow="hover">
          鼠标悬停时显示阴影效果。
        </Card>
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

.demo-row.column {
  flex-direction: column;
  align-items: flex-start;
}

.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 12px;
}
</style>
