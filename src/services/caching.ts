import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * gets data from the server first
 * uses saved data if it fails
 *
 * @param key the name of the saved data
 * @param request the request to get the data
 * @returns the data from the server or device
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
 * saves data on the device
 *
 * @param key the name used to save the data
 * @param value the data to save
 * @returns a promise for saving the data
 */
export const setInCache = (key: string, value: any) => {
    const jsonValue = JSON.stringify(value);
    return AsyncStorage.setItem(key, jsonValue);
};

/**
 * gets the saved data from the device
 *
 * @param key the name of the saved data
 * @returns the saved data
 * @throws an error if the data is not found
 */
export const getFromCache = async <T>(key: string): Promise<T> => {
    const json = await AsyncStorage.getItem(key);
    return await (json != null ? Promise.resolve(JSON.parse(json)) : Promise.reject(`Key "${key}" not in cache`));
};