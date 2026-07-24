"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AuroraBackground } from "./AuroraBackground";
import { Sidebar, type ViewKey } from "./Sidebar";
import { TopNav } from "./TopNav";
import { DashboardView } from "@/components/dashboard/DashboardView";
import { InvoicesView } from "@/components/invoice/InvoicesView";
import { AssistantView } from "@/components/assistant/AssistantView";
import { PaymentsView } from "@/components/payments/PaymentsView";
import { AnalyticsView } from "@/components/analytics/AnalyticsView";
import { SettingsView } from "@/components/dashboard/SettingsView";

const pageVariants = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
};

export function AppShell() {
  const [view, setView] = useState<ViewKey>("dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="relative min-h-screen flex">
      <AuroraBackground />
      <Sidebar
        active={view}
        onChange={setView}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0 relative z-10">
        <TopNav view={view} onMenuClick={() => setMobileOpen(true)} />

        <main className="flex-1 overflow-y-auto px-4 sm:px-6 pb-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              {view === "dashboard" && <DashboardView onNavigate={setView} />}
              {view === "invoices" && <InvoicesView />}
              {view === "assistant" && <AssistantView />}
              {view === "payments" && <PaymentsView />}
              {view === "analytics" && <AnalyticsView />}
              {view === "settings" && <SettingsView />}
            </motion.div>
          </AnimatePresence>
        </main>

        <footer className="px-6 py-3 border-t border-white/5 flex flex-wrap items-center gap-3 text-[10px] text-white/30 tracking-wide">
          <span className="uppercase">Settling on Arc via</span>
          {["USDC", "Circle Wallets", "Circle Gateway", "CCTP", "Nanopayments"].map(
            (p) => (
              <span
                key={p}
                className="px-2 py-0.5 rounded-lg border border-white/10 bg-white/[0.03]"
              >
                {p}
              </span>
            )
          )}
        </footer>
      </div>
    </div>
  );
}
