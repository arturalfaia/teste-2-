# Autenticação e controle de acesso

## Perfis

- Administrador
- Gestor
- Colaborador

## Regras principais

- Administrador: acesso total, cadastro de colaboradores, unidades, departamentos, cargos.
- Gestor: criar tarefas, aprovar atividades, ver dashboard da equipe, leitura de estoque limitada.
- Colaborador: ver tarefas do dia, checklists, turnos, comunicados e IA pessoal.

## Permissões e limites

- Cada usuário só vê dados de sua unidade e/ou setor
- O colaborador não vê dados financeiros, outros setores ou outros colaboradores além do necessário
- O assistente de IA deve respeitar o contexto e não expor dados fora do papel

## Próximos passos

1. Definir roles codificadas e mapa de permissões
2. Implementar middleware de autorização
3. Criar tabelas de sessão e de vinculação de unidade
