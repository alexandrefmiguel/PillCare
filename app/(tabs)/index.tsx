import { useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  RefreshControl,
  Pressable,
} from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { useMedicamentosHoje } from '@/hooks/useMedicamentos';
import { MedicamentoCard } from '@/components/medicamento/MedicamentoCard';
import { EmptyState } from '@/components/common/EmptyState';
import { Cores, Fontes, Espacamento, Tamanhos } from '@/constants/theme';
import type { MedicamentoHoje } from '@/types';

export default function HomeScreen() {
  const {
    medicamentosHoje,
    carregando,
    carregar,
    marcarTomado,
    totalHoje,
    tomadosHoje,
  } = useMedicamentosHoje();

  useFocusEffect(
    useCallback(() => {
      carregar();
    }, [carregar])
  );

  const handleMarcarTomado = async (registroId: number) => {
    await marcarTomado(registroId);
  };

  const handleAdicionarMedicamento = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.push('/medicamento/cadastrar');
  };

  const handleVerDetalhe = (item: MedicamentoHoje) => {
    router.push(`/medicamento/${item.medicamento.id}`);
  };

  const renderItem = ({ item }: { item: MedicamentoHoje }) => (
    <MedicamentoCard
      item={item}
      onMarcarTomado={handleMarcarTomado}
      onPress={() => handleVerDetalhe(item)}
    />
  );

  const renderHeader = () => (
    <View style={styles.header}>
      <Text style={styles.saudacao}>Olá!</Text>
      <Text style={styles.subtitulo}>
        {totalHoje === 0
          ? 'Nenhum medicamento para hoje'
          : `${tomadosHoje} de ${totalHoje} medicamentos tomados`}
      </Text>
      {totalHoje > 0 && (
        <View style={styles.progressoContainer}>
          <View style={styles.progressoFundo}>
            <View
              style={[
                styles.progressoBarra,
                { width: `${(tomadosHoje / totalHoje) * 100}%` },
              ]}
            />
          </View>
          <Text style={styles.progressoTexto}>
            {Math.round((tomadosHoje / totalHoje) * 100)}%
          </Text>
        </View>
      )}
    </View>
  );

  const renderEmpty = () => (
    <EmptyState
      titulo="Nenhum medicamento cadastrado"
      mensagem="Toque no botão abaixo para adicionar seu primeiro medicamento"
    />
  );

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <FlatList
        data={medicamentosHoje}
        renderItem={renderItem}
        keyExtractor={(item) => `${item.medicamento.id}-${item.horario.id}`}
        contentContainerStyle={[
          styles.lista,
          medicamentosHoje.length === 0 && styles.listaVazia,
        ]}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
        refreshControl={
          <RefreshControl
            refreshing={carregando}
            onRefresh={carregar}
            colors={[Cores.primaria]}
            tintColor={Cores.primaria}
          />
        }
        showsVerticalScrollIndicator={false}
      />

      <Pressable
        onPress={handleAdicionarMedicamento}
        style={({ pressed }) => [
          styles.fab,
          { opacity: pressed ? 0.8 : 1 },
        ]}
        accessibilityRole="button"
        accessibilityLabel="Adicionar novo medicamento"
      >
        <Text style={styles.fabTexto}>+</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Cores.fundoSecundario,
  },
  lista: {
    padding: Espacamento.md,
    paddingBottom: 100,
  },
  listaVazia: {
    flex: 1,
  },
  header: {
    marginBottom: Espacamento.lg,
    padding: Espacamento.md,
    backgroundColor: Cores.fundo,
    borderRadius: Tamanhos.raioGrande,
  },
  saudacao: {
    fontSize: Fontes.titulo,
    fontWeight: '700',
    color: Cores.texto,
    marginBottom: Espacamento.xs,
  },
  subtitulo: {
    fontSize: Fontes.corpo,
    color: Cores.textoSecundario,
    marginBottom: Espacamento.md,
  },
  progressoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressoFundo: {
    flex: 1,
    height: 12,
    backgroundColor: Cores.fundoSecundario,
    borderRadius: 6,
    overflow: 'hidden',
  },
  progressoBarra: {
    height: '100%',
    backgroundColor: Cores.sucesso,
    borderRadius: 6,
  },
  progressoTexto: {
    marginLeft: Espacamento.sm,
    fontSize: Fontes.corpo,
    fontWeight: '600',
    color: Cores.sucesso,
    minWidth: 45,
    textAlign: 'right',
  },
  fab: {
    position: 'absolute',
    right: Espacamento.lg,
    bottom: Espacamento.lg,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Cores.primaria,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  fabTexto: {
    fontSize: 36,
    fontWeight: '300',
    color: Cores.textoClaro,
    marginTop: -2,
  },
});
