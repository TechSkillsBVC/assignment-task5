import Constants from 'expo-constants';
import jwtDecode, { JwtPayload } from 'jwt-decode';
import { Platform } from 'react-native';
import { LatLng } from 'react-native-maps';

/**
 * Converts a file size in bytes into a readable format.
 *
 * @param bytes - File size in bytes.
 * @param decimals - Number of decimal places (default is 2).
 * @returns Formatted file size string, such as KB or MB.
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
 * Converts a Date object into a 12-hour time format.
 *
 * @param date - Date object containing the time to format.
 * @returns Formatted time string, such as "2:30 pm".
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
 * Adds a specified number of hours to a date and time.
 *
 * @param dateTime - Original date and time.
 * @param hoursToAdd - Number of hours to add.
 * @returns A new Date object with the added hours.
 */
export const addHours = (dateTime: Date, hoursToAdd: number) => {
    const milisecondsToAdd = hoursToAdd * 60 * 60 * 1000;
    const newDate = new Date(dateTime);
    return new Date(newDate.setTime(newDate.getTime() + milisecondsToAdd));
};

/**
 * Updates the time of an existing date using the time from another Date object.
 *
 * @param existingDate - Original date whose date portion is preserved.
 * @param newTime - Date object providing the new hours and minutes.
 * @returns A new Date object with the updated time.
 */
export const updateDateWithNewTime = (existingDate: Date, newTime: Date): Date => {
    const newDate = new Date(new Date(existingDate).setHours(newTime.getHours(), newTime.getMinutes(), 0, 0));
    return newDate;
};

/**
 * Normalizes an email address by trimming whitespace and converting it to lowercase.
 *
 * @param email - Email address to sanitize.
 * @returns Sanitized email address.
 */
export const sanitizeEmail = (email: string): string => {
    return email.trim().toLowerCase();
};

/**
 * Validates the format of an email address.
 *
 * @param email - Email address to validate.
 * @returns True if the email matches the expected format; otherwise, false.
 */
export const validateEmail = (email: string): boolean => {
    if (!email) return false;
    const regex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{3})+$/;
    const sanitizedEmail = email.trim().toLowerCase();
    const result = sanitizedEmail.match(regex);
    return !!result?.[0];
};

/**
 * Converts a specified field in an array of objects into Date objects.
 *
 * @param array - Array of objects containing the date field.
 * @param fieldName - Name of the field to convert.
 * @returns Array with the specified field converted to Date objects.
 */
export const parseDateFieldFromJSONResponse = (array: [], fieldName: string): any[] => {
    return array.map((x: any) => {
        x[fieldName] = new Date(x[fieldName]);
        return x;
    });
};

/**
 * Converts a text value into a number.
 *
 * @param text - Text value to convert.
 * @returns Numeric value.
 */
export const castToNumber = (text: string) => {
    return Number(text);
};

/**
 * Retrieves an environment variable from the Expo configuration.
 *
 * @param variableName - Name of the environment variable to retrieve.
 * @returns The variable value if found; otherwise, undefined.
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
 * Creates a maps URL using latitude and longitude coordinates.
 *
 * @param coordinates - Latitude and longitude of the location.
 * @returns Maps URL appropriate for the current platform (iOS or Android).
 */
export const getMapsUrl = (coordinates: LatLng): string => {
    const { latitude, longitude } = coordinates;
    const latLng = `${latitude},${longitude}`;
    const label = 'Custom Label';
    return Platform.OS === 'ios' ? `maps:0,0?q=${label}@${latLng}` : `geo:0,0?q=${latLng}(${label})`;
};

/**
 * Checks whether a JWT authentication token has expired.
 *
 * @param token - JSON Web Token to check.
 * @returns True if the token has expired; otherwise, false.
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