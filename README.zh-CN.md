# UToast 轻提示

[English](https://github.com/UiloOrg/kit-toast/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

短暂显示操作结果。

- 分类：反馈
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-toast](https://github.com/UiloOrg/kit-toast)

## 安装

```bash
pnpm add @uilo/kit-toast
```

## 使用

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UToast } from '@uilo/kit-toast';

const open = ref(false);
const closableOpen = ref(false);
</script>

<template>
  <div class="toast-demo">
    <button type="button" @click="open = true">显示提示</button>
    <button type="button" @click="closableOpen = true">可关闭提示</button>
    <UToast v-model:open="open" message="已保存" type="success" />
    <UToast
      v-model:open="closableOpen"
      message="文件已上传"
      :pause-on-hover="true"
      :offset="0"
      type="info"
      closable
      close-label="关闭"
    />
  </div>
</template>

<style scoped>
.toast-demo button {
  padding: var(--uilo-space-2) var(--uilo-space-3);
  cursor: pointer;
  background: var(--uilo-color-bg-subtle);
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
}

.toast-demo {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
}
</style>
```

## 示例

- `BasicDemo.vue`：基础用法
- `StatesDemo.vue`：状态
- `StackDemo.vue`：堆叠提示
- `SubComponentsDemo.vue`：提示内部配置

## API

### 属性

| 属性             | 类型            | 默认值                    | 说明                                                     |
| ---------------- | --------------- | ------------------------- | -------------------------------------------------------- |
| `appendTo?`      | `OverlayTarget` | `—`                       | 挂载位置；默认使用全局 overlay 容器。                    |
| `inline?`        | `boolean`       | `false`                   | 内联渲染在文档流中，用于文档或嵌入式预览。               |
| `open?`          | `boolean`       | `false`                   | 是否显示。                                               |
| `message?`       | `string`        | `—`                       | 提示内容。                                               |
| `position?`      | `ToastPosition` | `'top'`                   | 出现位置。                                               |
| `type?`          | `ToastType`     | `'info'`                  | 语义类型。                                               |
| `duration?`      | `number`        | `3000`                    | 自动关闭毫秒数，0 表示不自动关闭。                       |
| `pauseOnHover?`  | `boolean`       | `true`                    | 悬停时暂停自动关闭计时，移出后按剩余时间继续。           |
| `closable?`      | `boolean`       | `false`                   | 是否显示关闭按钮。                                       |
| `closeLabel?`    | `string`        | `内置“关闭”（随 locale）` | 关闭按钮的可访问名称。                                   |
| `offset?`        | `number`        | `0`                       | 堆叠偏移（px）；`showToast` 自动维护，手动渲染时可覆盖。 |
| `subComponents?` | `SubComponents` | `—`                       | 内部组件配置。                                           |

### 事件

| 事件          | 参数              | 说明           |
| ------------- | ----------------- | -------------- |
| `update:open` | `[open: boolean]` | 显示状态变化。 |
| `close`       | `[]`              | 请求关闭。     |
| `closed`      | `[]`              | 离场动画结束。 |

### 实例方法

| 方法            | 类型                             | 说明           |
| --------------- | -------------------------------- | -------------- |
| `root`          | `HTMLElement \| null`            | 弹层根元素。   |
| `subComponents` | `{ popup: PopupExpose \| null }` | 内部组件实例。 |
| `close`         | `() => void`                     | 关闭提示。     |

### 插槽

| 插槽      | 参数 | 说明         |
| --------- | ---- | ------------ |
| `default` | —    | 自定义内容。 |

### 类型定义

#### `ToastPosition`

轻提示位置。

```ts
'top' | 'bottom' | 'center';
```

#### `ToastType`

轻提示类型。

```ts
'info' | 'success' | 'warning' | 'danger';
```

#### `SubComponents`

内部组件配置。

| 字段     | 类型             | 默认值 | 说明       |
| -------- | ---------------- | ------ | ---------- |
| `popup?` | `ToastPopupPart` | `—`    | 内部弹层。 |

#### `ToastPopupPart`

内部弹层配置。

| 字段      | 类型                        | 默认值 | 说明         |
| --------- | --------------------------- | ------ | ------------ |
| `props?`  | `Partial<PopupProps>`       | `—`    | 弹层 props。 |
| `events?` | `EventHandlers<PopupEmits>` | `—`    | 弹层事件。   |
