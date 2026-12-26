import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import Icon from "./Icon";

/** Nombres enteros: Tailwind solo conserva las clases que lee escritas. */
const TONES = { blue: "btn-blue", white: "btn-white", ink: "btn-ink" };

interface Props {
  to?: string;
  href?: string;
  tone?: keyof typeof TONES;
  className?: string;
  children: ReactNode;
}

/** Botón con forma de matrícula: el icono va en su franja, como la de la Unión Europea. */
export default function Button({ to, href, tone = "blue", className = "", children }: Props) {
  const inside = (
    <>
      {children}
      <span className="btn-band">
        <Icon name="arrow" />
      </span>
    </>
  );
  const classes = `btn ${TONES[tone]} ${className}`;
  return to ? <Link to={to} className={classes}>{inside}</Link> : <a href={href} className={classes}>{inside}</a>;
}
