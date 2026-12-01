/**
 * Represents a user in the Volunteam application.
 *
 * Defines the structure of user information used throughout the app,
 * including the user's name, email, unique ID, and mobile number.
 */
export interface User {
    /** The user's first and last name. */
    name: {
        /** The user's first name. */
        first: string;

        /** The user's last name. */
        last: string;
    };

    /** The user's email address. */
    email: string;

    /** The user's unique identifier. */
    id: string;

    /** The user's mobile phone number. */
    mobile: string;
}