import { Tabs } from 'expo-router';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors, Fontes, Tamanhos } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        tabBarInactiveTintColor: Colors[colorScheme ?? 'light'].tabIconDefault,
        headerShown: true,
        headerTitleStyle: {
          fontSize: Fontes.subtitulo,
          fontWeight: '600',
        },
        tabBarButton: HapticTab,
        tabBarStyle: {
          height: 70,
          paddingTop: 8,
          paddingBottom: 12,
        },
        tabBarLabelStyle: {
          fontSize: Fontes.pequeno,
          fontWeight: '500',
        },
        tabBarIconStyle: {
          marginBottom: 2,
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Medicamentos',
          headerTitle: 'Meus Medicamentos',
          tabBarIcon: ({ color }) => (
            <IconSymbol size={Tamanhos.iconeGrande} name="house.fill" color={color} />
          ),
          tabBarAccessibilityLabel: 'Tela principal de medicamentos',
        }}
      />
      <Tabs.Screen
        name="historico"
        options={{
          title: 'Histórico',
          headerTitle: 'Meu Histórico',
          tabBarIcon: ({ color }) => (
            <IconSymbol size={Tamanhos.iconeGrande} name="paperplane.fill" color={color} />
          ),
          tabBarAccessibilityLabel: 'Histórico dos medicamentos',
        }}
      />
    </Tabs>
  );
}
