# 🏆 Desafios do Módulo 01

### Mini-Projeto: Processador Imutável de Frota em Vanilla JS

Crie um arquivo JavaScript em `projeto/processador_frota.js` que implemente operações imutáveis em uma coleção de caminhões e viagens.

#### Requisitos:
1. `adicionarVeiculo(frota, novoVeiculo)`: Retorna uma nova array sem alterar a original.
2. `filtrarVeiculosEmTransito(frota)`: Retorna apenas veículos cujo status seja `"EM_TRANSITO"`.
3. `calcularKmTotalFrota(frota)`: Calcula a quilometragem total acumulada usando `.reduce()`.
4. `atualizarStatusVeiculo(frota, placa, novoStatus)`: Retorna uma nova array atualizando apenas o veículo correspondente sem mutação.
