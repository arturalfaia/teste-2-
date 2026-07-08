# Arquitetura técnica do Savanna OS

## Pilha recomendada

- Frontend: React + TypeScript (Next.js recomendado para SSR e rotas)
- Estilo: Tailwind CSS ou CSS-in-JS leve
- Backend: Node.js + TypeScript
- Banco de dados: PostgreSQL
- ORM: Prisma
- Autenticação: NextAuth ou solução similar com sessões JWT
- IA: camada de prompt com contexto real, as integrações futuras podem usar OpenAI/LLM

## Princípios de arquitetura

- Módulos independentes e expansíveis
- Separação clara entre UI, API e banco de dados
- Acesso baseado em permissões em todas as camadas
- Suporte a multi-tenant e Row Level Security desde o início
- Migrate antes de criar telas

## Estrutura inicial de pastas

- `/src/app` — entradas de rota e layouts
- `/src/components` — componentes reutilizáveis de UI
- `/src/lib` — utilitários, validação, helpers de permissão
- `/src/server` — lógica de API e acesso ao banco
- `/src/models` — definições de tipos e contratos
- `/prisma` — schema e migrations

## Fluxo de desenvolvimento

1. Definir entidades e relacionamentos no Prisma
2. Criar migrations e seed inicial
3. Implementar APIs básicas de autenticação e tarefas
4. Criar telas MVP por papel
5. Integrar IA com base em dados reais
