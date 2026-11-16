# UToast Toast

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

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

const open = ref(true);
</script>

<template>
  <UToast v-model:open="open" message="Saved" type="success" closable close-label="Close" />
</template>
```

## Examples

- `BasicDemo.en-US.vue`: Basic usage

## API

### Props

| Prop          | Type            | Default                   | Description                                                       |
| ------------- | --------------- | ------------------------- | ----------------------------------------------------------------- |
| `appendTo?`   | `OverlayTarget` | `—`                       | Mount target; defaults to the global overlay container.           |
| `inline?`     | `boolean`       | `false`                   | Render inline in the document flow for docs or embedded previews. |
| `open?`       | `boolean`       | `false`                   | Whether visible.                                                  |
| `message?`    | `string`        | `—`                       | Message.                                                          |
| `type?`       | `ToastType`     | `'info'`                  | Semantic type.                                                    |
| `duration?`   | `number`        | `3000`                    | Auto close delay in ms; 0 disables.                               |
| `closable?`   | `boolean`       | `false`                   | Whether closable.                                                 |
| `closeLabel?` | `string`        | `内置“关闭”（随 locale）` | Accessible close label.                                           |

### Events

| Event         | Payload           | Description                      |
| ------------- | ----------------- | -------------------------------- |
| `update:open` | `[open: boolean]` | Emitted when visibility changes. |
| `close`       | `[]`              | Emitted on close.                |

### Slots

| Slot      | Description     |
| --------- | --------------- |
| `default` | Custom content. |
