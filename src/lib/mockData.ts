export const mockTasks = [
  {
    id: '1',
    title: 'Montar bar do lounge VIP',
    status: 'Em andamento',
    due: 'Hoje, 21:00',
    sector: 'Bar',
    priority: 'Alta'
  },
  {
    id: '2',
    title: 'Revisar checklist de segurança',
    status: 'Pendente',
    due: 'Hoje, 20:30',
    sector: 'Segurança',
    priority: 'Média'
  },
  {
    id: '3',
    title: 'Confirmar equipe de portaria',
    status: 'Pendente',
    due: 'Hoje, 19:00',
    sector: 'Portaria',
    priority: 'Alta'
  }
];

export const mockShift = {
  date: 'Hoje, 16 de julho',
  start: '18:00',
  end: '02:00',
  unit: 'Savanna Rooftop'
};

export const mockChecklist = {
  title: 'Beliche do setor',
  sector: 'Bar',
  items: [
    { id: '1', label: 'Checar estoque de bebidas', done: true },
    { id: '2', label: 'Organizar insumos e copos', done: false },
    { id: '3', label: 'Revisar máquinas de gelo', done: false }
  ]
};

export const mockEvents = [
  { id: '1', name: 'Balada Sunset', time: '19:00 - 03:00', unit: 'Rooftop', note: 'Line-up confirmado' },
  { id: '2', name: 'After Party Jazz', time: '03:30 - 06:00', unit: 'Lounge', note: 'Ponto de encontro aos 19:30' }
];

export const mockAnnouncements = [
  { id: '1', title: 'Reunião rápida às 17:30', detail: 'Todos os colaboradores do turno devem participar no salão principal.' },
  { id: '2', title: 'Nova escala no bar VIP', detail: 'Adriano substitui Mariana das 21:00 às 00:00.' }
];

export const mockTeamOverview = {
  active: 8,
  pendingTasks: 12,
  overdue: 3,
  approvals: 4
};

export const mockTeamMembers = [
  { name: 'Mariana', role: 'Bar', status: 'Online' },
  { name: 'Paulo', role: 'Segurança', status: 'Em serviço' },
  { name: 'Lia', role: 'Portaria', status: 'Aguardando' }
];

export const mockAdminCards = [
  { title: 'Eventos futuros', value: '4', detail: 'Próximos 7 dias' },
  { title: 'Pendências críticas', value: '5', detail: 'Tarefas e aprovações' },
  { title: 'Alertas de estoque', value: '2', detail: 'Baixo nivel no bar' }
];
