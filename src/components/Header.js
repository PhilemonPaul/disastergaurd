import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, SIZES, SPACING } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';

export default function Header({ title, rightIcon, onRightPress }) {
    const insets = useSafeAreaInsets();

    return (
        <View style={[styles.container, { paddingTop: insets.top + SPACING.s }]}>
            <Text style={styles.title}>{title}</Text>
            {rightIcon && (
                <TouchableOpacity onPress={onRightPress} style={styles.rightButton}>
                    <Ionicons name={rightIcon} size={24} color={COLORS.text} />
                </TouchableOpacity>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: COLORS.background,
        paddingHorizontal: SPACING.m,
        paddingBottom: SPACING.m,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    title: {
        fontSize: SIZES.h1,
        fontWeight: '800', // Extra bold for headers
        color: COLORS.black,
    },
    rightButton: {
        padding: SPACING.xs,
    },
});
