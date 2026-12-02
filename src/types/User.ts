/**
 * Data model representing an application user profile.
 *
 * Capability: Defines the standard structure for user identity, contact details,
 * and nested first/last name fields used across authentication, context, and caching.
 *
 * Class/Module Responsibility: TypeScript interface definition module (no classes or functions
 * in this file); enforces consistent user object typing across the application.
 *
 * @interface User
 * @property {{ first: string; last: string }} name - User's given and family name.
 * @property {string} email - User's email address.
 * @property {string} id - Unique identifier for the user.
 * @property {string} mobile - User's mobile phone number.
 */

export interface User {
    name: {
        first: string;
        last: string;
    };
    email: string;
    id: string;
    mobile: string;
}
