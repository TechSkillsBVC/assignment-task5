import { createContext } from 'react';
import { User } from '../types/User';

/**
 * Value shared through the {@link AuthenticationContext}.
 */
export type AuthenticationContextObject = {
    /** The currently authenticated user. */
    value: User;
    /** Updates the authenticated user. Pass `undefined` to log the user out. */
    setValue: (newValue: User | undefined) => void;
};

/**
 * React context that makes the authenticated user available to every screen.
 * Its value is provided by the app's navigation stack.
 */
export const AuthenticationContext = createContext<AuthenticationContextObject | null>(null);
