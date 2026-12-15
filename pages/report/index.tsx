import { FormEvent, useState } from "react";
import Link from "next/link";
import AppLayout from "../../components/layout/AppLayout";
import pools from "../../pools.json";
import { UseGitHub } from "../../hooks/useGithub";
import ReCAPTCHA from "react-google-recaptcha";

export const ReportPage = () => {
  const [pool, setPool] = useState("");
  const [captcha, setCaptcha] = useState("");
  const [cause, setCause] = useState("");
  const [poolError, setPoolError] = useState("");
  const [success, setSuccess] = useState("");

  const { reportPool } = UseGitHub();
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    reportPool(pool, cause)
      .then(_ => {
        setSuccess("Your report has been submitted to the maintainers.");
      })
      .catch(() => {
        setPoolError("An error occurred while submitting. Please retry later.");
      });
  };

  const isInvalid = () => {
    return !(pool && cause && captcha);
  };

  const onCaptchaChange = value => {
    setCaptcha(value);
  };

  return (
    <AppLayout
      title="Conflux PoS Validators / Pools : Report a pool"
      desc="Report a suspicious or malfunctioning Conflux PoS staking pool"
    >
      <div className="max-w-xl mx-auto mt-6">
        <Link href="/">
          <a className="inline-flex items-center gap-1.5 mb-6 text-xs font-medium theme-text-secondary hover:opacity-100 opacity-80 transition-opacity">
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
              />
            </svg>
            Back to pools list
          </a>
        </Link>

        {success || poolError ? (
          <div className="p-8 border shadow-sm rounded-2xl theme-surface backdrop-blur-md card-luminous">
            <p
              className={`text-sm font-medium ${
                success ? "text-emerald-400" : "text-rose-400"
              }`}
            >
              {success || poolError}
            </p>
          </div>
        ) : (
          <form onSubmit={e => submit(e)} noValidate>
            <div className="p-6 border shadow-sm sm:p-8 rounded-2xl theme-surface backdrop-blur-md card-luminous space-y-6">
              <div>
                <p className="text-xs font-semibold tracking-widest uppercase theme-accent">
                  Community Safety
                </p>
                <h1 className="mt-1 text-2xl font-bold tracking-tight theme-text-primary">
                  Report a Pool
                </h1>
                <p className="mt-1.5 text-sm theme-text-secondary">
                  Flag suspicious behavior, broken links, or unverified contract
                  issues. Reports open an issue directly for maintainers.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block mb-1.5 text-xs font-semibold uppercase tracking-wide theme-text-muted">
                    Target Pool
                  </label>
                  <select
                    className="block w-full px-3.5 py-2.5 text-sm border rounded-xl theme-surface-elevated theme-text-primary focus:outline-none"
                    name="pool"
                    value={pool}
                    onChange={e => setPool(e.target.value)}
                  >
                    <option value="">Select a pool...</option>
                    {pools.map(p => (
                      <option key={p.address} value={p.link}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="comment"
                    className="block mb-1.5 text-xs font-semibold uppercase tracking-wide theme-text-muted"
                  >
                    Reason / Details
                  </label>
                  <textarea
                    className="block w-full px-3.5 py-2.5 text-sm border rounded-xl theme-surface-elevated theme-text-primary placeholder:opacity-50 focus:outline-none"
                    id="comment"
                    placeholder="Describe the issue clearly..."
                    value={cause}
                    onChange={e => setCause(e.target.value)}
                    name="comment"
                    rows={5}
                  />
                </div>

                {process.env.NEXT_PUBLIC_CAPTCHA_KEY && (
                  <div>
                    <ReCAPTCHA
                      sitekey={process.env.NEXT_PUBLIC_CAPTCHA_KEY}
                      onChange={onCaptchaChange}
                    />
                  </div>
                )}

                <div className="pt-2">
                  <button
                    disabled={isInvalid()}
                    type="submit"
                    className="w-full px-4 py-2.5 text-sm font-semibold rounded-xl theme-cta focus:outline-none disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Submit Report
                  </button>
                </div>
              </div>
            </div>
          </form>
        )}
      </div>
    </AppLayout>
  );
};

export default ReportPage;
