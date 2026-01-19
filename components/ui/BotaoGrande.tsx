import { Cores, Espacamento, Fontes, Tamanhos } from '@/constants/theme';
import * as Haptics from 'expo-haptics';
import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';

interface BotaoGrandeProps {
  titulo: string;
  onPress: () => void;
  variante?: 'primario' | 'secundario' | 'perigo' | 'outline';
  desabilitado?: boolean;
  carregando?: boolean;
  icone?: React.ReactNode;
}

export function BotaoGrande({
  titulo,
  onPress,
  variante = 'primario',
  desabilitado = false,
  carregando = false,
  icone,
}: BotaoGrandeProps) {
  const handlePress = () => {
    if (desabilitado || carregando) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onPress();
  };

  const corFundo = {
    primario: Cores.primaria,
    secundario: Cores.secundaria,
    perigo: Cores.perigo,
    outline: 'transparent',
  }[variante];

  const corTexto = variante === 'outline' ? Cores.primaria : Cores.textoClaro;
  const corBorda = variante === 'outline' ? Cores.primaria : corFundo;

  return (
    <Pressable
      onPress={handlePress}
      disabled={desabilitado || carregando}
      style={({ pressed }) => [
        styles.botao,
        {
          backgroundColor: desabilitado ? Cores.desabilitado : corFundo,
          borderColor: desabilitado ? Cores.desabilitado : corBorda,
          opacity: pressed ? 0.8 : 1,
        },
      ]}
      accessibilityRole="button"
      accessibilityLabel={titulo}
      accessibilityState={{ disabled: desabilitado || carregando }}
    >
      {carregando ? (
        <ActivityIndicator color={corTexto} size="small" />
      ) : (
        <>
          {icone}
          <Text
            style={[
              styles.texto,
              { color: corTexto, marginLeft: icone ? Espacamento.sm : 0 },
            ]}
          >
            {titulo}
          </Text>
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  botao: {
    minHeight: Tamanhos.botaoMinimo,
    paddingHorizontal: Espacamento.lg,
    paddingVertical: Espacamento.md,
    borderRadius: Tamanhos.raio,
    borderWidth: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  texto: {
    fontSize: Fontes.botao,
    fontWeight: '600',
    textAlign: 'center',
  },
});
