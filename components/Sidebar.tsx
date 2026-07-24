"use client";

const NAV = [
  { key: "overview", label: "Overview", num: "01" },
  { key: "assistant", label: "AI Assistant", num: "02" },
  { key: "payments", label: "Payments", num: "03" },
  { key: "analytics", label: "Analytics", num: "04" },
] as const;

export default function Sidebar({
  active,
  onChange,
}: {
  active: string;
  onChange: (v: string) => void;
}) {
  return (
    <aside className="w-56 shrink-0 bg-panel border-r border-hairline p-5 flex flex-col">
      <div className="flex items-center gap-2.5 pb-5 mb-4 border-b border-hairline px-1.5">
        <div className="relative w-6 h-6 rounded-full border-[1.5px] border-gold shrink-0">
          <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-gold rounded-full -translate-x-1/2 -translate-y-1/2" />
        </div>
        <div>
          <div className="font-display italic text-[17px] leading-tight">ArcFlow</div>
          <div className="text-[9px] tracking-widest uppercase text-paper-dim mt-0.5">
            AI Finance Employee
          </div>
        </div>
      </div>

      <nav className="flex flex-col gap-0.5">
        {NAV.map((item) => (
          <button
            key={item.key}
            onClick={() => onChange(item.key)}
            className={`flex items-center gap-2.5 px-2.5 py-2 rounded-md text-[13px] text-left transition-all ${
              active === item.key
                ? "bg-panel-raised text-paper"
                : "text-paper-dim hover:bg-panel-raised hover:text-paper hover:translate-x-0.5"
            }`}
          >
            <span className={`font-mono text-[10px] w-3.5 ${active === item.key ? "text-gold" : "text-gray-600"}`}>
              {item.num}
            </span>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="mt-auto pt-4 border-t border-hairline text-[11px] text-paper-dim leading-relaxed">
        <div>
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-teal mr-1.5 shadow-[0_0_6px_#4FB0A5]" />
          Arc testnet · connected
        </div>
        <div className="mt-1">Wallet 0x4F2…9cB1</div>
      </div>
    </aside>
  );
}
