import React from 'react';

export default function Sidebar({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  return (
    <aside className={`h-screen bg-surface2/95 text-slate-200 transition-all duration-300 ${collapsed ? 'w-16' : 'w-72'} border-r border-white/6`}>
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-3 p-4">
          <div className={`h-10 w-10 rounded-lg bg-violet-600 ${collapsed ? 'mx-auto' : ''}`} />
          {!collapsed && <h2 className="text-lg font-semibold">Savanna OS</h2>}
        </div>

        <nav className="mt-4 flex-1 px-2">
          <ul className="space-y-1">
            <li>
              <a className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-white/5 transition" href="/">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 7h18M3 12h18M3 17h18" />
                </svg>
                {!collapsed && <span>Visão</span>}
              </a>
            </li>
            <li>
              <a className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-white/5 transition" href="/colaborador">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                {!collapsed && <span>Colaborador</span>}
              </a>
            </li>
            <li>
              <a className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-white/5 transition" href="/gestor">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 11c0-1.657-1.343-3-3-3S6 9.343 6 11s1.343 3 3 3 3-1.343 3-3zM19 11c0-1.657-1.343-3-3-3s-3 1.343-3 3 1.343 3 3 3 3-1.343 3-3z" />
                </svg>
                {!collapsed && <span>Gestor</span>}
              </a>
            </li>
            <li>
              <a className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-white/5 transition" href="/admin">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2v4c0 1.105 1.343 2 3 2s3-.895 3-2v-4c0-1.105-1.343-2-3-2z" />
                </svg>
                {!collapsed && <span>Admin</span>}
              </a>
            </li>
          </ul>
        </nav>

        <div className="p-4">
          <button onClick={onToggle} className="w-full rounded-lg bg-slate-800/60 px-3 py-2 text-sm hover:bg-slate-800 transition">
            {collapsed ? 'Abrir' : 'Fechar'}
          </button>
        </div>
      </div>
    </aside>
  );
}
