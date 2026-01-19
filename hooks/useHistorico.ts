import { useState, useEffect, useCallback } from 'react';
import { useSQLiteContext } from 'expo-sqlite';
import { getRegistrosPorData } from '@/services/database';
import type { Registro } from '@/types';

interface RegistroComMedicamento extends Registro {
  medicamento_nome: string;
  medicamento_cor: string;
}

export function useHistorico(data: string) {
  const db = useSQLiteContext();
  const [registros, setRegistros] = useState<RegistroComMedicamento[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  const carregar = useCallback(async () => {
    try {
      setCarregando(true);
      setErro(null);
      const dados = await getRegistrosPorData(db, data);
      setRegistros(dados);
    } catch (e) {
      setErro('Erro ao carregar histórico');
      console.error(e);
    } finally {
      setCarregando(false);
    }
  }, [db, data]);

  useEffect(() => {
    carregar();
  }, [carregar]);

  const tomados = registros.filter((r) => r.tomado === 1).length;
  const total = registros.length;
  const percentual = total > 0 ? Math.round((tomados / total) * 100) : 0;

  return {
    registros,
    carregando,
    erro,
    carregar,
    tomados,
    total,
    percentual,
  };
}

export function gerarDiasSemana(): { data: string; diaSemana: string; diaNumero: number }[] {
  const dias: { data: string; diaSemana: string; diaNumero: number }[] = [];
  const hoje = new Date();

  const nomesDias = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

  for (let i = -3; i <= 3; i++) {
    const data = new Date(hoje);
    data.setDate(hoje.getDate() + i);

    dias.push({
      data: data.toISOString().split('T')[0],
      diaSemana: nomesDias[data.getDay()],
      diaNumero: data.getDate(),
    });
  }

  return dias;
}

export function formatarData(dataString: string): string {
  const [ano, mes, dia] = dataString.split('-');
  return `${dia}/${mes}/${ano}`;
}

export function ehHoje(dataString: string): boolean {
  const hoje = new Date().toISOString().split('T')[0];
  return dataString === hoje;
}
