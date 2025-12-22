// src/components/MainHeader.js
import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  SafeAreaView, 
  Platform, 
  StatusBar,
  Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
// 1. Importamos el hook de navegación
import { useNavigation } from '@react-navigation/native';

import LogoSvg from '../assets/images/logo_ariconnect.svg';

// Ya no necesitamos recibir { navigation } como prop
export default function MainHeader() {
  // 2. Inicializamos la navegación directamente aquí
  const navigation = useNavigation();

  const handleLogout = () => {
    Alert.alert(
      "Cerrar sesión", 
      "¿Estás seguro que deseas salir?",
      [
        { text: "Cancelar", style: "cancel" },
        { 
          text: "Salir", 
          style: "destructive",
          // 3. Usamos .replace para limpiar el historial y que no puedan volver atrás
          onPress: () => navigation.replace('Login') 
        }
      ]
    );
  };

  return (
    <View style={styles.headerContainer}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.contentContainer}>
          
          <View style={styles.logoContainer}>
            <LogoSvg width={30} height={30} /> 
            <Text style={styles.titleText}>Ari Connect</Text>
          </View>

          <TouchableOpacity 
            style={styles.logoutButton} 
            onPress={handleLogout} 
          >
            <Text style={styles.logoutText}>Cerrar sesión</Text>
            <Ionicons name="exit-outline" size={18} color="white" style={{ marginLeft: 5 }} />
          </TouchableOpacity>

        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: '#3B82F6', 
    // Ajuste para que se vea bien en Android bajo la barra de estado
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    borderBottomLeftRadius: 15, // Un toque sutil redondeado abajo se ve moderno
    borderBottomRightRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 4,
    zIndex: 10,
  },
  safeArea: {
    backgroundColor: '#3B82F6',
  },
  contentContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  titleText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 10,
    letterSpacing: 0.5,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)', 
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
  },
  logoutText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
});