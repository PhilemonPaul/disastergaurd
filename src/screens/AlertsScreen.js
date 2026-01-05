import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import Header from '../components/Header';
import Card from '../components/Card';
import { COLORS, SIZES, SPACING } from '../constants/theme';
import { MOCK_ALERTS } from '../data/mockData';
import { Ionicons } from '@expo/vector-icons';

export default function AlertsScreen() {
    const getSeverityColor = (severity) => {
        switch (severity) {
            case 'high': return COLORS.primary;
            case 'warning': return COLORS.warning;
            case 'safe': return COLORS.safe;
            default: return COLORS.textSecondary;
        }
    };

    const renderItem = ({ item }) => (
        <Card style={styles.card}>
            <View style={[styles.stripe, { backgroundColor: getSeverityColor(item.severity) }]} />
            <View style={styles.content}>
                <View style={styles.headerRow}>
                    <Text style={[styles.type, { color: getSeverityColor(item.severity) }]}>
                        {item.type.toUpperCase()}
                    </Text>
                    <Text style={styles.time}>{item.timestamp}</Text>
                </View>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.description}>{item.description}</Text>

                <View style={styles.footer}>
                    <View style={styles.locationRow}>
                        <Ionicons name="location-outline" size={16} color={COLORS.textSecondary} />
                        <Text style={styles.location}>{item.location} ({item.distance})</Text>
                    </View>
                </View>
            </View>
        </Card>
    );

    return (
        <View style={styles.container}>
            <Header title="Alerts" />
            <FlatList
                data={MOCK_ALERTS}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.list}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    list: {
        padding: SPACING.m,
    },
    card: {
        flexDirection: 'row',
        padding: 0,
        overflow: 'hidden',
        marginBottom: SPACING.m,
    },
    stripe: {
        width: 6,
        height: '100%',
    },
    content: {
        flex: 1,
        padding: SPACING.m,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: SPACING.xs,
    },
    type: {
        fontWeight: 'bold',
        fontSize: SIZES.caption,
    },
    time: {
        color: COLORS.textSecondary,
        fontSize: SIZES.caption,
    },
    title: {
        fontSize: SIZES.h3,
        fontWeight: 'bold',
        marginBottom: SPACING.s,
        color: COLORS.text,
    },
    description: {
        color: COLORS.textSecondary,
        fontSize: SIZES.body,
        marginBottom: SPACING.m,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    location: {
        color: COLORS.textSecondary,
        fontSize: SIZES.caption,
        marginLeft: 4,
    },
});
