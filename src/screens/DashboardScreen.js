// src/screens/DashboardScreen.js (Este es tu HomeScreen)
import React, { useState } from 'react';
import { 
  View, Text, StyleSheet, TextInput, FlatList, TouchableOpacity, 
  StatusBar, Alert 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ConnectionModal from '../components/ConnectionModal'; // Importamos el modal que acabamos de crear
import api from '../services/api'; // <--- USAMOS TU API REAL

// Datos de prueba visuales
const DEVICES = [
  { id: '1', brand: 'Dahua', model: 'ASI7213X-T1', serial: 'wja6234400022' }
];

export default function HomeScreen({ navigation }) {
  const [expandedId, setExpandedId] = useState('1'); 
  const [deviceIp, setDeviceIp] = useState(''); // Prueba poniendo aquí tu IP por defecto si quieres agilizar
  const [devicePass, setDevicePass] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [rememberIp, setRememberIp] = useState(false);
  const [searchText, setSearchText] = useState('');

  const [modalVisible, setModalVisible] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState('idle');

  const handleConnect = async () => {
    // 1. Validaciones básicas
    if (!deviceIp || !devicePass) {
      Alert.alert("Campos Requeridos", "Ingresa IP y Contraseña para continuar.");
      return;
    }

    // 2. Iniciar estado de carga visual
    setConnectionStatus('connecting');
    setModalVisible(true);

    try {
      // 3. LLAMADA AL BACKEND REAL (Node.js)
      // Ruta: /api/biometric/test
      const response = await api.post('/biometric/test', {
        deviceIp: deviceIp,
        devicePass: devicePass
      });

      // 4. Si Axios no lanza error, es un 200 OK -> Éxito
      console.log("Respuesta Backend:", response.data);
      setConnectionStatus('success');

      // Esperar 2 segundos para que el usuario vea el check verde y navegar
      setTimeout(() => {
          setModalVisible(false);
          // Navegamos a la siguiente pantalla pasando los datos validados
      }, 2000); 

    } catch (error) {
      // 5. Manejo de Errores (400, 500, timeout)
      console.log("Error de conexión:", error.response?.data || error.message);
      handleError();
    }
  };

  const handleError = () => {
    setConnectionStatus('error');
    setTimeout(() => {
        setModalVisible(false);
        // Reseteamos a idle por si quiere intentar de nuevo inmediatamente
        setConnectionStatus('idle');
    }, 2500);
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
            <Ionicons name={isExpanded ? "chevron-up" : "create-outline"} size={20} color="#60A5FA" />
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

              <Text style={styles.inputLabel}>Contraseña del Dispositivo:</Text>
              <View style={[styles.inputWrapper, styles.passwordWrapper]}>
                <TextInput 
                  style={[styles.textInput, { flex: 1 }]}
                  placeholder="Ingrese contraseña"
                  placeholderTextColor="#9CA3AF"
                  secureTextEntry={!isPasswordVisible} 
                  value={devicePass}
                  onChangeText={setDevicePass}
                  autoCapitalize="none"
                />
                <TouchableOpacity 
                    onPress={() => setIsPasswordVisible(!isPasswordVisible)}
                    style={{ padding: 10 }}
                >
                    <Ionicons 
                        name={isPasswordVisible ? "eye-off-outline" : "eye-outline"} 
                        size={22} 
                        color="#9CA3AF" 
                    />
                </TouchableOpacity>
              </View>

              <TouchableOpacity 
                style={styles.checkboxRow} 
                onPress={() => setRememberIp(!rememberIp)}
                activeOpacity={0.7}
              >
                <Ionicons 
                    name={rememberIp ? "checkbox" : "square-outline"} 
                    size={22} 
                    color={rememberIp ? "#34D399" : "#9CA3AF"} 
                />
                <Text style={styles.checkboxLabel}>Recordar credenciales para esta sesión</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.connectButton}
                onPress={handleConnect}
                activeOpacity={0.8}
              >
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
      <StatusBar barStyle="dark-content" backgroundColor="#F9FAFB" />
      <ConnectionModal visible={modalVisible} status={connectionStatus} />

      <View style={styles.body}>
        <Text style={styles.sectionTitle}>Dispositivos Biométricos</Text>

        <View style={styles.searchBar}>
            <Ionicons name="search-outline" size={20} color="#9CA3AF" style={{marginRight: 10}} />
            <TextInput 
                style={styles.searchInput}
                placeholder="Buscar dispositivo..."
                placeholderTextColor="#9CA3AF"
                value={searchText}
                onChangeText={setSearchText}
            />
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
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  body: { flex: 1, paddingHorizontal: 20 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#111827', marginTop: 50, marginBottom: 20, textAlign: 'center' },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 10,
    paddingHorizontal: 15,
    height: 50,
    marginBottom: 20,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2, elevation: 2,
    borderWidth: 1, borderColor: '#F3F4F6'
  },
  searchInput: { flex: 1, fontSize: 16, color: '#374151' },
  listContent: { paddingBottom: 30 },
  cardContainer: { marginBottom: 15 },
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 3,
    borderWidth: 1, borderColor: 'transparent'
  },
  cardExpanded: { borderColor: '#E5E7EB', shadowOpacity: 0.1 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  infoContainer: { flexDirection: 'column', flex: 1 },
  titleRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  brandText: { fontSize: 16, fontWeight: 'bold', color: '#1F2937', marginRight: 8 },
  modelText: { fontSize: 14, fontWeight: '500', color: '#4FD1C5' },
  serialText: { fontSize: 12, color: '#9CA3AF' },
  expandedContent: { marginTop: 15 },
  divider: { height: 1, backgroundColor: '#E5E7EB', marginBottom: 15 },
  inputLabel: { fontSize: 12, fontWeight: '600', color: '#4B5563', marginBottom: 5, marginLeft: 2 },
  inputWrapper: {
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 15,
  },
  passwordWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 5,
  },
  textInput: {
    padding: 12,
    fontSize: 16,
    color: '#374151',
    width: '100%',
  },
  checkboxRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  checkboxLabel: { color: '#6B7280', marginLeft: 8, fontSize: 14 },
  connectButton: {
    backgroundColor: '#4FD1C5', 
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    shadowColor: '#4FD1C5', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.3, shadowRadius: 3, elevation: 3
  },
  connectButtonText: {
    color: 'white', 
    fontWeight: 'bold',
    fontSize: 16,
    letterSpacing: 0.5
  }
});