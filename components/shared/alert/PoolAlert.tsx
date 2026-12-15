import { PoolsInfosApi } from "../poolsInfos/table/Table";

interface PoolAlertProps {
  pool: PoolsInfosApi;
}

export const PoolAlert = ({ pool }: PoolAlertProps) => {
  const isActive = pool.status === "Active";

  return (
    <div className="flex items-center justify-end gap-2">
      <div className="flex items-center gap-1.5">
        {pool.verified && (
          <div className="tooltip cursor-help">
            <span className="tooltiptext">
              The contract and implementation of this pool have been verified on
              ConfluxScan.
            </span>
            <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-sky-500/10 text-sky-500 border border-sky-500/20">
              <svg
                className="w-3.5 h-3.5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
          </div>
        )}

        {pool.isZero && (
          <div className="tooltip cursor-help">
            <span className="tooltiptext">
              The contract admin address is the zero address (immutable admin).
            </span>
            <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
                />
              </svg>
            </span>
          </div>
        )}

        {pool.trusted && (
          <div className="tooltip cursor-help">
            <span className="tooltiptext">Well-known trusted pool</span>
            <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-indigo-500/10 text-indigo-500 border border-indigo-500/20">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="13"
                height="13"
                viewBox="0 0 199 245"
                version="1.1"
              >
                <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
                  <g fillRule="nonzero">
                    <polygon
                      fill="currentColor"
                      points="151.057838 145.949662 98.7961863 198.210803 69.7103803 169.125338 121.972032 116.863685 98.7291726 93.6209957 22.9712333 169.376384 98.5203077 244.923077 174.276376 169.167689"
                    />
                    <polygon
                      fill="#38A1DB"
                      points="197.693744 98.7101231 98.9858316 9.56888949e-05 0 98.9860017 0.31563441 145.252991 98.5658906 47.0051607 197.528761 145.971262"
                    />
                  </g>
                </g>
              </svg>
            </span>
          </div>
        )}
      </div>

      <span
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-full border ${
          isActive
            ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
            : "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20"
        }`}
      >
        <span
          className={`w-1.5 h-1.5 rounded-full ${
            isActive ? "bg-emerald-500" : "bg-rose-500"
          }`}
        />
        {pool.status}
      </span>
    </div>
  );
};
