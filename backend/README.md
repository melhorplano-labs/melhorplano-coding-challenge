# Backend - MelhorPlano Coding Challenge

## Como rodar

```bash
docker-compose up --build
```
ou
```bash
docker-compose up
```

O servidor irá rodar por padrão na porta 3001.



task 1:

Qual era o bug:
Ao aplicar múltiplos filtros e navegar entre páginas, o sistema de listagem de planos perdia ou duplicava resultados. Planos eram ocultados devido à inconsistência na ordem dos dados carregados.

A causa:
O bug ocorria porque a Ordenação era feita antes da Paginação. Quando a direção da ordenação era alternada, o array completo dos planos mudava de ordem. Isso fazia com que a Paginação retirasse dados de um conjunto diferente, resultando em planos omitidos ou repetidos.

Solução:
Para garantir que a paginação seja estável fixei a ordenação (crescente) logo apos a aplicação dos filtros. Oque alem de evitar a reordenação a cada renderização de pagina
melhorando a performance faz com que a paginação seja consistente


task 2: