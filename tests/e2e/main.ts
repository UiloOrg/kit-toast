import { createApp } from 'vue';

import BasicDemo from '../../examples/BasicDemo.vue';

import ToastCoverageDemo from './ToastCoverageDemo.vue';

createApp(
  new URLSearchParams(window.location.search).has('coverage') ? ToastCoverageDemo : BasicDemo,
).mount('#app');
