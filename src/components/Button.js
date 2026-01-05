import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { COLORS, SIZES, SPACING } from '../constants/theme';

export default function Button({
    title,
    onPress,
    variant = 'primary', // primary, secondary, sos, outline
    style,
    loading = false,
    icon,
}) {
    const getBackgroundColor = () => {
        switch (variant) {
            case 'primary': return COLORS.primary;
            case 'secondary': return COLORS.warning;
            case 'sos': return COLORS.sos;
            case 'outline': return 'transparent';
            default: return COLORS.primary;
        }
    };

    const getTextColor = () => {
        switch (variant) {
            case 'outline': return COLORS.primary;
            default: return COLORS.white;
        }
    };

    const getBorder = () => {
        if (variant === 'outline') return { borderWidth: 2, borderColor: COLORS.primary };
        return {};
    };

    return (
        <TouchableOpacity
            style={[
                styles.container,
                { backgroundColor: getBackgroundColor() },
                getBorder(),
                style,
            ]}
            onPress={onPress}
            activeOpacity={0.8}
            disabled={loading}
        >
            {loading ? (
                <ActivityIndicator color={getTextColor()} />
            ) : (
                <Text style={[styles.text, { color: getTextColor() }]}>
                    {icon && <Text style={{ marginRight: SPACING.s }}>{icon} </Text>}
                    {title}
                </Text>
            )}
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        height: 56,
        borderRadius: SIZES.radius,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
        paddingHorizontal: SPACING.m,
    },
    text: {
        fontSize: SIZES.body,
        fontWeight: 'bold',
    },
});
