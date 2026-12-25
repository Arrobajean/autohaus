import { Link } from "react-router-dom";
import PageTitle from "@/components/site/PageTitle";
import Seo from "@/components/Seo";

const promises = [
  ["Revisado antes de anunciarse", "Pasamos cada coche por el elevador y te enseñamos el informe, con lo bueno y lo que habrá que cambiar."],
  ["Historial completo", "Libro de mantenimiento, kilómetros comprobados y número de dueños. Si falta algo, te lo decimos."],
  ["Sin sorpresas al firmar", "El precio de la web incluye el cambio de nombre y la preparación del coche."],
];

export default function About() {
  return (
    <>
      <Seo title="Nosotros · AutoHaus" description="Compramos, revisamos y vendemos coches deportivos en Madrid." />
      <div className="page">
        <PageTitle title="Pocos coches, bien elegidos">
          Compramos, revisamos y vendemos deportivos en Madrid. Tenemos los que podemos cuidar, y quien te atiende conoce cada uno.
        </PageTitle>
        <div className="mt-12 grid gap-5 md:grid-cols-[1.7fr_1fr]">
          <img
            src="/images/autos/porsche-911-gt3-touring.webp"
            alt="Porsche 911 GT3 Touring gris en una carretera de montaña"
            className="aspect-[4/3] w-full rounded-3xl object-cover md:h-full"
          />
          <img
            src="/images/autos/lamborghini-huracan-sto-2.webp"
            alt="Parte trasera de un Lamborghini Huracán STO azul y naranja"
            className="aspect-[4/3] w-full rounded-3xl object-cover md:aspect-[3/4]"
          />
        </div>
        <dl className="mt-16 grid gap-10 md:mt-20 md:grid-cols-3">
          {promises.map(([title, text]) => (
            <div key={title} className="border-t border-black pt-6">
              <dt className="text-2xl font-semibold tracking-tight">{title}</dt>
              <dd className="text-soft mt-3 text-lg leading-relaxed">{text}</dd>
            </div>
          ))}
        </dl>
        <Link to="/coches" className="btn-dark mt-14">Ver los coches</Link>
      </div>
    </>
  );
}
