import { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useHistorico, gerarDiasSemana, ehHoje } from '@/hooks/useHistorico';
import { EmptyState } from '@/components/common/EmptyState';
import { Cores, Fontes, Espacamento, Tamanhos } from '@/constants/theme';
import type { Registro } from '@/types';

interface RegistroComMedicamento extends Registro {
  medicamento_nome: string;
  medicamento_cor: string;
}

export default function HistoricoScreen() {
  const diasSemana = gerarDiasSemana();
  const hoje = new Date().toISOString().split('T')[0];
  const [dataSelecionada, setDataSelecionada] = useState(hoje);

  const { registros, carregando, carregar, tomados, total, percentual } =
    useHistorico(dataSelecionada);

  useFocusEffect(
    useCallback(() => {
      carregar();
    }, [carregar])
  );

  const handleSelecionarDia = (data: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setDataSelecionada(data);
  };

  const renderDia = ({
    item,
  }: {
    item: { data: string; diaSemana: string; diaNumero: number };
  }) => {
    const selecionado = item.data === dataSelecionada;
    const isHoje = ehHoje(item.data);

    return (
      <Pressable
        onPress={() => handleSelecionarDia(item.data)}
        style={[
          styles.diaContainer,
          selecionado && styles.diaSelecionado,
        ]}
        accessibilityRole="button"
        accessibilityLabel={`${item.diaSemana}, dia ${item.diaNumero}${isHoje ? ', hoje' : ''}`}
        accessibilityState={{ selected: selecionado }}
      >
        <Text
          style={[
            styles.diaSemana,
            selecionado && styles.diaTextoSelecionado,
          ]}
        >
          {item.diaSemana}
        </Text>
        <Text
          style={[
            styles.diaNumero,
            selecionado && styles.diaTextoSelecionado,
            isHoje && !selecionado && styles.diaHoje,
          ]}
        >
          {item.diaNumero}
        </Text>
        {isHoje && (
          <View
            style={[
              styles.indicadorHoje,
              selecionado && styles.indicadorHojeSelecionado,
            ]}
          />
        )}
      </Pressable>
    );
  };

  const renderRegistro = ({ item }: { item: RegistroComMedicamento }) => (
    <View style={styles.registroContainer}>
      <View
        style={[styles.registroIndicador, { backgroundColor: item.medicamento_cor }]}
      />
      <View style={styles.registroInfo}>
        <Text style={styles.registroNome}>{item.medicamento_nome}</Text>
        <Text style={styles.registroHorario}>
          Agendado: {item.hora_agendada}
        </Text>
      </View>
      <View
        style={[
          styles.registroStatus,
          { backgroundColor: item.tomado ? Cores.sucesso + '20' : Cores.alerta + '20' },
        ]}
      >
        <Text
          style={[
            styles.registroStatusTexto,
            { color: item.tomado ? Cores.sucesso : Cores.alerta },
          ]}
        >
          {item.tomado ? `Tomado às ${item.hora_tomado}` : 'Pendente'}
        </Text>
      </View>
    </View>
  );

  const renderHeader = () => (
    <View style={styles.header}>
      <FlatList
        data={diasSemana}
        renderItem={renderDia}
        keyExtractor={(item) => item.data}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.diasContainer}
      />

      {total > 0 && (
        <View style={styles.resumoContainer}>
          <View style={styles.resumoItem}>
            <Text style={styles.resumoNumero}>{total}</Text>
            <Text style={styles.resumoLabel}>Total</Text>
          </View>
          <View style={styles.resumoItem}>
            <Text style={[styles.resumoNumero, { color: Cores.sucesso }]}>
              {tomados}
            </Text>
            <Text style={styles.resumoLabel}>Tomados</Text>
          </View>
          <View style={styles.resumoItem}>
            <Text style={[styles.resumoNumero, { color: Cores.primaria }]}>
              {percentual}%
            </Text>
            <Text style={styles.resumoLabel}>Adesão</Text>
          </View>
        </View>
      )}
    </View>
  );

  const renderEmpty = () => (
    <EmptyState
      titulo="Nenhum registro"
      mensagem="Não há registros de medicamentos para este dia"
    />
  );

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <FlatList
        data={registros}
        renderItem={renderRegistro}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={[
          styles.lista,
          registros.length === 0 && styles.listaVazia,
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
  },
  listaVazia: {
    flex: 1,
  },
  header: {
    marginBottom: Espacamento.lg,
  },
  diasContainer: {
    paddingVertical: Espacamento.sm,
  },
  diaContainer: {
    alignItems: 'center',
    paddingHorizontal: Espacamento.md,
    paddingVertical: Espacamento.sm,
    marginRight: Espacamento.sm,
    borderRadius: Tamanhos.raio,
    backgroundColor: Cores.fundo,
    minWidth: 60,
  },
  diaSelecionado: {
    backgroundColor: Cores.primaria,
  },
  diaSemana: {
    fontSize: Fontes.pequeno,
    color: Cores.textoSecundario,
    marginBottom: Espacamento.xs,
  },
  diaNumero: {
    fontSize: Fontes.subtitulo,
    fontWeight: '700',
    color: Cores.texto,
  },
  diaTextoSelecionado: {
    color: Cores.textoClaro,
  },
  diaHoje: {
    color: Cores.primaria,
  },
  indicadorHoje: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Cores.primaria,
    marginTop: Espacamento.xs,
  },
  indicadorHojeSelecionado: {
    backgroundColor: Cores.textoClaro,
  },
  resumoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: Cores.fundo,
    borderRadius: Tamanhos.raioGrande,
    padding: Espacamento.md,
    marginTop: Espacamento.md,
  },
  resumoItem: {
    alignItems: 'center',
  },
  resumoNumero: {
    fontSize: Fontes.titulo,
    fontWeight: '700',
    color: Cores.texto,
  },
  resumoLabel: {
    fontSize: Fontes.pequeno,
    color: Cores.textoSecundario,
    marginTop: Espacamento.xs,
  },
  registroContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Cores.fundo,
    borderRadius: Tamanhos.raio,
    padding: Espacamento.md,
    marginBottom: Espacamento.sm,
  },
  registroIndicador: {
    width: 4,
    height: 40,
    borderRadius: 2,
    marginRight: Espacamento.md,
  },
  registroInfo: {
    flex: 1,
  },
  registroNome: {
    fontSize: Fontes.corpo,
    fontWeight: '600',
    color: Cores.texto,
    marginBottom: Espacamento.xs,
  },
  registroHorario: {
    fontSize: Fontes.pequeno,
    color: Cores.textoSecundario,
  },
  registroStatus: {
    paddingHorizontal: Espacamento.sm,
    paddingVertical: Espacamento.xs,
    borderRadius: Tamanhos.raio,
  },
  registroStatusTexto: {
    fontSize: Fontes.pequeno,
    fontWeight: '600',
  },
});
