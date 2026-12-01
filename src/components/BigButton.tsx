import React from 'react';
import { Feather } from '@expo/vector-icons';
import { StyleSheet, Text } from 'react-native';
import { RectButton } from 'react-native-gesture-handler';

/**
 * Props accepted by the BigButton component.
 *
 * label: Text displayed inside the button.
 * color: Main background color of the button.
 * style: Optional additional styles for the button.
 * featherIconName: Optional Feather icon displayed beside the label.
 * disabled: Optional flag used to change the button's appearance.
 * onPress: Function called when the button is pressed.
 */
interface BigButtonProps {
    label: string;
    color: string;
    style?: {};
    featherIconName?: keyof typeof Feather.glyphMap;
    disabled?: boolean;
    onPress: () => void;
}

/**
 * BigButton is a reusable button component.
 *
 * Capabilities:
 * - Displays a text label.
 * - Optionally displays a Feather icon.
 * - Supports custom styling.
 * - Changes its background appearance when disabled.
 * - Executes the onPress callback when tapped.
 *
 * Input: BigButtonProps.
 * Output: A styled and interactive button.
 */
export default function BigButton(props: BigButtonProps) {
    const styles = styling(props);
    const { featherIconName, label, style, onPress } = props;

    return (
        <RectButton style={[styles.button, style]} onPress={onPress}>
            {featherIconName && <Feather style={styles.icon} name={featherIconName} size={24} color="#FFF" />}
            <Text style={styles.label}>{label}</Text>
        </RectButton>
    );
}

/**
 * Creates the button styles based on the provided color and disabled state.
 *
 * Input: color and disabled properties from BigButtonProps.
 * Output: A StyleSheet containing button, icon, and label styles.
 */
const styling = ({ color, disabled }: BigButtonProps) =>
    StyleSheet.create({
        button: {
            paddingVertical: 14,
            paddingHorizontal: 32,
            backgroundColor: disabled ? color + '80' : color,
            borderRadius: 16,
            maxHeight: 56,

            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            flex: 1,
        },

        icon: {
            marginRight: 8,
        },

        label: {
            fontFamily: 'Nunito_800ExtraBold',
            color: '#FFF',
            fontSize: 15,
        },
    });