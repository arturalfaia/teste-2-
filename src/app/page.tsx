import { Link } from 'react-router-dom';

const features = [
  { title: 'Colaborador', description: 'Tarefas do dia, turno e checklist', href: '/colaborador' },
  { title: 'Gestor', description: 'Equipe do dia, tarefas pendentes e aprovações', href: '/gestor' },
  { title: 'Administrador', description: 'Visão geral, eventos futuros e cadastro', href: '/admin' }
];

export default function HomePage() {
  return (
    <main className="min-h-screen px-6 py-10">
      <div className="mx-auto max-w-6xl rounded-3xl border border-white/10 bg-surface/90 p-8 shadow-2xl shadow-black/20 backdrop-blur-lg">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-violet-300">Savanna OS</p>
            <h1 className="mt-4 text-4xl font-semibold text-white">Sistema operacional para operações de evento</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">MVP Fase 1 — autenticação, dashboards por perfil, módulo de tarefas e assistente IA contextual.</p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {features.map((feature) => (
            <Link key={feature.title} to={feature.href} className="rounded-3xl border border-white/10 bg-surface2/95 p-6 transition hover:border-violet-300/40 hover:bg-surface2">
              <p className="text-sm uppercase tracking-[0.2em] text-violet-300">{feature.title}</p>
              <h2 className="mt-4 text-xl font-semibold text-white">{feature.title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-300">{feature.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
