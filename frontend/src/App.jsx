import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import { About, HowItWorks } from "./components/Sections";
import PredictionForm from "./components/PredictionForm";
import useTheme from "./hooks/useTheme";

export default function App() {
  const [theme, toggleTheme] = useTheme();
  return (
    <>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <HowItWorks />
        <PredictionForm />
      </main>
      <footer className="border-t border-slate-100 px-5 py-8 text-center text-sm text-slate-500 dark:border-dk-border dark:text-dk-mute">
        <p>MindMetrics · Educational ML project, not a clinical tool.</p>
        <p className="mt-2">Created &amp; Developed by Satwik Panthri</p>
      </footer>
    </>
  );
}
