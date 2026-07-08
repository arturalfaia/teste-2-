import { mockAnnouncements, mockTeamMembers, mockTeamOverview } from '@/lib/mockData';

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-surface2/95 p-6 shadow-lg shadow-black/10">
      <p className="text-sm uppercase tracking-[0.25em] text-violet-300">{label}</p>
      <p className="mt-4 text-3xl font-semibold text-white">{value}</p>
    </div>
  );
}

export default function GestorPage() {
  return (
    <main className="min-h-screen px-6 py-10">
      <div className="mx-auto max-w-6xl space-y-6">
        <section className="rounded-3xl border border-white/10 bg-surface/90 p-8 shadow-2xl shadow-black/20">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-violet-300">Gestor</p>
              <h1 className="mt-4 text-3xl font-semibold text-white">Dashboard da equipe</h1>
            </div>
            <p className="max-w-xl text-sm leading-6 text-slate-300">Acompanhe o status da sua equipe, tarefas pendentes e aprovações do turno.</p>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          <StatCard label="Colaboradores ativos" value={mockTeamOverview.active} />
          <StatCard label="Tarefas pendentes" value={mockTeamOverview.pendingTasks} />
          <StatCard label="Aprovações" value={mockTeamOverview.approvals} />
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl border border-white/10 bg-surface2/95 p-6 shadow-lg shadow-black/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-violet-300">Equipe do dia</p>
                <h2 className="mt-3 text-2xl font-semibold text-white">Status dos colaboradores</h2>
              </div>
            </div>
            <div className="mt-6 space-y-3">
              {mockTeamMembers.map((member) => (
                <div key={member.name} className="rounded-3xl border border-white/10 bg-surface/90 p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-semibold text-white">{member.name}</p>
                      <p className="text-sm text-slate-400">{member.role}</p>
                    </div>
                    <span className="rounded-full bg-slate-800 px-3 py-1 text-sm text-slate-300">{member.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl border border-white/10 bg-surface2/95 p-6 shadow-lg shadow-black/10">
              <p className="text-sm uppercase tracking-[0.3em] text-violet-300">Aprovações pendentes</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">Fluxo rápido</h2>
              <p className="mt-4 text-sm text-slate-300">Revise tarefas e checklists com atraso e aprove ações do turno.</p>
              <button className="mt-6 rounded-2xl bg-violet-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-400">Ver aprovações</button>
            </div>

            <div className="rounded-3xl border border-white/10 bg-surface2/95 p-6 shadow-lg shadow-black/10">
              <p className="text-sm uppercase tracking-[0.3em] text-violet-300">Comunicados</p>
              <div className="mt-4 space-y-4">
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
