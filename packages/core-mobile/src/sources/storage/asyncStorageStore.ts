import AsyncStorage from '@react-native-async-storage/async-storage';

export interface KeyValueStore {
  getString(key: string): Promise<string | null>;
  setString(key: string, value: string): Promise<void>;
  remove(key: string): Promise<void>;
  clear(): Promise<void>;
  getJson<T>(key: string): Promise<T | null>;
  setJson<T>(key: string, value: T): Promise<void>;
}

export interface CreateAsyncStorageStoreOptions {
  prefix?: string;
}

function withPrefix(prefix: string | undefined, key: string): string {
  return prefix ? `${prefix}:${key}` : key;
}

export function createAsyncStorageStore(
  options: CreateAsyncStorageStoreOptions = {},
): KeyValueStore {
  return {
    async getString(key: string): Promise<string | null> {
      return AsyncStorage.getItem(withPrefix(options.prefix, key));
    },
    async setString(key: string, value: string): Promise<void> {
      await AsyncStorage.setItem(withPrefix(options.prefix, key), value);
    },
    async remove(key: string): Promise<void> {
      await AsyncStorage.removeItem(withPrefix(options.prefix, key));
    },
    async clear(): Promise<void> {
      if (!options.prefix) {
        await AsyncStorage.clear();
        return;
      }

      const keys = await AsyncStorage.getAllKeys();
      const scopedKeys = keys.filter((key: string) =>
        key.startsWith(`${options.prefix}:`),
      );

      if (scopedKeys.length > 0) {
        await Promise.all(scopedKeys.map(key => AsyncStorage.removeItem(key)));
      }
    },
    async getJson<T>(key: string): Promise<T | null> {
      const value = await AsyncStorage.getItem(withPrefix(options.prefix, key));
      if (!value) {
        return null;
      }

      return JSON.parse(value) as T;
    },
    async setJson<T>(key: string, value: T): Promise<void> {
      await AsyncStorage.setItem(
        withPrefix(options.prefix, key),
        JSON.stringify(value),
      );
    },
  };
}
