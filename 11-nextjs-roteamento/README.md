# 📚 Módulo 11 — Roteamento & Frameworks Modernos (Next.js / React Router)

> **Tempo estimado:** 12 a 15 horas  
> **Objetivo:** Dominar roteamento moderno em Single Page Applications (**React Router 6+**) e em arquitetura de servidor com o **Next.js App Router**, compreendendo a diferença crucial entre **React Server Components (RSC)** e **Client Components (`'use client'`)**.

---

## 🎯 Objetivos de Aprendizagem

1. Compreender o roteamento baseado em arquivos do Next.js App Router (`layout.tsx`, `page.tsx`, `loading.tsx`, `error.tsx`).
2. Entender o conceito revolucionário de **React Server Components (RSC)** (componentes renderizados no servidor que enviam ZERO JavaScript para o cliente).
3. Saber exatamente quando adicionar a diretiva `'use client'` (para componentes que precisam de `useState`, `useEffect` ou eventos de clique).
4. Implementar Layouts aninhados (*Nested Layouts*) reutilizáveis sem causar re-renders do menu lateral.

---

## 🔬 Bastidores: Server Components (RSC) vs Client Components

```
                        ┌─────────────────────────────────────────┐
                        │      Requisição HTTP ao Next.js         │
                        └────────────────────┬────────────────────┘
                                             │
                   É um Server Component ou Client Component?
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

## 💻 Código em Ação: Como a IA faz vs Como o Sênior faz

### ❌ Como a IA faz (Coloca `'use client'` em todo arquivo por hábito):
```tsx
// Cuidado: Adicionar 'use client' no topo da página faz TODO a página e seus filhos virarem Client Components!
'use client';

export default async function PaginaMotoristas() {
  // Erro: Tentando fazer fetch em Client Component como se fosse Server Component!
}
```

#### ✅ Como um Engenheiro Sênior faz (Server Component por padrão + Client Component isolado):
```tsx
// app/motoristas/page.tsx (Server Component puro - Rápido & Seguro!)
import { MotoristaListClient } from "./MotoristaListClient";

async function obterMotoristasDoBanco() {
  const res = await fetch("http://api-backend/motoristas", { cache: "no-store" });
  return res.json();
}

export default async function PaginaMotoristas() {
  const motoristas = await obterMotoristasDoBanco();

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Gestão de Motoristas</h1>
      {/* Componente cliente isolado apenas para a parte interativa: */}
      <MotoristaListClient motoristasIniciais={motoristas} />
    </main>
  );
}
```

---

## 📋 Checklist do Módulo 11

- [ ] Entendo a diferença entre Server Components (RSC) e Client Components.
- [ ] Uso a diretiva `'use client'` apenas nos nós folha da árvore que exigem interatividade.
- [ ] Sei estruturar rotas aninhadas com `layout.tsx` e `page.tsx` no App Router.
