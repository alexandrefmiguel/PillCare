export interface Medicamento {
  id: number;
  nome: string;
  dosagem: string;
  instrucoes: string | null;
  foto_uri: string | null;
  cor: string;
  ativo: number;
  criado_em: string;
  atualizado_em: string;
}

export interface Horario {
  id: number;
  medicamento_id: number;
  hora: string;
  dias_semana: string;
  notification_id: string | null;
}

export interface Registro {
  id: number;
  medicamento_id: number;
  horario_id: number;
  data: string;
  hora_agendada: string;
  hora_tomado: string | null;
  tomado: number;
}

export interface MedicamentoComHorarios extends Medicamento {
  horarios: Horario[];
}

export interface MedicamentoHoje {
  medicamento: Medicamento;
  horario: Horario;
  registro: Registro | null;
  status: 'pendente' | 'tomado' | 'atrasado';
}

export interface NovoMedicamento {
  nome: string;
  dosagem: string;
  instrucoes?: string;
  foto_uri?: string;
  cor?: string;
  horarios: NovoHorario[];
}

export interface NovoHorario {
  hora: string;
  dias_semana: string;
}

export const DIAS_SEMANA = [
  { valor: '0', label: 'Dom', nome: 'Domingo' },
  { valor: '1', label: 'Seg', nome: 'Segunda' },
  { valor: '2', label: 'Ter', nome: 'Terça' },
  { valor: '3', label: 'Qua', nome: 'Quarta' },
  { valor: '4', label: 'Qui', nome: 'Quinta' },
  { valor: '5', label: 'Sex', nome: 'Sexta' },
  { valor: '6', label: 'Sáb', nome: 'Sábado' },
] as const;

export const CORES_MEDICAMENTO = [
  '#1565C0',
  '#4CAF50',
  '#F57C00',
  '#9C27B0',
  '#E91E63',
  '#00BCD4',
  '#795548',
  '#607D8B',
] as const;
