import React, { useState } from 'react';

import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

const { Navigator, Screen } = createStackNavigator();

import Login from '../pages/Login';
import EventsMap from '../pages/EventsMap';
import { AuthenticationContext, AuthenticationContextObject } from '../context/AuthenticationContext';
import { User } from '../types/User';

/**
 * Routes component.
 *
 * Responsibilities:
 * - Manages the application's navigation structure.
 * - Stores the current authenticated user's information.
 * - Provides authentication state to screens through AuthenticationContext.
 * - Defines the Login and EventsMap navigation screens.
 *
 * Output:
 * Returns the navigation container and stack navigator wrapped
 * in the AuthenticationContext provider.
 */
export default function Routes() {
    // Stores the authenticated user's information in React state.
    const [authenticatedUser, setAuthenticatedUser] = useState<User>();

    /**
     * Authentication context object.
     *
     * value: The currently authenticated user.
     * setValue: Function used to update the authentication state.
     */
    const authenticationContextObj: AuthenticationContextObject = {
        value: authenticatedUser as User,
        setValue: setAuthenticatedUser,
    };

    return (
        // Makes authentication information available to child components.
        <AuthenticationContext.Provider value={authenticationContextObj}>
            <NavigationContainer>
                {/* Defines the application's stack navigation. */}
                <Navigator
                    screenOptions={{
                        // Hides navigation headers on all screens.
                        headerShown: false,
                        // Sets the background color for navigation screens.
                        cardStyle: { backgroundColor: '#F2F3F5' },
                    }}
                >
                    {/* Screen displayed for user login. */}
                    <Screen name="Login" component={Login} />

                    {/* Main screen displaying the events map. */}
                    <Screen name="EventsMap" component={EventsMap} />
                </Navigator>
            </NavigationContainer>
        </AuthenticationContext.Provider>
    );
}