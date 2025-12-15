import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      {/* style="dark" es correcto para expo-status-bar, NO uses barStyle aquí */}
      <StatusBar style="light" /> 
      <AppNavigator />
    </SafeAreaProvider>
  );
}