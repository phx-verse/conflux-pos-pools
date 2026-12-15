import Meta from "../shared/Meta";
import AppHeader from "./header/AppHeader";
import { Footer } from "./footer/Footer";

interface Props {
  title: string;
  desc: string;
  children: React.ReactNode;
}

const AppLayout = ({ title, desc, children }: Props) => {
  return (
    <div className="relative flex flex-col min-h-screen font-sans antialiased theme-text-primary">
      {/* Tech grid + Quantum Violet ambient glow */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none bg-tech-grid"
      />
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 h-[480px] pointer-events-none bg-ambient-glow"
      />

      <Meta pageTitle={title} description={desc} />
      <AppHeader />

      <main className="relative z-10 flex-1 w-full px-4 py-8 mx-auto max-w-7xl sm:px-6 lg:px-8">
        {children}
      </main>

      <Footer />
    </div>
  );
};

export default AppLayout;
