/// <reference types="vite/client" />
/// <reference types="unplugin-icons/types/vue" />

declare module "virtual:operator" {
  const encoded: import("@/operator/codec").Encoded;
  export default encoded;
}
