# 🧪 Exercícios de Fixação — Módulo 01

1. **Qual é a saída dos logs no código abaixo? Explique a ordem de execução com base na Call Stack, Microtasks e Macrotasks:**
   ```javascript
   console.log("1");
   setTimeout(() => console.log("2"), 0);
   Promise.resolve().then(() => console.log("3"));
   console.log("4");
   ```

2. **Dada a lista de veículos `[{ placa: "ABC1234", ativo: true, km: 50000 }, { placa: "XYZ9999", ativo: false, km: 120000 }]`, escreva uma função com `reduce` que retorne a soma total de `km` apenas dos veículos ativos.**
