import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Retrieves data from the network first and stores the response in cache.
 *
 * If the network request fails, it attempts to retrieve the data from
 * the local cache instead.
 *
 * @param key - Key used to store or retrieve data from the cache.
 * @param request - Promise representing the network request.
 * @returns A Promise containing the requested data.
 */
export const getFromNetworkFirst = async <T>(key: string, request: Promise<T>): Promise<T> => {
    try {
        // Attempts to retrieve fresh data from the network.
        const response = await request;

        // Stores the successful network response in the local cache.
        setInCache(key, response);

        // Returns the network response.
        return response;
    } catch (e) {
        // If the network request fails, retrieves the data from the cache.
        return getFromCache<T>(key);
    }
};

/**
 * Stores data in the local cache.
 *
 * @param key - Key used to identify the stored data.
 * @param value - Data to be stored.
 * @returns A Promise that completes when the data is saved.
 *
 * Converts the data to JSON before storing it in AsyncStorage,
 * because AsyncStorage stores string values.
 */
export const setInCache = (key: string, value: any) => {
    // Converts the value into a JSON string.
    const jsonValue = JSON.stringify(value);

    // Saves the JSON string using the specified key.
    return AsyncStorage.setItem(key, jsonValue);
};

/**
 * Retrieves data from the local cache.
 *
 * @param key - Key used to locate the stored data.
 * @returns A Promise containing the parsed cached data.
 *
 * If the key does not exist in the cache, the Promise is rejected.
 */
export const getFromCache = async <T>(key: string): Promise<T> => {
    // Retrieves the stored JSON string.
    const json = await AsyncStorage.getItem(key);

    // Parses and returns the stored data, or rejects if the key is missing.
    return await (json != null ? Promise.resolve(JSON.parse(json)) : Promise.reject(`Key "${key}" not in cache`));
};