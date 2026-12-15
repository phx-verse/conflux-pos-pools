import React from "react";
import Link from "next/link";

const AppHeader = () => {
  return (
    <header className="sticky top-0 z-40 w-full border-b theme-surface backdrop-blur-xl">
      <nav
        aria-label="Global"
        className="flex items-center justify-between h-16 px-4 mx-auto max-w-7xl sm:px-6 lg:px-8"
      >
        {/* Brand */}
        <Link href="/">
          <a className="flex items-center gap-3 group">
            <div className="flex items-center justify-center w-9 h-9 rounded-xl border theme-surface-elevated shadow-sm transition-colors">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="19"
                height="19"
                viewBox="0 0 199 245"
                version="1.1"
              >
                <title>Conflux</title>
                <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
                  <g fillRule="nonzero">
                    <polygon
                      fill="currentColor"
                      className="theme-text-primary"
                      points="151.057838 145.949662 98.7961863 198.210803 69.7103803 169.125338 121.972032 116.863685 98.7291726 93.6209957 22.9712333 169.376384 98.5203077 244.923077 174.276376 169.167689"
                    />
                    <polygon
                      style={{ fill: "var(--accent)" }}
                      points="197.693744 98.7101231 98.9858316 9.56888949e-05 0 98.9860017 0.31563441 145.252991 98.5658906 47.0051607 197.528761 145.971262"
                    />
                  </g>
                </g>
              </svg>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="text-lg font-bold tracking-tight theme-text-primary">
                Conflux <span className="font-semibold theme-accent">PoS</span>
              </span>
              <span className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 text-[11px] font-medium rounded-full theme-accent-pill">
                <span
                  className="w-1.5 h-1.5 rounded-full animate-pulse"
                  style={{ backgroundColor: "var(--accent)" }}
                />
                Mainnet
              </span>
            </div>
          </a>
        </Link>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Link href="/report">
            <a className="px-3 py-2 text-sm font-medium rounded-lg theme-text-secondary hover:opacity-100 opacity-85 transition-opacity">
              Report Pool
            </a>
          </Link>

          <a
            href="https://github.com/phx-verse/conflux-pos-pools#add-my-pool"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-xl theme-cta focus:outline-none"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.2}
                d="M12 4v16m8-8H4"
              />
            </svg>
            <span>Add Pool</span>
          </a>
        </div>
      </nav>
    </header>
  );
};

export default AppHeader;
