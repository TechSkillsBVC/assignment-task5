import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Fetches fresh data from a network promise first, caching the result on success or falling back to cached data on error.
 *
 * Capability: Awaits `request`, stores the resolved value under `key` via `setInCache`, and returns it;
 * if `request` rejects, falls back to `getFromCache<T>(key)`. Note: Any failure inside `setInCache` is
 * not caught inside the `try` block, and if `request` fails when no cached value exists for `key`,
 * the returned promise rejects.
 *
 * Class/Module Responsibility: Caching helper module (uses exported functions rather than a custom class);
 * provides network-first data retrieval with `AsyncStorage` fallback.
 *
 * @template T - Type of the data returned by the request and stored in cache.
 * @param {string} key - Cache key identifier used to store and retrieve the value.
 * @param {Promise<T>} request - Network promise that resolves to data of type `T`.
 * @returns {Promise<T>} Resolves with fresh data from `request`, or cached data of type `T` if `request` fails.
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
 * Serializes a value to JSON and saves it in `AsyncStorage` under the given key.
 *
 * Capability: Converts `value` with `JSON.stringify` and writes it to local device storage via `AsyncStorage.setItem`.
 *
 * @param {string} key - Storage key under which the serialized value is saved.
 * @param {any} value - Data value to serialize as JSON and store.
 * @returns {Promise<void>} Resolves when `AsyncStorage.setItem` completes or rejects on storage error.
 */

export const setInCache = (key: string, value: any) => {
    const jsonValue = JSON.stringify(value);
    return AsyncStorage.setItem(key, jsonValue);
};

/**
 * Retrieves and parses a JSON value stored in `AsyncStorage` for the specified key.
 *
 * Capability: Reads the raw string for `key` from `AsyncStorage`, parses it with `JSON.parse`, or
 * rejects with a missing-key message if no value exists.
 *
 * @template T - Expected type of the parsed cached value.
 * @param {string} key - Cache key to look up in `AsyncStorage`.
 * @returns {Promise<T>} Resolves with the parsed cached value of type `T`, or rejects if the key is missing or invalid JSON.
 */

export const getFromCache = async <T>(key: string): Promise<T> => {
    const json = await AsyncStorage.getItem(key);
    return await (json != null ? Promise.resolve(JSON.parse(json)) : Promise.reject(`Key "${key}" not in cache`));
};
