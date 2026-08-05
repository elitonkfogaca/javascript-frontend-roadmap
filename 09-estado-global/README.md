# 📚 Módulo 09 — Gerenciamento de Estado Global com Zustand & Context API

> **Tempo estimado:** 10 a 12 horas  
> **Objetivo:** Gerenciar o estado global da aplicação Frontend sem sofrer com o "Prop Drilling" (passar props por dezenas de níveis), dominando o **Zustand** (biblioteca leve e performática sem boilerplate) e a Context API nativa com `useReducer`.

---

## 🎯 Objetivos de Aprendizagem

Ao final deste módulo, você será capaz de:
1. Compreender a diferença entre **Estado Local** (componente único) e **Estado Global** (compartilhado por rotas/páginas).
2. Dominar a biblioteca **Zustand**: criação de stores, seletores atômicos de estado e middlewares de persistência (`persist` em `localStorage`).
3. Compreender o padrão Reducer (`useReducer`) e o fluxo de alteração previsível baseado em **Actions e Dispatch**.
4. Evitar re-renders desnecessários utilizando **Seletores Atômicos** no Zustand.

---

## 📖 1. Teoria & Conceitos Avançados

### 1. Matriz de Escolha de Gerenciamento de Estado

| Solução | Arquitetura | Re-renders | Boilerplate | Uso Ideal |
| :--- | :--- | :--- | :--- | :--- |
| **`useState` / `useReducer`** | Local ao Componente | Apenas na árvore local | 🟢 Mínimo | Modais, inputs, abas locais |
| **Context API Nativa** | Dentro da Árvore React | 🔴 **Re-renderiza todos os inscritos** no Provider | 🟡 Médio | Dados estáticos (Tema, Idioma) |
| **Zustand** | **Fora da Árvore React** (Subscrições) | 🟢 **Apenas se o seletor atômico mudar** | 💎 Quase Zero | **Estado Global da Aplicação** |
| **Redux Toolkit** | Centralizado estrito | 🟢 Otimizado via seletores | 🔴 Alto | Aplicações legadas enterprise |

---

## 🔬 2. Bastidores & Sob o Capô: Subscrições Fora da Árvore React no Zustand

```
Context API (Re-renders Globais):
[ Provider (valor mudou) ]
   ├──► [ Componente A (usa valor A) ] -> Re-renderiza!
   └──► [ Componente B (usa valor B) ] -> RE-RENDERIZA MESMO SEM MUDAR B!

Zustand (Subscrição Atômica por Ponteiro):
[ Store Zustand (Fora do React) ]
   ├──► Subscrição Direta A ──► [ Componente A (seletor A) ] -> Re-renderiza APENAS se A mudar!
   └──► Subscrição Direta B ──► [ Componente B (seletor B) ] -> Permanece intacto!
```

---

## 💻 3. Código em Ação: Como a IA faz vs Como o Sênior faz

### Cenário: Store Global de Preferências da Frota e Filtros

#### ❌ Como a IA normalmente faz (Importa a store inteira - Causa re-render global desnecessário):
```tsx
// Consome a store inteira sem seletor: Qualquer mudança em qualquer lugar da store RE-RENDERIZA o componente!
const store = useFrotaStore();
```

#### ✅ Como um Engenheiro Frontend Sênior faz (Store Tipada + Seletores Atômicos + Persistência):
```tsx
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface FiltrosFrota {
  busca: string;
  apenasAtivos: boolean;
}

interface FrotaStoreState {
  tema: "light" | "dark";
  filtros: FiltrosFrota;
  alternarTema: () => void;
  setFiltros: (novos: Partial<FiltrosFrota>) => void;
}

export const useFrotaStore = create<FrotaStoreState>()(
  persist(
    (set) => ({
      tema: "dark",
      filtros: { busca: "", apenasAtivos: true },
      alternarTema: () => set((s) => ({ tema: s.tema === "light" ? "dark" : "light" })),
      setFiltros: (novos) => set((s) => ({ filtros: { ...s.filtros, ...novos } })),
    }),
    { name: "frota-preferences" }
  )
);

// Uso no componente com Seletor Atômico:
export function ThemeToggleButton() {
  const tema = useFrotaStore((s) => s.tema);
  const alternarTema = useFrotaStore((s) => s.alternarTema);
  return <button onClick={alternarTema}>Tema: {tema}</button>;
}
```

---

## 🧠 4. Como um Engenheiro Sênior Pensa

1. **"Don't Put Everything in Global State":** Tentar colocar estados temporários de formulários no Zustand é um erro. Use estado local (`useState`) para dados que pertencem a apenas um componente e Zustand apenas para dados verdadeiramente compartilhados (ex: Usuário Logado, Tema, Carrinho/Filtros Globais).

---

## ❓ 5. Perguntas de Entrevista Técnica

1. **Por que o Zustand é considerado uma alternativa superior ao Redux clássico e à Context API nativa?**  
   *Resposta esperada:* O Zustand não exige envolver a aplicação em `Providers`, elimina todo o boilerplate de Reducers/Actions/Types do Redux antigo e previne re-renders globais ao usar seletores atômicos por padrão.

2. **O que faz o middleware `persist` no Zustand?**  
   *Resposta esperada:* Ele sincroniza automaticamente a store com uma API de armazenamento cliente (por padrão `localStorage` ou `sessionStorage`), hidratando o estado na inicialização do aplicativo.

---

## 📋 6. Checklist de Revisão

- [ ] Store Zustand criada e fortemente tipada em TypeScript.
- [ ] Seletores atômicos utilizados em todos os componentes consumidores.
- [ ] Middleware `persist` utilizado para salvar preferências do usuário no `localStorage`.
