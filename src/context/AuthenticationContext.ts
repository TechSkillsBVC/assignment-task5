import { createContext } from 'react';
import { User } from '../types/User';

/**
 * Defines the structure of the authentication context.
 *
 * value: The current authenticated user.
 * setValue: Function used to update the user value or clear it
 *           by setting it to undefined.
 */
export type AuthenticationContextObject = {
    value: User;
    setValue: (newValue: User | undefined) => void;
};

/**
 * AuthenticationContext provides authentication information
 * and a function to update it to components throughout the application.
 *
 * Initial value: null.
 * Type: AuthenticationContextObject or null.
 *
 * Responsibility:
 * - Provides access to the current user.
 * - Allows the authentication state to be updated.
 */
export const AuthenticationContext = createContext<AuthenticationContextObject | null>(null);