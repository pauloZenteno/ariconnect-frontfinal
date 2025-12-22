import React, { useState } from 'react';
import { 
  View, StyleSheet, FlatList, TouchableOpacity, 
  Text, TextInput, Alert, StatusBar 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import MainHeader from '../components/MainHeader'; 
import ConnectionModal from '../components/ConnectionModal';
import api from '../services/api';

const DEVICES = [
  { id: '1', brand: 'Dahua', model: 'ASI7213X-T1', serial: 'wja6234400022' }
];

export default function DashboardScreen({ navigation }) {
  const [expandedId, setExpandedId] = useState('1'); 
  const [deviceIp, setDeviceIp] = useState('');
  const [devicePass, setDevicePass] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [rememberIp, setRememberIp] = useState(false);
  const [searchText, setSearchText] = useState('');

  const [modalVisible, setModalVisible] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState('idle');

  const handleConnect = async () => {
    if (!deviceIp || !devicePass) {
      Alert.alert("Atención", "Ingresa IP y Contraseña.");
      return;
    }
    setConnectionStatus('connecting');
    setModalVisible(true);

    try {
      const response = await api.post('/biometric/test', { deviceIp, devicePass });
      setConnectionStatus('success');
      setTimeout(() => {
          setModalVisible(false);
          Alert.alert("¡Conectado!", "Dispositivo sincronizado correctamente.");
          navigation.navigate('SyncData', { deviceIp, devicePass });
      }, 2000); 
    } catch (error) {
      setConnectionStatus('error');
      setTimeout(() => setModalVisible(false), 2500);
    }
  };

  const renderItem = ({ item }) => {
    const isExpanded = item.id === expandedId;
    return (
      <View style={styles.cardContainer}>
        <TouchableOpacity 
          activeOpacity={0.9} 
          style={[styles.card, isExpanded && styles.cardExpanded]} 
          onPress={() => setExpandedId(isExpanded ? null : item.id)}
        >
          <View style={styles.cardHeader}>
            <View style={styles.infoContainer}>
                <View style={styles.titleRow}>
                    <Text style={styles.brandText}>{item.brand}</Text>
                    <Text style={styles.modelText}>{item.model}</Text>
                </View>
                <Text style={styles.serialText}>{item.serial}</Text>
            </View>
            <Ionicons name={isExpanded ? "chevron-up" : "create-outline"} size={20} color="#2873D4" />
          </View>

          {isExpanded && (
            <View style={styles.expandedContent}>
              <View style={styles.divider} />
              <Text style={styles.inputLabel}>Dirección IP:</Text>
              <View style={styles.inputWrapper}>
                <TextInput 
                  style={styles.textInput}
                  placeholder="Ej. 192.168.1.201"
                  placeholderTextColor="#9CA3AF"
                  keyboardType="numeric"
                  value={deviceIp}
                  onChangeText={setDeviceIp}
                  autoCapitalize="none"
                />
              </View>
              <Text style={styles.inputLabel}>Contraseña:</Text>
              <View style={[styles.inputWrapper, styles.passwordWrapper]}>
                <TextInput 
                  style={[styles.textInput, { flex: 1 }]}
                  placeholder="Contraseña"
                  placeholderTextColor="#9CA3AF"
                  secureTextEntry={!isPasswordVisible} 
                  value={devicePass}
                  onChangeText={setDevicePass}
                  autoCapitalize="none"
                />
                <TouchableOpacity onPress={() => setIsPasswordVisible(!isPasswordVisible)} style={{ padding: 10 }}>
                    <Ionicons name={isPasswordVisible ? "eye-off-outline" : "eye-outline"} size={22} color="#9CA3AF" />
                </TouchableOpacity>
              </View>
              
              <TouchableOpacity style={styles.checkboxRow} onPress={() => setRememberIp(!rememberIp)}>
                <Ionicons 
                    name={rememberIp ? "checkbox" : "square-outline"} 
                    size={22} 
                    color={rememberIp ? "#2873D4" : "#9CA3AF"} 
                />
                <Text style={styles.checkboxLabel}>Recordar credenciales</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.connectButton} onPress={handleConnect}>
                  <Text style={styles.connectButtonText}>CONECTAR DISPOSITIVO</Text>
              </TouchableOpacity>
            </View>
          )}
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#2873D4" />
      
      <ConnectionModal visible={modalVisible} status={connectionStatus} />

      <MainHeader />

      <View style={styles.body}>
        
        <Text style={styles.screenTitle}>Dispositivos Biométricos</Text>

        <View style={styles.searchContainer}>
            <Ionicons name="search-outline" size={20} color="#2873D4" style={{ marginRight: 10 }} />
            <TextInput
              style={styles.searchInput}
              placeholder="Buscar dispositivo por serie..."
              placeholderTextColor="#9CA3AF"
              value={searchText}
              onChangeText={setSearchText}
            />
            {searchText.length > 0 && (
                <TouchableOpacity onPress={() => setSearchText('')}>
                    <Ionicons name="close-circle" size={18} color="#CBD5E0" />
                </TouchableOpacity>
            )}
        </View>

        <FlatList
            data={DEVICES}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6' },
  body: { flex: 1, paddingHorizontal: 20, paddingTop: 20 },
  
  screenTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 15,
    textAlign: 'center'
  },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 50,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#374151',
  },

  listContent: { paddingBottom: 30 },
  
  cardContainer: { marginBottom: 15 },
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2,
    borderWidth: 1, borderColor: 'transparent'
  },
  cardExpanded: { borderColor: '#E5E7EB', shadowOpacity: 0.1 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  infoContainer: { flexDirection: 'column', flex: 1 },
  titleRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  brandText: { fontSize: 16, fontWeight: 'bold', color: '#1F2937', marginRight: 8 },
  modelText: { fontSize: 14, fontWeight: '600', color: '#2873D4' },
  serialText: { fontSize: 12, color: '#6B7280' },
  expandedContent: { marginTop: 15 },
  divider: { height: 1, backgroundColor: '#F3F4F6', marginBottom: 15 },
  inputLabel: { fontSize: 12, fontWeight: '600', color: '#4B5563', marginBottom: 6, marginLeft: 2 },
  inputWrapper: {
    backgroundColor: '#F9FAFB',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 15,
  },
  passwordWrapper: { flexDirection: 'row', alignItems: 'center', paddingRight: 5 },
  textInput: { padding: 12, fontSize: 16, color: '#374151', width: '100%' },
  checkboxRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  checkboxLabel: { color: '#6B7280', marginLeft: 8, fontSize: 14 },
  
  connectButton: {
    backgroundColor: '#2873D4', 
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    shadowColor: '#2873D4', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 5, elevation: 4
  },
  connectButtonText: { color: 'white', fontWeight: 'bold', fontSize: 16, letterSpacing: 0.5 }
});