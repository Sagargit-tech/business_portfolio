import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const navItems = [
  ["Services", "/services"],
  ["Projects", "/projects"],
  ["About", "/about"],
  ["Blog", "/blog"],
  ["Contact", "/contact"],
] as const;

export function MainLayout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen overflow-hidden">
      <header className="sticky top-0 z-50 border-b border-line bg-ink/72 backdrop-blur-xl">
        <div className="container-shell flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-3 font-semibold">
            <span className="grid h-9 w-9 place-items-center rounded-md bg-white text-sm font-black text-ink">SS</span>
            <span>Sagar Kumar Sadana</span>
          </Link>
          <nav className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
            {navItems.map(([label, href]) => (
              <NavLink key={href} to={href} className={({ isActive }) => (isActive ? "text-white" : "hover:text-white")}>
                {label}
              </NavLink>
            ))}
          </nav>
          <Link to="/contact" className="hidden rounded-md bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:bg-brand md:inline-flex">
            Free Consultation
          </Link>
          <button className="grid h-10 w-10 place-items-center rounded-md border border-line md:hidden" onClick={() => setOpen((value) => !value)} aria-label="Toggle navigation">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {open && (
          <div className="container-shell grid gap-3 pb-5 md:hidden">
            {navItems.map(([label, href]) => (
              <NavLink key={href} to={href} onClick={() => setOpen(false)} className="rounded-md border border-line px-4 py-3 text-slate-200">
                {label}
              </NavLink>
            ))}
          </div>
        )}
      </header>
      <main>{children}</main>
      <footer className="border-t border-line py-10">
        <div className="container-shell flex flex-col gap-4 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Sagar Kumar Sadana. Business software and web application development.</p>
          <p>Django · React · PostgreSQL · Docker</p>
        </div>
      </footer>
    </div>
  );
}
