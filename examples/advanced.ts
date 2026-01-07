import { EventBus } from '../src/event-bus';

// Exemplo mais complexo: sistema de notificações
interface NotificationEvents {
  'notification:show': { message: string; type: 'info' | 'warning' | 'error' };
  'notification:hide': { id: string };
  'notification:click': { id: string; action: string };
}

const notificationBus = new EventBus<NotificationEvents>();

// Sistema de notificações
class NotificationSystem {
  private notifications: Map<string, { message: string; type: string }> = new Map();

  constructor() {
    notificationBus.on('notification:show', (data) => {
      const id = this.show(data);
      console.log(`Notificação exibida: ${id}`);
    });

    notificationBus.on('notification:hide', (data) => {
      this.hide(data.id);
    });

    notificationBus.on('notification:click', (data) => {
      console.log(`Notificação ${data.id} clicada: ação ${data.action}`);
    });
  }

  private show(data: { message: string; type: string }): string {
    const id = `notif-${Date.now()}`;
    this.notifications.set(id, data);
    console.log(`[${data.type.toUpperCase()}] ${data.message}`);
    return id;
  }

  private hide(id: string): void {
    if (this.notifications.has(id)) {
      this.notifications.delete(id);
      console.log(`Notificação ${id} removida`);
    }
  }
}

console.log('=== Exemplo Avançado: Sistema de Notificações ===\n');

const notifications = new NotificationSystem();

// Emitir eventos
notificationBus.emit('notification:show', {
  message: 'Operação realizada com sucesso!',
  type: 'info'
});

notificationBus.emit('notification:show', {
  message: 'Atenção: dados não salvos',
  type: 'warning'
});

notificationBus.emit('notification:click', {
  id: 'notif-123',
  action: 'dismiss'
});

