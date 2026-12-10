import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { LibraryProvider } from './src/context/LibraryContext';
import AppNavigator from './src/navigation/AppNavigator';
import { NAVIGATION_THEME } from './src/constants/theme';

export default function App() {
  return (
    <SafeAreaProvider>
      {/* LibraryProvider en dışta: içindeki tüm ekranlar kitap/öğrenci verisine erişebilir */}
      <LibraryProvider>
        <NavigationContainer theme={NAVIGATION_THEME}>
          <AppNavigator />
        </NavigationContainer>
      </LibraryProvider>
      <StatusBar style="light" />
    </SafeAreaProvider>
  );
}
