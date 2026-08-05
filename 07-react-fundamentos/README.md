# 📚 Módulo 07 — React 19: Componentização, JSX/TSX & Estado

> **Tempo estimado:** 12 a 15 horas  
> **Objetivo:** Compreender a filosofia declarativa do **React 19**, o funcionamento da Virtual DOM / React Fiber, o uso de componentes funcionais tipados em TSX, repasse de Props e gerenciamento de estado local com **`useState`**.

---

## 🎯 Objetivos de Aprendizagem

Ao final deste módulo, você será capaz de:
1. Compreender o modelo mental do React: **"A UI é uma função do Estado: `UI = f(State)`"**.
2. Entender como a Virtual DOM realiza a reconciliação (*diffing algorithm*) e a importância vital de **keys únicas e estáveis** no `.map()`.
3. Tratar o estado do React como **estritamente imutável** (nunca mutar arrays ou objetos do `useState` diretamente).
4. Trabalhar com formulários controlados (*Controlled Components*) vs formulários não controlados (*Uncontrolled Components*).

---

## 📖 1. Teoria & Conceitos Avançados

### 1. Reconciliação e Arquitetura do React Fiber

O React mantém uma cópia leve da árvore DOM em memória RAM chamada **Virtual DOM**. Quando o estado de um componente muda:

```
[ Estado Muda ] ──► [ Cria Nova Virtual DOM ] ──► [ Algoritmo Fiber Diffing (Compara com VDOM Antiga) ]
                                                                       │
                                                                       ▼
                                                    [ Aplica APENAS as Mutações no DOM Real ]
```

> [!WARNING]
> **Por que NUNCA usar `key={index}` ou `key={Math.random()}`?**  
> Se a ordem dos itens da lista mudar (ex: um motorista for deletado ou filtrado), usar o `index` faz o React reaproveitar o componente errado e manter estados internos desatualizados. Usar `Math.random()` força a destruição e recriação de TODOS os nós da DOM em todo re-render! Usar sempre o **ID único e estável** do registro do banco.

---

## 🔬 2. Bastidores & Sob o Capô: Controlled vs Uncontrolled Components

| Recurso | Controlled Components (`useState`) | Uncontrolled Components (`useRef` / `FormData`) |
| :--- | :--- | :--- |
| **Fonte da Verdade** | Estado do React (`useState`) | O próprio elemento DOM nativo |
| **Validação em Tempo Real** | ✅ Instantânea a cada tecla digitada | ⚡ Executada apenas no envio do formulário |
| **Performance de Render** | Re-renderiza o componente a cada caractere | Zero re-renders durante a digitação! |
| **Uso Ideal** | Autocomplete, validação visual em tempo real | Formulários gigantes de cadastro simples |

---

## 💻 3. Código em Ação: Como a IA faz vs Como o Sênior faz

### Cenário: Atualizações de Objetos e Listas no Estado do React

#### ❌ Como a IA normalmente faz (Muta o objeto direto - React não atualiza a tela):
```tsx
const [motorista, setMotorista] = useState({ nome: "Carlos", ativo: true });

function inativar() {
  // Mutação direta: O React compara a referência do objeto (prevState === nextState) e NÃO re-renderiza!
  motorista.ativo = false;
  setMotorista(motorista);
}
```

#### ✅ Como um Engenheiro Frontend Sênior faz (Imutabilidade + Functional Updates):
```tsx
const [motorista, setMotorista] = useState<Motorista>({ id: "1", nome: "Carlos", ativo: true });

function inativar() {
  // Retorna um NOVO objeto clonando as propriedades anteriores:
  setMotorista((prev) => ({ ...prev, ativo: false }));
}
```

---

## 🧠 4. Como um Engenheiro Sênior Pensa

1. **"Lift State Up When Needed":** Se dois componentes irmãos precisam dos mesmos dados, mova o estado para o componente pai comum mais próximo e passe via props.
2. **"Single Source of Truth":** Evite duplicar dados derivados no `useState`. Se uma lista de motoristas filtrados pode ser calculada a partir da lista original e da palavra de busca, calcule direto durante a renderização sem criar um estado separado!

---

## ❓ 5. Perguntas de Entrevista Técnica

1. **O que é o JSX/TSX e o que acontece com ele após a compilação?**  
   *Resposta esperada:* JSX é uma extensão de sintaxe que permite escrever estruturas parecidas com HTML dentro do JavaScript. Após a compilação pelo Babel/Esbuild, o JSX é transformado em chamadas de função `jsx('div', { children: ... })` (React 17+).

2. **Qual a diferença entre passar um valor direto `setContador(contador + 1)` e uma função callback `setContador(prev => prev + 1)`?**  
   *Resposta esperada:* Passar a função callback garante que você está acessando o estado mais recente e atualizado no momento da execução, prevenindo bugs quando ocorrem múltiplas atualizações assíncronas agrupadas (*stale state*).

---

## 📋 6. Checklist de Revisão

- [ ] Entendo como a Virtual DOM e o algoritmo de reconciliação Fiber funcionam.
- [ ] Sei atualizar estados de Objetos e Arrays sem mutar a referência antiga.
- [ ] Todas as listas com `.map()` utilizam uma `key` única e estável (ex: `key={motorista.id}`).
- [ ] Evito duplicação de dados derivados no `useState`.
