/**
 * A user of the app, as returned by the API (the password is never included).
 */
export interface User {
    /** The user's first and last name. */
    name: {
        first: string;
        last: string;
    };
    /** Email address, used to log in. */
    email: string;
    /** Unique user id. Events use it in `organizerId` and `volunteersIds`. */
    id: string;
    /** Mobile phone number, e.g. "(910) 862-3167". */
    mobile: string;
}
