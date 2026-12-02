import React from 'react';
import { Feather } from '@expo/vector-icons';
import { StyleSheet, Text } from 'react-native';
import { RectButton } from 'react-native-gesture-handler';

interface BigButtonProps {
    label: string;
    color: string;
    style?: {};
    featherIconName?: keyof typeof Feather.glyphMap;
    disabled?: boolean;
    onPress: () => void;
}

/**
 * Prominent action button with an optional Feather icon and custom background color.
 *
 * Capability: Renders a rounded gesture-enabled button with optional icon and text label,
 * and triggers the provided press handler when tapped. Note: `disabled` currently adjusts
 * button background opacity, while `RectButton`'s press behavior is bound directly to `onPress`.
 *
 * Class/Module Responsibility: Functional UI component (no classes in this file); handles
 * visual styling and tap interaction for primary calls to action.
 *
 * @param {BigButtonProps} props - Component properties for label, color, icon, style, and press handling.
 * @param {string} props.label - Text displayed inside the button.
 * @param {string} props.color - Base background color (hex/CSS color string) of the button.
 * @param {{}} [props.style] - Optional additional style overrides applied to the button container.
 * @param {keyof typeof Feather.glyphMap} [props.featherIconName] - Optional Feather icon name rendered left of the label.
 * @param {boolean} [props.disabled] - Optional flag that dims the background color by appending alpha transparency (`'80'`).
 * @param {() => void} props.onPress - Callback invoked when the button is pressed.
 * @returns {JSX.Element} Rendered `RectButton` containing an optional `Feather` icon and `Text` label.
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
 * Generates component styles for `BigButton` based on color and disabled state.
 *
 * @param {BigButtonProps} params - Object containing `color` and `disabled` properties.
 * @returns {ReturnType<typeof StyleSheet.create>} React Native stylesheet for `button`, `icon`, and `label`.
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
