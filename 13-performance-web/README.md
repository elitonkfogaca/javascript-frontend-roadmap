# 📚 Módulo 13 — Performance Web & Otimização de Core Web Vitals

> **Tempo estimado:** 10 a 12 horas  
> **Objetivo:** Otimizar a velocidade de carregamento e tempo de resposta de aplicações Web, dominando **Code Splitting (`React.lazy`, `Suspense`)**, técnicas de **Debounce e Throttle**, otimização de imagens/fontes, **Web Workers** e análise de bundle com rollup-plugin-visualizer.

---

## 🎯 Objetivos de Aprendizagem

1. Reduzir o tamanho do bundle de produção (*Initial Load*) utilizando **Code Splitting** baseado em rotas com `React.lazy` e `Suspense`.
2. Compreender a diferença entre **Debounce** (atrasa a execução até que o usuário pare de digitar) e **Throttle** (limita a frequência máxima de execução a cada X ms).
3. Otimizar os indicadores **Core Web Vitals**: **LCP** (Largest Contentful Paint), **INP** (Interaction to Next Paint) e **CLS** (Cumulative Layout Shift).
4. Delegar tarefas pesadas de processamento em segundo plano sem travar a UI usando **Web Workers**.

---

## 🔬 Bastidores: Debounce vs Throttle

```
Entrada do Usuário (Teclas digitadas rapidamente):
|||||||||||||||||||||||||

Com Debounce (delay: 300ms):
------------------------- [1 Execução Final!] (Ideal para busca de autocomplete)

Com Throttle (intervalo: 500ms):
--- [1 Execução] --- [1 Execução] --- [1 Execução] (Ideal para scroll/resize da janela)
```

---

## 💻 Código em Ação: Como a IA faz vs Como o Sênior faz

### Cenário: Carregamento Sob Demanda de Módulos Pesados (Code Splitting)

#### ❌ Como a IA normalmente faz (Importa componentes pesados de gráficos no topo - Incha o bundle inicial):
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
      <Suspense fallback={<div className="animate-pulse h-64 bg-slate-800 rounded" />}>
        <GraficoTelemetriaCompleto />
      </Suspense>
    </main>
  );
}
```

---

## 📋 Checklist do Módulo 13

- [ ] Code Splitting configurado em todas as rotas secundárias da aplicação.
- [ ] Inputs de pesquisa utilizando técnica de `Debounce`.
- [ ] Imagens com atributo `loading="lazy"` e dimensões `width`/`height` explícitas para evitar CLS.
- [ ] Análise de tamanho do bundle via Rollup Visualizer com pontuação Lighthouse > 90.
