# Modelo de dados inicial

## Entidades principais

- Usuário
- Unidade
- Departamento
- Função / Cargo
- Tarefa
- Checklist
- ChecklistItem
- SOP (POP)
- Turno
- Evento
- Anúncio

## Resumo de relacionamentos

- Usuário pertence a uma Unidade, Departamento e Função.
- Tarefa pode ser atribuída a Usuário ou Departamento.
- Checklist pertence a um setor e tem itens marcáveis.
- SOP é vinculado a tarefas ou setores.
- Turno relaciona usuário, horário e unidade.
- Evento pode ser vinculado a tarefas e comunicados.

## Foco para o MVP

- Usuário: nome, e-mail, senha, papel, unidade, departamento, status
- Tarefa: título, descrição, responsável, setor, prazo, status, prioridade, evento opcional
- Checklist: setor, recorrência, itens, responsável
- SOP: título, setor, passos, vínculo opcional com tarefa
- Turno: usuário, data, entrada, saída, unidade
- Anúncio: título, corpo, público, unidade

## Observação

A modelagem deve suportar escalabilidade e uso real de dados pela IA. A IA precisa acessar apenas o contexto permitido para o papel do usuário.
