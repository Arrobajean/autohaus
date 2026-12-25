import { Link } from "react-router-dom";
import { company } from "@/data/company";
import { IS_DEMO } from "@/lib/demo";

export default function Footer() {
  return (
    <footer className="border-t border-black/10 pt-16 md:pt-20">
      <div className="wrap grid gap-10 sm:grid-cols-3">
        <div>
          <h2 className="font-semibold">Contacto</h2>
          <p className="mt-2">
            <a href={company.phoneHref} className="inline-block py-1.5 hover:underline">{company.phone}</a>
            <br />
            <a href={`mailto:${company.email}`} className="inline-block py-1.5 hover:underline">{company.email}</a>
          </p>
        </div>
        <div>
          <h2 className="font-semibold">Dónde estamos</h2>
          <p className="mt-3.5">{company.address}</p>
        </div>
        <div>
          <h2 className="font-semibold">Horario</h2>
          <p className="mt-3.5 leading-relaxed">
            {company.hours.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
          </p>
        </div>
      </div>

      <p aria-hidden className="overflow-hidden whitespace-nowrap pt-10 text-center text-[min(21vw,19rem)] font-bold leading-none tracking-[-0.05em] text-[#dfddd9]">
        AutoHaus
      </p>

      <div className="wrap flex flex-col gap-3 border-t border-black/10 pb-24 pt-6 text-sm sm:flex-row sm:justify-between">
        {IS_DEMO ? (
          <p>
            Web de ejemplo: AutoHaus no es una empresa real.{" "}
            <Link to="/aviso" className="underline underline-offset-4">Aviso sobre esta web</Link>
          </p>
        ) : (
          <Link to="/admin/cars" className="underline underline-offset-4">Gestión de coches</Link>
        )}
        <p>
          Web hecha por{" "}
          <a href="https://www.404studios.es" className="font-semibold underline underline-offset-4">404studios</a>
        </p>
      </div>
    </footer>
  );
}
