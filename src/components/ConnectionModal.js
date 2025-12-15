// src/components/ConnectionModal.js
import React from 'react';
import { View, Text, Modal, StyleSheet, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ConnectionModal({ visible, status }) {
  // status puede ser: 'idle', 'connecting', 'success', 'error'

  const renderContent = () => {
    switch (status) {
      case 'connecting':
        return (
          <>
            <ActivityIndicator size="large" color="#4FD1C5" />
            <Text style={styles.text}>Conectando con el dispositivo...</Text>
          </>
        );
      case 'success':
        return (
          <>
            <Ionicons name="checkmark-circle" size={60} color="#34D399" />
            <Text style={styles.text}>¡Conexión Exitosa!</Text>
          </>
        );
      case 'error':
        return (
          <>
            <Ionicons name="alert-circle" size={60} color="#EF4444" />
            <Text style={styles.text}>No se pudo conectar.</Text>
            <Text style={styles.subText}>Verifica IP y Contraseña</Text>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.modalCard}>
          {renderContent()}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalCard: { width: 250, padding: 25, backgroundColor: 'white', borderRadius: 15, alignItems: 'center', elevation: 5 },
  text: { marginTop: 15, fontSize: 16, fontWeight: '600', color: '#374151', textAlign: 'center' },
  subText: { marginTop: 5, fontSize: 12, color: '#9CA3AF' }
});