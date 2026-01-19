import { Cores, Espacamento, Fontes, Tamanhos } from '@/constants/theme';
import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from 'react-native';

interface InputAcessivelProps extends Omit<TextInputProps, 'style'> {
  label: string;
  erro?: string;
  obrigatorio?: boolean;
}

export function InputAcessivel({
  label,
  erro,
  obrigatorio = false,
  ...props
}: InputAcessivelProps) {
  const [focado, setFocado] = useState(false);

  const corBorda = erro
    ? Cores.perigo
    : focado
    ? Cores.primaria
    : Cores.borda;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        {label}
        {obrigatorio && <Text style={styles.obrigatorio}> *</Text>}
      </Text>
      <TextInput
        {...props}
        style={[
          styles.input,
          { borderColor: corBorda },
          props.multiline && styles.inputMultiline,
        ]}
        onFocus={(e) => {
          setFocado(true);
          props.onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocado(false);
          props.onBlur?.(e);
        }}
        placeholderTextColor={Cores.desabilitado}
        accessibilityLabel={label}
        accessibilityHint={props.placeholder}
      />
      {erro && <Text style={styles.erro}>{erro}</Text>}
    </View>
  );
}

interface SeletorHoraProps {
  label: string;
  valor: string;
  onPress: () => void;
  erro?: string;
  obrigatorio?: boolean;
}

export function SeletorHora({
  label,
  valor,
  onPress,
  erro,
  obrigatorio = false,
}: SeletorHoraProps) {
  const corBorda = erro ? Cores.perigo : Cores.borda;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        {label}
        {obrigatorio && <Text style={styles.obrigatorio}> *</Text>}
      </Text>
      <Pressable
        onPress={onPress}
        style={[styles.input, styles.seletor, { borderColor: corBorda }]}
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${valor || 'Selecionar'}`}
      >
        <Text style={[styles.seletorTexto, !valor && styles.placeholder]}>
          {valor || 'Toque para selecionar'}
        </Text>
      </Pressable>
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
  input: {
    minHeight: Tamanhos.botaoMinimo,
    borderWidth: 2,
    borderRadius: Tamanhos.raio,
    paddingHorizontal: Espacamento.md,
    paddingVertical: Espacamento.sm,
    fontSize: Fontes.corpo,
    color: Cores.texto,
    backgroundColor: Cores.fundo,
  },
  inputMultiline: {
    minHeight: 100,
    textAlignVertical: 'top',
    paddingTop: Espacamento.md,
  },
  seletor: {
    justifyContent: 'center',
  },
  seletorTexto: {
    fontSize: Fontes.corpo,
    color: Cores.texto,
  },
  placeholder: {
    color: Cores.desabilitado,
  },
  erro: {
    fontSize: Fontes.pequeno,
    color: Cores.perigo,
    marginTop: Espacamento.xs,
  },
});
