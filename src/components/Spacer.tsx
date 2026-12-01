import React from 'react';
import { View } from 'react-native';

/**
 * Props accepted by the Spacer component.
 *
 * size: Optional size of the empty space in pixels (default is 8).
 * horizontal: Determines whether the spacer creates horizontal or vertical space.
 *             Default is false (vertical space).
 */
interface SpacerProps {
    size?: number;
    horizontal?: boolean;
}

/**
 * Spacer is a reusable layout component that creates empty space.
 *
 * Capabilities:
 * - Creates vertical spacing between components by default.
 * - Creates horizontal spacing when horizontal is set to true.
 * - Allows the spacing size to be customized.
 *
 * Input: SpacerProps.
 * Output: A View component that creates empty space in the layout.
 */
export default function Spacer({ size = 8, horizontal = false }: SpacerProps) {
    return (
        <View
            style={{
                width: horizontal ? size : 'auto',
                height: !horizontal ? size : 'auto',
            }}
        />
    );
}