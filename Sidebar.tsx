import React, { memo } from 'react';
import { LayoutDashboard, Sparkles, Film, Share2, BarChart3, Settings, Zap } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  queuedCount: number;
}

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
  { id: 'generator', label: 'AI Studio', icon: Sparkles },
  { id: 'library', label: 'Queue', icon: Film },
  { id: 'autopost', label: 'Auto-Post', icon: Share2 },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'settings', label: 'API Keys', icon: Settings },
];

export const Sidebar: React.FC<SidebarProps> = memo(({ activeTab, setActiveTab, queuedCount }) => {
  return (
    <aside className="w-full md:w-64 bg-[#0A0D14] border-b md:border-b-0 md:border-r border-white/[0.07] flex flex-col justify-between shrink-0 sticky top-0 z-30">
      <div>
        <div className="px-4 py-3.5 md:p-5 flex items-center justify-between border-b border-white/[0.07]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-zinc-950 font-black shadow-md shadow-amber-500/20">
              <Zap className="w-5 h-5 fill-current" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-bold text-base tracking-tight text-white">AutoForge</h1>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-400 border border-amber-500/30">
                  v3 PRO
                </span>
              </div>
              <p className="text-[11px] text-zinc-400">Zero-Lag Auto Publisher</p>
            </div>
          </div>

          <span className="md:hidden text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            {queuedCount} Queued
          </span>
        </div>

        <nav className="px-3 py-2.5 md:p-3 flex md:flex-col gap-1.5 overflow-x-auto no-scrollbar">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl text-xs md:text-sm font-medium whitespace-nowrap transition-transform active:scale-95 ${
                  isActive
                    ? 'bg-amber-500 text-zinc-950 font-bold shadow-sm'
                    : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </span>
                {item.id === 'library' && queuedCount > 0 && (
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                      isActive ? 'bg-zinc-950/20 text-zinc-950' : 'bg-white/10 text-zinc-300'
                    }`}
                  >
                    {queuedCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="hidden md:block p-4 m-3 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-transparent border border-emerald-500/20">
        <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold mb-1">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Turbo Engine Ready</span>
        </div>
        <p className="text-[11px] text-zinc-400 leading-relaxed">
          Lazy-loaded modules, GPU animations & instant local cache enabled.
        </p>
      </div>
    </aside>
  );
});
