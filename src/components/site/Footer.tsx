import { Link } from "react-router-dom";
import { company } from "@/data/company";
import { IS_DEMO } from "@/lib/demo";
import Plate from "./Plate";

export default function Footer() {
  return (
    <footer className="bg-asphalt px-[--m] pb-24 pt-16 text-white md:pt-24 lg:pb-8">
      <div className="grid gap-8 text-lg sm:grid-cols-[1fr_1fr_auto]">
        <p>
          <a href={company.phoneHref} className="inline-block py-1.5 underline-offset-4 hover:underline">{company.phone}</a>
          <br />
          <a href={`mailto:${company.email}`} className="inline-block py-1.5 underline-offset-4 hover:underline">{company.email}</a>
        </p>
        <p className="py-1.5">{company.address}</p>
        <p className="py-1.5">
          {company.hours.map((line) => (
            <span key={line} className="block pb-3">{line}</span>
          ))}
        </p>
      </div>

      <div className="mt-12 text-[calc((100vw-2*var(--m))/4.7)] md:mt-20">
        <Plate value="AutoHaus" className="footer-plate" />
      </div>

      <div className="mt-10 flex flex-col gap-2 sm:flex-row sm:justify-between lg:pl-60">
        {IS_DEMO ? (
          <p>
            Web de ejemplo: AutoHaus no es una empresa real.{" "}
            <Link to="/aviso" className="inline-block py-2 underline underline-offset-4">Aviso sobre esta web</Link>
          </p>
        ) : (
          <Link to="/admin/cars" className="py-2 underline underline-offset-4">Gestión de coches</Link>
        )}
        <p>
          Web hecha por{" "}
          <a href="https://www.404studios.es" className="inline-block py-2 font-semibold underline underline-offset-4">404studios</a>
        </p>
      </div>
    </footer>
  );
}
