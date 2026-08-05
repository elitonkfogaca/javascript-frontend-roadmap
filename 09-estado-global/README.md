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

### 1. O Problema do Prop Drilling vs Zustand

```
Prop Drilling (Ruim):
[ App ] (Estado do Tema)
   └─► [ Layout ] (Não usa o tema, mas repassa prop)
          └─► [ Header ] (Não usa, mas repassa)
                 └─► [ UserMenu ] (Não usa, repassa)
                        └─► [ ThemeToggle ] (Usa a prop!)

Zustand Store (Ideal):
[ App ]
   └─► [ Layout ]
          └─► [ Header ]
                 └─► [ ThemeToggle ] ◄── Conecta direto no Zustand em 1 linha!
```

---

## 🔬 2. Bastidores & Sob o Capô: Re-renders & Seletores Atômicos

Diferente da Context API nativa do React (que por padrão re-renderiza TODOS os componentes inscritos no Contexto quando QUALQUER propriedade do valor muda), o **Zustand** utiliza subscrições diretas fora da árvore do React.

Ao passar um **seletor atômico**, o componente só re-renderiza se AVALIAÇÃO DAQUELE CAMPO ESPECÍFICO MUDAR:

```tsx
// O componente só re-renderiza se a propriedade 'tema' mudar! Mudanças em 'usuario' são ignoradas:
const tema = useFrotaStore((state) => state.tema);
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
