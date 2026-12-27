/// <reference types="vite/client" />
interface ImportMetaEnv {
  /** Base address of the Scholar API, e.g. https://api.tanzhotelms.com. Defaults to http://localhost:3000. */
  readonly VITE_API_URL?: string;
  /** Domain schools open the app on (<slug>.<domain>). Defaults to this panel's own domain. */
  readonly VITE_TENANT_DOMAIN?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
