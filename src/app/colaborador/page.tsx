import { mockAnnouncements, mockChecklist, mockEvents, mockShift, mockTasks } from '@/lib/mockData';

function StatusBadge({ status }: { status: string }) {
  const color = status === 'Em andamento' ? 'bg-amber-500/20 text-amber-300' : status === 'Concluída' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-700/80 text-slate-200';

  return <span className={`rounded-full px-3 py-1 text-xs font-semibold ${color}`}>{status}</span>;
}

export default function ColaboradorPage() {
  return (
    <main className="min-h-screen px-6 py-10">
      <div className="mx-auto max-w-6xl space-y-6">
        <section className="rounded-3xl border border-white/10 bg-surface/90 p-8 shadow-2xl shadow-black/20">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-violet-300">Colaborador</p>
              <h1 className="mt-4 text-3xl font-semibold text-white">Tela do dia</h1>
            </div>
            <div className="rounded-3xl bg-surface2/95 px-5 py-4 text-sm text-slate-300">
              <p className="font-semibold text-white">Turno</p>
              <p>{mockShift.date}</p>
              <p>{mockShift.start} — {mockShift.end}</p>
              <p>{mockShift.unit}</p>
            </div>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
          <div className="space-y-6">
            <div className="rounded-3xl border border-white/10 bg-surface2/95 p-6 shadow-lg shadow-black/10">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-violet-300">Tarefas do dia</p>
                  <h2 className="mt-3 text-2xl font-semibold text-white">Sua lista de prioridades</h2>
                </div>
                <span className="rounded-2xl bg-slate-800 px-3 py-1 text-sm text-slate-300">3 itens</span>
              </div>

              <div className="mt-6 space-y-4">
                {mockTasks.map((task) => (
                  <div key={task.id} className="rounded-3xl border border-white/10 bg-surface/90 p-4">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-white">{task.title}</p>
                        <p className="mt-1 text-xs text-slate-400">{task.sector} • {task.due}</p>
                      </div>
                      <StatusBadge status={task.status} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-surface2/95 p-6 shadow-lg shadow-black/10">
              <p className="text-sm uppercase tracking-[0.3em] text-violet-300">Checklist beliche do setor</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">{mockChecklist.title}</h2>
              <div className="mt-5 space-y-3">
                {mockChecklist.items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-surface/90 p-3">
                    <div className={`h-5 w-5 rounded-full ${item.done ? 'bg-emerald-400' : 'border border-white/10'}`} />
                    <p className={`text-sm ${item.done ? 'text-slate-300 line-through' : 'text-slate-200'}`}>{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl border border-white/10 bg-surface2/95 p-6 shadow-lg shadow-black/10">
              <p className="text-sm uppercase tracking-[0.3em] text-violet-300">Eventos do turno</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">Eventos relacionados</h2>
              <div className="mt-5 space-y-4">
                {mockEvents.map((event) => (
                  <div key={event.id} className="rounded-3xl border border-white/10 bg-surface/90 p-4">
                    <p className="font-semibold text-white">{event.name}</p>
                    <p className="mt-1 text-sm text-slate-400">{event.time} • {event.unit}</p>
                    <p className="mt-2 text-sm text-slate-300">{event.note}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-surface2/95 p-6 shadow-lg shadow-black/10">
              <p className="text-sm uppercase tracking-[0.3em] text-violet-300">Comunicados</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">Mensagens da gestão</h2>
              <div className="mt-5 space-y-4">
                {mockAnnouncements.map((announcement) => (
                  <div key={announcement.id} className="rounded-3xl border border-white/10 bg-surface/90 p-4">
                    <p className="font-semibold text-white">{announcement.title}</p>
                    <p className="mt-2 text-sm text-slate-300">{announcement.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
