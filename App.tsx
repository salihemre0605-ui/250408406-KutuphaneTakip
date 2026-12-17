import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './src/context/AuthContext';
import { LibraryProvider } from './src/context/LibraryContext';
import AppNavigator from './src/navigation/AppNavigator';
import { NAVIGATION_THEME } from './src/constants/theme';

export default function App() {
  return (
    <SafeAreaProvider>
      {/* AuthProvider en dışta: LibraryProvider hangi kullanıcının verisini okuyacağını ondan öğrenir */}
      <AuthProvider>
        <LibraryProvider>
          <NavigationContainer theme={NAVIGATION_THEME}>
            <AppNavigator />
          </NavigationContainer>
        </LibraryProvider>
      </AuthProvider>
      <StatusBar style="light" />
    </SafeAreaProvider>
  );
}
