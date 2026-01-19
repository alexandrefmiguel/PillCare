import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import type { Medicamento, Horario } from '@/types';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowList: true,
    priority: Notifications.AndroidNotificationPriority.MAX,
  }),
});

export async function configurarNotificacoes(): Promise<boolean> {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('medicamentos', {
      name: 'Lembretes de Medicamentos',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#1565C0',
      sound: 'default',
      enableVibrate: true,
      enableLights: true,
    });
  }

  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  return finalStatus === 'granted';
}

export async function agendarNotificacao(
  medicamento: Medicamento,
  horario: Horario
): Promise<string | null> {
  const permissaoOk = await configurarNotificacoes();
  if (!permissaoOk) {
    console.warn('Permissão de notificação negada');
    return null;
  }

  const [hora, minuto] = horario.hora.split(':').map(Number);
  const diasSemana = horario.dias_semana.split(',').map(Number);

  const notificationIds: string[] = [];

  for (const diaSemana of diasSemana) {
    const notificationId = await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Hora do Medicamento',
        body: `${medicamento.nome} - ${medicamento.dosagem}`,
        data: {
          medicamentoId: medicamento.id,
          horarioId: horario.id,
        },
        sound: true,
        priority: Notifications.AndroidNotificationPriority.MAX,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.WEEKLY,
        weekday: diaSemana === 0 ? 1 : diaSemana + 1,
        hour: hora,
        minute: minuto,
        channelId: Platform.OS === 'android' ? 'medicamentos' : undefined,
      },
    });
    notificationIds.push(notificationId);
  }

  return notificationIds.join(',');
}

export async function cancelarNotificacao(
  notificationId: string | null
): Promise<void> {
  if (!notificationId) return;

  const ids = notificationId.split(',');
  for (const id of ids) {
    await Notifications.cancelScheduledNotificationAsync(id);
  }
}

export async function cancelarTodasNotificacoes(): Promise<void> {
  await Notifications.cancelAllScheduledNotificationsAsync();
}

export async function listarNotificacoesAgendadas(): Promise<
  Notifications.NotificationRequest[]
> {
  return Notifications.getAllScheduledNotificationsAsync();
}

export function adicionarListenerNotificacao(
  callback: (notification: Notifications.Notification) => void
): Notifications.EventSubscription {
  return Notifications.addNotificationReceivedListener(callback);
}

export function adicionarListenerRespostaNotificacao(
  callback: (response: Notifications.NotificationResponse) => void
): Notifications.EventSubscription {
  return Notifications.addNotificationResponseReceivedListener(callback);
}
