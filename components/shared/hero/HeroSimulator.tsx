import React, { useMemo, useState } from "react";

interface HeroSimulatorProps {
  apy?: number | string;
  totalNodes?: number | string;
  latestBlock?: number | string;
}

const PRESETS = [1000, 10000, 50000, 100000];

export function HeroSimulator({
  apy,
  totalNodes,
  latestBlock,
}: HeroSimulatorProps) {
  const [amount, setAmount] = useState<number>(10000);

  const numericApy = useMemo(() => {
    const parsed = Number(apy);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  }, [apy]);

  const rewards = useMemo(() => {
    const yearly = (amount * numericApy) / 100;
    const monthly = yearly / 12;
    const daily = yearly / 365;
    return { yearly, monthly, daily };
  }, [amount, numericApy]);

  const formatCfx = (val: number) => {
    if (!numericApy) return "--";
    if (val >= 1000) {
      return val.toLocaleString("en-US", { maximumFractionDigits: 1 });
    }
    return val.toLocaleString("en-US", { maximumFractionDigits: 2 });
  };

  return (
    <section className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
      {/* Left: Protocol Spotlight */}
      <div className="relative flex flex-col justify-between p-6 overflow-hidden border sm:p-8 lg:col-span-7 rounded-2xl theme-surface backdrop-blur-md card-luminous">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 text-xs font-medium rounded-full theme-accent-pill">
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ backgroundColor: "var(--accent)" }}
            />
            Conflux PoS Consensus · Live Telemetry
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight theme-text-primary sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
            Stake CFX with{" "}
            <span className="theme-gradient-text">Transparent</span> PoS
            Validators
          </h1>

          <p className="max-w-xl mt-3 text-sm leading-relaxed theme-text-secondary">
            Compare community-run Conflux staking pools in real time. Inspect
            on-chain APY, commission fees, total value locked, and contract
            verification before delegating.
          </p>
        </div>

        {/* Bottom Live Telemetry Strip */}
        <div className="relative z-10 grid grid-cols-3 gap-3 pt-6 mt-6 border-t theme-border">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wider theme-text-muted">
              Network APY
            </p>
            <p className="mt-1 font-mono text-2xl font-bold theme-accent tabular-nums">
              {numericApy ? `${numericApy.toFixed(2)}%` : "--"}
            </p>
          </div>

          <div>
            <p className="text-[11px] font-medium uppercase tracking-wider theme-text-muted">
              PoS Nodes
            </p>
            <p className="mt-1 font-mono text-2xl font-bold theme-text-primary tabular-nums">
              {totalNodes !== undefined
                ? Number(totalNodes).toLocaleString()
                : "--"}
            </p>
          </div>

          <div>
            <p className="text-[11px] font-medium uppercase tracking-wider theme-text-muted">
              Latest Block
            </p>
            <p className="mt-1 font-mono text-2xl font-bold theme-text-primary tabular-nums truncate">
              {latestBlock ? `#${Number(latestBlock).toLocaleString()}` : "--"}
            </p>
          </div>
        </div>
      </div>

      {/* Right: Interactive Yield Simulator */}
      <div className="relative flex flex-col justify-between p-6 overflow-hidden border sm:p-7 lg:col-span-5 rounded-2xl theme-surface backdrop-blur-md card-luminous">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-semibold theme-text-primary">
              Staking Yield Simulator
            </h2>
            <p className="text-xs theme-text-muted mt-0.5">
              Estimated rewards based on live network APY
            </p>
          </div>
          <span className="px-2.5 py-1 font-mono text-xs font-semibold rounded-lg theme-accent-pill">
            {numericApy ? `${numericApy.toFixed(2)}% APY` : "Loading..."}
          </span>
        </div>

        {/* Amount Input + Slider */}
        <div className="mt-5 space-y-3">
          <div className="flex items-center justify-between px-3.5 py-2.5 border rounded-xl theme-surface-elevated transition-all">
            <input
              type="number"
              min={1000}
              step={1000}
              value={amount}
              onChange={e => {
                const v = Math.max(0, Number(e.target.value) || 0);
                setAmount(v);
              }}
              aria-label="CFX amount to stake"
              className="w-full font-mono text-lg font-semibold bg-transparent theme-text-primary focus:outline-none tabular-nums"
            />
            <span className="ml-2 font-mono text-xs font-bold tracking-wider theme-accent shrink-0">
              CFX
            </span>
          </div>

          <input
            type="range"
            min={1000}
            max={200000}
            step={1000}
            value={Math.min(amount, 200000)}
            onChange={e => setAmount(Number(e.target.value))}
            aria-label="CFX stake slider"
            className="w-full cfx-slider"
          />

          <div className="flex items-center gap-1.5">
            {PRESETS.map(preset => {
              const active = amount === preset;
              return (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setAmount(preset)}
                  className={`flex-1 py-1.5 font-mono text-xs font-semibold rounded-lg border transition-all ${
                    active
                      ? "theme-accent-pill"
                      : "theme-surface-elevated theme-text-secondary hover:opacity-100 opacity-80"
                  }`}
                >
                  {preset / 1000}K
                </button>
              );
            })}
          </div>
        </div>

        {/* Output Breakdown */}
        <div className="grid grid-cols-3 gap-2.5 mt-5">
          <div className="p-3 border rounded-xl theme-surface-elevated">
            <p className="text-[11px] theme-text-muted">Daily</p>
            <p className="mt-1 font-mono text-sm font-semibold theme-text-primary tabular-nums">
              +{formatCfx(rewards.daily)}
            </p>
            <p className="text-[10px] font-mono theme-text-muted">CFX</p>
          </div>

          <div className="p-3 border rounded-xl theme-surface-elevated">
            <p className="text-[11px] theme-text-muted">Monthly</p>
            <p className="mt-1 font-mono text-sm font-semibold theme-text-primary tabular-nums">
              +{formatCfx(rewards.monthly)}
            </p>
            <p className="text-[10px] font-mono theme-text-muted">CFX</p>
          </div>

          <div className="p-3 rounded-xl theme-accent-pill">
            <p className="text-[11px] opacity-80">Yearly</p>
            <p className="mt-1 font-mono text-sm font-bold tabular-nums">
              +{formatCfx(rewards.yearly)}
            </p>
            <p className="text-[10px] font-mono opacity-75">CFX</p>
          </div>
        </div>
      </div>
    </section>
  );
}
