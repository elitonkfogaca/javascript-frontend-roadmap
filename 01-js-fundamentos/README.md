# 📚 Módulo 01 — Fundamentos do JavaScript Moderno (ES6+), Event Loop & Memória

> **Tempo estimado:** 10 a 12 horas  
> **Objetivo:** Compreender a fundo a arquitetura do ecossistema JavaScript: V8 Engine, gestão de memória (Call Stack vs Heap), Event Loop (Call Stack, Task Queue, Microtask Queue), Escopo (`var`/`let`/`const`), Closures, Mutabilidade vs Imutabilidade de Objetos (`Object.freeze`, Spread, `structuredClone`) e estruturas de dados (`Array`, `Object`, `Map`, `Set`).

---

## 🎯 Objetivos de Aprendizagem

Ao final deste módulo, você será capaz de:
1. Compreender a alocação de memória na V8: **Valores primitivos na Call Stack vs Objetos/Arrays no Heap**.
2. Entender que variáveis em JavaScript apontam para **referências de memória** quando lidam com objetos/arrays.
3. Dominar a diferença entre `==` (coerção dinâmica de tipo), `===` (igualdade estrita de valor/referência) e `Object.is()`.
4. Dominar as estruturas de dados fundamentais: `Array`, `Object`, `Map` e `Set` (tabela Hash O(1)).
5. Dominar o modelo de concorrência do JavaScript: **Call Stack, Microtask Queue (Promises) e Macrotask Queue (setTimeout)**.
6. Entender a pegadinha clássica de cópia rasa (*Shallow Copy*) vs cópia profunda (*Deep Copy*) com `structuredClone()`.

---

## 📖 1. Teoria & Conceitos Avançados

### 1. Variáveis são Referências: V8 Call Stack vs Memory Heap

No JavaScript, os tipos são divididos em duas categorias:
- **Primitivos** (`number`, `string`, `boolean`, `null`, `undefined`, `symbol`, `bigint`): Armazenados diretamente na **Call Stack** por cópia de valor.
- **Objetos / Referências** (`Object`, `Array`, `Function`, `Map`, `Set`): O objeto real reside no **Memory Heap**, e a variável guarda apenas o ponteiro do endereço de memória.

```javascript
let motoristaA = { nome: "Carlos", cnh: "12345" };
let motoristaB = motoristaA; // b aponta para O MESMO ENDEREÇO do Heap!

motoristaB.nome = "Eduardo";
console.log(motoristaA.nome); // "Eduardo" <--- Ambos alteraram o mesmo objeto no Heap!
```

Visualmente na memória V8:

```
┌───────────────────────────┐                ┌────────────────────────────────────────────────────────┐
│        CALL STACK         │                │                      MEMORY HEAP                       │
├───────────────────────────┤                ├────────────────────────────────────────────────────────┤
│ motoristaA ───────────────┼───────────────►│ { nome: "Eduardo", cnh: "12345" }                      │
│ motoristaB ───────────────┼───────────────┘ (Endereço RAM: 0x004F1A)                                │
└───────────────────────────┘                └────────────────────────────────────────────────────────┘
```

---

### 2. Mutabilidade vs Imutabilidade de Tipos

| Tipo | Categoria | Mutável? | Exemplo de Comportamento |
| :--- | :--- | :--- | :--- |
| `number`, `string`, `boolean` | Primitivo | ❌ Imutável | `"carlos".toUpperCase()` cria uma NOVA string na memória. |
| `Array` | Referência | ✅ Mutável | `arr.push(10)` altera o array existente in-place. |
| `Object` | Referência | ✅ Mutável | `obj.ativo = false` altera a propriedade no Heap. |
| `Map` / `Set` | Referência | ✅ Mutável | `set.add(1)` modifica a estrutura da Hash Table. |

---

### 3. Comparação: `==` vs `===` vs `Object.is()`

- **`==` (Coerção Coercitiva)**: Converte os operandos para o mesmo tipo antes de comparar (fonte de bugs imperdoáveis).
- **`===` (Igualdade Estrita)**: Compara tipo E valor para primitivos; para objetos, compara se a **referência de memória no Heap é idêntica**.
- **`Object.is()`**: Similar a `===`, porém trata corretamente exceções do JS como `NaN === NaN` (que no `===` dá `false`, mas no `Object.is` dá `true`) e `-0 === +0`.

```javascript
const a = [1, 2];
const b = [1, 2];

console.log(a == b);   // false (Endereços no Heap são diferentes)
console.log(a === b);  // false (Sua referência de memória não é idêntica)
console.log(a === a);  // true (Apontam para a mesma referência)
```

---

### 4. Tabela Comparativa de Coleções em JS

| Estrutura | Sintaxe | Ordenada? | Chaves Permitidas | Performance Busca | Uso Recomendado |
| :--- | :--- | :---: | :---: | :---: | :--- |
| `Array` | `[1, 2, 3]` | ✅ Sim | Índices Numéricos (`0, 1...`) | **O(n)** (com `.find()`) | Listas sequenciais de itens. |
| `Object` | `{ k: "v" }` | ❌ Não (chave) | `String` ou `Symbol` | **O(1)** | DTOs, registros de dados, entidades. |
| `Set` | `new Set([1, 2])` | ✅ Inserção | Apenas Valores Únicos | **O(1)** com `.has()` | Eliminar duplicados instantaneamente. |
| `Map` | `new Map()` | ✅ Inserção | **Qualquer Tipo** (até Objetos!) | **O(1)** com `.get()` | Mapeamentos dinâmicos de alta frequência. |

---

## 🔬 2. Bastidores & Sob o Capô: O Event Loop da V8 Engine

O JavaScript é **single-threaded** (uma única thread principal roda seu código). Para processar eventos sem travar a tela (*freezar a UI*), o navegador utiliza a arquitetura do Event Loop:

```
┌────────────────────────────────────────────────────────┐
│                      CALL STACK                        │ (Funções síncronas empilhadas)
└──────────────────────────┬─────────────────────────────┘
                           │ (Quando a Stack fica VAZIA)
                           ▼
┌────────────────────────────────────────────────────────┐
│                 MICROTASK QUEUE                        │ (Promises, queueMicrotask) -> PRIORIDADE TOTAL!
└──────────────────────────┬─────────────────────────────┘
                           │ (Executa TODAS as Microtasks até esvaziar)
                           ▼
┌────────────────────────────────────────────────────────┐
│                 MACROTASK QUEUE                        │ (setTimeout, setInterval, I/O, eventos de DOM)
└────────────────────────────────────────────────────────┘
```

> [!IMPORTANT]
> **Ordem de Execução Fatos Ocultos:**  
> Sempre que a Call Stack esvazia, o Event Loop **esvazia completamente a Microtask Queue** antes de pegar a PRIMEIRA Macrotask da fila. É por isso que `Promise.resolve().then(...)` executa ANTES de um `setTimeout(..., 0)`.

---

## 🤖 3. Código em Ação: Como a IA faz vs Como o Sênior faz

### Cenário: Pegadinha de Cópia Rasa (*Shallow Copy*) vs Cópia Profunda (*Deep Copy*)

#### ❌ Como a IA normalmente faz (Cópia rasa com Spread que vaza mutação em objetos aninhados):
```javascript
const motoristaOriginal = {
  nome: "Carlos",
  telemetria: { velocidadeMax: 90, ultimosEventos: ["GPS_OK"] }
};

// Cópia Rasa usando Spread operator (...):
const copia = { ...motoristaOriginal };

// Muta o objeto interno aninhado:
copia.telemetria.velocidadeMax = 120;

// BUG GRAVE: O objeto original TAMBÉM FOI MUTADO porque o Spread só clona o 1º nível!
console.log(motoristaOriginal.telemetria.velocidadeMax); // 120! <--- BUG DE ESTADO!
```

#### ✅ Como um Engenheiro Frontend Sênior faz (Deep Copy Nativo com `structuredClone`):
```javascript
const motoristaOriginal = {
  nome: "Carlos",
  telemetria: { velocidadeMax: 90, ultimosEventos: ["GPS_OK"] }
};

// Deep Copy Nativo suportado pelos navegadores modernos e Node.js 17+:
const copiaProfunda = structuredClone(motoristaOriginal);

copiaProfunda.telemetria.velocidadeMax = 120;

// O objeto original permanece 100% Intacto e Seguro:
console.log(motoristaOriginal.telemetria.velocidadeMax); // 90 ✅
```

---

## 🧠 4. Como um Engenheiro Sênior Pensa

1. **"Never Mutate State Directly":** No ecossistema React/Redux/Zustand, os seletores comparam a referência da memória (`prevState === nextState`). Se você mutar um objeto com `.push()` ou `obj.ativo = false`, a referência continua sendo a mesma e o componente **não re-renderiza na tela**.
2. **"Declarative over Imperative":** Prefira usar `.map()`, `.filter()` e `.reduce()` em vez de laços `for(let i=0)` imperativos. Código declarativo é mais fácil de testar, ler e manter.

---

## ❓ 5. Perguntas de Entrevista Técnica

1. **Qual é o resultado impresso no console do código abaixo e por quê?**
   ```javascript
   console.log("A");
   setTimeout(() => console.log("B"), 0);
   Promise.resolve().then(() => console.log("C"));
   console.log("D");
   ```
   *Resposta esperada:* Imprime **A, D, C, B**.  
   *Justificativa:* "A" e "D" rodam de forma síncrona na Call Stack. `Promise.resolve()` vai para a Microtask Queue (executada logo após a stack esvaziar, imprimindo "C"). `setTimeout` vai para a Macrotask Queue (executada por último, imprimindo "B").

2. **O que é uma Closure em JavaScript?**  
   *Resposta esperada:* Closure é a combinação de uma função empacotada com referências ao seu estado léxico ao redor. Uma closure dá a uma função interna acesso ao escopo de uma função externa mesmo depois que a função externa já foi executada e encerrada.

---

## 📋 6. Checklist de Revisão

- [ ] Entendo a alocação de memória V8 (Call Stack para primitivos, Heap para objetos/referências).
- [ ] Entendo perfeitamente a ordem de execução do Event Loop (Call Stack, Microtasks, Macrotasks).
- [ ] Sei a diferença de escopo entre `var`, `let` e `const`.
- [ ] Sei o perigo do Shallow Copy (`{...obj}`) em objetos aninhados e como resolver com `structuredClone()`.
- [ ] Sei usar `Array`, `Object`, `Set` e `Map` escolhendo a estrutura correta para a performance necessária.
