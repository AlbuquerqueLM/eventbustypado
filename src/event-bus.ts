import type { EventMap, EventListener, EventName, EventData } from './types';

/**
 * EventBus tipado que permite registrar e emitir eventos com segurança de tipos.
 * 
 * @template T - Mapa de eventos onde cada chave é o nome do evento e o valor é o tipo de dados
 * 
 * @example
 * ```typescript
 * interface Events {
 *   'user:login': { userId: string };
 * }
 * const bus = new EventBus<Events>();
 * bus.on('user:login', (data) => {
 *   console.log(data.userId); // TypeScript sabe que userId existe!
 * });
 * ```
 */
export class EventBus<T extends EventMap = EventMap> {
  private listeners: Map<keyof T, Set<EventListener<any>>> = new Map();

  /**
   * Registra um listener para um evento específico.
   * 
   * @param event - Nome do evento
   * @param listener - Função que será chamada quando o evento for emitido
   * @returns Função para remover o listener
   */
  on<K extends EventName<T>>(
    event: K,
    listener: EventListener<EventData<T, K>>
  ): () => void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }

    const eventListeners = this.listeners.get(event)!;
    eventListeners.add(listener);

    // Retornar função para remover o listener
    return () => {
      eventListeners.delete(listener);
      if (eventListeners.size === 0) {
        this.listeners.delete(event);
      }
    };
  }

  /**
   * Registra um listener que será executado apenas uma vez.
   * 
   * @param event - Nome do evento
   * @param listener - Função que será chamada quando o evento for emitido
   */
  once<K extends EventName<T>>(
    event: K,
    listener: EventListener<EventData<T, K>>
  ): void {
    const unsubscribe = this.on(event, ((data: EventData<T, K>) => {
      unsubscribe();
      listener(data);
    }) as EventListener<EventData<T, K>>);
  }

  /**
   * Remove um listener específico de um evento.
   * 
   * @param event - Nome do evento
   * @param listener - Listener a ser removido
   */
  off<K extends EventName<T>>(
    event: K,
    listener: EventListener<EventData<T, K>>
  ): void {
    const eventListeners = this.listeners.get(event);
    if (eventListeners) {
      eventListeners.delete(listener);
      if (eventListeners.size === 0) {
        this.listeners.delete(event);
      }
    }
  }

  /**
   * Remove todos os listeners de um evento específico.
   * 
   * @param event - Nome do evento (opcional, se não fornecido remove todos)
   */
  offAll(event?: EventName<T>): void {
    if (event) {
      this.listeners.delete(event);
    } else {
      this.listeners.clear();
    }
  }

  /**
   * Emite um evento, chamando todos os listeners registrados.
   * 
   * @param event - Nome do evento
   * @param data - Dados do evento (deve corresponder ao tipo definido no EventMap)
   */
  emit<K extends EventName<T>>(event: K, data: EventData<T, K>): void {
    const eventListeners = this.listeners.get(event);
    if (eventListeners) {
      eventListeners.forEach(listener => {
        try {
          listener(data);
        } catch (error) {
          console.error(`Erro ao executar listener do evento "${String(event)}":`, error);
        }
      });
    }
  }

  /**
   * Retorna o número de listeners registrados para um evento.
   * 
   * @param event - Nome do evento
   * @returns Número de listeners
   */
  listenerCount(event: EventName<T>): number {
    return this.listeners.get(event)?.size ?? 0;
  }

  /**
   * Retorna todos os nomes de eventos que têm listeners registrados.
   * 
   * @returns Array com os nomes dos eventos
   */
  eventNames(): EventName<T>[] {
    return Array.from(this.listeners.keys());
  }
}

