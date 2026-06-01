interface ImportMetaEnv {
  PUBLIC_GOOGLE_CLIENT_ID: string;
  PUBLIC_MIDTRANS_CLIENT_KEY: string;
  [key: `${"PUBLIC" | "PRIVATE"}_${string}`]: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
