# UToast 轻提示

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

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

const open = ref(true);
</script>

<template>
  <UToast v-model:open="open" message="已保存" type="success" closable close-label="关闭" />
</template>
```

## 示例

- `BasicDemo.vue`：基础用法

## API

### 属性

| 属性          | 类型            | 默认值                    | 说明                                       |
| ------------- | --------------- | ------------------------- | ------------------------------------------ |
| `appendTo?`   | `OverlayTarget` | `—`                       | 挂载位置；默认使用全局 overlay 容器。      |
| `inline?`     | `boolean`       | `false`                   | 内联渲染在文档流中，用于文档或嵌入式预览。 |
| `open?`       | `boolean`       | `false`                   | 是否显示。                                 |
| `message?`    | `string`        | `—`                       | 提示内容。                                 |
| `type?`       | `ToastType`     | `'info'`                  | 语义类型。                                 |
| `duration?`   | `number`        | `3000`                    | 自动关闭毫秒数，0 表示不自动关闭。         |
| `closable?`   | `boolean`       | `false`                   | 是否显示关闭按钮。                         |
| `closeLabel?` | `string`        | `内置“关闭”（随 locale）` | 关闭按钮的可访问名称。                     |

### 事件

| 事件          | 参数              | 说明           |
| ------------- | ----------------- | -------------- |
| `update:open` | `[open: boolean]` | 显示状态变化。 |
| `close`       | `[]`              | 关闭时触发。   |

### 插槽

| 插槽      | 说明         |
| --------- | ------------ |
| `default` | 自定义内容。 |
