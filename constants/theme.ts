import { Platform } from 'react-native';

export const Cores = {
  primaria: '#1565C0',
  secundaria: '#4CAF50',
  alerta: '#F57C00',
  perigo: '#D32F2F',
  sucesso: '#4CAF50',
  fundo: '#FFFFFF',
  fundoSecundario: '#F5F5F5',
  texto: '#212121',
  textoSecundario: '#616161',
  textoClaro: '#FFFFFF',
  borda: '#E0E0E0',
  desabilitado: '#BDBDBD',
};

export const CoresMedicamento = [
  '#1565C0',
  '#4CAF50',
  '#F57C00',
  '#9C27B0',
  '#E91E63',
  '#00BCD4',
  '#795548',
  '#607D8B',
] as const;

export const Fontes = {
  titulo: 28,
  subtitulo: 22,
  corpo: 18,
  botao: 20,
  label: 16,
  pequeno: 14,
};

export const Espacamento = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const Tamanhos = {
  botaoMinimo: 56,
  touchTarget: 48,
  iconePequeno: 24,
  iconeGrande: 32,
  raio: 12,
  raioGrande: 16,
};

const tintColorLight = '#1565C0';
const tintColorDark = '#64B5F6';

export const Colors = {
  light: {
    text: '#212121',
    background: '#FFFFFF',
    tint: tintColorLight,
    icon: '#616161',
    tabIconDefault: '#616161',
    tabIconSelected: tintColorLight,
    card: '#FFFFFF',
    border: '#E0E0E0',
  },
  dark: {
    text: '#FAFAFA',
    background: '#121212',
    tint: tintColorDark,
    icon: '#9E9E9E',
    tabIconDefault: '#9E9E9E',
    tabIconSelected: tintColorDark,
    card: '#1E1E1E',
    border: '#333333',
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
