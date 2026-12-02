import Constants from 'expo-constants';
import jwtDecode, { JwtPayload } from 'jwt-decode';
import { Platform } from 'react-native';
import { LatLng } from 'react-native-maps';

/**
 * Converts a byte count into a human-readable size string with binary (`1024`) units.
 *
 * Capability: Formats numeric byte sizes into `Bytes`, `KB`, `MB`, `GB`, `TB`, `PB`, `EB`, `ZB`, or `YB`.
 * Class/Module Responsibility: Utility helper module (uses exported helper functions rather than a custom class);
 * provides reusable formatting, validation, date, config, map link, and token helpers.
 *
 * @param {number} bytes - Raw size in bytes.
 * @param {number} [decimals=2] - Number of decimal places to keep (negative values are clamped to `0`).
 * @returns {string} Formatted size string (or `'0 Bytes'` when `bytes` is falsy/zero).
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
 * Formats a date into a 12-hour clock string with `am` or `pm` suffix.
 *
 * Capability: Converts `date` to a `Date` instance, pads single-digit minutes with a leading zero,
 * and appends `'am'` or `'pm'`. Note: `newHours` uses `hours % 12 ? hours : 12` rather than `hours % 12 || 12`,
 * so hours 13–23 keep their 24-hour number before `'pm'`.
 *
 * @param {Date} date - Date value or date-compatible input to format.
 * @returns {string} Formatted time string (for example, `'9:05 am'`).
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
 * Adds a specified number of hours to a date and returns a new `Date` instance.
 *
 * Capability: Multiplies `hoursToAdd` by milliseconds per hour and shifts the timestamp forward or backward.
 *
 * @param {Date} dateTime - Base date or date-compatible input.
 * @param {number} hoursToAdd - Number of hours to add (negative values subtract hours).
 * @returns {Date} New `Date` object reflecting the adjusted timestamp.
 */

export const addHours = (dateTime: Date, hoursToAdd: number) => {
    const milisecondsToAdd = hoursToAdd * 60 * 60 * 1000;
    const newDate = new Date(dateTime);
    return new Date(newDate.setTime(newDate.getTime() + milisecondsToAdd));
};

/**
 * Returns a new `Date` combining the calendar date of `existingDate` with the hours and minutes of `newTime`.
 *
 * Capability: Sets hours and minutes from `newTime` onto a copy of `existingDate` and resets seconds and
 * milliseconds to `0`.
 *
 * @param {Date} existingDate - Source date providing the year, month, and day.
 * @param {Date} newTime - Source date providing the target hours and minutes.
 * @returns {Date} Updated `Date` object with the new time of day.
 */

export const updateDateWithNewTime = (existingDate: Date, newTime: Date): Date => {
    const newDate = new Date(new Date(existingDate).setHours(newTime.getHours(), newTime.getMinutes(), 0, 0));
    return newDate;
};

/**
 * Trims surrounding whitespace and converts an email string to lowercase.
 *
 * Capability: Normalizes email casing and leading/trailing spaces.
 *
 * @param {string} email - Raw email string to sanitize.
 * @returns {string} Trimmed, lowercase email string.
 */

export const sanitizeEmail = (email: string): string => {
    return email.trim().toLowerCase();
};

/**
 * Validates whether an email string matches the utility's regular expression after trimming and lowercasing.
 *
 * Capability: Checks for a non-empty string and tests `email.trim().toLowerCase()` against the email pattern.
 *
 * @param {string} email - Email string to validate.
 * @returns {boolean} `true` if the sanitized email matches the pattern, otherwise `false`.
 */

export const validateEmail = (email: string): boolean => {
    if (!email) return false;
    const regex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{3})+$/;
    const sanitizedEmail = email.trim().toLowerCase();
    const result = sanitizedEmail.match(regex);
    return !!result?.[0];
};

/**
 * Converts a named date property on each item of an array into a `Date` instance.
 *
 * Capability: Maps over `array` and assigns `new Date(x[fieldName])` to `x[fieldName]`. Note: Mutates
 * each element's `fieldName` property in place while returning the mapped array.
 *
 * @param {[]} array - Array of objects containing the target date field.
 * @param {string} fieldName - Property name whose value should be parsed into a `Date`.
 * @returns {any[]} Array of items with the specified field converted to `Date`.
 */

export const parseDateFieldFromJSONResponse = (array: [], fieldName: string): any[] => {
    return array.map((x: any) => {
        x[fieldName] = new Date(x[fieldName]);
        return x;
    });
};

/**
 * Converts a string into a numeric value using `Number(text)`.
 *
 * Capability: Coerces text input into a JavaScript `number` (or `NaN` if not numeric).
 *
 * @param {string} text - String representation of a number.
 * @returns {number} Converted numeric value.
 */

export const castToNumber = (text: string) => {
    return Number(text);
};

/**
 * Reads an extra configuration value from `Constants.expoConfig?.extra` by key name.
 *
 * Capability: Looks up `variableName` in `Constants.expoConfig?.extra`, logs a warning if missing
 * or an error occurs, and returns the value or `undefined`.
 *
 * @param {string} variableName - Key name under `Constants.expoConfig.extra`.
 * @returns {any} Configured value if found, or `undefined` if missing or on error.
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
 * Builds a platform-specific external maps URL for a given latitude/longitude coordinate.
 *
 * Capability: Returns an Apple/iOS `maps:` query URL on iOS (`Platform.OS === 'ios'`) and a `geo:` URI
 * on other platforms (such as Android) using `'Custom Label'`.
 *
 * @param {LatLng} coordinates - Latitude and longitude coordinates for the map pin.
 * @returns {string} Platform-formatted maps deep-link URL string.
 */

export const getMapsUrl = (coordinates: LatLng): string => {
    const { latitude, longitude } = coordinates;
    const latLng = `${latitude},${longitude}`;
    const label = 'Custom Label';
    return Platform.OS === 'ios' ? `maps:0,0?q=${label}@${latLng}` : `geo:0,0?q=${latLng}(${label})`;
};

/**
 * Checks whether a JWT token's `exp` claim is in the past compared to the current timestamp.
 *
 * Capability: Decodes `token` with `jwtDecode`, converts `decodedToken.exp` from seconds to milliseconds,
 * and compares it against `Date.now()`.
 *
 * @param {string} token - Encoded JWT string to inspect.
 * @returns {boolean} `true` if the token expiration timestamp is earlier than `Date.now()`, otherwise `false`.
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
