# 📚 Módulo 06 — TypeScript: Tipagem Estática, Generics & Utility Types

> **Tempo estimado:** 12 a 15 horas  
> **Objetivo:** Adicionar segurança de tipos estáticos às aplicações JavaScript, dominando a diferença entre **`interface` vs `type`**, **Generics (`<T>`)**, **Utility Types (`Partial`, `Pick`, `Omit`, `Record`, `Awaited`)**, **Type Narrowing** e constantes imutáveis com **`as const`**.

---

## 🎯 Objetivos de Aprendizagem

Ao final deste módulo, você será capaz de:
1. Compreender a diferença prática entre `interface` (expansível via declaração) e `type` (uniões e tipos complexos).
2. Criar funções e estruturas reusáveis com **Generics (`<T>`)** e restrições (`<T extends Record<string, unknown>>`).
3. Utilizar **Utility Types** para evitar duplicar interfaces no projeto:
   - `Partial<T>`, `Required<T>`, `Readonly<T>`.
   - `Pick<T, K>`, `Omit<T, K>`, `Record<K, T>`.
   - `ReturnType<T>`, `Awaited<T>`.
4. Aplicar **Type Narrowing** (`typeof`, `instanceof`, `in`, Discriminated Unions).

---

## 📖 1. Teoria & Conceitos Avançados

### 1. `interface` vs `type`: Matriz Comparativa

| Recurso | `interface` | `type` |
| :--- | :---: | :---: |
| **Modelagem de Objetos** | ✅ Excelente | ✅ Excelente |
| **Unions (`string \| number`)** | ❌ Não suporta | ✅ Suporta nativamente |
| **Declaration Merging (Reabertura)** | ✅ **SIM** (Permite estender libs de terceiros) | ❌ Não suporta |
| **Mapeamento de Chaves / Tuplas** | ❌ Limitado | ✅ Suporta Mapped Types |

---

## 🔬 2. Bastidores & Sob o Capô: Utility Types Matrix

```typescript
export interface Motorista {
  id: string;
  nome: string;
  cpf: string;
  cnh: string;
  ativo: boolean;
  criadoEm: string;
}

// 1. DTO de Criação: Remove 'id' e 'criadoEm' gerados pelo banco
export type MotoristaCreateDTO = Omit<Motorista, "id" | "criadoEm">;

// 2. DTO de Atualização: ID obrigatório, demais campos opcionais
export type MotoristaUpdateDTO = Pick<Motorista, "id"> & Partial<Omit<Motorista, "id">>;

// 3. Leitura Imutável: Garante que os campos não sofram atribuições acidentais
export type MotoristaReadonly = Readonly<Motorista>;

// 4. Mapeamento por Categoria: Mapeia status para mensagens de aviso
export type MensagensStatus = Record<"ATIVO" | "INATIVO" | "BLOQUEADO", string>;
```

---

## 💻 3. Código em Ação: Como a IA faz vs Como o Sênior faz

### Cenário: Tipagem de Resposta API Genérica com Unidade Discriminada (Discriminated Union)

#### ❌ Como a IA normalmente faz (Usa `any` ou tipos soltos sem discriminação):
```typescript
// NUNCA use 'any'! Cancela o autocomplete e esconde erros no build:
function processarResposta(data: any) {
  return data.resultado;
}
```

#### ✅ Como um Engenheiro Frontend Sênior faz (Generics `<T>` + Discriminated Unions):
```typescript
export type EventoTelemetria =
  | { tipo: "VELOCIDADE"; velocidadeKm: number; limiteExcedido: boolean }
  | { tipo: "PARADA"; duracaoMinutos: number; localizacao: string }
  | { tipo: "MANUTENCAO"; codigoErro: string };

// Type Narrowing com discriminação estrita:
export function processarEvento(evento: EventoTelemetria): string {
  switch (evento.tipo) {
    case "VELOCIDADE":
      return `Velocidade registrada: ${evento.velocidadeKm} km/h`;
    case "PARADA":
      return `Veículo parado em ${evento.localizacao} por ${evento.duracaoMinutos} min`;
    case "MANUTENCAO":
      return `Alerta de Manutenção! Código: ${evento.codigoErro}`;
  }
}
```

---

## 🧠 4. Como um Engenheiro Sênior Pensa

1. **"Strict Mode Always":** Mantenha o `"strict": true` ativado no `tsconfig.json`. Ative a regra ESLint `no-explicit-any` para proibir qualquer uso acidental de `any`.
2. **"Derive Types, Don't Duplicate":** Use o operador `typeof` e `keyof` para derivar tipos diretamente de objetos de configuração ou enums imutáveis (`as const`).

---

## ❓ 5. Perguntas de Entrevista Técnica

1. **Qual é a diferença entre `unknown` e `any` em TypeScript?**  
   *Resposta esperada:* `any` desliga totalmente a verificação de tipos do compilador. `unknown` é a contraparte segura de `any`: ele aceita qualquer valor atribuído, mas você NÃO PODE acessar propriedades ou executar métodos sem antes realizar o **Type Narrowing** (checagem do tipo real).

2. **O que é o modifier `as const` (const assertions) e qual sua utilidade?**  
   *Resposta esperada:* Transforma todas as propriedades de um objeto/array em `readonly` e infere os tipos literais exatos dos valores em vez de tipos genéricos como `string` ou `number`.

---

## 📋 6. Checklist de Revisão

- [ ] Arquivo `tsconfig.json` configurado com `"strict": true`.
- [ ] Zero uso do tipo `any` no código.
- [ ] Uso adequado de Generics `<T>` para respostas de API e componentes reutilizáveis.
- [ ] Uso de Utility Types (`Partial`, `Pick`, `Omit`, `Record`) para criar DTOs limpos.
