import type { Horario, Medicamento, MedicamentoHoje, Registro } from '@/types';
import * as SQLite from 'expo-sqlite';

export async function initDatabase(db: SQLite.SQLiteDatabase): Promise<void> {
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS medicamentos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      dosagem TEXT NOT NULL,
      instrucoes TEXT,
      foto_uri TEXT,
      cor TEXT DEFAULT '#1565C0',
      ativo INTEGER DEFAULT 1,
      criado_em TEXT DEFAULT (datetime('now', 'localtime')),
      atualizado_em TEXT DEFAULT (datetime('now', 'localtime'))
    );

    CREATE TABLE IF NOT EXISTS horarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      medicamento_id INTEGER NOT NULL,
      hora TEXT NOT NULL,
      dias_semana TEXT NOT NULL,
      notification_id TEXT,
      FOREIGN KEY (medicamento_id) REFERENCES medicamentos(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS registros (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      medicamento_id INTEGER NOT NULL,
      horario_id INTEGER NOT NULL,
      data TEXT NOT NULL,
      hora_agendada TEXT NOT NULL,
      hora_tomado TEXT,
      tomado INTEGER DEFAULT 0,
      FOREIGN KEY (medicamento_id) REFERENCES medicamentos(id),
      FOREIGN KEY (horario_id) REFERENCES horarios(id)
    );

    CREATE INDEX IF NOT EXISTS idx_horarios_medicamento ON horarios(medicamento_id);
    CREATE INDEX IF NOT EXISTS idx_registros_data ON registros(data);
    CREATE INDEX IF NOT EXISTS idx_registros_medicamento ON registros(medicamento_id);
  `);
}

export async function getMedicamentos(db: SQLite.SQLiteDatabase): Promise<Medicamento[]> {
  return db.getAllAsync<Medicamento>(
    'SELECT * FROM medicamentos WHERE ativo = 1 ORDER BY nome'
  );
}

export async function getMedicamentoById(
  db: SQLite.SQLiteDatabase,
  id: number
): Promise<Medicamento | null> {
  return db.getFirstAsync<Medicamento>(
    'SELECT * FROM medicamentos WHERE id = ?',
    id
  );
}

export async function getHorariosByMedicamento(
  db: SQLite.SQLiteDatabase,
  medicamentoId: number
): Promise<Horario[]> {
  return db.getAllAsync<Horario>(
    'SELECT * FROM horarios WHERE medicamento_id = ? ORDER BY hora',
    medicamentoId
  );
}

export async function criarMedicamento(
  db: SQLite.SQLiteDatabase,
  dados: {
    nome: string;
    dosagem: string;
    instrucoes?: string;
    foto_uri?: string;
    cor?: string;
  }
): Promise<number> {
  const result = await db.runAsync(
    `INSERT INTO medicamentos (nome, dosagem, instrucoes, foto_uri, cor)
     VALUES (?, ?, ?, ?, ?)`,
    dados.nome,
    dados.dosagem,
    dados.instrucoes || null,
    dados.foto_uri || null,
    dados.cor || '#1565C0'
  );
  return result.lastInsertRowId;
}

export async function criarHorario(
  db: SQLite.SQLiteDatabase,
  dados: {
    medicamento_id: number;
    hora: string;
    dias_semana: string;
    notification_id?: string;
  }
): Promise<number> {
  const result = await db.runAsync(
    `INSERT INTO horarios (medicamento_id, hora, dias_semana, notification_id)
     VALUES (?, ?, ?, ?)`,
    dados.medicamento_id,
    dados.hora,
    dados.dias_semana,
    dados.notification_id || null
  );
  return result.lastInsertRowId;
}

export async function atualizarMedicamento(
  db: SQLite.SQLiteDatabase,
  id: number,
  dados: Partial<Omit<Medicamento, 'id' | 'criado_em'>>
): Promise<void> {
  const campos: string[] = [];
  const valores: (string | number | null)[] = [];

  if (dados.nome !== undefined) {
    campos.push('nome = ?');
    valores.push(dados.nome);
  }
  if (dados.dosagem !== undefined) {
    campos.push('dosagem = ?');
    valores.push(dados.dosagem);
  }
  if (dados.instrucoes !== undefined) {
    campos.push('instrucoes = ?');
    valores.push(dados.instrucoes);
  }
  if (dados.foto_uri !== undefined) {
    campos.push('foto_uri = ?');
    valores.push(dados.foto_uri);
  }
  if (dados.cor !== undefined) {
    campos.push('cor = ?');
    valores.push(dados.cor);
  }
  if (dados.ativo !== undefined) {
    campos.push('ativo = ?');
    valores.push(dados.ativo);
  }

  if (campos.length === 0) return;

  campos.push("atualizado_em = datetime('now', 'localtime')");
  valores.push(id);

  await db.runAsync(
    `UPDATE medicamentos SET ${campos.join(', ')} WHERE id = ?`,
    ...valores
  );
}

export async function deletarMedicamento(
  db: SQLite.SQLiteDatabase,
  id: number
): Promise<void> {
  await db.runAsync('DELETE FROM medicamentos WHERE id = ?', id);
}

export async function deletarHorariosByMedicamento(
  db: SQLite.SQLiteDatabase,
  medicamentoId: number
): Promise<void> {
  await db.runAsync('DELETE FROM horarios WHERE medicamento_id = ?', medicamentoId);
}

export async function atualizarNotificationId(
  db: SQLite.SQLiteDatabase,
  horarioId: number,
  notificationId: string | null
): Promise<void> {
  await db.runAsync(
    'UPDATE horarios SET notification_id = ? WHERE id = ?',
    notificationId,
    horarioId
  );
}

export async function criarRegistro(
  db: SQLite.SQLiteDatabase,
  dados: {
    medicamento_id: number;
    horario_id: number;
    data: string;
    hora_agendada: string;
  }
): Promise<number> {
  const result = await db.runAsync(
    `INSERT INTO registros (medicamento_id, horario_id, data, hora_agendada)
     VALUES (?, ?, ?, ?)`,
    dados.medicamento_id,
    dados.horario_id,
    dados.data,
    dados.hora_agendada
  );
  return result.lastInsertRowId;
}

export async function marcarComoTomado(
  db: SQLite.SQLiteDatabase,
  registroId: number
): Promise<void> {
  const agora = new Date();
  const horaAtual = `${agora.getHours().toString().padStart(2, '0')}:${agora.getMinutes().toString().padStart(2, '0')}`;

  await db.runAsync(
    'UPDATE registros SET tomado = 1, hora_tomado = ? WHERE id = ?',
    horaAtual,
    registroId
  );
}

export async function getRegistroExistente(
  db: SQLite.SQLiteDatabase,
  medicamentoId: number,
  horarioId: number,
  data: string
): Promise<Registro | null> {
  return db.getFirstAsync<Registro>(
    `SELECT * FROM registros
     WHERE medicamento_id = ? AND horario_id = ? AND data = ?`,
    medicamentoId,
    horarioId,
    data
  );
}

export async function getMedicamentosHoje(
  db: SQLite.SQLiteDatabase
): Promise<MedicamentoHoje[]> {
  const hoje = new Date();
  const dataHoje = hoje.toISOString().split('T')[0];
  const diaSemana = hoje.getDay().toString();
  const horaAtual = `${hoje.getHours().toString().padStart(2, '0')}:${hoje.getMinutes().toString().padStart(2, '0')}`;


  const medicamentos = await getMedicamentos(db);
  const resultado: MedicamentoHoje[] = [];

  for (const medicamento of medicamentos) {
    const horarios = await getHorariosByMedicamento(db, medicamento.id);

    for (const horario of horarios) {
      if (!horario.dias_semana.split(',').includes(diaSemana)) {
        continue;
      }

      let registro = await getRegistroExistente(
        db,
        medicamento.id,
        horario.id,
        dataHoje
      );

      if (!registro) {
        const registroId = await criarRegistro(db, {
          medicamento_id: medicamento.id,
          horario_id: horario.id,
          data: dataHoje,
          hora_agendada: horario.hora,
        });
        registro = {
          id: registroId,
          medicamento_id: medicamento.id,
          horario_id: horario.id,
          data: dataHoje,
          hora_agendada: horario.hora,
          hora_tomado: null,
          tomado: 0,
        };
      }

      let status: 'pendente' | 'tomado' | 'atrasado' = 'pendente';
      if (registro.tomado === 1) {
        status = 'tomado';
      } else if (horario.hora < horaAtual) {
        status = 'atrasado';
      }

      resultado.push({
        medicamento,
        horario,
        registro,
        status,
      });
    }
  }

  resultado.sort((a, b) => a.horario.hora.localeCompare(b.horario.hora));

  return resultado;
}

export async function getRegistrosPorData(
  db: SQLite.SQLiteDatabase,
  data: string
): Promise<(Registro & { medicamento_nome: string; medicamento_cor: string })[]> {
  return db.getAllAsync<Registro & { medicamento_nome: string; medicamento_cor: string }>(
    `SELECT r.*, m.nome as medicamento_nome, m.cor as medicamento_cor
     FROM registros r
     JOIN medicamentos m ON r.medicamento_id = m.id
     WHERE r.data = ?
     ORDER BY r.hora_agendada`,
    data
  );
}
