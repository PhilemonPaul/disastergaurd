import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import MapView, { Marker, Circle, Polyline } from 'react-native-maps';
import Header from '../components/Header';
import { COLORS } from '../constants/theme';
import { MOCK_ALERTS, MOCK_SHELTERS } from '../data/mockData';

export default function MapScreen() {
    const initialRegion = {
        latitude: 13.0827,
        longitude: 80.2707,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
    };

    return (
        <View style={styles.container}>
            <Header title="Safe Zones & Alerts" />
            <MapView style={styles.map} initialRegion={initialRegion}>
                {/* User Location */}
                <Marker
                    coordinate={initialRegion}
                    title="You are here"
                    pinColor={COLORS.primary}
                />

                {/* Shelters */}
                {MOCK_SHELTERS.map(shelter => (
                    <Marker
                        key={shelter.id}
                        coordinate={shelter.coordinates}
                        title={shelter.title}
                        description={`Capacity: \${shelter.capacity}`}
                        pinColor={COLORS.safe}
                    />
                ))}

                {/* Risk Zones (Circles for demo) */}
                <Circle
                    center={{ latitude: 13.0880, longitude: 80.2800 }}
                    radius={2000}
                    fillColor="rgba(255, 59, 48, 0.3)"
                    strokeColor="rgba(255, 59, 48, 0.5)"
                />

                {/* Evacuation Route (Polyline) */}
                <Polyline
                    coordinates={[
                        { latitude: 13.0827, longitude: 80.2707 },
                        { latitude: 13.0850, longitude: 80.2750 }, // To shelter
                    ]}
                    strokeColor={COLORS.safe}
                    strokeWidth={4}
                    lineDashPattern={[5, 5]}
                />
            </MapView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    map: {
        width: Dimensions.get('window').width,
        height: Dimensions.get('window').height,
    },
});
