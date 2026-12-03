/**
 * A registered user of the app, as returned by the API.
 */
export interface User {
    /** First and last name of the user. */
    name: {
        first: string;
        last: string;
    };
    /** Email address used to log in. */
    email: string;
    /** Unique identifier of the user. */
    id: string;
    /** Mobile phone number of the user. */
    mobile: string;
}
