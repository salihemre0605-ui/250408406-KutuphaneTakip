import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { RootStackParamList } from './types';
import { COLORS } from '../constants/theme';
import { useAuth } from '../context/AuthContext';
import TabNavigator from './TabNavigator';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import BookDetailScreen from '../screens/BookDetailScreen';
import AddBookScreen from '../screens/AddBookScreen';
import AddStudentScreen from '../screens/AddStudentScreen';
import LoadingView from '../components/LoadingView';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  const { user, isInitializing } = useAuth();

  // Uygulama açılırken Firebase kayıtlı oturumu kontrol ediyor
  if (isInitializing) {
    return <LoadingView message="Oturum kontrol ediliyor..." />;
  }

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: COLORS.primary },
        headerTintColor: COLORS.white,
      }}
    >
      {/* Giriş durumuna göre farklı ekran grupları gösteriyoruz.
          Kullanıcı giriş/çıkış yapınca React Navigation ekranları kendisi değiştirir. */}
      {user ? (
        <>
          {/* Sekmelerin kendi başlığı olduğu için Stack başlığını gizliyoruz */}
          <Stack.Screen name="MainTabs" component={TabNavigator} options={{ headerShown: false }} />
          <Stack.Screen name="BookDetail" component={BookDetailScreen} options={{ title: 'Kitap Detayı' }} />
          <Stack.Screen name="AddBook" component={AddBookScreen} options={{ title: 'Yeni Kitap' }} />
          <Stack.Screen name="AddStudent" component={AddStudentScreen} options={{ title: 'Yeni Öğrenci' }} />
        </>
      ) : (
        <>
          <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Register" component={RegisterScreen} options={{ title: 'Kayıt Ol' }} />
        </>
      )}
    </Stack.Navigator>
  );
}
