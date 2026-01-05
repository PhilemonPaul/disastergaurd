import React from 'react';
import { View, StyleSheet } from 'react-native';
import { COLORS, SIZES, SPACING } from '../constants/theme';

export default function Card({ children, style, variant = 'elevated' }) {
    return (
        <View style={[
            styles.container,
            variant === 'elevated' && styles.shadow,
            style
        ]}>
            {children}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: COLORS.card,
        borderRadius: SIZES.radius,
        padding: SPACING.m,
        marginVertical: SPACING.xs,
    },
    shadow: {
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
    },
});
