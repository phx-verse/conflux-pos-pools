interface Header {
  name: string;
  key?: string;
  align?: "left" | "right";
}

interface HeaderProps {
  headers: Header[];
  sort?: { sort?: string; key?: string };
  setSort: (sort?: string, key?: string) => void;
}

export const TableHeader = ({ headers, sort, setSort }: HeaderProps) => {
  return (
    <tr className="border-b theme-border theme-surface-elevated">
      {headers.map((head, index) => {
        const isActive = head.key && head.key === sort?.key;
        const alignRight = head.align === "right";

        return (
          <th
            key={head.name + index}
            scope="col"
            className={`px-5 py-3.5 text-[11px] font-semibold tracking-wider uppercase theme-text-muted whitespace-nowrap ${
              alignRight ? "text-right" : "text-left"
            }`}
          >
            {head.key ? (
              <button
                type="button"
                onClick={() =>
                  setSort(
                    isActive && sort?.sort === "DESC" ? "ASC" : "DESC",
                    head.key
                  )
                }
                className={`inline-flex items-center gap-1.5 group transition-colors focus:outline-none ${
                  isActive ? "theme-accent" : "hover:opacity-100"
                }`}
              >
                <span>{head.name}</span>
                <span className="inline-flex flex-col">
                  {isActive ? (
                    sort?.sort === "DESC" ? (
                      <svg
                        className="w-3.5 h-3.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    ) : (
                      <svg
                        className="w-3.5 h-3.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 15l7-7 7 7"
                        />
                      </svg>
                    )
                  ) : (
                    <svg
                      className="w-3.5 h-3.5 opacity-40 group-hover:opacity-90 transition-opacity"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M8 9l4-4 4 4m0 6l-4 4-4-4"
                      />
                    </svg>
                  )}
                </span>
              </button>
            ) : (
              head.name
            )}
          </th>
        );
      })}
    </tr>
  );
};
