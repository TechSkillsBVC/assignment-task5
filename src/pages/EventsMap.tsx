import { Feather } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StackScreenProps } from '@react-navigation/stack';
import React, { useContext, useRef } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { RectButton } from 'react-native-gesture-handler';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import customMapStyle from '../../map-style.json';
import * as MapSettings from '../constants/MapSettings';
import { AuthenticationContext } from '../context/AuthenticationContext';
import mapMarkerImg from '../images/map-marker.png';

/**
 * Map screen displaying event markers, a create-event action button, and a logout button.
 *
 * Capability: Renders a full-screen Google `MapView` with custom styling, fits the viewport
 * to sample event coordinates on layout, displays custom marker icons for each event, provides
 * placeholder handlers for creating/viewing events, and clears stored auth data on logout.
 *
 * Class/Module Responsibility: Functional React Navigation screen component (no classes in this file);
 * coordinates map camera framing, marker tap targets, and session logout state.
 *
 * @param {StackScreenProps<any>} props - React Navigation stack screen props providing `navigation` and route data.
 * @returns {JSX.Element} Full-screen map view with event markers, bottom action bar, and logout button.
 */

export default function EventsMap(props: StackScreenProps<any>) {
    const { navigation } = props;
    const authenticationContext = useContext(AuthenticationContext);
    const mapViewRef = useRef<MapView>(null);

    /**
     * Placeholder handler intended to navigate to the create-event flow when the `+` button is pressed.
     *
     * Capability: Currently a no-op stub with no parameters or return value.
     *
     * @returns {void} Nothing (`undefined`).
     */

    const handleNavigateToCreateEvent = () => {};

    /**
     * Placeholder handler intended to open event details when a map marker is tapped.
     *
     * Capability: Currently a no-op stub with no parameters or return value.
     *
     * @returns {void} Nothing (`undefined`).
     */

    const handleNavigateToEventDetails = () => {};

    /**
     * Logs out the current user by clearing stored session keys, resetting auth context, and navigating to `Login`.
     *
     * Capability: Removes `userInfo` and `accessToken` from `AsyncStorage`, sets `AuthenticationContext`
     * value to `undefined`, and navigates to the `'Login'` screen. Note: The inner `.then(...)` callback
     * runs asynchronously after `AsyncStorage.multiRemove` resolves, and errors are not caught here.
     *
     * @returns {Promise<void>} Resolves once the logout cleanup and navigation callback complete.
     */

    const handleLogout = async () => {
        AsyncStorage.multiRemove(['userInfo', 'accessToken']).then(() => {
            authenticationContext?.setValue(undefined);
            navigation.navigate('Login');
        });
    };

    return (
        <View style={styles.container}>
            <MapView
                ref={mapViewRef}
                provider={PROVIDER_GOOGLE}
                initialRegion={MapSettings.DEFAULT_REGION}
                style={styles.mapStyle}
                customMapStyle={customMapStyle}
                showsMyLocationButton={false}
                showsUserLocation={true}
                rotateEnabled={false}
                toolbarEnabled={false}
                moveOnMarkerPress={false}
                mapPadding={MapSettings.EDGE_PADDING}
                onLayout={() =>
                    mapViewRef.current?.fitToCoordinates(
                        events.map(({ position }) => ({
                            latitude: position.latitude,
                            longitude: position.longitude,
                        })),
                        { edgePadding: MapSettings.EDGE_PADDING }
                    )
                }
            >
                {events.map((event) => {
                    return (
                        <Marker
                            key={event.id}
                            coordinate={{
                                latitude: event.position.latitude,
                                longitude: event.position.longitude,
                            }}
                            onPress={handleNavigateToEventDetails}
                        >
                            <Image resizeMode="contain" style={{ width: 48, height: 54 }} source={mapMarkerImg} />
                        </Marker>
                    );
                })}
            </MapView>

            <View style={styles.footer}>
                <Text style={styles.footerText}>X event(s) found</Text>
                <RectButton
                    style={[styles.smallButton, { backgroundColor: '#00A3FF' }]}
                    onPress={handleNavigateToCreateEvent}
                >
                    <Feather name="plus" size={20} color="#FFF" />
                </RectButton>
            </View>
            <RectButton
                style={[styles.logoutButton, styles.smallButton, { backgroundColor: '#4D6F80' }]}
                onPress={handleLogout}
            >
                <Feather name="log-out" size={20} color="#FFF" />
            </RectButton>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFillObject,
        flex: 1,
        justifyContent: 'flex-end',
        alignItems: 'center',
    },

    mapStyle: {
        ...StyleSheet.absoluteFillObject,
    },

    logoutButton: {
        position: 'absolute',
        top: 70,
        right: 24,

        elevation: 3,
    },

    footer: {
        position: 'absolute',
        left: 24,
        right: 24,
        bottom: 40,

        backgroundColor: '#FFF',
        borderRadius: 16,
        height: 56,
        paddingLeft: 24,

        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',

        elevation: 3,
    },

    footerText: {
        fontFamily: 'Nunito_700Bold',
        color: '#8fa7b3',
    },

    smallButton: {
        width: 56,
        height: 56,
        borderRadius: 16,

        justifyContent: 'center',
        alignItems: 'center',
    },
});

/**
 * Local shape describing an event item plotted on `EventsMap`.
 *
 * @interface event
 * @property {string} id - Unique identifier for the event marker.
 * @property {{ latitude: number; longitude: number }} position - Geographic coordinates of the event.
 */

interface event {
    id: string;
    position: {
        latitude: number;
        longitude: number;
    };
}

/**
 * Sample event coordinates rendered as markers on `EventsMap`.
 *
 * Capability: Supplies four fixed coordinate entries used for initial map framing and marker rendering.
 *
 * @type {event[]}
 */

const events: event[] = [
    {
        id: 'e3c95682-870f-4080-a0d7-ae8e23e2534f',
        position: {
            latitude: 51.105761,
            longitude: -114.106943,
        },
    },
    {
        id: '98301b22-2b76-44f1-a8da-8c86c56b0367',
        position: {
            latitude: 51.04112,
            longitude: -114.069325,
        },
    },
    {
        id: 'd7b8ea73-ba2c-4fc3-9348-9814076124bd',
        position: {
            latitude: 51.01222958257112,
            longitude: -114.11677222698927,
        },
    },
    {
        id: 'd1a6b9ea-877d-4711-b8d7-af8f1bce4d29',
        position: {
            latitude: 51.010801915407036,
            longitude: -114.07823592424393,
        },
    },
];
