import { ExpoConfig, ConfigContext } from 'expo/config';

/**
 * Expo application configuration.
 *
 * Responsibilities:
 * - Defines the application's name, slug, version, and display settings.
 * - Configures platform-specific settings for iOS and Web.
 * - Defines permissions for image and camera access.
 * - Provides additional configuration values, including the ImgBB API key.
 *
 * @param config - Existing Expo configuration.
 * @returns Updated Expo configuration object.
 */
export default ({ config }: ConfigContext): ExpoConfig => ({
    ...config,

    // Basic application information.
    name: 'volunteam',
    slug: 'volunteam',
    version: '1.0.0',

    // Defines the application's screen orientation.
    orientation: 'portrait',

    // Application icon.
    icon: './assets/icon.png',

    // Splash screen configuration displayed when the app starts.
    splash: {
        image: './assets/splash.png',
        resizeMode: 'cover',
        backgroundColor: '#031A62',
    },

    // Configures how the app handles updates.
    updates: {
        fallbackToCacheTimeout: 0,
    },

    // Includes assets in the application bundle.
    assetBundlePatterns: ['**/*'],

    // iOS-specific configuration.
    ios: {
        supportsTablet: true,
    },

    // Web-specific configuration.
    web: {
        favicon: './assets/favicon.png',
    },

    // Configures plugins and permissions required by the application.
    plugins: [
        [
            'expo-image-picker',
            {
                // Permission message shown when accessing the photo library.
                photosPermission: 'The app accesses your photos to let you add them to events.',

                // Permission message shown when accessing the camera.
                cameraPermission: 'The app accesses your camera to let you add pictures to events.',
            },
        ],
    ],

    // Additional configuration values accessible within the application.
    extra: {
        // EAS project configuration.
        eas: {
            projectId: '954f3b8e-1155-4f8f-8601-a2b3126da39e',
        },

        // ImgBB API key used for uploading images.
        IMGBB_API_KEY: process.env.IMGBB_API_KEY,
    },
});