import { ensureCoreRuntime } from '../core/runtime';

export const localStorage = {
  async get<T = string>(key: string): Promise<T | null> {
    const value = await ensureCoreRuntime().store.getString(key);
    if (value === null) {
      return null;
    }

    try {
      return JSON.parse(value) as T;
    } catch {
      return value as T;
    }
  },
  async add<T>(key: string, value: T): Promise<void> {
    if (typeof value === 'string') {
      await ensureCoreRuntime().store.setString(key, value);
      return;
    }

    await ensureCoreRuntime().store.setJson(key, value);
  },
  async update<T>(key: string, value: T): Promise<void> {
    if (typeof value === 'string') {
      await ensureCoreRuntime().store.setString(key, value);
      return;
    }

    await ensureCoreRuntime().store.setJson(key, value);
  },
  async remove(key: string): Promise<void> {
    await ensureCoreRuntime().store.remove(key);
  },
};
