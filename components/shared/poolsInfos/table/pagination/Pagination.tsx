import React from "react";

export interface PaginationProps {
  pageSize: number;
  activePage: number;
  onPageChange: (pageNumber: number) => void;
  itemsLength: number;
}

export function Pagination({
  pageSize,
  itemsLength,
  activePage,
  onPageChange,
}: PaginationProps) {
  const totalPages = Math.ceil(itemsLength / pageSize) || 1;

  return (
    <div className="inline-flex items-center gap-1.5">
      <button
        type="button"
        disabled={activePage <= 1}
        onClick={() => onPageChange(Math.max(1, activePage - 1))}
        className="flex items-center justify-center w-8 h-8 text-sm transition-colors border rounded-lg border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {[...Array(totalPages)].map((_, index) => {
        const page = index + 1;
        const isCurrent = page === activePage;
        return (
          <button
            key={page}
            type="button"
            disabled={isCurrent}
            onClick={() => onPageChange(page)}
            className={`w-8 h-8 text-xs font-mono font-semibold rounded-lg border transition-colors ${
              isCurrent
                ? "bg-sky-500 text-white border-sky-500"
                : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            }`}
          >
            {page}
          </button>
        );
      })}

      <button
        type="button"
        disabled={activePage >= totalPages}
        onClick={() => onPageChange(Math.min(totalPages, activePage + 1))}
        className="flex items-center justify-center w-8 h-8 text-sm transition-colors border rounded-lg border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}
