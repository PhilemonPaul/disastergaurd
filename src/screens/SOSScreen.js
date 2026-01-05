import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SPACING } from '../constants/theme';
import Header from '../components/Header';
import Button from '../components/Button';

export default function SOSScreen() {
    const [modalVisible, setModalVisible] = useState(false);
    const [sending, setSending] = useState(false);

    const handleSOS = () => {
        setSending(true);
        // Simulate API call
        setTimeout(() => {
            setSending(false);
            setModalVisible(true);
        }, 2000);
    };

    return (
        <View style={styles.container}>
            <Header title="Emergency SOS" />

            <View style={styles.content}>
                <Text style={styles.instruction}>
                    Hold the button for 3 seconds to send an emergency signal.
                </Text>

                <TouchableOpacity
                    style={styles.sosButton}
                    onLongPress={handleSOS}
                    delayLongPress={2000} // 2 seconds for demo
                    activeOpacity={0.7}
                >
                    <View style={styles.sosInner}>
                        {sending ? (
                            <Text style={styles.sosText}>SENDING...</Text>
                        ) : (
                            <Text style={styles.sosText}>SOS</Text>
                        )}
                    </View>
                </TouchableOpacity>

                <Text style={styles.warningText}>
                    This will share your location with emergency contacts and local authorities.
                </Text>
            </View>

            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.centeredView}>
                    <View style={styles.modalView}>
                        <Ionicons name="checkmark-circle" size={64} color={COLORS.safe} />
                        <Text style={styles.modalTitle}>Help is on the way!</Text>
                        <Text style={styles.modalText}>
                            Your location has been sent to Emergency Response Team and your contacts.
                        </Text>
                        <Button
                            title="I'm Safe Now"
                            variant="primary"
                            onPress={() => setModalVisible(false)}
                            style={{ width: '100%', marginTop: SPACING.m }}
                        />
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: SPACING.l,
    },
    instruction: {
        fontSize: SIZES.body,
        color: COLORS.textSecondary,
        textAlign: 'center',
        marginBottom: SPACING.xxl,
    },
    sosButton: {
        width: 250,
        height: 250,
        borderRadius: 125,
        backgroundColor: 'rgba(255, 59, 48, 0.2)', // Ripple effect simulation
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.xxl,
    },
    sosInner: {
        width: 200,
        height: 200,
        borderRadius: 100,
        backgroundColor: COLORS.sos,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: COLORS.sos,
        shadowOffset: {
            width: 0,
            height: 10,
        },
        shadowOpacity: 0.5,
        shadowRadius: 10,
        elevation: 20,
    },
    sosText: {
        fontSize: 48,
        fontWeight: 'bold',
        color: COLORS.white,
        letterSpacing: 2,
    },
    warningText: {
        fontSize: SIZES.caption,
        color: COLORS.textSecondary,
        textAlign: 'center',
        maxWidth: '80%',
    },
    centeredView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    modalView: {
        margin: 20,
        backgroundColor: 'white',
        borderRadius: 20,
        padding: 35,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
        width: '80%',
    },
    modalTitle: {
        fontSize: SIZES.h2,
        fontWeight: 'bold',
        marginVertical: SPACING.m,
    },
    modalText: {
        marginBottom: 15,
        textAlign: 'center',
        color: COLORS.textSecondary,
    },
});
