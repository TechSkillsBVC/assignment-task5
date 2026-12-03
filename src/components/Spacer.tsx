import React from 'react';
import { View } from 'react-native';

/**
 * Props for the Spacer component.
 */
interface SpacerProps {
    /** Size of the gap in pixels. */
    size?: number;
    /** When true, the gap is horizontal (sets width); otherwise it is vertical (sets height). Defaults to vertical. */
    horizontal?: boolean;
}

/**
 * Empty view that adds a fixed gap between two elements.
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
