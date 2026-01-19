import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { SQLiteProvider } from 'expo-sqlite';
import { StatusBar } from 'expo-status-bar';
import { Suspense, useEffect } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import 'react-native-reanimated';

import { Cores } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { initDatabase } from '@/services/database';
import { configurarNotificacoes } from '@/services/notificationService';

export const unstable_settings = {
  anchor: '(tabs)',
};

function LoadingScreen() {
  return (
    <View style={styles.loading}>
      <ActivityIndicator size="large" color={Cores.primaria} />
    </View>
  );
}

export default function RootLayout() {
  const colorScheme = useColorScheme();

  useEffect(() => {
    configurarNotificacoes();
  }, []);

  return (
    <Suspense fallback={<LoadingScreen />}>
      <SQLiteProvider databaseName="pillcare.db" onInit={initDatabase}>
        <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
          <Stack>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen
              name="medicamento/cadastrar"
              options={{
                presentation: 'modal',
                title: 'Novo Medicamento',
                headerTitleStyle: { fontSize: 20, fontWeight: '600' },
              }}
            />
            <Stack.Screen
              name="medicamento/[id]"
              options={{
                title: 'Detalhes',
                headerTitleStyle: { fontSize: 20, fontWeight: '600' },
              }}
            />
          </Stack>
          <StatusBar style="auto" />
        </ThemeProvider>
      </SQLiteProvider>
    </Suspense>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Cores.fundo,
  },
});
