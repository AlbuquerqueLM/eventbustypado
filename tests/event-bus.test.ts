import { describe, it } from 'node:test';
import assert from 'node:assert';
import { EventBus } from '../src/event-bus';

interface TestEvents {
  'test:event': { value: string };
  'test:number': { count: number };
  'test:empty': void;
}

describe('EventBus', () => {
  it('deve registrar e executar listeners', () => {
    const bus = new EventBus<TestEvents>();
    let called = false;
    let receivedData: { value: string } | null = null;

    bus.on('test:event', (data) => {
      called = true;
      receivedData = data;
    });

    bus.emit('test:event', { value: 'test' });

    assert.strictEqual(called, true);
    assert.deepStrictEqual(receivedData, { value: 'test' });
  });

  it('deve permitir múltiplos listeners para o mesmo evento', () => {
    const bus = new EventBus<TestEvents>();
    let count = 0;

    bus.on('test:event', () => { count++; });
    bus.on('test:event', () => { count++; });
    bus.on('test:event', () => { count++; });

    bus.emit('test:event', { value: 'test' });

    assert.strictEqual(count, 3);
  });

  it('deve permitir remover listeners', () => {
    const bus = new EventBus<TestEvents>();
    let count = 0;

    const listener1 = () => { count++; };
    const listener2 = () => { count++; };

    bus.on('test:event', listener1);
    bus.on('test:event', listener2);

    bus.emit('test:event', { value: 'test' });
    assert.strictEqual(count, 2);

    bus.off('test:event', listener1);
    bus.emit('test:event', { value: 'test' });
    assert.strictEqual(count, 3); // Apenas listener2 executou
  });

  it('deve permitir remover todos os listeners de um evento', () => {
    const bus = new EventBus<TestEvents>();
    let count = 0;

    bus.on('test:event', () => { count++; });
    bus.on('test:event', () => { count++; });

    bus.offAll('test:event');
    bus.emit('test:event', { value: 'test' });

    assert.strictEqual(count, 0);
  });

  it('deve executar listener apenas uma vez com once', () => {
    const bus = new EventBus<TestEvents>();
    let count = 0;

    bus.once('test:event', () => { count++; });

    bus.emit('test:event', { value: 'test' });
    bus.emit('test:event', { value: 'test' });
    bus.emit('test:event', { value: 'test' });

    assert.strictEqual(count, 1);
  });

  it('deve retornar contagem correta de listeners', () => {
    const bus = new EventBus<TestEvents>();

    assert.strictEqual(bus.listenerCount('test:event'), 0);

    bus.on('test:event', () => {});
    bus.on('test:event', () => {});

    assert.strictEqual(bus.listenerCount('test:event'), 2);
  });

  it('deve retornar nomes de eventos com listeners', () => {
    const bus = new EventBus<TestEvents>();

    bus.on('test:event', () => {});
    bus.on('test:number', () => {});

    const events = bus.eventNames();
    assert.strictEqual(events.length, 2);
    assert(events.includes('test:event'));
    assert(events.includes('test:number'));
  });

  it('deve funcionar com unsubscribe retornado por on', () => {
    const bus = new EventBus<TestEvents>();
    let count = 0;

    const unsubscribe = bus.on('test:event', () => { count++; });

    bus.emit('test:event', { value: 'test' });
    assert.strictEqual(count, 1);

    unsubscribe();
    bus.emit('test:event', { value: 'test' });
    assert.strictEqual(count, 1); // Não incrementou
  });

  it('deve manter tipagem correta entre diferentes eventos', () => {
    const bus = new EventBus<TestEvents>();
    let stringValue = '';
    let numberValue = 0;

    bus.on('test:event', (data) => {
      stringValue = data.value; // TypeScript sabe que é string
    });

    bus.on('test:number', (data) => {
      numberValue = data.count; // TypeScript sabe que é number
    });

    bus.emit('test:event', { value: 'hello' });
    bus.emit('test:number', { count: 42 });

    assert.strictEqual(stringValue, 'hello');
    assert.strictEqual(numberValue, 42);
  });
});

