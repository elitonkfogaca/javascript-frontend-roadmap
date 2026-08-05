# 📚 Módulo 13 — Performance Web & Otimização de Core Web Vitals

> **Tempo estimado:** 10 a 12 horas  
> **Objetivo:** Otimizar a velocidade de carregamento e tempo de resposta de aplicações Web, dominando **Code Splitting (`React.lazy`, `Suspense`)**, técnicas de **Debounce e Throttle**, otimização de imagens/fontes, **Web Workers** e análise de bundle com rollup-plugin-visualizer.

---

## 🎯 Objetivos de Aprendizagem

Ao final deste módulo, você será capaz de:
1. Reduzir o tamanho do bundle de produção (*Initial Load*) utilizando **Code Splitting** baseado em rotas com `React.lazy` e `Suspense`.
2. Compreender a diferença entre **Debounce** (atrasa a execução até que o usuário pare de digitar) e **Throttle** (limita a frequência máxima de execução a cada X ms).
3. Otimizar os indicadores **Core Web Vitals**: **LCP** (Largest Contentful Paint), **INP** (Interaction to Next Paint) e **CLS** (Cumulative Layout Shift).
4. Delegar tarefas pesadas de processamento em segundo plano sem travar a UI usando **Web Workers**.

---

## 📖 1. Teoria & Conceitos Avançados

### 1. Debounce vs Throttle: Matriz Comparativa

```
Entrada do Usuário (Teclas digitadas rapidamente):
|||||||||||||||||||||||||

Com Debounce (delay: 300ms):
------------------------- [1 Execução Final!] (Ideal para busca de autocomplete)

Com Throttle (intervalo: 500ms):
--- [1 Execução] --- [1 Execução] --- [1 Execução] (Ideal para scroll/resize da janela)
```

---

## 🔬 2. Bastidores & Sob o Capô: Tree-Shaking & Bundle Splitting

```
Sem Code Splitting (Bundle Único Gigante - 3.5MB):
[ app.js (Contém Home + Dashboard + Gráficos + Admin) ] ──► [ NAVEGADOR BAIXA 3.5MB DE UMA VEZ! ]

Com Code Splitting (Vite / Rollup Dynamic Imports):
[ main.js (100KB) ] ──► Baixa Apenas o Inicial
    │
    ├──► Usuário acessa '/dashboard' ──► [ dashboard.chunk.js (200KB) - Baixado sob demanda ]
    └──► Usuário acessa '/graficos'  ──► [ graficos.chunk.js (500KB) - Baixado sob demanda ]
```

---

## 💻 3. Código em Ação: Como a IA faz vs Como o Sênior faz

### Cenário: Carregamento Sob Demanda de Módulos Pesados (Code Splitting)

#### ❌ Como a IA normalmente faz (Importa componentes pesados no topo - Incha o bundle inicial):
```tsx
// Carrega o Recharts (biblioteca pesada) no bundle principal mesmo que o usuário esteja na Home!
import { GraficoTelemetriaCompleto } from "./GraficoTelemetriaCompleto";

export function DashboardPage() {
  return <GraficoTelemetriaCompleto />;
}
```

#### ✅ Como um Engenheiro Frontend Sênior faz (Code Splitting com React.lazy e Suspense):
```tsx
import { lazy, Suspense } from "react";

// Carrega o JS do gráfico APENAS se e quando o componente for renderizado na tela:
const GraficoTelemetriaCompleto = lazy(() => import("./GraficoTelemetriaCompleto"));

export function DashboardPage() {
  return (
    <main>
      <h1>Métricas da Frota</h1>
      <Suspense fallback={<div className="animate-pulse h-64 bg-slate-800 rounded-lg" />}>
        <GraficoTelemetriaCompleto />
      </Suspense>
    </main>
  );
}
```

---

## 🧠 4. Como um Engenheiro Sênior Pensa

1. **"Audit Bundle Sizes":** Utilize o plugin `rollup-plugin-visualizer` na build do Vite para inspecionar exatamente quais bibliotecas estão ocupando mais espaço e remova dependências pesadas redundantes (ex: substituir `moment.js` por `date-fns` ou `dayjs`).
2. **"Offload Heavy Math to Web Workers":** Se precisar processar 50.000 pontos de geolocalização no mapa, execute essa ordenação dentro de um **Web Worker** para que a thread principal da UI continue rodando a 60 FPS lisos.

---

## ❓ 5. Perguntas de Entrevista Técnica

1. **O que é o Tree-Shaking no empacotamento do JavaScript moderno?**  
   *Resposta esperada:* É o processo automatizado do bundler (Rollup/Esbuild) de eliminar código morto e funções não utilizadas do bundle final. Requer o uso estrito de ES Modules (`import/export`) em vez de CommonJS (`require`).

2. **Como Web Workers ajudam a manter a pontuação INP (Interaction to Next Paint) excelente?**  
   *Resposta esperada:* Web Workers rodam em threads de CPU separadas da thread principal da interface. Ao transferir cálculos matemáticos demorados para o Worker, a thread principal fica 100% livre para responder instantaneamente aos cliques e toques do usuário, reduzindo o INP para menos de 200ms.

---

## 📋 6. Checklist de Revisão

- [ ] Code Splitting configurado em todas as rotas secundárias com `React.lazy` e `Suspense`.
- [ ] Inputs de pesquisa utilizando técnica de `Debounce`.
- [ ] Imagens com formato WebP/AVIF, atributo `loading="lazy"` e tamanhos explícitos.
- [ ] Análise de tamanho do bundle via Rollup Visualizer com pontuação Lighthouse > 90.
