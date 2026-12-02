import React from 'react';
import { View } from 'react-native';

interface SpacerProps {
    size?: number;
    horizontal?: boolean;
}

/**
 * adds empty space between things on the screen
 *
 * @param props the spacer properties
 * @param props.size how much space to add default is 8
 * @param props.horizontal sets the space sideways if true
 * @returns an empty view that adds space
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