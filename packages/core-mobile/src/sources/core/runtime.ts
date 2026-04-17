import type { AxiosInstance } from 'axios';

import type { KeyValueStore } from '../storage/asyncStorageStore';

export interface CoreRuntime {
  client: AxiosInstance;
  store: KeyValueStore;
}

let runtime: CoreRuntime | null = null;

export function setCoreRuntime(nextRuntime: CoreRuntime): void {
  runtime = nextRuntime;
}

export function ensureCoreRuntime(): CoreRuntime {
  if (!runtime) {
    throw new Error(
      'appCore is not initialized. Call appCore.init({ baseURL }) before using appApi.',
    );
  }

  return runtime;
}
