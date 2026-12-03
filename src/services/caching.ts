import AsyncStorage from '@react-native-async-storage/async-storage';

// Uses fresh network data when possible and falls back to the saved copy when
// the request fails, which lets supported screens keep working offline.
export const getFromNetworkFirst = async <T>(key: string, request: Promise<T>): Promise<T> => {
    try {
        const response = await request;
        setInCache(key, response);
        return response;
    } catch (e) {
        return getFromCache<T>(key);
    }
};

// AsyncStorage only saves strings, so values are converted to JSON first.
export const setInCache = (key: string, value: any) => {
    const jsonValue = JSON.stringify(value);
    return AsyncStorage.setItem(key, jsonValue);
};

// Reads and parses a saved value. Rejecting a missing key lets the caller
// decide whether it should use a fallback or show an error.
export const getFromCache = async <T>(key: string): Promise<T> => {
    const json = await AsyncStorage.getItem(key);
    return await (json != null ? Promise.resolve(JSON.parse(json)) : Promise.reject(`Key "${key}" not in cache`));
};
