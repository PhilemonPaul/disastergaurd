import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import Card from '../components/Card';
import Button from '../components/Button';
import { COLORS, SIZES, SPACING } from '../constants/theme';
import { MOCK_USER, MOCK_ALERTS } from '../data/mockData';

export default function HomeScreen() {
    const navigation = useNavigation();
    const currentRisk = 'Medium'; // Mock
    const riskColor = COLORS.warning;

    return (
        <View style={styles.container}>
            <Header title="DisasterGuard" rightIcon="notifications-outline" onRightPress={() => navigation.navigate('Alerts')} />

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Location Section */}
                <View style={styles.locationContainer}>
                    <Ionicons name="location" size={20} color={COLORS.primary} />
                    <Text style={styles.locationText}>{MOCK_USER.location}</Text>
                </View>

                {/* Risk Level Card */}
                <Card style={[styles.riskCard, { backgroundColor: riskColor }]}>
                    <Text style={styles.riskLabel}>CURRENT RISK LEVEL</Text>
                    <Text style={styles.riskTitle}>{currentRisk.toUpperCase()}</Text>
                    <Text style={styles.riskDescription}>
                        Moderate fire danger in your area due to high winds.
                    </Text>
                </Card>

                {/* Quick Actions */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Quick Actions</Text>
                </View>
                <View style={styles.actionRow}>
                    <Button
                        title="View Map"
                        variant="outline"
                        style={{ flex: 1, marginRight: SPACING.s }}
                        icon={<Ionicons name="map" size={18} color={COLORS.primary} />}
                        onPress={() => navigation.navigate('Map')}
                    />
                    <Button
                        title="Emergency SOS"
                        variant="sos"
                        style={{ flex: 1, marginLeft: SPACING.s }}
                        icon={<Ionicons name="alert-circle" size={18} color={COLORS.white} />}
                        onPress={() => navigation.navigate('SOS')}
                    />
                </View>

                {/* Recent Alerts */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Recent Alerts</Text>
                    <Text style={styles.seeAll} onPress={() => navigation.navigate('Alerts')}>See All</Text>
                </View>

                {MOCK_ALERTS.slice(0, 2).map((alert) => (
                    <Card key={alert.id} style={styles.alertCard}>
                        <View style={styles.alertHeader}>
                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                <Ionicons name="warning" size={24} color={alert.severity === 'high' ? COLORS.primary : COLORS.warning} />
                                <Text style={styles.alertType}>{alert.type}</Text>
                            </View>
                            <Text style={styles.alertTime}>{alert.timestamp}</Text>
                        </View>
                        <Text style={styles.alertTitle}>{alert.title}</Text>
                        <Text numberOfLines={2} style={styles.alertDesc}>{alert.description}</Text>
                    </Card>
                ))}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    scrollContent: {
        padding: SPACING.m,
    },
    locationContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: SPACING.m,
    },
    locationText: {
        color: COLORS.textSecondary,
        marginLeft: SPACING.xs,
        fontSize: SIZES.body,
    },
    riskCard: {
        padding: SPACING.l,
        marginBottom: SPACING.l,
        alignItems: 'center',
    },
    riskLabel: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: SIZES.caption,
        fontWeight: 'bold',
        marginBottom: SPACING.xs,
    },
    riskTitle: {
        color: COLORS.white,
        fontSize: SIZES.h1,
        fontWeight: '900',
        letterSpacing: 1,
        marginBottom: SPACING.s,
    },
    riskDescription: {
        color: COLORS.white,
        textAlign: 'center',
        fontSize: SIZES.body,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SPACING.m,
        marginTop: SPACING.s,
    },
    sectionTitle: {
        fontSize: SIZES.h3,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    seeAll: {
        color: COLORS.primary,
        fontWeight: '600',
    },
    actionRow: {
        flexDirection: 'row',
        marginBottom: SPACING.l,
    },
    alertCard: {
        marginBottom: SPACING.m,
    },
    alertHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SPACING.s,
    },
    alertType: {
        fontSize: SIZES.body,
        fontWeight: 'bold',
        marginLeft: SPACING.s,
        color: COLORS.text,
    },
    alertTime: {
        fontSize: SIZES.caption,
        color: COLORS.textSecondary,
    },
    alertTitle: {
        fontSize: SIZES.h3,
        fontWeight: 'bold',
        marginBottom: SPACING.xs,
        color: COLORS.text,
    },
    alertDesc: {
        color: COLORS.textSecondary,
        lineHeight: 20,
    },
});
