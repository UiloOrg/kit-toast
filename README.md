# UToast Toast

English | [简体中文](https://github.com/UiloOrg/kit-toast/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Briefly shows the result of an action.

- Category：Feedback
- Since：0.1.0
- Repository：[UiloOrg/kit-toast](https://github.com/UiloOrg/kit-toast)

## Install

```bash
pnpm add @uilo/kit-toast
```

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UToast } from '@uilo/kit-toast';

const open = ref(false);
const closableOpen = ref(false);
</script>

<template>
  <div class="toast-demo">
    <button type="button" @click="open = true">Show toast</button>
    <button type="button" @click="closableOpen = true">Closable toast</button>
    <UToast v-model:open="open" message="Saved" type="success" />
    <UToast
      v-model:open="closableOpen"
      message="File uploaded"
      :pause-on-hover="true"
      :offset="0"
      type="info"
      closable
      close-label="Close"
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

## Examples

- `BasicDemo.en-US.vue`: Basic usage
- `StatesDemo.en-US.vue`: States
- `StackDemo.en-US.vue`: Stacked toasts
- `SubComponentsDemo.en-US.vue`: Inner popup config

## API

### Props

| Prop             | Type            | Default                   | Description                                                                          |
| ---------------- | --------------- | ------------------------- | ------------------------------------------------------------------------------------ |
| `appendTo?`      | `OverlayTarget` | `—`                       | Mount target; defaults to the global overlay container.                              |
| `inline?`        | `boolean`       | `false`                   | Render inline in the document flow for docs or embedded previews.                    |
| `open?`          | `boolean`       | `false`                   | Whether visible.                                                                     |
| `message?`       | `string`        | `—`                       | Message.                                                                             |
| `position?`      | `ToastPosition` | `'top'`                   | Placement of the toast.                                                              |
| `type?`          | `ToastType`     | `'info'`                  | Semantic type.                                                                       |
| `duration?`      | `number`        | `3000`                    | Auto close delay in ms; 0 disables.                                                  |
| `pauseOnHover?`  | `boolean`       | `true`                    | Pause the auto-close timer on hover and resume with the remaining time.              |
| `closable?`      | `boolean`       | `false`                   | Whether closable.                                                                    |
| `closeLabel?`    | `string`        | `内置“关闭”（随 locale）` | Accessible close label.                                                              |
| `offset?`        | `number`        | `0`                       | Stack offset in pixels; managed by `showToast`, overridable when rendering manually. |
| `subComponents?` | `SubComponents` | `—`                       | Subcomponent configuration.                                                          |

### Events

| Event         | Payload           | Description                         |
| ------------- | ----------------- | ----------------------------------- |
| `update:open` | `[open: boolean]` | Emitted when visibility changes.    |
| `close`       | `[]`              | Emitted on close.                   |
| `closed`      | `[]`              | Emitted after the leave transition. |

### Exposed API

| Method          | Type                             | Description |
| --------------- | -------------------------------- | ----------- |
| `root`          | `HTMLElement \| null`            | —           |
| `subComponents` | `{ popup: PopupExpose \| null }` | —           |
| `close`         | `() => void`                     | —           |

### Slots

| Slot      | Payload | Description     |
| --------- | ------- | --------------- |
| `default` | —       | Custom content. |

### Type definitions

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

| Field    | Type             | Default | Description |
| -------- | ---------------- | ------- | ----------- |
| `popup?` | `ToastPopupPart` | `—`     | 内部弹层。  |

#### `ToastPopupPart`

内部弹层配置。

| Field     | Type                        | Default | Description  |
| --------- | --------------------------- | ------- | ------------ |
| `props?`  | `Partial<PopupProps>`       | `—`     | 弹层 props。 |
| `events?` | `EventHandlers<PopupEmits>` | `—`     | 弹层事件。   |
