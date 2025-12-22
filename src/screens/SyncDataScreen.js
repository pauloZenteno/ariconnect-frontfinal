import React, { useState } from 'react';
import { 
  View, StyleSheet, Text, TextInput, TouchableOpacity, ScrollView, Alert, ActivityIndicator 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import MainHeader from '../components/MainHeader'; 
import api from '../services/api'; 

export default function SyncDataScreen({ route = { params: {} }, navigation }) {
  
  const { deviceIp, devicePass } = route?.params || {};

  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [company, setCompany] = useState('');
  const [department, setDepartment] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSync = async () => {
    if (!company && !department && !jobTitle) {
      Alert.alert("Filtros Vacíos", "Por favor ingresa al menos un criterio.");
      return;
    }
    setLoading(true);
    try {
      const response = await api.post('/erp/sync', { 
        deviceIp, devicePass, filters: { company, department, jobTitle }
      });
      const count = response.data.syncedCount || 0;
      Alert.alert("Sincronización Exitosa", `Registros procesados: ${count}`);
    } catch (error) {
      const msg = error.response?.data?.message || "Error de conexión.";
      Alert.alert("Error", msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <MainHeader />
      <ScrollView contentContainerStyle={styles.body}>
        <TouchableOpacity 
            style={styles.backButton} 
            onPress={() => navigation.goBack()}
        >
            <Ionicons name="arrow-back" size={24} color="#4B5563" />
            <Text style={styles.backText}>Volver al Dashboard</Text>
        </TouchableOpacity>
        <View style={styles.statusContainer}>
            <View style={styles.badge}>
                <View style={styles.dot} />
                {/* Mostramos la IP si existe, si no un texto genérico */}
                <Text style={styles.badgeText}>
                    {deviceIp ? `Conectado a: ${deviceIp}` : 'Sin dispositivo conectado'}
                </Text>
            </View>
        </View>

        <Text style={styles.screenTitle}>Sincronización Masiva</Text>
        <Text style={styles.subtitle}>Filtra los empleados que deseas enviar al reloj:</Text>

        <View style={styles.card}>
            <Text style={styles.label}>Empresa</Text>
            <View style={styles.inputWrapper}>
                <Ionicons name="business-outline" size={20} color="#9CA3AF" style={{marginRight: 10}}/>
                <TextInput style={styles.input} placeholder="Ej. Ari Systems" placeholderTextColor="#D1D5DB" value={company} onChangeText={setCompany} />
            </View>

            <Text style={styles.label}>Departamento</Text>
            <View style={styles.inputWrapper}>
                <Ionicons name="people-outline" size={20} color="#9CA3AF" style={{marginRight: 10}}/>
                <TextInput style={styles.input} placeholder="Ej. Desarrollo" placeholderTextColor="#D1D5DB" value={department} onChangeText={setDepartment} />
            </View>

            <Text style={styles.label}>Puesto</Text>
            <View style={styles.inputWrapper}>
                <Ionicons name="id-card-outline" size={20} color="#9CA3AF" style={{marginRight: 10}}/>
                <TextInput style={styles.input} placeholder="Ej. Programador" placeholderTextColor="#D1D5DB" value={jobTitle} onChangeText={setJobTitle} />
            </View>

            <TouchableOpacity style={[styles.syncButton, loading && styles.buttonDisabled]} onPress={handleSync} disabled={loading}>
                {loading ? <ActivityIndicator color="white" /> : (
                    <>
                        <Ionicons name="cloud-upload-outline" size={22} color="white" style={{marginRight: 10}}/>
                        <Text style={styles.buttonText}>INICIAR SINCRONIZACIÓN</Text>
                    </>
                )}
            </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6' },
  body: { padding: 20 },
  statusContainer: { alignItems: 'center', marginBottom: 15 },
  badge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#DBEAFE', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#2873D4', marginRight: 6 },
  badgeText: { color: '#1E40AF', fontSize: 13, fontWeight: '600' },
  screenTitle: { fontSize: 22, fontWeight: 'bold', color: '#1F2937', marginBottom: 5, textAlign: 'center' },
  subtitle: { fontSize: 14, color: '#6B7280', marginBottom: 20, textAlign: 'center' },
  card: { backgroundColor: 'white', borderRadius: 16, padding: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  label: { fontSize: 14, fontWeight: '600', color: '#374151', marginBottom: 8, marginLeft: 4 },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F9FAFB', borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 12, paddingHorizontal: 15, height: 50, marginBottom: 20 },
  input: { flex: 1, fontSize: 16, color: '#1F2937' },
  syncButton: { flexDirection: 'row', backgroundColor: '#2873D4', borderRadius: 12, height: 55, alignItems: 'center', justifyContent: 'center', marginTop: 10, shadowColor: '#2873D4', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 5, elevation: 4 },
  buttonDisabled: { backgroundColor: '#93C5FD' },
  buttonText: { color: 'white', fontWeight: 'bold', fontSize: 16, letterSpacing: 0.5 },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    paddingVertical: 5,
  },
  backText: {
    marginLeft: 5,
    fontSize: 16,
    color: '#4B5563',
    fontWeight: '500',
  },
});