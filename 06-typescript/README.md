# 📚 Módulo 06 — TypeScript: Tipagem Estática, Generics & Utility Types

> **Tempo estimado:** 12 a 15 horas  
> **Objetivo:** Adicionar segurança de tipos estáticos às aplicações JavaScript, dominando a diferença entre **`interface` vs `type`**, **Generics (`<T>`)**, **Utility Types (`Partial`, `Pick`, `Omit`, `Record`)**, **Type Narrowing** e constantes imutáveis com **`as const`**.

---

## 🎯 Objetivos de Aprendizagem

Ao final deste módulo, você será capaz de:
1. Compreender a diferença prática entre `interface` (expansível via declaração) e `type` (uniões e tipos complexos).
2. Criar funções e estruturas reusáveis com **Generics (`<T>`)**.
3. Utilizar **Utility Types** para evitar duplicar interfaces no projeto:
   - `Partial<T>`: torna todos os campos opcionais.
   - `Omit<T, K>`: remove campos específicos.
   - `Pick<T, K>`: seleciona apenas determinados campos.
   - `Record<K, T>`: mapeia chaves para tipos de valores.
4. Aplicar **Type Narrowing** (`typeof`, `instanceof`, `in`, Discriminated Unions).

---

## 📖 1. Teoria & Conceitos Avançados

### 1. `interface` vs `type`: Quando usar cada um?

* **`interface`**: Ideal para definir a forma de **Objetos** e contratos de classes. Suporta *Declaration Merging* (reabertura de interfaces por arquivos/bibliotecas externas).
* **`type`**: Ideal para **Unions** (`type Status = "ATIVO" | "INATIVO"`), **Tuplas**, tipos primitivos e manipulações avançadas com `keyof` e Mapped Types.

---

## 🔬 2. Bastidores & Sob o Capô: Generics & Utility Types

### Reutilização de Tipos com Utility Types

Para evitar a duplicação de interfaces ao lidar com DTOs de criação, atualização e respostas da API do backend:

```typescript
export interface Motorista {
  id: string;
  nome: string;
  cpf: string;
  cnh: string;
  ativo: boolean;
  criadoEm: string;
}

// DTO de Criação: Remove 'id' e 'criadoEm' gerados pelo banco
export type MotoristaCreateDTO = Omit<Motorista, "id" | "criadoEm">;

// DTO de Atualização: ID obrigatório, demais campos opcionais
export type MotoristaUpdateDTO = Pick<Motorista, "id"> & Partial<Omit<Motorista, "id">>;
```

---

## 💻 3. Código em Ação: Como a IA faz vs Como o Sênior faz

### Cenário: Tipagem de Resposta API Genérica

#### ❌ Como a IA normalmente faz (Usa `any` - Cancela a checagem do compilador):
```typescript
// NUNCA use 'any'! Cancela o autocomplete e esconde erros no build:
function processarResposta(data: any) {
  return data.resultado;
}
```

#### ✅ Como um Engenheiro Frontend Sênior faz (Generics `<T>` + Type Narrowing):
```typescript
export interface ApiResponse<T> {
  sucesso: boolean;
  dados: T;
  mensagem?: string;
  timestamp: string;
}

export function processarRespostaGenerica<T>(resposta: ApiResponse<T>): T | null {
  if (!resposta.sucesso) {
    console.error("Erro na API:", resposta.mensagem);
    return null;
  }
  return resposta.dados;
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
