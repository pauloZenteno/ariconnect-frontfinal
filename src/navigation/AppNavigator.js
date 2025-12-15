import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Importaciones
import LoginScreen from '../screens/LoginScreen';
import DashboardScreen from '../screens/DashboardScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Login"
        screenOptions={{
          headerShown: false, // ESTO DEBE SER false (sin comillas)
          animation: 'slide_from_right'
        }}
      >
        <Stack.Screen 
          name="Login" 
          component={LoginScreen} 
          options={{ headerShown: false }} // Forzamos explícitamente aquí también
        />
        <Stack.Screen 
          name="Home" 
          component={DashboardScreen} 
          options={{ headerShown: false }} // Forzamos explícitamente aquí también
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}