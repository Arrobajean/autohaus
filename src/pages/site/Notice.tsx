import PageTitle from "@/components/site/PageTitle";
import Seo from "@/components/Seo";
import { DEMO_CASE_URL } from "@/lib/demo";

const points = [
  ["Quién la ha hecho", "404studios, como ejemplo de lo que puede tener un concesionario. Este AutoHaus no existe ni tiene relación con otras empresas que se llamen igual."],
  ["Qué es inventado", "Los coches en venta, los precios, los kilómetros, las condiciones de financiación, las opiniones y los datos de contacto. Los modelos y las marcas son de sus fabricantes."],
  ["Qué pasa con tus datos", "Nada: el formulario comprueba lo que escribes, pero no lo envía ni lo guarda. La web no usa cookies."],
];

export default function Notice() {
  return (
    <>
      <Seo title="Aviso sobre esta web · AutoHaus" description="AutoHaus es una web de ejemplo hecha por 404studios." />
      <div className="page">
        <PageTitle title="Aviso sobre esta web">Es una web de ejemplo. No hay ningún concesionario detrás.</PageTitle>
        <dl className="mt-12 max-w-[70ch] border-t border-black/15">
          {points.map(([title, text]) => (
            <div key={title} className="border-b border-black/15 py-6">
              <dt className="text-xl font-semibold tracking-tight">{title}</dt>
              <dd className="text-soft mt-2 text-lg leading-relaxed">{text}</dd>
            </div>
          ))}
        </dl>
        <a href={DEMO_CASE_URL} className="btn-dark mt-10">Ver qué incluye esta demo</a>
      </div>
    </>
  );
}
