# Decisões Técnicas — Resumo

Este documento explica de maneira simples as decisões tomadas durante o teste técnico e como rodar o projeto localmente.

---

## 1) Correção do bug de paginação

- O problema estava no uso do `Array.sort()` diretamente no cache `filteredPlansCache`, o que alterava o array original.
- Isso gerava inconsistências entre as páginas, já que o mesmo cache era reutilizado.
- Solução: criar uma cópia antes de ordenar (`const working = [...filteredPlansCache]`).
- Em produção, filtros e paginação devem ser feitos no banco para escalar melhor.

---

## 2) Recomendação de planos (score)

- A recomendação funciona com um sistema de score por critérios (cidade, preço, velocidade, franquia etc.).
- Cada critério gera um valor entre 0 e 1, e depois faço uma soma ponderada.
- A arquitetura é modular, permitindo adicionar ou ajustar critérios facilmente.
- Mesmo depois de calcular o score, ainda é possível ordenar o resultado final (`sortBy`, `sortOrder`) para atender necessidades de UI/Produto.

---

## 3) Refactor da função principal

- A função original misturava validação, filtros e transformação dos dados.
- Quebrei a lógica em funções menores e mais claras:
  - `parseSpeedValue()`
  - `filterByMinSpeed()` e `filterByMaxPrice()`
  - `transformPlanForResponse()`
  - `applyPlanFilters()`
- Isso deixa o código mais legível, testável e reutilizável.

---

## 4) Validação com Zod

- Usei Zod para validar `query`, `params` e `body`.
- Rotas validadas:
  - `GET /plans/search`
  - `POST /plans/recommend`
- Benefícios: menos boilerplate, respostas 400 claras e tipagem consistente com TypeScript.

---

## 5) Testes (Jest + ts-jest)

- Escolhi Jest + ts-jest pela integração simples com TypeScript.
- Testes escritos cobrem:
  - filtros
  - parsers
  - serviço de recomendação
- Próximos passos sugeridos: testes de integração com Supertest para validar a API completa.

---

## 6) Endpoints da API

### `GET /plans/search`
Retorna:
- lista de planos
- paginação
- filtros aplicados
- ordenação

### `POST /plans/recommend`
Recebe preferências e retorna:
- plano recomendado
- score calculado
- detalhes dos critérios

---

## 7) Como rodar o projeto

### Backend
```bash
cd backend
npm install
npm run dev

```
### Frontend
```bash
cd frontend
npm install
npm run dev
```
### Testes (Jest)

```bash
cd backend
npm test
```

### Testes rápidos (opcionais)
```bash
npm run test:filters
npm run test:recommendation
```