import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Coches", to: "/coches" },
  { label: "Financiación", to: "/financiacion" },
  { label: "Nosotros", to: "/nosotros" },
  { label: "Contacto", to: "/contacto" },
];

export default function Header() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = scrolled || open || pathname !== "/";

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${solid ? "bg-offwhite text-black" : "text-white"}`}>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:rounded-full focus:bg-black focus:px-5 focus:py-3 focus:text-white"
      >
        Saltar al contenido
      </a>
      <div className="wrap flex h-20 items-center justify-between">
        <Link to="/" aria-label="AutoHaus, inicio" className="text-xl font-bold tracking-tight">
          AutoHaus
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-9 md:flex">
          {links.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `py-3 font-medium underline-offset-8 hover:underline ${isActive ? "underline" : ""}`}
            >
              {label}
            </NavLink>
          ))}
          <Link to="/contacto" className={solid ? "btn-dark" : "btn-light"}>
            Reserva tu cita
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          className="-mr-3 grid size-12 place-items-center md:hidden"
        >
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>

      <nav id="menu-movil" aria-label="Principal" hidden={!open} className="h-[calc(100dvh-5rem)] overflow-y-auto bg-offwhite md:hidden">
        <ul className="wrap pt-4">
          {links.map(({ label, to }) => (
            <li key={to} className="border-b border-black/15">
              <Link to={to} className="block py-5 text-3xl font-medium tracking-tight">
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="wrap pt-8">
          <Link to="/contacto" className="btn-dark w-full">
            Reserva tu cita
          </Link>
        </div>
      </nav>
    </header>
  );
}
