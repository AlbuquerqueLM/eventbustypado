/**
 * Tipo para um listener de evento.
 * Recebe os dados do evento como parâmetro.
 */
export type EventListener<T = any> = (data: T) => void;

/**
 * Tipo para um mapa de eventos.
 * Cada chave é o nome do evento e o valor é o tipo de dados que ele carrega.
 */
export type EventMap = Record<string, any>;

/**
 * Tipo auxiliar para extrair o tipo de dados de um evento específico.
 */
export type EventData<T extends EventMap, K extends keyof T> = T[K];

/**
 * Tipo auxiliar para extrair todos os nomes de eventos de um EventMap.
 */
export type EventName<T extends EventMap> = keyof T;

