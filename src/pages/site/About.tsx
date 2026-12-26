import Button from "@/components/site/Button";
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
      <div className="page-top">
        <PageTitle title="Pocos coches, bien elegidos">
          Compramos, revisamos y vendemos deportivos en Madrid. Tenemos los que podemos cuidar, y quien te atiende conoce cada uno.
        </PageTitle>
      </div>
      <img
        src="/images/autos/porsche-911-gt3-touring.webp"
        alt="Porsche 911 GT3 Touring gris en una carretera de montaña"
        className="h-[78vw] w-full object-cover md:h-[56vw]"
      />
      <div className="grid gap-12 px-[--m] py-[--air] lg:grid-cols-[1fr_2fr] lg:gap-20">
        <img
          src="/images/autos/lamborghini-huracan-sto-2.webp"
          alt="Parte trasera de un Lamborghini Huracán STO azul y naranja"
          loading="lazy"
          className="h-[110vw] w-full object-cover lg:sticky lg:top-28 lg:h-[80svh]"
        />
        <div>
          <dl>
            {promises.map(([title, text]) => (
              <div key={title} className="border-t-2 border-ink py-10 lg:pb-24">
                <dt className="text-balance font-display text-[clamp(3rem,6.4vw,6.5rem)] leading-[0.88]">{title}</dt>
                <dd className="mt-5 max-w-[44ch] text-pretty text-xl leading-snug md:text-2xl">{text}</dd>
              </div>
            ))}
          </dl>
          <Button to="/coches">Ver los coches</Button>
        </div>
      </div>
    </>
  );
}
