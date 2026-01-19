import { Cores, Espacamento, Fontes, Tamanhos } from '@/constants/theme';
import * as Haptics from 'expo-haptics';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

interface SeletorDosagemProps {
  valor: string;
  onValorChange: (valor: string) => void;
  erro?: string;
}

type TipoMedicamento = 'comprimido' | 'capsula' | 'gotas' | 'ml' | 'mg';

interface OpcaoTipo {
  id: TipoMedicamento;
  label: string;
  icone: string;
  unidades: string[];
}

const TIPOS_MEDICAMENTO: OpcaoTipo[] = [
  {
    id: 'comprimido',
    label: 'Comprimido',
    icone: '💊',
    unidades: ['½', '1', '1½', '2', '3', '4'],
  },
  {
    id: 'capsula',
    label: 'Cápsula',
    icone: '🔵',
    unidades: ['1', '2', '3', '4'],
  },
  {
    id: 'gotas',
    label: 'Gotas',
    icone: '💧',
    unidades: ['5', '10', '15', '20', '25', '30', '40', '50'],
  },
  {
    id: 'ml',
    label: 'Mililitros',
    icone: '🥄',
    unidades: ['2,5', '5', '7,5', '10', '15', '20', '30'],
  },
  {
    id: 'mg',
    label: 'Miligramas',
    icone: '⚖️',
    unidades: ['5', '10', '20', '25', '50', '100', '150', '200', '250', '500', '750', '1000'],
  },
];

export function SeletorDosagem({ valor, onValorChange, erro }: SeletorDosagemProps) {
  const [tipoSelecionado, setTipoSelecionado] = useState<TipoMedicamento>('comprimido');
  const [quantidadeSelecionada, setQuantidadeSelecionada] = useState<string>('');

  const tipoAtual = TIPOS_MEDICAMENTO.find((t) => t.id === tipoSelecionado)!;

  const handleSelecionarTipo = (tipo: TipoMedicamento) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setTipoSelecionado(tipo);
    setQuantidadeSelecionada('');
    onValorChange('');
  };

  const handleSelecionarQuantidade = (quantidade: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setQuantidadeSelecionada(quantidade);

    let sufixo = '';
    switch (tipoSelecionado) {
      case 'comprimido':
        sufixo = quantidade === '1' ? ' comprimido' : ' comprimidos';
        break;
      case 'capsula':
        sufixo = quantidade === '1' ? ' cápsula' : ' cápsulas';
        break;
      case 'gotas':
        sufixo = ' gotas';
        break;
      case 'ml':
        sufixo = ' ml';
        break;
      case 'mg':
        sufixo = ' mg';
        break;
    }

    onValorChange(`${quantidade}${sufixo}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        Dosagem <Text style={styles.obrigatorio}>*</Text>
      </Text>

      <Text style={styles.sublabel}>Tipo de medicamento</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.tiposContainer}
      >
        {TIPOS_MEDICAMENTO.map((tipo) => (
          <Pressable
            key={tipo.id}
            onPress={() => handleSelecionarTipo(tipo.id)}
            style={[
              styles.tipoOpcao,
              tipoSelecionado === tipo.id && styles.tipoSelecionado,
            ]}
            accessibilityRole="radio"
            accessibilityState={{ selected: tipoSelecionado === tipo.id }}
            accessibilityLabel={tipo.label}
          >
            <Text style={styles.tipoIcone}>{tipo.icone}</Text>
            <Text
              style={[
                styles.tipoLabel,
                tipoSelecionado === tipo.id && styles.tipoLabelSelecionado,
              ]}
            >
              {tipo.label}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      <Text style={styles.sublabel}>Quantidade</Text>
      <View style={styles.quantidadesContainer}>
        {tipoAtual.unidades.map((unidade) => (
          <Pressable
            key={unidade}
            onPress={() => handleSelecionarQuantidade(unidade)}
            style={[
              styles.quantidadeOpcao,
              quantidadeSelecionada === unidade && styles.quantidadeSelecionada,
            ]}
            accessibilityRole="radio"
            accessibilityState={{ selected: quantidadeSelecionada === unidade }}
            accessibilityLabel={`${unidade} ${tipoAtual.label}`}
          >
            <Text
              style={[
                styles.quantidadeTexto,
                quantidadeSelecionada === unidade && styles.quantidadeTextoSelecionado,
              ]}
            >
              {unidade}
            </Text>
          </Pressable>
        ))}
      </View>

      {valor && (
        <View style={styles.resumoContainer}>
          <Text style={styles.resumoLabel}>Selecionado:</Text>
          <Text style={styles.resumoValor}>{valor}</Text>
        </View>
      )}

      {erro && <Text style={styles.erro}>{erro}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Espacamento.md,
  },
  label: {
    fontSize: Fontes.label,
    fontWeight: '600',
    color: Cores.texto,
    marginBottom: Espacamento.sm,
  },
  obrigatorio: {
    color: Cores.perigo,
  },
  sublabel: {
    fontSize: Fontes.pequeno,
    color: Cores.textoSecundario,
    marginBottom: Espacamento.sm,
    marginTop: Espacamento.sm,
  },
  tiposContainer: {
    gap: Espacamento.sm,
    paddingVertical: Espacamento.xs,
  },
  tipoOpcao: {
    alignItems: 'center',
    paddingHorizontal: Espacamento.md,
    paddingVertical: Espacamento.sm,
    borderRadius: Tamanhos.raio,
    backgroundColor: Cores.fundoSecundario,
    marginRight: Espacamento.sm,
    minWidth: 80,
  },
  tipoSelecionado: {
    backgroundColor: Cores.primaria,
  },
  tipoIcone: {
    fontSize: 28,
    marginBottom: Espacamento.xs,
  },
  tipoLabel: {
    fontSize: Fontes.pequeno,
    color: Cores.textoSecundario,
    fontWeight: '500',
  },
  tipoLabelSelecionado: {
    color: Cores.textoClaro,
  },
  quantidadesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Espacamento.sm,
  },
  quantidadeOpcao: {
    minWidth: 56,
    height: 56,
    borderRadius: Tamanhos.raio,
    backgroundColor: Cores.fundoSecundario,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Espacamento.md,
  },
  quantidadeSelecionada: {
    backgroundColor: Cores.sucesso,
  },
  quantidadeTexto: {
    fontSize: Fontes.subtitulo,
    fontWeight: '700',
    color: Cores.texto,
  },
  quantidadeTextoSelecionado: {
    color: Cores.textoClaro,
  },
  resumoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Cores.sucesso + '20',
    borderRadius: Tamanhos.raio,
    padding: Espacamento.md,
    marginTop: Espacamento.md,
  },
  resumoLabel: {
    fontSize: Fontes.corpo,
    color: Cores.textoSecundario,
    marginRight: Espacamento.sm,
  },
  resumoValor: {
    fontSize: Fontes.subtitulo,
    fontWeight: '700',
    color: Cores.sucesso,
  },
  erro: {
    fontSize: Fontes.pequeno,
    color: Cores.perigo,
    marginTop: Espacamento.xs,
  },
});
