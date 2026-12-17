import type { CompositeScreenProps, NavigatorScreenParams } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';

// Alt sekmeler (Tab). Hiçbiri parametre almıyor.
export type TabParamList = {
  Books: undefined;
  Students: undefined;
  Profile: undefined;
};

// Ana yığın (Stack). Sekmeler tek bir ekran gibi en altta durur, diğerleri üstüne açılır.
export type RootStackParamList = {
  // Giriş yapılmamışsa sadece bu iki ekran görünür
  Login: undefined;
  Register: undefined;
  // Giriş yapılmışsa bu ekranlar görünür
  MainTabs: NavigatorScreenParams<TabParamList>;
  BookDetail: { bookId: string }; // hangi kitabın açılacağını id ile gönderiyoruz
  AddBook: undefined;
  AddStudent: undefined;
};

// Stack ekranlarının props tipi
export type RootStackScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;

// Tab ekranlarının props tipi: hem sekmeler arası hem de Stack ekranlarına gidebilsin diye birleşik tip
export type TabScreenProps<T extends keyof TabParamList> = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, T>,
  NativeStackScreenProps<RootStackParamList>
>;
