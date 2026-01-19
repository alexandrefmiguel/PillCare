import { useState, useEffect, useCallback } from 'react';
import { useSQLiteContext } from 'expo-sqlite';
import type { Medicamento, MedicamentoHoje, NovoMedicamento, Horario } from '@/types';
import {
  getMedicamentos,
  getMedicamentoById,
  getMedicamentosHoje,
  getHorariosByMedicamento,
  criarMedicamento,
  criarHorario,
  atualizarMedicamento,
  deletarMedicamento,
  deletarHorariosByMedicamento,
  marcarComoTomado,
  atualizarNotificationId,
} from '@/services/database';
import {
  agendarNotificacao,
  cancelarNotificacao,
} from '@/services/notificationService';

export function useMedicamentos() {
  const db = useSQLiteContext();
  const [medicamentos, setMedicamentos] = useState<Medicamento[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  const carregar = useCallback(async () => {
    try {
      setCarregando(true);
      setErro(null);
      const dados = await getMedicamentos(db);
      setMedicamentos(dados);
    } catch (e) {
      setErro('Erro ao carregar medicamentos');
      console.error(e);
    } finally {
      setCarregando(false);
    }
  }, [db]);

  useEffect(() => {
    carregar();
  }, [carregar]);

  const adicionar = async (dados: NovoMedicamento): Promise<number> => {
    const medicamentoId = await criarMedicamento(db, {
      nome: dados.nome,
      dosagem: dados.dosagem,
      instrucoes: dados.instrucoes,
      foto_uri: dados.foto_uri,
      cor: dados.cor,
    });

    const medicamento = await getMedicamentoById(db, medicamentoId);
    if (!medicamento) throw new Error('Erro ao criar medicamento');

    for (const h of dados.horarios) {
      const horarioId = await criarHorario(db, {
        medicamento_id: medicamentoId,
        hora: h.hora,
        dias_semana: h.dias_semana,
      });

      const horario: Horario = {
        id: horarioId,
        medicamento_id: medicamentoId,
        hora: h.hora,
        dias_semana: h.dias_semana,
        notification_id: null,
      };

      const notificationId = await agendarNotificacao(medicamento, horario);
      if (notificationId) {
        await atualizarNotificationId(db, horarioId, notificationId);
      }
    }

    await carregar();
    return medicamentoId;
  };

  const atualizar = async (
    id: number,
    dados: Partial<Omit<Medicamento, 'id' | 'criado_em'>>
  ): Promise<void> => {
    await atualizarMedicamento(db, id, dados);
    await carregar();
  };

  const remover = async (id: number): Promise<void> => {
    const horarios = await getHorariosByMedicamento(db, id);
    for (const horario of horarios) {
      await cancelarNotificacao(horario.notification_id);
    }

    await deletarMedicamento(db, id);
    await carregar();
  };

  return {
    medicamentos,
    carregando,
    erro,
    carregar,
    adicionar,
    atualizar,
    remover,
  };
}

export function useMedicamentosHoje() {
  const db = useSQLiteContext();
  const [medicamentosHoje, setMedicamentosHoje] = useState<MedicamentoHoje[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  const carregar = useCallback(async () => {
    try {
      setCarregando(true);
      setErro(null);
      const dados = await getMedicamentosHoje(db);
      setMedicamentosHoje(dados);
    } catch (e) {
      setErro('Erro ao carregar medicamentos de hoje');
      console.error(e);
    } finally {
      setCarregando(false);
    }
  }, [db]);

  useEffect(() => {
    carregar();
  }, [carregar]);

  const marcarTomado = async (registroId: number): Promise<void> => {
    await marcarComoTomado(db, registroId);
    await carregar();
  };

  const totalHoje = medicamentosHoje.length;
  const tomadosHoje = medicamentosHoje.filter((m) => m.status === 'tomado').length;
  const pendentesHoje = medicamentosHoje.filter(
    (m) => m.status === 'pendente' || m.status === 'atrasado'
  ).length;

  return {
    medicamentosHoje,
    carregando,
    erro,
    carregar,
    marcarTomado,
    totalHoje,
    tomadosHoje,
    pendentesHoje,
  };
}

export function useMedicamentoDetalhe(id: number) {
  const db = useSQLiteContext();
  const [medicamento, setMedicamento] = useState<Medicamento | null>(null);
  const [horarios, setHorarios] = useState<Horario[]>([]);
  const [carregando, setCarregando] = useState(true);

  const carregar = useCallback(async () => {
    try {
      setCarregando(true);
      const med = await getMedicamentoById(db, id);
      setMedicamento(med);

      if (med) {
        const hrs = await getHorariosByMedicamento(db, id);
        setHorarios(hrs);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setCarregando(false);
    }
  }, [db, id]);

  useEffect(() => {
    carregar();
  }, [carregar]);

  return {
    medicamento,
    horarios,
    carregando,
    carregar,
  };
}
