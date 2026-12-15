export const Footer = () => {
  const confluxLink = "https://confluxnetwork.org/en/";
  const confluxForumLink = "https://forum.conflux.fun/";
  const confluxScanLink = "https://confluxscan.org/";
  const githubRepoLink = "https://github.com/phx-verse/conflux-pos-pools";
  const creditLink = "https://github.com/phx-verse";

  return (
    <footer className="relative z-10 mt-8 border-t theme-surface backdrop-blur-sm">
      <div className="flex flex-col items-center justify-between gap-4 px-4 py-8 mx-auto text-sm max-w-7xl sm:px-6 lg:px-8 md:flex-row theme-text-secondary">
        <div className="flex items-center gap-2">
          <span>© {new Date().getFullYear()} Conflux PoS Validators</span>
          <span className="opacity-40">·</span>
          <span>
            Maintained by{" "}
            <a
              className="font-medium theme-text-primary hover:underline"
              href={creditLink}
              target="_blank"
              rel="noreferrer"
            >
              PHXVerse
            </a>
          </span>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-6">
          <a
            target="_blank"
            rel="noreferrer"
            href={confluxLink}
            className="hover:opacity-100 opacity-80 transition-opacity"
          >
            Conflux
          </a>
          <a
            target="_blank"
            rel="noreferrer"
            href={confluxForumLink}
            className="hover:opacity-100 opacity-80 transition-opacity"
          >
            Forum
          </a>
          <a
            target="_blank"
            rel="noreferrer"
            href={confluxScanLink}
            className="hover:opacity-100 opacity-80 transition-opacity"
          >
            ConfluxScan
          </a>
          <a
            target="_blank"
            rel="noreferrer"
            href={githubRepoLink}
            className="hover:opacity-100 opacity-80 transition-opacity"
          >
            GitHub
          </a>
        </nav>
      </div>
    </footer>
  );
};
