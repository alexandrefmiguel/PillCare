import { Cores, Espacamento, Fontes, Tamanhos } from '@/constants/theme';
import { Directory, File, Paths } from 'expo-file-system';
import * as Haptics from 'expo-haptics';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';

interface FotoMedicamentoProps {
  fotoUri: string | null;
  onFotoChange: (uri: string | null) => void;
  cor?: string;
  nome?: string;
}

export function FotoMedicamento({
  fotoUri,
  onFotoChange,
  cor = Cores.primaria,
  nome = '',
}: FotoMedicamentoProps) {
  const solicitarPermissao = async (): Promise<boolean> => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert(
        'Permissão necessária',
        'Precisamos de acesso à câmera para tirar foto do medicamento.',
        [{ text: 'OK' }]
      );
      return false;
    }
    return true;
  };

  const tirarFoto = async () => {
    const temPermissao = await solicitarPermissao();
    if (!temPermissao) return;

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    const resultado = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!resultado.canceled && resultado.assets[0]) {
      const uri = resultado.assets[0].uri;
      const novoUri = await salvarFotoLocal(uri);
      onFotoChange(novoUri);
    }
  };

  const escolherDaGaleria = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert(
        'Permissão necessária',
        'Precisamos de acesso à galeria para selecionar uma foto.',
        [{ text: 'OK' }]
      );
      return;
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    const resultado = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!resultado.canceled && resultado.assets[0]) {
      const uri = resultado.assets[0].uri;
      const novoUri = await salvarFotoLocal(uri);
      onFotoChange(novoUri);
    }
  };

  const salvarFotoLocal = async (uri: string): Promise<string> => {
    const medicamentosDir = new Directory(Paths.document, 'medicamentos');

    if (!medicamentosDir.exists) {
      await medicamentosDir.create();
    }

    const nomeArquivo = `med_${Date.now()}.jpg`;
    const arquivoOrigem = new File(uri);
    const arquivoDestino = new File(medicamentosDir, nomeArquivo);

    await arquivoOrigem.copy(arquivoDestino);

    return arquivoDestino.uri;
  };

  const removerFoto = () => {
    Alert.alert(
      'Remover foto',
      'Deseja remover a foto do medicamento?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Remover',
          style: 'destructive',
          onPress: () => {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
            onFotoChange(null);
          },
        },
      ]
    );
  };

  const abrirOpcoes = () => {
    Alert.alert(
      'Adicionar foto',
      'Como você deseja adicionar a foto?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Tirar foto', onPress: tirarFoto },
        { text: 'Escolher da galeria', onPress: escolherDaGaleria },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Foto do Medicamento</Text>
      <Text style={styles.descricao}>
        Tire uma foto para facilitar a identificação
      </Text>

      {fotoUri ? (
        <View style={styles.fotoContainer}>
          <Image
            source={{ uri: fotoUri }}
            style={styles.foto}
            contentFit="cover"
            accessibilityLabel="Foto do medicamento"
          />
          <View style={styles.botoesContainer}>
            <Pressable
              onPress={abrirOpcoes}
              style={[styles.botaoAcao, { backgroundColor: Cores.primaria }]}
              accessibilityLabel="Alterar foto"
            >
              <Text style={styles.botaoAcaoTexto}>Alterar</Text>
            </Pressable>
            <Pressable
              onPress={removerFoto}
              style={[styles.botaoAcao, { backgroundColor: Cores.perigo }]}
              accessibilityLabel="Remover foto"
            >
              <Text style={styles.botaoAcaoTexto}>Remover</Text>
            </Pressable>
          </View>
        </View>
      ) : (
        <Pressable
          onPress={abrirOpcoes}
          style={[styles.placeholder, { backgroundColor: cor + '20', borderColor: cor }]}
          accessibilityRole="button"
          accessibilityLabel="Adicionar foto do medicamento"
        >
          <View style={[styles.placeholderIcone, { backgroundColor: cor }]}>
            <Text style={styles.placeholderTextoIcone}>
              {nome ? nome.charAt(0).toUpperCase() : '+'}
            </Text>
          </View>
          <Text style={[styles.placeholderTexto, { color: cor }]}>
            Toque para adicionar foto
          </Text>
        </Pressable>
      )}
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
    marginBottom: Espacamento.xs,
  },
  descricao: {
    fontSize: Fontes.pequeno,
    color: Cores.textoSecundario,
    marginBottom: Espacamento.md,
  },
  fotoContainer: {
    alignItems: 'center',
  },
  foto: {
    width: 150,
    height: 150,
    borderRadius: Tamanhos.raioGrande,
    marginBottom: Espacamento.md,
  },
  botoesContainer: {
    flexDirection: 'row',
    gap: Espacamento.sm,
  },
  botaoAcao: {
    paddingHorizontal: Espacamento.lg,
    paddingVertical: Espacamento.sm,
    borderRadius: Tamanhos.raio,
    minWidth: 100,
    alignItems: 'center',
  },
  botaoAcaoTexto: {
    color: Cores.textoClaro,
    fontSize: Fontes.corpo,
    fontWeight: '600',
  },
  placeholder: {
    height: 150,
    borderRadius: Tamanhos.raioGrande,
    borderWidth: 2,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderIcone: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Espacamento.sm,
  },
  placeholderTextoIcone: {
    fontSize: Fontes.titulo,
    fontWeight: '700',
    color: Cores.textoClaro,
  },
  placeholderTexto: {
    fontSize: Fontes.corpo,
    fontWeight: '500',
  },
});
