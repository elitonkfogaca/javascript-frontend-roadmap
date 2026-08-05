# 📚 Módulo 11 — Roteamento & Frameworks Modernos (Next.js / React Router)

> **Tempo estimado:** 12 a 15 horas  
> **Objetivo:** Dominar roteamento moderno em Single Page Applications (**React Router 6+**) e em arquitetura de servidor com o **Next.js App Router**, compreendendo a diferença crucial entre **React Server Components (RSC)** e **Client Components (`'use client'`)**.

---

## 🎯 Objetivos de Aprendizagem

Ao final deste módulo, você será capaz de:
1. Compreender o roteamento baseado em arquivos do Next.js App Router (`layout.tsx`, `page.tsx`, `loading.tsx`, `error.tsx`, `route.ts`).
2. Entender o conceito de **React Server Components (RSC)** (componentes renderizados no servidor Node que enviam ZERO JavaScript para o cliente).
3. Saber exatamente quando adicionar a diretiva `'use client'` (para componentes que precisam de `useState`, `useEffect` ou eventos de clique).
4. Implementar Layouts aninhados (*Nested Layouts*) reutilizáveis sem causar re-renders da barra lateral.

---

## 📖 1. Teoria & Conceitos Avançados

### 1. Decisão: Server Component vs Client Component

| Necessidade do Componente | Usar Server Component (Padrão) | Usar Client Component (`'use client'`) |
| :--- | :---: | :---: |
| Buscar dados direto no Banco ou API backend | ✅ **SIM** | ❌ Não recomendável |
| Proteger Chaves Secretas / Tokens da API | ✅ **SIM** (Código nunca chega no navegador!) | ❌ Jamais (Vaza no JS) |
| Reduzir o tamanho do bundle enviado ao cliente | ✅ **SIM** (Zero bytes no bundle!) | ❌ Não |
| Usar `useState`, `useEffect` ou `useReducer` | ❌ Não aceita | ✅ **SIM** |
| Adicionar manipuladores de eventos (`onClick`, `onChange`) | ❌ Não aceita | ✅ **SIM** |

---

## 🔬 2. Bastidores & Sob o Capô: Arquitetura RSC e Fluxo de Hydration

```
                        ┌─────────────────────────────────────────┐
                        │      Requisição HTTP ao Next.js         │
                        └────────────────────┬────────────────────┘
                                             │
               ┌─────────────────────────────┴─────────────────────────────┐
               ▼                                                           ▼
     [ Server Component (Default) ]                                [ Client Component ('use client') ]
  Renderizado 100% no Servidor Node.                             Hydratado no Navegador com JS.
  Busca dados direto no Banco sem vazar segredos.               Pode usar useState, useEffect, onClick.
  Envia HTML estático + payload RSC.                             Envia bundle JS para interatividade.
  Zero bytes de biblioteca no bundle do cliente!
```

---

## 💻 3. Código em Ação: Como a IA faz vs Como o Sênior faz

### Cenário: Página de Detalhes de Motoristas no Next.js App Router

#### ❌ Como a IA normalmente faz (Coloca `'use client'` no topo do arquivo da página inteira):
```tsx
// Cuidado: Adicionar 'use client' na página faz TODO o componente e seus filhos virarem Client Components!
'use client';

export default function PaginaMotorista() {
  const [motorista, setMotorista] = useState(null);
  // Perde os benefícios de Server Components e incha o bundle!
}
```

#### ✅ Como um Engenheiro Frontend Sênior faz (Server Component por padrão + Client Component isolado):
```tsx
// app/motoristas/[id]/page.tsx (Server Component puro - Rápido & Seguro!)
import { CardAcoesClient } from "./CardAcoesClient";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function PaginaMotorista({ params }: Props) {
  const { id } = await params;
  
  // Fetch direto no servidor Node (Zero bytes no client!):
  const res = await fetch(`http://api-backend/motoristas/${id}`, { cache: "no-store" });
  const motorista = await res.json();

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">{motorista.nome}</h1>
      <p>CNH: {motorista.cnh}</p>

      {/* Apenas o botão interativo é um Client Component isolado: */}
      <CardAcoesClient idMotorista={motorista.id} />
    </main>
  );
}
```

---

## 🧠 4. Como um Engenheiro Sênior Pensa

1. **"Leaf Components for Client State":** Empurre a diretiva `'use client'` para os nós mais profundos (folhas) da árvore de componentes. Mantenha os layouts e páginas como Server Components.
2. **"Parallel Data Fetching in RSC":** Em páginas com múltiplos blocos de dados, execute os `fetch()` de Server Components em paralelo com `Promise.all` e envolva blocos lentos em `<Suspense>`.

---

## ❓ 5. Perguntas de Entrevista Técnica

1. **O que é o processo de Hydration no React e Next.js?**  
   *Resposta esperada:* Hydration é o processo em que o React no navegador lê o HTML estático gerado pelo servidor e acopla os manipuladores de eventos (`onClick`) e estados (`useState`) nos nós do DOM correspondentes, tornando a página estática interativa.

2. **Qual é o papel do arquivo `layout.tsx` no Next.js App Router em relação a navegações entre páginas?**  
   *Resposta esperada:* O `layout.tsx` define a estrutura compartilhada entre sub-rotas. Durante a navegação entre páginas filhas, o `layout.tsx` **preserva seu estado local e não re-renderiza**, garantindo performance extrema em menus laterais e cabeçalhos.

---

## 📋 6. Checklist de Revisão

- [ ] Entendo a diferença entre Server Components (RSC) e Client Components.
- [ ] Uso a diretiva `'use client'` apenas nos nós folha da árvore que exigem interatividade.
- [ ] Sei estruturar rotas aninhadas com `layout.tsx` e `page.tsx` no App Router.
- [ ] Sei utilizar `loading.tsx` com `Suspense` para exibições graduais.
