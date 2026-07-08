import React, { useMemo, useState } from 'react';
import { mockTasks } from '@/lib/mockData';

type Task = {
  id: string;
  title: string;
  status: string;
  due?: string;
  sector?: string;
  priority?: string;
};

const STATUSES = ['Pendente', 'Em andamento', 'Concluída'];

export default function TaskBoard() {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [query, setQuery] = useState('');
  const [sectorFilter, setSectorFilter] = useState('');
  const [creating, setCreating] = useState(false);
  const [title, setTitle] = useState('');
  const [sector, setSector] = useState('Bar');

  const sectors = useMemo(() => Array.from(new Set(tasks.map((t) => t.sector || ''))).filter(Boolean), [tasks]);

  function addTask() {
    if (!title.trim()) return;
    const newTask: Task = {
      id: String(Date.now()),
      title: title.trim(),
      status: 'Pendente',
      due: '',
      sector,
      priority: 'Média'
    };
    setTasks((s) => [newTask, ...s]);
    setTitle('');
    setCreating(false);
  }

  function updateStatus(id: string, status: string) {
    setTasks((s) => s.map((t) => (t.id === id ? { ...t, status } : t)));
  }

  function removeTask(id: string) {
    setTasks((s) => s.filter((t) => t.id !== id));
  }

  const filtered = tasks.filter((t) => {
    if (sectorFilter && t.sector !== sectorFilter) return false;
    if (query && !t.title.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="rounded-3xl border border-white/10 bg-surface2/95 p-6 shadow-lg shadow-black/10">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-violet-300">Tarefas do dia</p>
          <h2 className="mt-3 text-2xl font-semibold text-white">Quadro de Tarefas</h2>
        </div>

        <div className="flex items-center gap-3">
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Pesquisar" className="rounded-lg bg-slate-800/40 px-3 py-2 text-sm placeholder:text-slate-400" />
          <select value={sectorFilter} onChange={(e) => setSectorFilter(e.target.value)} className="rounded-lg bg-slate-800/40 px-3 py-2 text-sm">
            <option value="">Todos setores</option>
            {sectors.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <button onClick={() => setCreating((c) => !c)} className="rounded-lg bg-violet-600 px-3 py-2 text-sm font-semibold">{creating ? 'Cancelar' : 'Nova tarefa'}</button>
        </div>
      </div>

      {creating && (
        <div className="mt-4 flex gap-2">
          <input value={title} onChange={(e) => setTitle(e.target.value)} className="flex-1 rounded-lg bg-slate-800/40 px-3 py-2 text-sm" placeholder="Título da tarefa" />
          <select value={sector} onChange={(e) => setSector(e.target.value)} className="rounded-lg bg-slate-800/40 px-3 py-2 text-sm">
            <option>Bar</option>
            <option>Segurança</option>
            <option>Portaria</option>
          </select>
          <button onClick={addTask} className="rounded-lg bg-emerald-500 px-3 py-2 text-sm font-semibold">Criar</button>
        </div>
      )}

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {STATUSES.map((s) => (
          <div key={s} className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-white">{s}</h3>
              <span className="text-sm text-slate-400">{filtered.filter((t) => t.status === s).length}</span>
            </div>

            <div className="space-y-3">
              {filtered
                .filter((t) => t.status === s)
                .map((task) => (
                  <div key={task.id} className="rounded-2xl border border-white/10 bg-surface/90 p-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-white">{task.title}</p>
                        <p className="mt-1 text-xs text-slate-400">{task.sector} • {task.due}</p>
                      </div>

                      <div className="flex-shrink-0 text-right">
                        <div className="mb-2">
                          <select value={task.status} onChange={(e) => updateStatus(task.id, e.target.value)} className="rounded-md bg-slate-800/30 px-2 py-1 text-sm">
                            {STATUSES.map((st) => (
                              <option key={st} value={st}>{st}</option>
                            ))}
                          </select>
                        </div>
                        <div className="flex gap-2">
                          <button onClick={() => removeTask(task.id)} className="rounded-md bg-rose-600/80 px-2 py-1 text-xs">Excluir</button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
