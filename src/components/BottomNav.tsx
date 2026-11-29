import { Bookmark, FolderCheck, History, Home, Settings2, ThumbsUp } from 'lucide-react';
import type { NavTab } from './Sidebar';

interface BottomNavProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
}

const TABS: { id: NavTab; label: string; icon: typeof Home }[] = [
  { id: 'discover', label: 'Beranda', icon: Home },
  { id: 'history', label: 'Riwayat', icon: History },
  { id: 'watchLater', label: 'Tonton Nanti', icon: Bookmark },
  { id: 'liked', label: 'Disukai', icon: ThumbsUp },
  { id: 'cached', label: 'Offline', icon: FolderCheck },
  { id: 'settings', label: 'Pengaturan', icon: Settings2 },
];

export function BottomNav({ activeTab, onSelectTab }: BottomNavProps) {
  return (
    <nav
      aria-label="Navigasi utama"
      className="sticky bottom-0 left-0 right-0 z-20 flex items-stretch justify-between border-t border-white/[0.08] bg-[#0f0f0f]/95 px-2 pt-1.5 pb-[max(env(safe-area-inset-bottom),0.5rem)] backdrop-blur-sm"
    >
      {TABS.map((tab) => {
        const Icon = tab.icon;
        const selected = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onSelectTab(tab.id)}
            aria-current={selected ? 'page' : undefined}
            className={`flex flex-1 flex-col items-center gap-0.5 rounded-lg px-1 py-1.5 text-[10px] font-medium transition-colors ${
              selected ? 'bg-[#272727] text-white' : 'text-[#f1f1f1] hover:bg-[#272727]/60'
            }`}
          >
            <Icon
              className={`h-5 w-5 ${
                tab.id === 'watchLater'
                  ? 'text-amber-400'
                  : tab.id === 'liked'
                    ? 'text-sky-400'
                    : tab.id === 'cached'
                      ? 'text-emerald-400'
                      : selected
                        ? 'text-white'
                        : 'text-[#aaaaaa]'
              }`}
            />
            <span>{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
