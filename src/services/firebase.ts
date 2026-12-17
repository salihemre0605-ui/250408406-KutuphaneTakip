import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth, getReactNativePersistence, initializeAuth, type Auth } from 'firebase/auth';
import { getFirestore, initializeFirestore, type Firestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Anahtarlar kodun içine yazılmaz; proje kökündeki .env dosyasından okunur.
// Expo, EXPO_PUBLIC_ ile başlayan değişkenleri uygulamaya otomatik ekler.
const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

if (!firebaseConfig.apiKey || !firebaseConfig.projectId) {
  throw new Error(
    'Firebase ayarları bulunamadı. Proje kök klasöründe .env dosyası olduğundan emin olun (.env.example dosyasına bakın).',
  );
}

// Kod kaydedilince uygulama yeniden yüklenir. Firebase'i ikinci kez başlatmaya çalışırsak hata verir,
// bu yüzden ilk seferde başlatıyor, sonraki seferlerde var olanı alıyoruz.
const isFirstInit = getApps().length === 0;

export const app = isFirstInit ? initializeApp(firebaseConfig) : getApp();

// AsyncStorage: telefon hafızası. Giriş bilgisi burada tutulur, uygulama kapanıp açılınca oturum devam eder.
export const auth: Auth = isFirstInit
  ? initializeAuth(app, { persistence: getReactNativePersistence(AsyncStorage) })
  : getAuth(app);

// ignoreUndefinedProperties: değeri undefined olan alanları (ör. kapak resmi yoksa) hata vermeden atlar.
export const db: Firestore = isFirstInit
  ? initializeFirestore(app, { ignoreUndefinedProperties: true })
  : getFirestore(app);
