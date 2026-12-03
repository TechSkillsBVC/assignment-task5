import AsyncStorage from '@react-native-async-storage/async-storage';

// Helpers to save and read data on the device with AsyncStorage.
// Values are stored as JSON strings, so any JSON-serializable value can be cached.

/**
 * Gets data from the network and cache the request. If it fails, it falls back to the cache.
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
 * Saves a value in the cache, replacing any value already saved under the same key.
 */
export const setInCache = (key: string, value: any) => {
    const jsonValue = JSON.stringify(value);
    return AsyncStorage.setItem(key, jsonValue);
};

/**
 * Reads a value from the cache.
 */
export const getFromCache = async <T>(key: string): Promise<T> => {
    const json = await AsyncStorage.getItem(key);
    return await (json != null ? Promise.resolve(JSON.parse(json)) : Promise.reject(`Key "${key}" not in cache`));
};
