import { computed, shallowRef } from "vue";
import encoded from "virtual:operator";

import { decode } from "@/operator/codec";
import type { Operator } from "@/operator/operator";

// Shared by every page: once revealed, the details show on the imprint and in the privacy policy alike.
const revealed = shallowRef<Operator>();

export function useOperator() {
  function reveal() {
    revealed.value ??= decode<Operator>(encoded);
  }

  return { operator: computed(() => revealed.value), reveal };
}
