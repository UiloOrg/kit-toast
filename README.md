# UToast Toast

English | [简体中文](https://github.com/UiloOrg/kit-toast/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Briefly shows the result of an action with types, dismiss, hover pause, stacking and inline preview.

- Category：Feedback
- Since：0.1.0
- Repository：[UiloOrg/kit-toast](https://github.com/UiloOrg/kit-toast)
- Documentation：[uilo.dev/components/toast](https://uilo.dev/components/toast)

## Install

```bash
pnpm add @uilo/kit-toast
```

## Usage

```ts
import { UToast } from '@uilo/kit-toast';
```

## Examples

### Basic usage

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
    <UToast v-model:open="open" message="Saved" type="success" show-icon />
    <UToast
      v-model:open="closableOpen"
      message="File uploaded"
      :pause-on-hover="true"
      :offset="0"
      type="info"
      show-icon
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

### States

```vue
<script setup lang="ts">
import { UToast } from '@uilo/kit-toast';

const items = [
  { type: 'info', message: 'Syncing settings' },
  { type: 'success', message: 'Saved on all devices' },
  { type: 'warning', message: 'Downloads will resume shortly' },
  { type: 'danger', message: 'Verification failed. Try again.' },
] as const;
</script>

<template>
  <div class="toast-states">
    <UToast
      v-for="item in items"
      :key="item.type"
      inline
      show-icon
      plain
      :type="item.type"
      :message="item.message"
    />
  </div>
</template>

<style scoped>
.toast-states {
  display: grid;
  gap: var(--uilo-space-2);
  width: min(420px, 100%);
}
</style>
```

### Stacked toasts

```vue
<script setup lang="ts">
import { showToast } from '@uilo/kit-toast';

const show = (): void => {
  for (const message of ['Saved', 'Synced', 'Done']) {
    showToast({ message, type: 'success', position: 'bottom', duration: 2500 });
  }
};
</script>

<template>
  <button type="button" class="stack-button" @click="show">Show three toasts</button>
</template>

<style scoped>
.stack-button {
  padding: var(--uilo-space-2) var(--uilo-space-3);
  cursor: pointer;
  background: var(--uilo-color-bg-subtle);
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
}
</style>
```

### Inner popup config

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UToast } from '@uilo/kit-toast';

const open = ref(false);
</script>

<template>
  <div class="toast-sub">
    <UButton @click="open = true">Show toast</UButton>
    <UToast
      v-model:open="open"
      message="Inner popup config"
      :sub-components="{ popup: { props: { panelClass: 'toast-sub-panel' } } }"
    />
  </div>
</template>

<style scoped>
.toast-sub {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
}
</style>
```

## API

### Props

| Prop             | Type            | Default                           | Description                                                             |
| ---------------- | --------------- | --------------------------------- | ----------------------------------------------------------------------- |
| `appendTo?`      | `OverlayTarget` | `—`                               | Mount target; defaults to the global overlay container.                 |
| `inline?`        | `boolean`       | `false`                           | Render inline in the document flow for docs or embedded previews.       |
| `open?`          | `boolean`       | `false`                           | Whether visible.                                                        |
| `message?`       | `string`        | `—`                               | Message.                                                                |
| `position?`      | `ToastPosition` | `'top'`                           | Placement of the toast.                                                 |
| `type?`          | `ToastType`     | `'info'`                          | Semantic type.                                                          |
| `duration?`      | `number`        | `3000`                            | Auto close delay in ms; 0 disables.                                     |
| `pauseOnHover?`  | `boolean`       | `true`                            | Pause the auto-close timer on hover and resume with the remaining time. |
| `closable?`      | `boolean`       | `false`                           | Whether closable.                                                       |
| `showIcon?`      | `boolean`       | `false`                           | Whether to show the type icon.                                          |
| `plain?`         | `boolean`       | `false`                           | Whether to use a tinted semantic background.                            |
| `closeLabel?`    | `string`        | `Built-in "Close" (locale-aware)` | Accessible close label.                                                 |
| `offset?`        | `number`        | `0`                               | Stack offset in pixels.                                                 |
| `subComponents?` | `SubComponents` | `—`                               | Subcomponent configuration.                                             |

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

| Slot      | Payload | Description       |
| --------- | ------- | ----------------- |
| `default` | —       | Custom content.   |
| `icon`    | —       | Custom type icon. |

### Type definitions

#### `ToastPosition`

Toast placement.

```ts
'top' | 'bottom' | 'center';
```

#### `ToastType`

Toast type.

```ts
'info' | 'success' | 'warning' | 'danger';
```

#### `SubComponents`

Internal component configuration.

| Field    | Type             | Default | Description     |
| -------- | ---------------- | ------- | --------------- |
| `popup?` | `ToastPopupPart` | `—`     | Internal popup. |

#### `ToastPopupPart`

Internal popup configuration.

| Field     | Type                        | Default | Description   |
| --------- | --------------------------- | ------- | ------------- |
| `props?`  | `Partial<PopupProps>`       | `—`     | Popup props.  |
| `events?` | `EventHandlers<PopupEmits>` | `—`     | Popup events. |

### Functions

#### `showToast`

```ts
showToast(props?: Props)
```

| Parameter | Type    | Default | Description |
| --------- | ------- | ------- | ----------- |
| `props?`  | `Props` | `{}`    | —           |

**Returns**：`void`
