import type {
  Props as UToastProps,
  Emits as UToastEmits,
  Slots as UToastSlots,
} from './UToast.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UToast?: UiloComponentDefault<UToastProps, UToastEmits, UToastSlots>;
  }
}
