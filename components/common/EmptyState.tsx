import { Cores, Espacamento, Fontes } from '@/constants/theme';
import { StyleSheet, Text, View } from 'react-native';

interface EmptyStateProps {
  titulo: string;
  mensagem: string;
  icone?: React.ReactNode;
}

export function EmptyState({ titulo, mensagem, icone }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      {icone && <View style={styles.iconeContainer}>{icone}</View>}
      <Text style={styles.titulo}>{titulo}</Text>
      <Text style={styles.mensagem}>{mensagem}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Espacamento.xl,
  },
  iconeContainer: {
    marginBottom: Espacamento.lg,
  },
  titulo: {
    fontSize: Fontes.subtitulo,
    fontWeight: '600',
    color: Cores.texto,
    textAlign: 'center',
    marginBottom: Espacamento.sm,
  },
  mensagem: {
    fontSize: Fontes.corpo,
    color: Cores.textoSecundario,
    textAlign: 'center',
    lineHeight: Fontes.corpo * 1.5,
  },
});
