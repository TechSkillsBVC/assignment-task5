import React from 'react';
import { View } from 'react-native';

/**
 * Properties accepted by the {@link Spacer} component.
 */
interface SpacerProps {
    /** Size of the gap, in density-independent pixels. Defaults to `8`. */
    size?: number;
    /** When `true`, the gap is horizontal (width); otherwise it is vertical (height). Defaults to `false`. */
    horizontal?: boolean;
}

/**
 * Empty view used to add a fixed gap between sibling components.
 *
 * @param props - The spacer properties. See {@link SpacerProps}.
 * @returns An empty view with the given width or height.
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
