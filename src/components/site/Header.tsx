import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Button from "./Button";
import Plate from "./Plate";

const links = [
  { label: "Coches", to: "/coches" },
  { label: "Financiación", to: "/financiacion" },
  { label: "Nosotros", to: "/nosotros" },
  { label: "Contacto", to: "/contacto" },
];

/** Cabecera: el nombre en su matrícula y, al lado, los enlaces. En el móvil, el menú ocupa la pantalla entera. */
export default function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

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

  return (
    <header>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2 focus:text-ink"
      >
        Saltar al contenido
      </a>
      <div className="site-bar">
        <Link to="/" aria-label="AutoHaus, inicio" className="pointer-events-auto text-[2.6rem]">
          <Plate value="AutoHaus" />
        </Link>

        <nav aria-label="Principal" className="site-links">
          {links.map(({ label, to }) => (
            <NavLink key={to} to={to} className={({ isActive }) => (isActive ? "is-active" : "")}>
              {label}
            </NavLink>
          ))}
          <Button to="/contacto" className="ml-3">Reserva tu cita</Button>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          className="burger"
        >
          <span />
          <span />
        </button>
      </div>

      <nav id="menu-movil" aria-label="Principal, móvil" data-open={open} className="menu">
        <ul>
          {links.map(({ label, to }, index) => (
            <li key={to} style={{ "--i": index } as React.CSSProperties}>
              <Link to={to} className="block py-2 font-display text-[clamp(3.5rem,19vw,6rem)] leading-[0.95]">{label}</Link>
            </li>
          ))}
        </ul>
        <Button to="/contacto" tone="white" className="self-start">Reserva tu cita</Button>
      </nav>
    </header>
  );
}
