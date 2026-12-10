import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import type { TabParamList } from './types';
import { COLORS } from '../constants/theme';
import BooksScreen from '../screens/BooksScreen';
import StudentsScreen from '../screens/StudentsScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator<TabParamList>();

type IconName = React.ComponentProps<typeof Ionicons>['name'];

// Her sekme için seçili / seçili değil ikonları
const TAB_ICONS: Record<keyof TabParamList, { active: IconName; inactive: IconName }> = {
  Books: { active: 'book', inactive: 'book-outline' },
  Students: { active: 'people', inactive: 'people-outline' },
  Profile: { active: 'stats-chart', inactive: 'stats-chart-outline' },
};

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: COLORS.primary },
        headerTintColor: COLORS.white,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textMuted,
        tabBarIcon: ({ focused, color, size }) => {
          const icons = TAB_ICONS[route.name];
          return (
            <Ionicons name={focused ? icons.active : icons.inactive} size={size} color={color} />
          );
        },
      })}
    >
      <Tab.Screen name="Books" component={BooksScreen} options={{ title: 'Kitaplar' }} />
      <Tab.Screen name="Students" component={StudentsScreen} options={{ title: 'Öğrenciler' }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'Özet' }} />
    </Tab.Navigator>
  );
}
