import { createContext } from 'react';
import { User } from '../types/User';

/**
 * Shape of the data shared through AuthenticationContext.
 */
export type AuthenticationContextObject = {
    /** The logged-in user. Undefined when nobody is logged in. */
    value: User;
    /** Sets the logged-in user. Pass undefined to log the user out. */
    setValue: (newValue: User | undefined) => void;
};

/**
 * React context that shares the logged-in user with every screen.
 */
export const AuthenticationContext = createContext<AuthenticationContextObject | null>(null);
