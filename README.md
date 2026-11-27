# To-Do List

Aplicação web simples de lista de tarefas feita com HTML, CSS e JavaScript puro para praticar manipulação do DOM e persistência de dados no navegador.

**Demo ao vivo:** [https://todo-list-riivdamv2-enildo.vercel.app](https://todo-list-riivdamv2-enildo.vercel.app)

## Funcionalidades

- Adicionar novas tarefas pelo formulário
- Marcar e desmarcar tarefas como concluídas ao clicar no item
- Excluir tarefas individualmente
- Persistência automática no `localStorage` (as tarefas continuam salvas ao recarregar a página)

## Tecnologias e conceitos aplicados

- **HTML5** semântico
- **CSS3** (Flexbox, responsividade e estados de interação)
- **JavaScript**
  - Criação dinâmica de elementos (`document.createElement`, `appendChild`)
  - Event Delegation (`event.target.closest`)
  - Associação de dados via `dataset`
  - Persistência com `localStorage` (`JSON.stringify` e `JSON.parse`)

## Como executar localmente

1. Clone ou baixe este repositório.
2. Abra o arquivo `index.html` diretamente no navegador (ou use a extensão *Live Server* no VS Code).
