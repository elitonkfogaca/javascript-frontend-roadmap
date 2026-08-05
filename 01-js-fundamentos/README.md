# 📚 Módulo 01 — Fundamentos do JavaScript Moderno (ES6+), Event Loop & Memória

> **Tempo estimado:** 10 a 12 horas  
> **Objetivo:** Compreender a fundo a arquitetura do ecossistema JavaScript: Event Loop (Call Stack, Task Queue, Microtask Queue), Escopo (`var`/`let`/`const`), Closures, Mutabilidade vs Imutabilidade de Objetos (`Object.freeze`, Spread, Destructuring) e métodos modernos funcionais de array (`map`, `filter`, `reduce`).

---

## 🎯 Objetivos de Aprendizagem

Ao final deste módulo, você será capaz de:
1. Dominar o modelo de concorrência do JavaScript: **Call Stack, Microtask Queue (Promises) e Macrotask Queue (setTimeout)**.
2. Compreender a diferença entre valores primitivos (passados por cópia) e objetos/arrays (passados por referência de memória).
3. Entender a importância da **Imutabilidade** na prevenção de bugs de re-renderização em aplicações React/Vue.
4. Utilizar recursos ES6+ idiomáticos: Destructuring, Rest/Spread (`...`), Template Literals, Arrow Functions e métodos funcionais imutáveis.

---

## 📖 1. Teoria & Conceitos Avançados

### 1. Escopo e Hoisting: `var` vs `let` vs `const`

* **`var`**: Possui escopo de função ou global. Sofre *Hoisting* completo (é declarada no topo do escopo inicializada como `undefined`). Pode ser re-declarada.
* **`let`**: Possui escopo de bloco (`{}`). Sofre Hoisting, mas fica na **TDZ (Temporal Dead Zone)** até a linha de inicialização. Não pode ser re-declarada no mesmo escopo.
* **`const`**: Possui escopo de bloco e fica na TDZ. Não pode ser re-atribuída. **Atenção:** `const` impede a reatribuição da variável, mas NÃO torna o conteúdo de um objeto ou array imutável!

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

## 💻 3. Código em Ação: Como a IA faz vs Como o Sênior faz

### Cenário: Atualização Imutável de Coleção de Caminhões/Frota

#### ❌ Como a IA normalmente faz (Mutando o array original - Causa bugs de estado no React):
```javascript
function adicionarCaminhao(frota, novoCaminhao) {
  // Muta o array original diretamente!
  frota.push(novoCaminhao); 
  return frota;
}
```

#### ✅ Como um Engenheiro Frontend Sênior faz (Imutabilidade com Spread & Deep Copy):
```javascript
function adicionarCaminhao(frota, novoCaminhao) {
  // Retorna um NOVO array mantendo a imutabilidade estrita:
  return [
    ...frota,
    {
      ...novoCaminhao,
      id: crypto.randomUUID(),
      cadastradoEm: new Date().toISOString()
    }
  ];
}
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

- [ ] Entendo perfeitamente a ordem de execução do Event Loop (Call Stack, Microtasks, Macrotasks).
- [ ] Sei a diferença de escopo entre `var`, `let` e `const`.
- [ ] Entendo por que a mutação direta de objetos/arrays é um anti-pattern no Frontend moderno.
- [ ] Sei usar `map`, `filter` e `reduce` para transformar dados de APIs de forma imutável.
