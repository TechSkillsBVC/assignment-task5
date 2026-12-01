import React from 'react';
import { ActionSheetProvider } from '@expo/react-native-action-sheet';

import {
    useFonts,
    Nunito_400Regular,
    Nunito_600SemiBold,
    Nunito_700Bold,
    Nunito_800ExtraBold,
} from '@expo-google-fonts/nunito';

import AppStack from './src/routes/AppStack';
import { StatusBar } from 'expo-status-bar';

/**
 * Main application component.
 *
 * Responsibilities:
 * - Loads the Nunito font styles used throughout the application.
 * - Displays the application only after the fonts are loaded.
 * - Provides the ActionSheet context to the application.
 * - Initializes the main navigation stack.
 *
 * Output:
 * Returns the application's main UI after the fonts have loaded.
 * Returns null while the fonts are loading.
 */
export default function App() {
    // Loads the different Nunito font weights.
    const [fontsLoaded] = useFonts({
        Nunito_400Regular,
        Nunito_600SemiBold,
        Nunito_700Bold,
        Nunito_800ExtraBold,
    });

    // Waits until all required fonts are loaded.
    if (!fontsLoaded) {
        return null;
    } else {
        return (
            <>
                {/* Configures the application's status bar. */}
                <StatusBar animated translucent style="dark" />

                {/* Provides ActionSheet functionality to child components. */}
                <ActionSheetProvider>
                    {/* Loads the application's navigation structure. */}
                    <AppStack />
                </ActionSheetProvider>
            </>
        );
    }
}