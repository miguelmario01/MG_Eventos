/// <reference types="vite/client" />

export {};

declare global {
  interface ImportMetaEnv {
    readonly [key: string]: string | boolean | undefined;
    readonly DEV: boolean;
    readonly PROD: boolean;
    readonly MODE: string;
    readonly SSR: boolean;
  }

  interface ImportMeta {
    readonly env: ImportMetaEnv;
  }
}
