# UToast Toast

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Briefly shows the result of an action.

- Category：Feedback
- Since：0.1.0
- Docs：[toast](../../../docs/en/components/toast.md)

## Install

```bash
pnpm add @uilo/kit-toast
```

Import styles：

```ts
import '@uilo/kit-toast/style.css';
```

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UToast } from '@uilo/kit-toast';

const open = ref(true);
</script>

<template>
  <UToast v-model:open="open" message="Saved" type="success" closable close-label="Close" />
</template>
```

## API

### Props

| Prop          | Type            | Default  | Description                                             |
| ------------- | --------------- | -------- | ------------------------------------------------------- |
| `appendTo?`   | `OverlayTarget` | `—`      | Mount target; defaults to the global overlay container. |
| `open?`       | `boolean`       | `false`  | Whether visible.                                        |
| `message?`    | `string`        | `—`      | Message.                                                |
| `type?`       | `ToastType`     | `'info'` | Semantic type.                                          |
| `duration?`   | `number`        | `3000`   | Auto close delay in ms; 0 disables.                     |
| `closable?`   | `boolean`       | `false`  | Whether closable.                                       |
| `closeLabel?` | `string`        | `—`      | Accessible close label.                                 |

### Events

| Event         | Payload           | Description                      |
| ------------- | ----------------- | -------------------------------- |
| `update:open` | `[open: boolean]` | Emitted when visibility changes. |
| `close`       | `[]`              | Emitted on close.                |

### Slots

| Slot      | Description     |
| --------- | --------------- |
| `default` | Custom content. |

## Examples

- `BasicDemo.en-US.vue`: Basic usage
