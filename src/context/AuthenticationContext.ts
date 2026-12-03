import { createContext } from 'react';
import { User } from '../types/User';

export type AuthenticationContextObject = {
    value: User;
    setValue: (newValue: User | undefined) => void;
};

// Makes the signed-in user available to screens without passing it through
// every navigation route.
export const AuthenticationContext = createContext<AuthenticationContextObject | null>(null);
