import { EdgePadding, LatLng, Region } from 'react-native-maps';

/**
 * Default coordinates used to position the map when the application opens.
 * These coordinates point to an initial location in Calgary, Alberta.
 */
export const DEFAULT_POSITION: LatLng = {
    latitude: 51.03,
    longitude: -114.093,
};

/**
 * Default zoom level settings for the map.
 * LatitudeDelta and longitudeDelta control how much of the map is visible.
 */
export const DEFAULT_DELTA = { latitudeDelta: 0.008, longitudeDelta: 0.008 };

/**
 * Combines the default coordinates and zoom settings into a map region.
 * Used to define the map's initial visible area.
 */
export const DEFAULT_REGION: Region = {
    ...DEFAULT_POSITION,
    ...DEFAULT_DELTA,
};

/**
 * Defines the padding around the map when adjusting the visible area.
 * Padding helps keep map elements, such as markers, within the visible screen.
 */
export const EDGE_PADDING: EdgePadding = {
    top: 64,
    right: 16,
    bottom: 104,
    left: 16,
};