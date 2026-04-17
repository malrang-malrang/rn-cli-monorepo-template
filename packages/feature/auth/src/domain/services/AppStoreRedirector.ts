export interface AppStoreRedirectOptions {
  androidUrl?: string;
  fallbackUrl?: string;
  iosUrl?: string;
}

export interface AppStoreRedirector {
  openStore(options: AppStoreRedirectOptions): Promise<boolean>;
}
