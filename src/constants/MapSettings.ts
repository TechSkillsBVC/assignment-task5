import { EdgePadding, LatLng, Region } from 'react-native-maps';

/** Default map center, located in Calgary, AB. */
export const DEFAULT_POSITION: LatLng = {
    latitude: 51.03,
    longitude: -114.093,
};

/** Default zoom level of the map, as latitude and longitude spans. */
export const DEFAULT_DELTA = { latitudeDelta: 0.008, longitudeDelta: 0.008 };

/** Default visible region of the map: the default position at the default zoom level. */
export const DEFAULT_REGION: Region = {
    ...DEFAULT_POSITION,
    ...DEFAULT_DELTA,
};

/** Padding, in pixels, that keeps markers clear of the overlays at the top and bottom of the map. */
export const EDGE_PADDING: EdgePadding = {
    top: 64,
    right: 16,
    bottom: 104,
    left: 16,
};
