import Button from "@/components/site/Button";
import PageTitle from "@/components/site/PageTitle";
import Seo from "@/components/Seo";
import { DEMO_CASE_URL } from "@/lib/demo";

const points = [
  ["Quién la ha hecho", "404studios, como ejemplo de lo que puede tener un concesionario. Este AutoHaus no existe ni tiene relación con otras empresas que se llamen igual."],
  ["Qué es inventado", "Los coches en venta, los precios, los kilómetros, las condiciones de financiación y los datos de contacto. Los modelos y las marcas son de sus fabricantes."],
  ["Qué pasa con tus datos", "Nada: el formulario comprueba lo que escribes, pero no lo envía ni lo guarda. La web no usa cookies."],
];

export default function Notice() {
  return (
    <>
      <Seo title="Aviso sobre esta web · AutoHaus" description="AutoHaus es una web de ejemplo hecha por 404studios." />
      <div className="page-top pb-[--air]">
        <PageTitle title="Aviso sobre esta web">Es una web de ejemplo. No hay ningún concesionario detrás.</PageTitle>
        <dl className="mt-16 max-w-4xl border-t-2 border-ink">
          {points.map(([title, text]) => (
            <div key={title} className="border-b-2 border-ink py-7">
              <dt className="font-display text-4xl leading-none">{title}</dt>
              <dd className="mt-3 max-w-[60ch] text-xl leading-snug">{text}</dd>
            </div>
          ))}
        </dl>
        <Button href={DEMO_CASE_URL} className="mt-12">Ver qué incluye esta demo</Button>
      </div>
    </>
  );
}
