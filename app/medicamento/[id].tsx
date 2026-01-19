import { useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  Pressable,
} from 'react-native';
import { useLocalSearchParams, router, useFocusEffect } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import * as Haptics from 'expo-haptics';
import { useMedicamentoDetalhe, useMedicamentos } from '@/hooks/useMedicamentos';
import { BotaoGrande } from '@/components/ui/BotaoGrande';
import { Cores, Fontes, Espacamento, Tamanhos } from '@/constants/theme';
import { DIAS_SEMANA } from '@/types';

export default function DetalheMedicamentoScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const medicamentoId = parseInt(id || '0', 10);

  const { medicamento, horarios, carregando, carregar } =
    useMedicamentoDetalhe(medicamentoId);
  const { remover } = useMedicamentos();

  useFocusEffect(
    useCallback(() => {
      carregar();
    }, [carregar])
  );

  const formatarDiasSemana = (diasStr: string): string => {
    const dias = diasStr.split(',');
    if (dias.length === 7) return 'Todos os dias';
    return dias.map((d) => DIAS_SEMANA.find((ds) => ds.valor === d)?.nome).join(', ');
  };

  const handleExcluir = () => {
    Alert.alert(
      'Excluir Medicamento',
      `Tem certeza que deseja excluir "${medicamento?.nome}"? Esta ação não pode ser desfeita.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            try {
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
              await remover(medicamentoId);
              router.back();
            } catch (error) {
              console.error(error);
              Alert.alert('Erro', 'Não foi possível excluir o medicamento');
            }
          },
        },
      ]
    );
  };

  if (carregando || !medicamento) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.carregando}>
          <Text style={styles.carregandoTexto}>Carregando...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          {medicamento.foto_uri ? (
            <Image
              source={{ uri: medicamento.foto_uri }}
              style={styles.foto}
              contentFit="cover"
              accessibilityLabel={`Foto do medicamento ${medicamento.nome}`}
            />
          ) : (
            <View
              style={[
                styles.fotoPlaceholder,
                { backgroundColor: medicamento.cor + '20' },
              ]}
            >
              <Text style={[styles.fotoInicial, { color: medicamento.cor }]}>
                {medicamento.nome.charAt(0).toUpperCase()}
              </Text>
            </View>
          )}

          <View
            style={[styles.corIndicador, { backgroundColor: medicamento.cor }]}
          />
        </View>

        <View style={styles.infoContainer}>
          <Text style={styles.nome}>{medicamento.nome}</Text>
          <Text style={styles.dosagem}>{medicamento.dosagem}</Text>

          {medicamento.instrucoes && (
            <View style={styles.secao}>
              <Text style={styles.secaoTitulo}>Instruções</Text>
              <Text style={styles.instrucoes}>{medicamento.instrucoes}</Text>
            </View>
          )}
        </View>

        <View style={styles.secao}>
          <Text style={styles.secaoTitulo}>Horários</Text>
          {horarios.length === 0 ? (
            <Text style={styles.semHorarios}>Nenhum horário cadastrado</Text>
          ) : (
            <View style={styles.horariosContainer}>
              {horarios.map((horario) => (
                <View key={horario.id} style={styles.horarioCard}>
                  <View
                    style={[
                      styles.horarioIndicador,
                      { backgroundColor: medicamento.cor },
                    ]}
                  />
                  <View style={styles.horarioInfo}>
                    <Text style={styles.horarioHora}>{horario.hora}</Text>
                    <Text style={styles.horarioDias}>
                      {formatarDiasSemana(horario.dias_semana)}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          )}
        </View>

        <View style={styles.metadados}>
          <Text style={styles.metadadosTexto}>
            Cadastrado em:{' '}
            {new Date(medicamento.criado_em).toLocaleDateString('pt-BR')}
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <BotaoGrande
          titulo="Excluir Medicamento"
          onPress={handleExcluir}
          variante="perigo"
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Cores.fundo,
  },
  content: {
    paddingBottom: 100,
  },
  carregando: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  carregandoTexto: {
    fontSize: Fontes.corpo,
    color: Cores.textoSecundario,
  },
  header: {
    alignItems: 'center',
    paddingVertical: Espacamento.xl,
    backgroundColor: Cores.fundoSecundario,
    position: 'relative',
  },
  foto: {
    width: 150,
    height: 150,
    borderRadius: Tamanhos.raioGrande,
  },
  fotoPlaceholder: {
    width: 150,
    height: 150,
    borderRadius: Tamanhos.raioGrande,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fotoInicial: {
    fontSize: 60,
    fontWeight: '700',
  },
  corIndicador: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 4,
  },
  infoContainer: {
    padding: Espacamento.md,
    alignItems: 'center',
  },
  nome: {
    fontSize: Fontes.titulo,
    fontWeight: '700',
    color: Cores.texto,
    textAlign: 'center',
    marginBottom: Espacamento.xs,
  },
  dosagem: {
    fontSize: Fontes.subtitulo,
    color: Cores.textoSecundario,
    textAlign: 'center',
  },
  secao: {
    padding: Espacamento.md,
    borderTopWidth: 1,
    borderTopColor: Cores.borda,
  },
  secaoTitulo: {
    fontSize: Fontes.label,
    fontWeight: '600',
    color: Cores.texto,
    marginBottom: Espacamento.sm,
  },
  instrucoes: {
    fontSize: Fontes.corpo,
    color: Cores.textoSecundario,
    lineHeight: Fontes.corpo * 1.5,
  },
  semHorarios: {
    fontSize: Fontes.corpo,
    color: Cores.textoSecundario,
    fontStyle: 'italic',
  },
  horariosContainer: {
    gap: Espacamento.sm,
  },
  horarioCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Cores.fundoSecundario,
    borderRadius: Tamanhos.raio,
    padding: Espacamento.md,
  },
  horarioIndicador: {
    width: 4,
    height: 40,
    borderRadius: 2,
    marginRight: Espacamento.md,
  },
  horarioInfo: {
    flex: 1,
  },
  horarioHora: {
    fontSize: Fontes.subtitulo,
    fontWeight: '700',
    color: Cores.texto,
  },
  horarioDias: {
    fontSize: Fontes.pequeno,
    color: Cores.textoSecundario,
    marginTop: Espacamento.xs,
  },
  metadados: {
    padding: Espacamento.md,
    alignItems: 'center',
  },
  metadadosTexto: {
    fontSize: Fontes.pequeno,
    color: Cores.desabilitado,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: Espacamento.md,
    backgroundColor: Cores.fundo,
    borderTopWidth: 1,
    borderTopColor: Cores.borda,
  },
});
