/**
 * Root Layout — AuthProvider + proteção de rotas
 *
 * Regras de redirecionamento:
 * - Sem sessão + tentando acessar (tabs) → /login
 * - Com sessão + em /login               → /(tabs)
 * - /cadastro é pública (sem redirecionar, mesmo sem sessão)
 */

import { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';

import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack, router, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { AuthProvider, useAuth } from '@/context/auth.context';

function RootNavigator() {
  const colorScheme = useColorScheme();
  const { isAuthenticated, loading } = useAuth();
  const segments = useSegments();

  useEffect(() => {
    if (loading) return;

    const currentRoute = segments[0] as string | undefined;
    const inProtectedArea = currentRoute === '(tabs)';
    const inAuthArea = currentRoute === 'login';

    if (!isAuthenticated && inProtectedArea) {
      // Tentando acessar área protegida sem sessão → login
      router.replace('/login');
    } else if (isAuthenticated && inAuthArea) {
      // Já autenticado na tela de login → home
      router.replace('/(tabs)');
    }
    // /cadastro: rota pública — nunca é redirecionada
  }, [isAuthenticated, loading, segments]);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#a855f7" />
      </View>
    );
  }

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack initialRouteName="login">
        <Stack.Screen name="login"    options={{ headerShown: false }} />
        <Stack.Screen name="cadastro" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)"   options={{ headerShown: false }} />
        <Stack.Screen name="modal"    options={{ presentation: 'modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootNavigator />
    </AuthProvider>
  );
}
