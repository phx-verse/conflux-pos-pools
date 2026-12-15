import React from "react";
import { PosCard } from "./PosCard";
import { formatBalance, formatTimeStamp } from "../../../utils";

export function PosInfos({ summaryInfo = {} }: { summaryInfo?: any }) {
  return (
    <section aria-label="Conflux PoS Network Statistics" className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-semibold tracking-widest uppercase text-slate-500 dark:text-slate-400">
          Protocol Telemetry
        </h2>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-400 dark:text-slate-500">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Auto-sync 20s
        </span>
      </div>

      {/* Primary Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <PosCard
          icon="lock"
          accent="sky"
          title="Total CFX Locked"
          value={
            summaryInfo.totalPosStakingTokens
              ? `${formatBalance(summaryInfo.totalPosStakingTokens)} CFX`
              : ""
          }
        />
        <PosCard
          icon="token"
          accent="amber"
          tooltip="Historical Interest is the total amount of CFX earned by stakers through PoS staking on Conflux."
          title="Historical Interest"
          value={
            summaryInfo.totalPosRewardDrip
              ? `${formatBalance(summaryInfo.totalPosRewardDrip)} CFX`
              : ""
          }
        />
        <PosCard
          icon="time"
          accent="violet"
          title="Latest Voted Block"
          value={
            summaryInfo.latestVoted
              ? `#${Number(summaryInfo.latestVoted).toLocaleString()}`
              : ""
          }
        />
        <PosCard
          link="https://confluxscan.org/pos"
          icon="bloc"
          accent="emerald"
          title="Last Interest Block"
          value={
            summaryInfo.lastDistributeBlock
              ? `#${Number(summaryInfo.lastDistributeBlock).toLocaleString()}`
              : ""
          }
          subtitle={
            summaryInfo.lastDistributeBlockTime
              ? formatTimeStamp(summaryInfo.lastDistributeBlockTime)
              : undefined
          }
        />
      </div>
    </section>
  );
}
