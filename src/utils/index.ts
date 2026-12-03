import Constants from 'expo-constants';
import jwtDecode, { JwtPayload } from 'jwt-decode';
import { Platform } from 'react-native';
import { LatLng } from 'react-native-maps';

/**
 * Formats a number of bytes as a human-readable size.
 *
 * @param bytes - The number of bytes.
 * @param decimals - The maximum number of decimal places. Defaults to `2`.
 * @returns The formatted size, e.g. `"1.5 MB"`.
 */
export const formatBytes = (bytes: number, decimals = 2): string => {
    if (!+bytes) return '0 Bytes';

    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];

    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
};

/**
 * Formats the time of a date in 12-hour format.
 *
 * @param date - The date to format.
 * @returns The formatted time, e.g. `"9:05 pm"`.
 */
export const formatAMPM = (date: Date): string => {
    const dateObj = new Date(date);
    const hours = dateObj.getHours();
    const minutes = dateObj.getMinutes();
    const ampm = hours >= 12 ? 'pm' : 'am';
    const newHours = hours % 12 ? hours : 12; // the hour '0' should be '12'
    const newMinutes = minutes < 10 ? '0' + minutes : minutes;
    var strTime = newHours + ':' + newMinutes + ' ' + ampm;
    return strTime;
};

/**
 * Adds a number of hours to a date.
 *
 * @param dateTime - The original date. It is not modified.
 * @param hoursToAdd - The number of hours to add. Use a negative number to subtract.
 * @returns A new date, shifted by the given number of hours.
 */
export const addHours = (dateTime: Date, hoursToAdd: number) => {
    const milisecondsToAdd = hoursToAdd * 60 * 60 * 1000;
    const newDate = new Date(dateTime);
    return new Date(newDate.setTime(newDate.getTime() + milisecondsToAdd));
};

/**
 * Combines the day of one date with the time of another.
 *
 * @param existingDate - The date that provides the day.
 * @param newTime - The date that provides the hours and minutes.
 * @returns A new date with the day of `existingDate` and the time of `newTime` (seconds set to zero).
 */
export const updateDateWithNewTime = (existingDate: Date, newTime: Date): Date => {
    const newDate = new Date(new Date(existingDate).setHours(newTime.getHours(), newTime.getMinutes(), 0, 0));
    return newDate;
};

/**
 * Normalizes an email address by trimming whitespace and converting it to lowercase.
 *
 * @param email - The email address to normalize.
 * @returns The normalized email address.
 */
export const sanitizeEmail = (email: string): string => {
    return email.trim().toLowerCase();
};

/**
 * Checks whether a string is a valid email address.
 *
 * @param email - The email address to validate.
 * @returns `true` if the email address is valid, otherwise `false`.
 */
export const validateEmail = (email: string): boolean => {
    if (!email) return false;
    const regex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{3})+$/;
    const sanitizedEmail = email.trim().toLowerCase();
    const result = sanitizedEmail.match(regex);
    return !!result?.[0];
};

/**
 * Converts a date field of every item of an API response from a string to a `Date`.
 *
 * @param array - The items returned by the API. They are modified in place.
 * @param fieldName - The name of the date field to convert.
 * @returns The same items, with the given field converted to `Date`.
 */
export const parseDateFieldFromJSONResponse = (array: [], fieldName: string): any[] => {
    return array.map((x: any) => {
        x[fieldName] = new Date(x[fieldName]);
        return x;
    });
};

/**
 * Converts a text value, such as a text input's value, to a number.
 *
 * @param text - The text to convert.
 * @returns The number, or `NaN` if the text is not numeric.
 */
export const castToNumber = (text: string) => {
    return Number(text);
};

/**
 * Reads an environment variable exposed through the `extra` field of the Expo config.
 *
 * @param variableName - The name of the variable, e.g. `IMGBB_API_KEY`.
 * @returns The variable's value, or `undefined` (with a warning) if it is not set.
 */
export const getEnvironentVariable = (variableName: string) => {
    try {
        const value = Constants.expoConfig?.extra?.[variableName];
        if (value != null) {
            return value;
        } else {
            throw new Error(`${variableName} not found.`);
        }
    } catch (e) {
        console.warn(e);
    }
};

/**
 * Builds a URL that opens the device's native maps app at the given coordinates.
 *
 * @param coordinates - The location to show.
 * @returns A `maps:` URL on iOS, or a `geo:` URL on Android.
 */
export const getMapsUrl = (coordinates: LatLng): string => {
    const { latitude, longitude } = coordinates;
    const latLng = `${latitude},${longitude}`;
    const label = 'Custom Label';
    return Platform.OS === 'ios' ? `maps:0,0?q=${label}@${latLng}` : `geo:0,0?q=${latLng}(${label})`;
};

/**
 * Checks whether a JWT access token has expired.
 *
 * @param token - The encoded JWT.
 * @returns `true` if the token's expiration time is in the past, otherwise `false`.
 */
export const isTokenExpired = (token: string) => {
    const decodedToken = jwtDecode(token) as JwtPayload;
    const currentDate = Date.now();
    if ((decodedToken.exp as number) * 1000 < currentDate) {
        return true;
    } else {
        return false;
    }
};
