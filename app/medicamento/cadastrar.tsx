import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  Pressable,
  Platform,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import DateTimePicker from '@react-native-community/datetimepicker';
import * as Haptics from 'expo-haptics';
import { useMedicamentos } from '@/hooks/useMedicamentos';
import { InputAcessivel } from '@/components/ui/InputAcessivel';
import { BotaoGrande } from '@/components/ui/BotaoGrande';
import { FotoMedicamento } from '@/components/medicamento/FotoMedicamento';
import { SeletorDosagem } from '@/components/medicamento/SeletorDosagem';
import { Cores, CoresMedicamento, Fontes, Espacamento, Tamanhos } from '@/constants/theme';
import { DIAS_SEMANA, type NovoHorario } from '@/types';

export default function CadastrarMedicamentoScreen() {
  const { adicionar } = useMedicamentos();

  const [nome, setNome] = useState('');
  const [dosagem, setDosagem] = useState('');
  const [instrucoes, setInstrucoes] = useState('');
  const [fotoUri, setFotoUri] = useState<string | null>(null);
  const [cor, setCor] = useState<string>(CoresMedicamento[0]);
  const [horarios, setHorarios] = useState<NovoHorario[]>([]);
  const [salvando, setSalvando] = useState(false);

  const [mostrarTimePicker, setMostrarTimePicker] = useState(false);
  const [horaTemp, setHoraTemp] = useState(new Date());
  const [diasTemp, setDiasTemp] = useState<string[]>(['0', '1', '2', '3', '4', '5', '6']);

  const [erros, setErros] = useState<{ [key: string]: string }>({});

  const validar = (): boolean => {
    const novosErros: { [key: string]: string } = {};

    if (!nome.trim()) {
      novosErros.nome = 'Nome é obrigatório';
    }
    if (!dosagem.trim()) {
      novosErros.dosagem = 'Dosagem é obrigatória';
    }
    if (horarios.length === 0) {
      novosErros.horarios = 'Adicione pelo menos um horário';
    }

    setErros(novosErros);
    return Object.keys(novosErros).length === 0;
  };

  const handleAdicionarHorario = () => {
    if (diasTemp.length === 0) {
      Alert.alert('Atenção', 'Selecione pelo menos um dia da semana');
      return;
    }

    const horaFormatada = `${horaTemp.getHours().toString().padStart(2, '0')}:${horaTemp.getMinutes().toString().padStart(2, '0')}`;

    const jaExiste = horarios.some(
      (h) => h.hora === horaFormatada && h.dias_semana === diasTemp.join(',')
    );

    if (jaExiste) {
      Alert.alert('Atenção', 'Este horário já foi adicionado');
      return;
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setHorarios([...horarios, { hora: horaFormatada, dias_semana: diasTemp.join(',') }]);
    setErros({ ...erros, horarios: '' });
  };

  const handleRemoverHorario = (index: number) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setHorarios(horarios.filter((_, i) => i !== index));
  };

  const toggleDia = (dia: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (diasTemp.includes(dia)) {
      setDiasTemp(diasTemp.filter((d) => d !== dia));
    } else {
      setDiasTemp([...diasTemp, dia].sort());
    }
  };

  const handleSalvar = async () => {
    if (!validar()) return;

    try {
      setSalvando(true);
      await adicionar({
        nome: nome.trim(),
        dosagem: dosagem.trim(),
        instrucoes: instrucoes.trim() || undefined,
        foto_uri: fotoUri || undefined,
        cor,
        horarios,
      });

      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      router.back();
    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'Não foi possível salvar o medicamento');
    } finally {
      setSalvando(false);
    }
  };

  const formatarDiasSemana = (diasStr: string): string => {
    const dias = diasStr.split(',');
    if (dias.length === 7) return 'Todos os dias';
    return dias.map((d) => DIAS_SEMANA.find((ds) => ds.valor === d)?.label).join(', ');
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <FotoMedicamento
          fotoUri={fotoUri}
          onFotoChange={setFotoUri}
          cor={cor}
          nome={nome}
        />

        <InputAcessivel
          label="Nome do Medicamento"
          placeholder="Ex: Losartana"
          value={nome}
          onChangeText={setNome}
          obrigatorio
          erro={erros.nome}
          autoCapitalize="words"
        />

        <SeletorDosagem
          valor={dosagem}
          onValorChange={(valor) => {
            setDosagem(valor);
            if (valor) setErros({ ...erros, dosagem: '' });
          }}
          erro={erros.dosagem}
        />

        <InputAcessivel
          label="Instruções (opcional)"
          placeholder="Ex: Tomar em jejum"
          value={instrucoes}
          onChangeText={setInstrucoes}
          multiline
          numberOfLines={3}
        />

        <View style={styles.secao}>
          <Text style={styles.secaoTitulo}>Cor de identificação</Text>
          <View style={styles.coresContainer}>
            {CoresMedicamento.map((c) => (
              <Pressable
                key={c}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  setCor(c);
                }}
                style={[
                  styles.corOpcao,
                  { backgroundColor: c },
                  cor === c && styles.corSelecionada,
                ]}
                accessibilityRole="radio"
                accessibilityState={{ selected: cor === c }}
                accessibilityLabel={`Cor ${c}`}
              />
            ))}
          </View>
        </View>

        <View style={styles.secao}>
          <Text style={styles.secaoTitulo}>Horários</Text>
          {erros.horarios && <Text style={styles.erro}>{erros.horarios}</Text>}

          <View style={styles.diasContainer}>
            {DIAS_SEMANA.map((dia) => (
              <Pressable
                key={dia.valor}
                onPress={() => toggleDia(dia.valor)}
                style={[
                  styles.diaOpcao,
                  diasTemp.includes(dia.valor) && { backgroundColor: cor },
                ]}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: diasTemp.includes(dia.valor) }}
                accessibilityLabel={dia.nome}
              >
                <Text
                  style={[
                    styles.diaTexto,
                    diasTemp.includes(dia.valor) && styles.diaTextoSelecionado,
                  ]}
                >
                  {dia.label}
                </Text>
              </Pressable>
            ))}
          </View>

          <Pressable
            onPress={() => setMostrarTimePicker(true)}
            style={styles.seletorHora}
            accessibilityRole="button"
            accessibilityLabel="Selecionar horário"
          >
            <Text style={styles.seletorHoraTexto}>
              {`${horaTemp.getHours().toString().padStart(2, '0')}:${horaTemp.getMinutes().toString().padStart(2, '0')}`}
            </Text>
          </Pressable>

          {mostrarTimePicker && (
            <DateTimePicker
              value={horaTemp}
              mode="time"
              is24Hour
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              onChange={(_, date) => {
                setMostrarTimePicker(Platform.OS === 'ios');
                if (date) setHoraTemp(date);
              }}
            />
          )}

          <BotaoGrande
            titulo="Adicionar Horário"
            onPress={handleAdicionarHorario}
            variante="outline"
          />

          {horarios.length > 0 && (
            <View style={styles.horariosLista}>
              {horarios.map((h, index) => (
                <View key={index} style={styles.horarioItem}>
                  <View style={[styles.horarioIndicador, { backgroundColor: cor }]} />
                  <View style={styles.horarioInfo}>
                    <Text style={styles.horarioHora}>{h.hora}</Text>
                    <Text style={styles.horarioDias}>
                      {formatarDiasSemana(h.dias_semana)}
                    </Text>
                  </View>
                  <Pressable
                    onPress={() => handleRemoverHorario(index)}
                    style={styles.horarioRemover}
                    accessibilityRole="button"
                    accessibilityLabel="Remover horário"
                  >
                    <Text style={styles.horarioRemoverTexto}>Remover</Text>
                  </Pressable>
                </View>
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <BotaoGrande
          titulo="Salvar Medicamento"
          onPress={handleSalvar}
          carregando={salvando}
          desabilitado={salvando}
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
    padding: Espacamento.md,
    paddingBottom: 100,
  },
  secao: {
    marginBottom: Espacamento.lg,
  },
  secaoTitulo: {
    fontSize: Fontes.label,
    fontWeight: '600',
    color: Cores.texto,
    marginBottom: Espacamento.sm,
  },
  coresContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Espacamento.sm,
  },
  corOpcao: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  corSelecionada: {
    borderWidth: 3,
    borderColor: Cores.texto,
  },
  diasContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Espacamento.md,
  },
  diaOpcao: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Cores.fundoSecundario,
    alignItems: 'center',
    justifyContent: 'center',
  },
  diaTexto: {
    fontSize: Fontes.pequeno,
    fontWeight: '600',
    color: Cores.textoSecundario,
  },
  diaTextoSelecionado: {
    color: Cores.textoClaro,
  },
  seletorHora: {
    backgroundColor: Cores.fundoSecundario,
    borderRadius: Tamanhos.raio,
    padding: Espacamento.md,
    alignItems: 'center',
    marginBottom: Espacamento.md,
  },
  seletorHoraTexto: {
    fontSize: Fontes.titulo,
    fontWeight: '700',
    color: Cores.texto,
  },
  horariosLista: {
    marginTop: Espacamento.md,
  },
  horarioItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Cores.fundoSecundario,
    borderRadius: Tamanhos.raio,
    padding: Espacamento.md,
    marginBottom: Espacamento.sm,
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
  horarioRemover: {
    padding: Espacamento.sm,
  },
  horarioRemoverTexto: {
    fontSize: Fontes.pequeno,
    color: Cores.perigo,
    fontWeight: '600',
  },
  erro: {
    fontSize: Fontes.pequeno,
    color: Cores.perigo,
    marginBottom: Espacamento.sm,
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
