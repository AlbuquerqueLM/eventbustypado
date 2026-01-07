# Event Bus Tipado

Sempre que precisava de um sistema de eventos em TypeScript, acabava usando bibliotecas genéricas que não me davam segurança de tipos. Passar eventos sem saber exatamente quais dados cada evento carregava era frustrante e gerava bugs em tempo de execução. Queria algo que me garantisse que estou usando os eventos corretos com os dados corretos.

Criei um sistema de eventos totalmente tipado usando generics e inferência avançada do TypeScript. Agora, quando registro um listener, o TypeScript sabe exatamente qual tipo de dados aquele evento vai receber. É uma forma de ter segurança de tipos em um padrão que normalmente é bem dinâmico.

## O Conceito Técnico

O projeto demonstra recursos avançados do TypeScript:

- **Generics**: Uso de tipos genéricos para criar um sistema flexível mas tipado
- **Inferência de Tipos**: O TypeScript infere automaticamente os tipos baseado no evento
- **Mapped Types**: Criação de tipos derivados para mapear eventos e seus dados
- **Type Safety**: Garantia em tempo de compilação de que os tipos estão corretos

## Sugestão pra uso

```typescript
import { EventBus } from './event-bus';

// Definir tipos de eventos
interface Events {
  'user:login': { userId: string; email: string };
  'user:logout': { userId: string };
  'order:created': { orderId: string; total: number };
}

// Criar instância tipada
const bus = new EventBus<Events>();

// Registrar listeners (totalmente tipado!)
bus.on('user:login', (data) => {
  console.log(data.userId, data.email); // TypeScript sabe os tipos!
});

// Emitir eventos (validação de tipos)
bus.emit('user:login', { userId: '123', email: 'user@example.com' });
```

## Estrutura

- `event-bus.ts`: Implementação principal do EventBus tipado
- `types.ts`: Tipos auxiliares e utilitários
- `examples/`: Exemplos práticos de uso
- `tests/`: Testes unitários

Agradeço a atenção. 
