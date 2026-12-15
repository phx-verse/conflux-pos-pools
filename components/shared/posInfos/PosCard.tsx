import React from "react";

export function PosCard({
  title,
  value,
  subtitle,
  tooltip,
  icon,
  link,
}: {
  title?: string;
  value: string;
  link?: string;
  subtitle?: string;
  icon: string;
  tooltip?: string;
  accent?: string;
  compact?: boolean;
}) {
  return (
    <div className="relative flex flex-col justify-between p-5 transition-all border rounded-2xl theme-surface backdrop-blur-sm">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <p className="text-xs font-semibold tracking-wide uppercase theme-text-muted">
            {title}
          </p>
          {tooltip && (
            <div className="tooltip theme-text-muted cursor-help">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.8}
                stroke="currentColor"
                className="w-4 h-4"
              >
                <circle cx="12" cy="12" r="9" />
                <path strokeLinecap="round" d="M12 11v5m0-8h.01" />
              </svg>
              <span className="tooltiptext">{tooltip}</span>
            </div>
          )}
        </div>
        <div className="flex items-center justify-center w-9 h-9 rounded-xl theme-accent-pill">
          {getIcon(icon)}
        </div>
      </div>

      <div className="mt-4">
        {value ? (
          <p className="font-mono text-2xl font-bold tracking-tight theme-text-primary tabular-nums">
            {link ? (
              <a
                href={link}
                target="_blank"
                rel="noreferrer"
                className="theme-accent hover:underline"
              >
                {value}
              </a>
            ) : (
              value
            )}
          </p>
        ) : (
          <div className="w-28 h-8 rounded-lg theme-surface-elevated animate-pulse" />
        )}
        {subtitle && (
          <p className="mt-1 font-mono text-xs theme-text-muted">{subtitle}</p>
        )}
      </div>
    </div>
  );
}

const getIcon = (icon: string) => {
  switch (icon) {
    case "bloc":
      return (
        <svg
          className="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"
          />
          <path strokeLinecap="round" d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
        </svg>
      );
    case "time":
      return (
        <svg
          className="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
        >
          <circle cx="12" cy="12" r="9" />
          <path strokeLinecap="round" d="M12 7v5l3 2" />
        </svg>
      );
    case "lock":
      return (
        <svg
          className="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
        >
          <rect x="5" y="11" width="14" height="10" rx="2" />
          <path strokeLinecap="round" d="M8 11V7a4 4 0 018 0v4" />
        </svg>
      );
    case "token":
      return (
        <svg
          className="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
        >
          <ellipse cx="12" cy="7" rx="7" ry="3" />
          <path d="M5 7v5c0 1.66 3.13 3 7 3s7-1.34 7-3V7" />
          <path d="M5 12v5c0 1.66 3.13 3 7 3s7-1.34 7-3v-5" />
        </svg>
      );
    default:
      return null;
  }
};
