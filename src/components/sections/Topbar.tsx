import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { DOCS, GITHUB } from "@/lib/constants";
import logo from "@/assets/cerbere-logo.jpeg";

export function Topbar() {
  const [island, setIsland] = useState(false);
  const [light, setLight] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("cerbere-theme");
    const initialLight = saved === "light";
    setLight(initialLight);
    document.documentElement.classList.toggle("site-light", initialLight);
  }, []);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setIsland(window.scrollY > 90));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  function toggleTheme() {
    const next = !light;
    setLight(next);
    document.documentElement.classList.toggle("site-light", next);
    window.localStorage.setItem("cerbere-theme", next ? "light" : "dark");
  }

  return (
    <header className={island ? "topbar island" : "topbar"}>
      <div className="topbar-inner">
        <a href="/" className="flex items-center gap-2.5 font-mono text-[17px] font-bold">
          <img src={logo} width={32} height={32} alt="Cerbere AG logo" className="size-8 shrink-0 border border-amber/40 object-cover" />
          <span>CERBERE<span className="text-amber">&nbsp;AG</span></span>
        </a>

        <nav className="flex items-center gap-3 sm:gap-5" aria-label="Main navigation">
          <a href="#product" className="hidden font-mono text-sm text-paper/70 transition-colors hover:text-amber md:block">Product</a>
          <a href={DOCS} className="hidden font-mono text-sm text-paper/70 transition-colors hover:text-amber sm:block">Docs</a>
          <a href="#observability" className="hidden font-mono text-sm text-paper/70 transition-colors hover:text-amber lg:block">Observability</a>
          <a href="#benchmark" className="hidden font-mono text-sm text-paper/70 transition-colors hover:text-amber lg:block">Research</a>
          <a href="#pricing" className="hidden font-mono text-sm text-paper/70 transition-colors hover:text-amber lg:block">Pricing</a>
          <button type="button" onClick={toggleTheme} aria-label={light ? "Switch to dark mode" : "Switch to light mode"} title={light ? "Switch to dark mode" : "Switch to light mode"} className="flex size-9 items-center justify-center border border-line-black text-paper/75 transition-colors hover:border-amber hover:text-amber">
            {light ? <Moon size={16} /> : <Sun size={16} />}
          </button>
          <a href={GITHUB} target="_blank" rel="noopener" aria-label="View source on GitHub" className="hidden size-9 items-center justify-center text-paper/75 transition-opacity hover:text-paper sm:flex">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.73.5.75 5.48.75 11.75c0 5.02 3.26 9.28 7.77 10.78.57.1.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.16.69-3.83-1.34-3.83-1.34-.52-1.31-1.26-1.66-1.26-1.66-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.73 2.65 1.23 3.3.94.1-.73.4-1.23.72-1.51-2.52-.29-5.17-1.26-5.17-5.6 0-1.24.44-2.25 1.17-3.04-.12-.29-.51-1.45.11-3.02 0 0 .96-.31 3.14 1.16a10.9 10.9 0 0 1 5.72 0c2.18-1.47 3.14-1.16 3.14-1.16.62 1.57.23 2.73.11 3.02.73.79 1.17 1.8 1.17 3.04 0 4.35-2.65 5.31-5.18 5.59.41.35.77 1.05.77 2.12 0 1.53-.01 2.76-.01 3.14 0 .3.2.66.79.55A11.26 11.26 0 0 0 23.25 11.75C23.25 5.48 18.27.5 12 .5Z" /></svg>
          </a>
          <a href="/get-started" className="inline-flex items-center rounded-sm bg-brand px-4 py-2.5 font-mono text-sm text-ink transition-colors hover:brightness-110">Get started</a>
        </nav>
      </div>
    </header>
  );
}
