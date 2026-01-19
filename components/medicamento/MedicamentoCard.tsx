import { BotaoGrande } from '@/components/ui/BotaoGrande';
import { Cores, Espacamento, Fontes, Tamanhos } from '@/constants/theme';
import type { MedicamentoHoje } from '@/types';
import * as Haptics from 'expo-haptics';
import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

interface MedicamentoCardProps {
  item: MedicamentoHoje;
  onMarcarTomado: (registroId: number) => void;
  onPress?: () => void;
}

export function MedicamentoCard({
  item,
  onMarcarTomado,
  onPress,
}: MedicamentoCardProps) {
  const { medicamento, horario, registro, status } = item;

  const corStatus = {
    pendente: Cores.alerta,
    tomado: Cores.sucesso,
    atrasado: Cores.perigo,
  }[status];

  const textoStatus = {
    pendente: 'Pendente',
    tomado: 'Tomado',
    atrasado: 'Atrasado',
  }[status];

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress?.();
  };

  const handleMarcarTomado = () => {
    if (registro && status !== 'tomado') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      onMarcarTomado(registro.id);
    }
  };

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [
        styles.container,
        { opacity: pressed && onPress ? 0.9 : 1 },
      ]}
      accessibilityRole="button"
      accessibilityLabel={`${medicamento.nome}, ${medicamento.dosagem}, horário ${horario.hora}, ${textoStatus}`}
    >
      <View style={styles.conteudo}>
        <View style={styles.esquerda}>
          <View style={[styles.indicadorCor, { backgroundColor: medicamento.cor }]} />
          {medicamento.foto_uri ? (
            <Image
              source={{ uri: medicamento.foto_uri }}
              style={styles.foto}
              contentFit="cover"
              accessibilityLabel={`Foto do medicamento ${medicamento.nome}`}
            />
          ) : (
            <View style={[styles.fotoPlaceholder, { backgroundColor: medicamento.cor + '20' }]}>
              <Text style={[styles.fotoInicial, { color: medicamento.cor }]}>
                {medicamento.nome.charAt(0).toUpperCase()}
              </Text>
            </View>
          )}
        </View>

        <View style={styles.info}>
          <Text style={styles.nome} numberOfLines={1}>
            {medicamento.nome}
          </Text>
          <Text style={styles.dosagem}>{medicamento.dosagem}</Text>
          <View style={styles.horarioContainer}>
            <Text style={styles.horario}>{horario.hora}</Text>
            <View style={[styles.statusBadge, { backgroundColor: corStatus + '20' }]}>
              <Text style={[styles.statusTexto, { color: corStatus }]}>
                {textoStatus}
              </Text>
            </View>
          </View>
        </View>
      </View>

      {status !== 'tomado' && (
        <View style={styles.acaoContainer}>
          <BotaoGrande
            titulo="Tomei"
            onPress={handleMarcarTomado}
            variante="secundario"
          />
        </View>
      )}

      {status === 'tomado' && registro?.hora_tomado && (
        <View style={styles.tomadoContainer}>
          <Text style={styles.tomadoTexto}>
            Tomado às {registro.hora_tomado}
          </Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Cores.fundo,
    borderRadius: Tamanhos.raioGrande,
    padding: Espacamento.md,
    marginBottom: Espacamento.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  conteudo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  esquerda: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  indicadorCor: {
    width: 4,
    height: 60,
    borderRadius: 2,
    marginRight: Espacamento.sm,
  },
  foto: {
    width: 60,
    height: 60,
    borderRadius: Tamanhos.raio,
  },
  fotoPlaceholder: {
    width: 60,
    height: 60,
    borderRadius: Tamanhos.raio,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fotoInicial: {
    fontSize: Fontes.titulo,
    fontWeight: '700',
  },
  info: {
    flex: 1,
    marginLeft: Espacamento.md,
  },
  nome: {
    fontSize: Fontes.subtitulo,
    fontWeight: '600',
    color: Cores.texto,
    marginBottom: Espacamento.xs,
  },
  dosagem: {
    fontSize: Fontes.corpo,
    color: Cores.textoSecundario,
    marginBottom: Espacamento.sm,
  },
  horarioContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  horario: {
    fontSize: Fontes.titulo,
    fontWeight: '700',
    color: Cores.texto,
    marginRight: Espacamento.sm,
  },
  statusBadge: {
    paddingHorizontal: Espacamento.sm,
    paddingVertical: Espacamento.xs,
    borderRadius: Tamanhos.raio,
  },
  statusTexto: {
    fontSize: Fontes.pequeno,
    fontWeight: '600',
  },
  acaoContainer: {
    marginTop: Espacamento.md,
  },
  tomadoContainer: {
    marginTop: Espacamento.md,
    alignItems: 'center',
  },
  tomadoTexto: {
    fontSize: Fontes.corpo,
    color: Cores.sucesso,
    fontWeight: '500',
  },
});
