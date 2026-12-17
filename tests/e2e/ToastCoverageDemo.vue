<script setup lang="ts">
import { ref } from 'vue';

import { UToast, type ToastExpose } from '@uilo/kit-toast';

const bottomOpen = ref(false);
const hoverOpen = ref(false);
const noPauseOpen = ref(false);
const watchOpen = ref(false);
const pointerOpen = ref(false);
const pauseOnHover = ref(true);
const bottomRef = ref<ToastExpose | null>(null);
const exposeInfo = ref('');

const readExpose = (): void => {
  const rootClass = bottomRef.value?.root?.className ?? 'none';
  const popupName = bottomRef.value?.subComponents.popup ? 'popup' : 'none';
  exposeInfo.value = `${rootClass}|${popupName}`;
};
const openBottom = (): void => {
  bottomOpen.value = true;
};
const openHover = (): void => {
  hoverOpen.value = true;
};
const openNoPause = (): void => {
  noPauseOpen.value = true;
};
const openWatch = (): void => {
  watchOpen.value = true;
  window.setTimeout(() => {
    pauseOnHover.value = false;
  }, 120);
};
const openPointer = (): void => {
  pointerOpen.value = true;
};
</script>

<template>
  <section id="toast-coverage" class="toast-coverage">
    <UToast
      ref="bottomRef"
      v-model:open="bottomOpen"
      position="bottom"
      :offset="12"
      :duration="0"
      closable
      message="底部定位提示"
    />
    <UToast
      v-model:open="hoverOpen"
      :duration="600"
      :pause-on-hover="true"
      message="悬停暂停提示"
    />
    <UToast
      v-model:open="noPauseOpen"
      :duration="500"
      :pause-on-hover="false"
      message="不暂停提示"
    />
    <UToast
      v-model:open="watchOpen"
      :duration="600"
      :pause-on-hover="pauseOnHover"
      message="切换暂停提示"
    />
    <UToast
      v-model:open="pointerOpen"
      :duration="10000"
      :pause-on-hover="true"
      message="触屏按压提示"
    />
    <button id="toast-read" type="button" @click="readExpose">读取实例</button>
    <button id="toast-open-bottom" type="button" @click="openBottom">打开底部提示</button>
    <button id="toast-open-hover" type="button" @click="openHover">打开悬停提示</button>
    <button id="toast-open-no-pause" type="button" @click="openNoPause">打开不暂停提示</button>
    <button id="toast-open-watch" type="button" @click="openWatch">打开切换暂停提示</button>
    <button id="toast-open-pointer" type="button" @click="openPointer">打开触屏按压提示</button>
    <span id="toast-expose">{{ exposeInfo }}</span>
    <span id="toast-pause-state">{{ pauseOnHover }}</span>
  </section>
</template>

<style scoped>
.toast-coverage {
  display: grid;
  gap: var(--uilo-space-2);
}
</style>
