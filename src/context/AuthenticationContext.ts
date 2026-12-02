import { createContext } from 'react';
import { User } from '../types/User';

/**
 * Shape of the authentication context value shared across the component tree.
 *
 * Capability: Exposes the current authenticated user state (`value`) and an updater
 * function (`setValue`) to set or clear the user session. Note: `setValue` accepts
 * `User | undefined`, while `value` is typed as `User`.
 *
 * Class/Module Responsibility: Context type definition (no classes or functions in this file);
 * standardizes authentication state access across screens and components.
 *
 * @typedef {Object} AuthenticationContextObject
 * @property {User} value - Current user data object.
 * @property {(newValue: User | undefined) => void} setValue - Function input: `newValue` (`User | undefined`); output: `void` state update.
 */

export type AuthenticationContextObject = {
    value: User;
    setValue: (newValue: User | undefined) => void;
};

/**
 * React context providing access to the current user and authentication state setter.
 *
 * Capability: Allows descendant components to read the active user and update authentication
 * state without prop drilling; defaults to `null` outside a matching provider.
 *
 * @type {React.Context<AuthenticationContextObject | null>}
 */

export const AuthenticationContext = createContext<AuthenticationContextObject | null>(null);
