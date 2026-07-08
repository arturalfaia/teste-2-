import { mockAdminCards } from '@/lib/mockData';

export default function AdminPage() {
  return (
    <main className="min-h-screen px-6 py-10">
      <div className="mx-auto max-w-6xl space-y-6">
        <section className="rounded-3xl border border-white/10 bg-surface/90 p-8 shadow-2xl shadow-black/20">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-violet-300">Administrador</p>
              <h1 className="mt-4 text-3xl font-semibold text-white">Painel de administração</h1>
            </div>
            <p className="max-w-xl text-sm leading-6 text-slate-300">Visão geral de eventos futuros, alertas operacionais e acesso rápido ao cadastro de colaboradores, unidades e departamentos.</p>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          {mockAdminCards.map((card) => (
            <div key={card.title} className="rounded-3xl border border-white/10 bg-surface2/95 p-6 shadow-lg shadow-black/10">
              <p className="text-sm uppercase tracking-[0.25em] text-violet-300">{card.title}</p>
              <p className="mt-4 text-4xl font-semibold text-white">{card.value}</p>
              <p className="mt-2 text-sm text-slate-300">{card.detail}</p>
            </div>
          ))}
        </section>

        <section className="rounded-3xl border border-white/10 bg-surface2/95 p-6 shadow-lg shadow-black/10">
          <h2 className="text-xl font-semibold text-white">Acesso rápido</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <button className="rounded-2xl bg-violet-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-400">Cadastrar colaborador</button>
            <button className="rounded-2xl bg-slate-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-600">Cadastrar unidade</button>
            <button className="rounded-2xl bg-slate-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-600">Cadastrar departamento</button>
          </div>
        </section>
      </div>
    </main>
  );
}
