import React from "react";
import pools from "../../../pools.json";
import { PoolsTable } from "./table/Table";

export function PoolsInfo() {
  return (
    <section aria-label="Conflux Staking Pools" className="space-y-4">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <h2 className="text-xs font-semibold tracking-widest uppercase theme-text-muted">
            Staking Pools
          </h2>
          <span className="inline-flex items-center px-2.5 py-0.5 text-xs font-mono font-semibold rounded-full theme-accent-pill">
            {pools.length} listed
          </span>
        </div>
      </div>

      {/* Subtle Disclaimer Bar */}
      <div className="flex items-start gap-3 px-4 py-3 text-xs leading-relaxed border rounded-xl theme-surface theme-text-secondary">
        <svg
          className="w-4 h-4 mt-0.5 theme-accent shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
        >
          <circle cx="12" cy="12" r="9" />
          <path strokeLinecap="round" d="M12 11v5m0-8h.01" />
        </svg>
        <p>
          Community-maintained directory — not affiliated with the Conflux
          Foundation. Always verify smart contracts and understand staking risks
          before delegating CFX.
        </p>
      </div>

      <PoolsTable pools={pools} />
    </section>
  );
}
