import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Resolves a request using a network-first strategy.
 *
 * Waits for the request and caches its result under the given key. If the request
 * fails, falls back to the value previously cached under that key.
 *
 * @param key - The cache key the result is stored under.
 * @param request - The network request to resolve.
 * @returns A promise resolving to the request's result, or to the cached value if the request fails.
 */
export const getFromNetworkFirst = async <T>(key: string, request: Promise<T>): Promise<T> => {
    try {
        const response = await request;
        setInCache(key, response);
        return response;
    } catch (e) {
        return getFromCache<T>(key);
    }
};

/**
 * Stores a value in the device's local storage.
 *
 * @param key - The key to store the value under.
 * @param value - The value to store. It is serialized to JSON.
 * @returns A promise that resolves once the value is stored.
 */
export const setInCache = (key: string, value: any) => {
    const jsonValue = JSON.stringify(value);
    return AsyncStorage.setItem(key, jsonValue);
};

/**
 * Reads a value from the device's local storage.
 *
 * @param key - The key the value is stored under.
 * @returns A promise resolving to the parsed value. Rejects if the key is not in the cache.
 */
export const getFromCache = async <T>(key: string): Promise<T> => {
    const json = await AsyncStorage.getItem(key);
    return await (json != null ? Promise.resolve(JSON.parse(json)) : Promise.reject(`Key "${key}" not in cache`));
};
