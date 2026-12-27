/// <reference types="vite/client" />
interface ImportMetaEnv {
  /** Base address of the Scholar API, e.g. https://api.scholarmanagement.app. Defaults to http://localhost:3000. */
  readonly VITE_API_URL?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
