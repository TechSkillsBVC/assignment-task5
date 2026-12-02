import React, { useState } from 'react';

import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

const { Navigator, Screen } = createStackNavigator();

import Login from '../pages/Login';
import EventsMap from '../pages/EventsMap';
import { AuthenticationContext, AuthenticationContextObject } from '../context/AuthenticationContext';
import { User } from '../types/User';

/**
 * Top-level navigation router and authentication provider for the application.
 *
 * Capability: Wraps the stack navigator (`Login` and `EventsMap` screens) in
 * `AuthenticationContext.Provider` and `NavigationContainer` with headers hidden and
 * a shared `#F2F3F5` card background. Note: `authenticatedUser` starts as `undefined`
 * in state while cast to `User` when constructing `authenticationContextObj`.
 *
 * Class/Module Responsibility: Functional navigation component (no classes in this file);
 * holds root authentication state (`authenticatedUser`) and registers screen routes.
 *
 * @returns {JSX.Element} Navigation container and authentication context provider for stack screens.
 */

export default function Routes() {
    const [authenticatedUser, setAuthenticatedUser] = useState<User>();

    const authenticationContextObj: AuthenticationContextObject = {
        value: authenticatedUser as User,
        setValue: setAuthenticatedUser,
    };

    return (
        <AuthenticationContext.Provider value={authenticationContextObj}>
            <NavigationContainer>
                <Navigator
                    screenOptions={{
                        headerShown: false,
                        cardStyle: { backgroundColor: '#F2F3F5' },
                    }}
                >
                    <Screen name="Login" component={Login} />

                    <Screen name="EventsMap" component={EventsMap} />
                </Navigator>
            </NavigationContainer>
        </AuthenticationContext.Provider>
    );
}
