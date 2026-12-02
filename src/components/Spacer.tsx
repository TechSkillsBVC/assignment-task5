import React from 'react';
import { View } from 'react-native';

interface SpacerProps {
    size?: number;
    horizontal?: boolean;
}

/**
 * Layout spacing component that adds vertical or horizontal gap between UI elements.
 *
 * Capability: Renders an empty `View` sized either by height (vertical default) or width
 * (when `horizontal` is true) to create consistent spacing without extra wrapper logic.
 *
 * Class/Module Responsibility: Functional layout utility component (no classes in this file);
 * standardizes spacing across screens and components.
 *
 * @param {SpacerProps} props - Component properties controlling spacing size and axis.
 * @param {number} [props.size=8] - Spacing dimension in density-independent pixels.
 * @param {boolean} [props.horizontal=false] - When true, applies `size` to `width`; otherwise applies `size` to `height`.
 * @returns {JSX.Element} Empty `View` acting as a layout spacer.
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
