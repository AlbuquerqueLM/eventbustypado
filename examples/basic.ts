import { EventBus } from '../src/event-bus';

// Definir tipos de eventos
interface AppEvents {
  'user:login': { userId: string; email: string; timestamp: number };
  'user:logout': { userId: string };
  'order:created': { orderId: string; total: number; items: string[] };
  'order:completed': { orderId: string };
}

// Criar instância tipada
const bus = new EventBus<AppEvents>();

console.log('=== Exemplo: Event Bus Tipado ===\n');

// Registrar listeners (totalmente tipado!)
const unsubscribeLogin = bus.on('user:login', (data) => {
  console.log(`Usuário logado: ${data.email} (ID: ${data.userId})`);
  // TypeScript sabe que data tem userId, email e timestamp!
});

bus.on('user:logout', (data) => {
  console.log(`Usuário deslogado: ${data.userId}`);
});

bus.on('order:created', (data) => {
  console.log(`Pedido criado: ${data.orderId}, Total: R$ ${data.total.toFixed(2)}`);
  console.log(`  Itens: ${data.items.join(', ')}`);
});

// Listener que executa apenas uma vez
bus.once('order:completed', (data) => {
  console.log(`Pedido completado (primeira notificação): ${data.orderId}`);
});

// Emitir eventos (validação de tipos em tempo de compilação!)
console.log('\n--- Emitindo eventos ---\n');

bus.emit('user:login', {
  userId: 'user-123',
  email: 'john@example.com',
  timestamp: Date.now()
});

bus.emit('order:created', {
  orderId: 'order-456',
  total: 99.99,
  items: ['Item A', 'Item B', 'Item C']
});

bus.emit('order:completed', {
  orderId: 'order-456'
});

bus.emit('order:completed', {
  orderId: 'order-456'
}); // Este não será logado (once já executou)

bus.emit('user:logout', {
  userId: 'user-123'
});

// Informações do bus
console.log('\n--- Informações do Event Bus ---\n');
console.log('Eventos registrados:', bus.eventNames());
console.log('Listeners para user:login:', bus.listenerCount('user:login'));

// Remover listener
console.log('\n--- Removendo listener ---\n');
unsubscribeLogin();

console.log('Listeners para user:login após remoção:', bus.listenerCount('user:login'));

