import React from 'react';
import { Feather } from '@expo/vector-icons';
import { StyleSheet, Text } from 'react-native';
import { RectButton } from 'react-native-gesture-handler';

/**
 * Properties accepted by the {@link BigButton} component.
 */
interface BigButtonProps {
    /** Text displayed inside the button. */
    label: string;
    /** Background color of the button, as a hex string (e.g. `#FF8700`). */
    color: string;
    /** Optional extra styles, merged over the default button styles. */
    style?: {};
    /** Optional name of a Feather icon displayed to the left of the label. */
    featherIconName?: keyof typeof Feather.glyphMap;
    /** When `true`, the button is rendered with a semi-transparent background. */
    disabled?: boolean;
    /** Callback invoked when the button is pressed. */
    onPress: () => void;
}

/**
 * Large call-to-action button with an optional Feather icon.
 *
 * @param props - The button properties. See {@link BigButtonProps}.
 * @returns A pressable button showing the given label (and icon, if provided).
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
 * Builds the button's styles from its properties.
 *
 * @param props - The button properties; `color` and `disabled` define the background color.
 * @returns The style sheet for the button, its icon and its label.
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
