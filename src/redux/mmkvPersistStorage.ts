import { Storage } from 'redux-persist';
import { storage } from '@storage/mmkv';

/** Adapts the synchronous MMKV API to the async Storage interface redux-persist expects. */
export const mmkvPersistStorage: Storage = {
  setItem: (key, value) => {
    storage.set(key, value);
    return Promise.resolve(true);
  },
  getItem: key => {
    const value = storage.getString(key);
    return Promise.resolve(value ?? null);
  },
  removeItem: key => {
    storage.remove(key);
    return Promise.resolve();
  },
};
