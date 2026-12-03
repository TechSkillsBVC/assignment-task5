import { EdgePadding, LatLng, Region } from 'react-native-maps';

// Default settings for the map screens.

/** Coordinates the map is centred on before any event is loaded (Calgary, AB). */
export const DEFAULT_POSITION: LatLng = {
    latitude: 51.03,
    longitude: -114.093,
};

/** Default zoom level */
export const DEFAULT_DELTA = { latitudeDelta: 0.008, longitudeDelta: 0.008 };

/** Initial region of the map*/
export const DEFAULT_REGION: Region = {
    ...DEFAULT_POSITION,
    ...DEFAULT_DELTA,
};

/**
 * Padding around the shown map
 */
export const EDGE_PADDING: EdgePadding = {
    top: 64,
    right: 16,
    bottom: 104,
    left: 16,
};
