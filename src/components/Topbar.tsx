import React from 'react';

export default function Topbar({ onToggleSidebar }: { onToggleSidebar: () => void }) {
  return (
    <header className="flex items-center justify-between gap-4 border-b border-white/6 bg-transparent px-6 py-4">
      <div className="flex items-center gap-3">
        <button onClick={onToggleSidebar} className="rounded-md bg-slate-800/50 p-2 hover:bg-slate-800 transition">
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <h3 className="text-lg font-semibold">Painel</h3>
      </div>

      <div className="flex items-center gap-3">
        <input placeholder="Pesquisar tarefas..." className="hidden md:block rounded-md bg-slate-800/40 px-3 py-2 text-sm placeholder:text-slate-400" />
        <div className="h-9 w-9 rounded-full bg-slate-700" />
      </div>
    </header>
  );
}
