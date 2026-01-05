import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, Image } from 'react-native';
import Header from '../components/Header';
import Button from '../components/Button';
import { COLORS, SIZES, SPACING } from '../constants/theme';
import { MOCK_USER } from '../data/mockData';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
    const [isEnabled, setIsEnabled] = useState(true);
    const toggleSwitch = () => setIsEnabled(previousState => !previousState);

    return (
        <View style={styles.container}>
            <Header title="Profile" rightIcon="settings-outline" />

            <View style={styles.profileHeader}>
                <View style={styles.avatar}>
                    <Ionicons name="person" size={40} color={COLORS.white} />
                </View>
                <Text style={styles.name}>{MOCK_USER.name}</Text>
                <Text style={styles.location}>{MOCK_USER.location}</Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Settings</Text>
                <View style={styles.row}>
                    <Text style={styles.rowLabel}>Push Notifications</Text>
                    <Switch
                        trackColor={{ false: "#767577", true: COLORS.safe }}
                        thumbColor={isEnabled ? COLORS.white : "#f4f3f4"}
                        onValueChange={toggleSwitch}
                        value={isEnabled}
                    />
                </View>
                <View style={styles.row}>
                    <Text style={styles.rowLabel}>Location Sharing</Text>
                    <Switch value={true} trackColor={{ false: "#767577", true: COLORS.safe }} />
                </View>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Emergency Contact</Text>
                <View style={styles.contactCard}>
                    <Text style={styles.contactName}>{MOCK_USER.emergencyContact.name}</Text>
                    <Text style={styles.contactPhone}>{MOCK_USER.emergencyContact.phone}</Text>
                    <Button
                        title="Call"
                        variant="outline"
                        style={{ width: 100, height: 40, marginTop: SPACING.s }}
                        onPress={() => { }}
                    />
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    profileHeader: {
        alignItems: 'center',
        padding: SPACING.l,
        backgroundColor: COLORS.card,
        marginBottom: SPACING.m,
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.m,
    },
    name: {
        fontSize: SIZES.h2,
        fontWeight: 'bold',
        marginBottom: SPACING.xs,
    },
    location: {
        color: COLORS.textSecondary,
        fontSize: SIZES.body,
    },
    section: {
        backgroundColor: COLORS.card,
        padding: SPACING.m,
        marginBottom: SPACING.m,
    },
    sectionTitle: {
        fontSize: SIZES.h3,
        fontWeight: 'bold',
        marginBottom: SPACING.m,
        color: COLORS.text,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: SPACING.s,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.background,
    },
    rowLabel: {
        fontSize: SIZES.body,
    },
    contactCard: {
        padding: SPACING.s,
    },
    contactName: {
        fontSize: SIZES.h3,
        fontWeight: '600',
    },
    contactPhone: {
        color: COLORS.textSecondary,
        marginBottom: SPACING.s,
    },
});
