import type { TabId } from '../types';

interface HotbarNavProps {
  activeTab: TabId;
  onSelect: (tab: TabId) => void;
}

const TABS: Array<{ id: TabId; num: string; icon: string; label: string }> = [
  { id: 'memories', num: '1', icon: '📖', label: 'Memories' },
  { id: 'song', num: '2', icon: '💿', label: 'Song' },
  { id: 'quotes', num: '3', icon: '🪧', label: 'Quotes' },
  { id: 'bucketlist', num: '4', icon: '🗺️', label: 'Bucket List' },
];

export function HotbarNav({ activeTab, onSelect }: HotbarNavProps) {
  return (
    <nav className="sticky top-2.5 z-40 mx-auto -mt-[22px] mb-6 flex flex-col items-center px-3" aria-label="Menu Utama Natal">
      <div className="grid w-full max-w-[576px] grid-cols-4 gap-1 border-4 border-[#555555] bg-[#1b1b1b] p-1.5 shadow-[0_8px_20px_rgba(0,0,0,0.65)]" role="tablist">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelect(tab.id)}
              className={`font-pixel relative flex cursor-pointer flex-col items-center justify-center gap-1 border-b-[3px] border-l-[3px] border-r-[3px] border-t-[3px] px-1.5 py-2.5 text-white transition-transform ${
                isActive
                  ? 'z-[2] -translate-y-0.5 border-[#373737] border-b-white border-r-white bg-[#679c4b] outline-4 outline-white'
                  : 'border-[#373737] border-b-white border-r-white bg-[#8b8b8b] hover:bg-[#a0a0a0]'
              }`}
            >
              <span className="absolute left-1.5 top-0.5 text-[9px] text-[#e6e6e6] [text-shadow:1px_1px_0_#222]">
                {tab.num}
              </span>
              <span className="text-2xl leading-none" aria-hidden="true">
                {tab.icon}
              </span>
              <span className="text-center text-[9px] [text-shadow:2px_2px_0_#222222]">{tab.label}</span>
            </button>
          );
        })}
      </div>
      <div className="mt-2 bg-[#081022]/80 px-3 py-0.5 text-[17px] text-[#b7c9e2]">
        Tips: Tekan tombol <strong>1 - 4</strong> di keyboard atau klik slot di atas
      </div>
    </nav>
  );
}
