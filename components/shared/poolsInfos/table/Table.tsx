import React, { useEffect, useMemo, useState } from "react";
import { UseConflux } from "../../../../hooks/useConflux";
import { formatBalance, getAbi } from "../../../../utils";
import { Pagination } from "./pagination/Pagination";
import { PoolAlert } from "../../alert/PoolAlert";
import { TableHeader } from "./header/Header";
import { getPoolsInfos } from "../../../../utils/contractInfos";

const ONE_VOTE_CFX = 1000;
const pageSize = 50;

export interface PoolsInfosApi {
  status?: string | null;
  name: string;
  verified?: boolean;
  isZero?: boolean;
  totalLocked?: string | null;
  totalRevenue?: string | null;
  apy?: number | null;
  stakerNumber?: string | null;
  fees?: number | null;
  posAddress?: string;
  owner?: string;
  address: string;
  link: string;
  abi?: any;
  image?: string;
  trusted?: boolean;
  customContract?: string;
}

export function PoolsTable({ pools }: { pools: PoolsInfosApi[] }) {
  const [activePage, setActivePage] = useState(1);
  const [sort, setSort] = useState<{ key: string; sort?: string }>({ key: "" });
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "active">("all");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [poolsInfo, setPoolsInfos] = useState<PoolsInfosApi[]>(pools);

  const applySort = (sortDir, key) => {
    setSort({ key, sort: sortDir });
  };

  const handleCopy = (text: string, key: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
      setCopiedKey(key);
      setTimeout(() => {
        setCopiedKey(prev => (prev === key ? null : prev));
      }, 1400);
    }
  };

  useEffect(() => {
    const newPools = [...pools].slice(
      (activePage - 1) * pageSize,
      activePage * pageSize
    );

    setPoolsInfos(newPools);

    newPools.forEach(async (pool, index) => {
      const { conflux } = UseConflux();
      try {
        const contract = conflux.Contract({
          abi: await getAbi(newPools[index].customContract),
          address: newPools[index].address,
        });

        const {
          owner,
          isZero,
          fees,
          status,
          posAddress,
          verified,
          totalLocked,
          totalRevenue,
          apy,
          staker,
        } = await getPoolsInfos(newPools[index], contract, conflux);

        newPools[index] = {
          ...pool,
          verified,
          totalLocked,
          posAddress,
          isZero,
          totalRevenue,
          owner,
          fees,
          apy,
          stakerNumber: staker,
          status:
            status?.availableVotes && status.availableVotes > 0
              ? "Active"
              : "Inactive",
        };

        setPoolsInfos([...newPools]);
      } catch (error) {
        console.error(`[ERROR] Pool ${pool.name} : ${error}`);

        newPools[index] = {
          ...pool,
          totalLocked: null,
          totalRevenue: null,
          verified: false,
          fees: null,
          posAddress: undefined,
          apy: null,
          stakerNumber: null,
          status: "Inactive",
        };

        setPoolsInfos([...newPools]);
      }
    });
  }, [activePage, pools]);

  const totalVotes = useMemo(() => {
    return poolsInfo.reduce((acc, p) => {
      const v = p.totalLocked ? Number(p.totalLocked) : 0;
      return acc + (Number.isFinite(v) && v > 0 ? v : 0);
    }, 0);
  }, [poolsInfo]);

  const displayedPools = useMemo(() => {
    const q = search.trim().toLowerCase();
    const filtered = poolsInfo.filter(p => {
      if (statusFilter === "active" && p.status !== "Active") {
        return false;
      }
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.address.toLowerCase().includes(q) ||
        (p.posAddress && p.posAddress.toLowerCase().includes(q))
      );
    });

    if (!sort.key) return filtered;

    return [...filtered].sort((poolA, poolB) => {
      const rawA = poolA[sort.key];
      const rawB = poolB[sort.key];
      const valA =
        rawA === undefined || rawA === null ? -Infinity : Number(rawA);
      const valB =
        rawB === undefined || rawB === null ? -Infinity : Number(rawB);
      return sort.sort === "DESC" ? valB - valA : valA - valB;
    });
  }, [poolsInfo, search, statusFilter, sort]);

  const headers: { name: string; key?: string; align?: "left" | "right" }[] = [
    { name: "Pool", align: "left" },
    { name: "Addresses", align: "left" },
    { name: "Total Staked", key: "totalLocked", align: "right" },
    { name: "Total Earned", key: "totalRevenue", align: "right" },
    { name: "Stakers", key: "stakerNumber", align: "right" },
    { name: "Fees", key: "fees", align: "right" },
    { name: "APY", key: "apy", align: "right" },
    { name: "Status", align: "right" },
    { name: "", align: "right" },
  ];

  return (
    <div className="overflow-hidden border shadow-sm rounded-2xl theme-surface backdrop-blur-md card-luminous">
      {/* Toolbar */}
      <div className="flex flex-col justify-between gap-3 px-5 py-4 border-b sm:flex-row sm:items-center theme-border">
        <div className="relative flex-1 max-w-sm">
          <svg
            className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 theme-text-muted pointer-events-none"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <circle cx="11" cy="11" r="7" />
            <path strokeLinecap="round" d="M20 20l-3.5-3.5" />
          </svg>
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search pool name or address..."
            className="w-full py-2 pl-10 pr-4 text-sm transition-colors border rounded-xl theme-surface-elevated theme-text-primary placeholder:opacity-50 focus:outline-none"
          />
        </div>

        <div className="inline-flex items-center p-1 border rounded-xl theme-surface-elevated self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setStatusFilter("all")}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
              statusFilter === "all"
                ? "theme-cta"
                : "theme-text-secondary hover:opacity-100 opacity-75"
            }`}
          >
            All ({poolsInfo.length})
          </button>
          <button
            type="button"
            onClick={() => setStatusFilter("active")}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
              statusFilter === "active"
                ? "theme-cta"
                : "theme-text-secondary hover:opacity-100 opacity-75"
            }`}
          >
            Active ({poolsInfo.filter(p => p.status === "Active").length})
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="w-full overflow-x-auto">
        <table className="min-w-full border-collapse">
          <thead>
            <TableHeader sort={sort} setSort={applySort} headers={headers} />
          </thead>
          <tbody>
            {displayedPools.length === 0 ? (
              <tr>
                <td
                  colSpan={headers.length}
                  className="px-6 py-12 text-sm text-center theme-text-muted"
                >
                  No pools match your filter.
                </td>
              </tr>
            ) : (
              displayedPools.map(pool => {
                const sharePct =
                  totalVotes > 0 && pool.totalLocked
                    ? (Number(pool.totalLocked) / totalVotes) * 100
                    : 0;

                return (
                  <tr
                    key={pool.address}
                    className="transition-colors border-t theme-border theme-row-hover group"
                  >
                    {/* Pool Identity */}
                    <td className="px-5 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="relative flex items-center justify-center w-10 h-10 p-1.5 overflow-hidden bg-white border rounded-xl theme-border shrink-0 shadow-xs">
                          {pool.image ? (
                            <img
                              src={pool.image}
                              alt={pool.name}
                              className="object-contain w-full h-full rounded"
                            />
                          ) : (
                            <span className="text-xs font-bold text-slate-800 uppercase">
                              {pool.name.slice(0, 2)}
                            </span>
                          )}
                        </div>
                        <div className="min-w-0">
                          <a
                            target="_blank"
                            rel="noreferrer"
                            href={pool.link}
                            className="text-sm font-semibold theme-text-primary group-hover:underline"
                          >
                            {pool.name}
                          </a>
                          <span className="block text-[11px] theme-text-muted truncate max-w-[160px]">
                            {pool.link
                              .replace(/^https?:\/\//, "")
                              .replace(/\/$/, "")}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Addresses with Copy */}
                    <td className="px-5 py-4 whitespace-nowrap">
                      {!pool.posAddress ? (
                        pool.status === "Inactive" ? (
                          <span className="font-mono text-xs theme-text-muted">
                            --
                          </span>
                        ) : (
                          <div className="space-y-1.5">
                            <span className="block w-28 h-3.5 rounded theme-surface-elevated animate-pulse" />
                            <span className="block w-24 h-3 rounded theme-surface-elevated animate-pulse" />
                          </div>
                        )
                      ) : (
                        <div className="flex flex-col gap-1 font-mono text-xs">
                          <div className="inline-flex items-center gap-1.5">
                            <a
                              className="inline-flex items-center gap-1.5 theme-text-secondary hover:opacity-100 transition-opacity"
                              target="_blank"
                              rel="noreferrer"
                              title={`PoS Address: ${pool.posAddress}`}
                              href={`https://confluxscan.org/pos/accounts/${pool.posAddress}`}
                            >
                              <span className="px-1.5 py-0.2 rounded text-[10px] font-sans font-semibold theme-accent-pill">
                                PoS
                              </span>
                              <span>
                                {pool.posAddress.slice(0, 8)}...
                                {pool.posAddress.slice(-4)}
                              </span>
                            </a>
                            <CopyButton
                              copied={copiedKey === `pos-${pool.address}`}
                              onClick={() =>
                                handleCopy(
                                  pool.posAddress || "",
                                  `pos-${pool.address}`
                                )
                              }
                            />
                          </div>
                          <div className="inline-flex items-center gap-1.5">
                            <a
                              className="inline-flex items-center gap-1.5 theme-text-muted hover:opacity-100 transition-opacity"
                              target="_blank"
                              rel="noreferrer"
                              title={`Pool Contract: ${pool.address}`}
                              href={`https://confluxscan.org/address/${pool.address}`}
                            >
                              <span className="px-1.5 py-0.2 rounded text-[10px] font-sans font-medium border theme-surface-elevated theme-text-muted">
                                Pool
                              </span>
                              <span>
                                {pool.address.slice(0, 10)}...
                                {pool.address.slice(-4)}
                              </span>
                            </a>
                            <CopyButton
                              copied={copiedKey === `pool-${pool.address}`}
                              onClick={() =>
                                handleCopy(pool.address, `pool-${pool.address}`)
                              }
                            />
                          </div>
                        </div>
                      )}
                    </td>

                    {/* Total Staked + TVL Share Micro-bar */}
                    <td className="px-5 py-4 text-right whitespace-nowrap">
                      {pool.totalLocked === null ? (
                        <span className="font-mono text-sm theme-text-muted">
                          --
                        </span>
                      ) : pool.totalLocked ? (
                        <div className="inline-flex flex-col items-end">
                          <span className="font-mono text-sm font-semibold theme-text-primary tabular-nums">
                            {formatBalance(
                              BigInt(pool.totalLocked) *
                                BigInt(ONE_VOTE_CFX) *
                                BigInt("1000000000000000000")
                            )}{" "}
                            <span className="text-xs font-normal theme-text-muted">
                              CFX
                            </span>
                          </span>
                          {sharePct > 0 && (
                            <div className="flex items-center gap-1.5 mt-1">
                              <div className="w-16 h-1 overflow-hidden rounded-full theme-surface-elevated">
                                <div
                                  style={{
                                    width: `${Math.min(Math.max(sharePct, 4), 100)}%`,
                                    background: "var(--accent)",
                                  }}
                                  className="h-full rounded-full"
                                />
                              </div>
                              <span className="font-mono text-[10px] theme-text-muted tabular-nums">
                                {sharePct.toFixed(1)}%
                              </span>
                            </div>
                          )}
                        </div>
                      ) : (
                        <span className="inline-block w-20 h-4 rounded theme-surface-elevated animate-pulse" />
                      )}
                    </td>

                    {/* Total Earned */}
                    <MetricCell
                      value={
                        pool.totalRevenue
                          ? `${formatBalance(pool.totalRevenue)} CFX`
                          : pool.totalRevenue
                      }
                    />

                    {/* Stakers */}
                    <MetricCell
                      value={
                        pool.stakerNumber !== undefined &&
                        pool.stakerNumber !== null
                          ? Number(pool.stakerNumber).toLocaleString()
                          : pool.stakerNumber
                      }
                    />

                    {/* Fees */}
                    <MetricCell
                      value={
                        pool.fees !== undefined && pool.fees !== null
                          ? `${pool.fees}%`
                          : pool.fees
                      }
                    />

                    {/* APY */}
                    <td className="px-5 py-4 text-right whitespace-nowrap">
                      {pool.apy === null ? (
                        <span className="font-mono text-sm theme-text-muted">
                          --
                        </span>
                      ) : pool.apy !== undefined ? (
                        <span className="inline-flex items-center px-2.5 py-1 font-mono text-xs font-bold rounded-lg theme-accent-pill tabular-nums">
                          {pool.apy}%
                        </span>
                      ) : (
                        <span className="inline-block w-14 h-6 rounded-lg theme-surface-elevated animate-pulse" />
                      )}
                    </td>

                    {/* Status & Badges */}
                    <td className="px-5 py-4 text-right whitespace-nowrap">
                      {!pool.status ? (
                        <span className="inline-block w-20 h-6 rounded-full theme-surface-elevated animate-pulse" />
                      ) : (
                        <PoolAlert pool={pool} />
                      )}
                    </td>

                    {/* Direct Stake CTA */}
                    <td className="px-5 py-4 text-right whitespace-nowrap">
                      <a
                        href={pool.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg theme-stake-btn"
                      >
                        Stake
                        <svg
                          className="w-3 h-3"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2.5}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M7 17L17 7M9 7h8v8"
                          />
                        </svg>
                      </a>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {Math.ceil(pools.length / pageSize) > 1 && (
        <div className="flex items-center justify-end px-5 py-4 border-t theme-border">
          <Pagination
            activePage={activePage}
            onPageChange={setActivePage}
            pageSize={pageSize}
            itemsLength={pools.length}
          />
        </div>
      )}
    </div>
  );
}

const MetricCell = ({ value }: { value: any }) => {
  return (
    <td className="px-5 py-4 text-right whitespace-nowrap">
      {value === null ? (
        <span className="font-mono text-sm theme-text-muted">--</span>
      ) : value !== undefined && value !== "" ? (
        <span className="font-mono text-sm font-medium theme-text-primary tabular-nums">
          {value}
        </span>
      ) : (
        <span className="inline-block w-16 h-4 rounded theme-surface-elevated animate-pulse" />
      )}
    </td>
  );
};

const CopyButton = ({
  copied,
  onClick,
}: {
  copied: boolean;
  onClick: () => void;
}) => (
  <button
    type="button"
    onClick={onClick}
    title={copied ? "Copied!" : "Copy address"}
    className="p-0.5 rounded theme-text-muted hover:opacity-100 transition-opacity focus:outline-none"
  >
    {copied ? (
      <svg
        className="w-3.5 h-3.5 theme-accent"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2.5}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    ) : (
      <svg
        className="w-3.5 h-3.5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <rect x="9" y="9" width="11" height="11" rx="2" />
        <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
      </svg>
    )}
  </button>
);
