import { Stack } from 'expo-router';
import { useEffect } from 'react';
import { I18nextProvider } from 'react-i18next';
import { useAuthStore } from '../stores/authStore';
import i18n, { initializeI18n } from '../i18n/config';

// Initialize i18n before component renders
initializeI18n();

export default function RootLayout() {
  const { checkAuthState } = useAuthStore();

  useEffect(() => {
    checkAuthState();
  }, []);

  return (
    <I18nextProvider i18n={i18n}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </I18nextProvider>
  );
}

