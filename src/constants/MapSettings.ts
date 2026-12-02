import { EdgePadding, LatLng, Region } from 'react-native-maps';

/**
 * Default map coordinate used when no current device location is available.
 *
 * Capability: Provides baseline latitude and longitude coordinates (`LatLng`) for map initialization.
 * Class/Module Responsibility: Constants module (no classes or functions in this file);
 * centralizes map positioning values for consistent map behavior across screens.
 *
 * @type {LatLng}
 */

export const DEFAULT_POSITION: LatLng = {
    latitude: 51.03,
    longitude: -114.093,
};

/**
 * Default latitude and longitude zoom span applied to the map viewport.
 *
 * Capability: Controls the initial zoom level around a map coordinate.
 *
 * @type {{ latitudeDelta: number; longitudeDelta: number }}
 */

export const DEFAULT_DELTA = { latitudeDelta: 0.008, longitudeDelta: 0.008 };

/**
 * Default initial map region combining `DEFAULT_POSITION` and `DEFAULT_DELTA`.
 *
 * Capability: Supplies a ready-to-use `Region` object for `react-native-maps` components.
 *
 * @type {Region}
 */

export const DEFAULT_REGION: Region = {
    ...DEFAULT_POSITION,
    ...DEFAULT_DELTA,
};

/**
 * Inner padding applied around map markers or fit-to-coordinates camera framing.
 *
 * Capability: Keeps framed map content clear of top headers, side edges, and bottom UI overlays.
 *
 * @type {EdgePadding}
 */

export const EDGE_PADDING: EdgePadding = {
    top: 64,
    right: 16,
    bottom: 104,
    left: 16,
};
