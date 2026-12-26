import Button from "@/components/site/Button";
import FinanceCalculator from "@/components/site/FinanceCalculator";
import Hero from "@/components/site/Hero";
import Icon from "@/components/site/Icon";
import PaymentOptions from "@/components/site/PaymentOptions";
import Showroom from "@/components/site/Showroom";
import Seo from "@/components/Seo";
import { useCars } from "@/hooks/useCars";
import { usePublicSettings } from "@/hooks/usePublicSettings";

const faqs = [
  ["¿Puedo probar el coche antes de comprarlo?", "Sí. Reserva una cita, dinos qué coche quieres ver y lo tendremos preparado. Trae el carné de conducir."],
  ["¿Aceptáis mi coche como parte del pago?", "Sí. Dinos marca, modelo, año y kilómetros y te damos un precio orientativo. Lo cerramos al verlo."],
  ["¿Qué garantía tienen los coches?", "Doce meses como mínimo. Puedes ampliarla hasta treinta y seis al firmar la compra."],
  ["¿Cuánto se tarda en comprar uno?", "Si lo pagas al contado, dos o tres días. Con financiación, cuenta una semana para el estudio y la documentación."],
];

export default function Home() {
  const { cars } = useCars();
  const { seo, homepage } = usePublicSettings();
  const { sectionsEnabled: sections } = homepage;
  // El de la portada es el de la foto; los demás van al escaparate, primero los destacados.
  const cover = cars.find(({ images }) => images.includes(homepage.heroImageUrl)) ?? cars[0];
  const featured = cars
    .filter((car) => car !== cover)
    .sort((a, b) => Number(!!b.featured) - Number(!!a.featured))
    .slice(0, homepage.featuredCarsCount);

  return (
    <>
      <Seo title={seo.siteTitle} description={seo.siteDescription} />
      {cover && <Hero car={cover} homepage={homepage} />}
      {sections.featuredVehicles && featured.length > 0 && <Showroom cars={featured} />}

      {cars.length > 0 && (
        <section>
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6 px-[--m] pb-12 pt-[--air] md:pb-20">
            <h2 className="title max-w-[13ch]">Mueve los mandos y mira cuánto pagarías</h2>
            <Button to="/coches" tone="ink">Ver los {cars.length} coches</Button>
          </div>
          <FinanceCalculator cars={cars} />
        </section>
      )}

      {sections.whyChoose && (
        <section className="pt-[--air]">
          <h2 className="title px-[--m] pb-10 md:pb-16">Tres formas de pagarlo</h2>
          <PaymentOptions />
        </section>
      )}

      {sections.faq && (
        <section className="px-[--m] py-[--air]">
          <h2 className="title">Antes de venir</h2>
          <div className="mt-10 border-t-2 border-ink md:ml-auto md:mt-16 md:max-w-4xl">
            {faqs.map(([question, answer]) => (
              <details key={question} className="group border-b-2 border-ink">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-3xl leading-none md:text-5xl [&::-webkit-details-marker]:hidden">
                  {question}
                  <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-euro text-white transition-transform duration-700 ease-spring group-open:rotate-45">
                    <Icon name="plus" />
                  </span>
                </summary>
                <p className="max-w-[56ch] pb-8 text-xl leading-snug">{answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      <section className="closing">
        <img src="/images/autos/lamborghini-huracan-sto-1.webp" alt="Lamborghini Huracán STO azul y naranja en el taller" loading="lazy" />
        <div>
          <h2 className="font-display text-[clamp(4.5rem,15vw,15rem)] leading-[0.82] tracking-[-0.015em]">Ven y pruébalo</h2>
          <div className="mt-6 flex flex-wrap items-center gap-x-10 gap-y-5 md:mt-10">
            <p className="max-w-[40ch] text-pretty text-xl leading-snug">Elige coche y día. Lo tendremos listo para salir a conducir y con los papeles a mano.</p>
            <Button to="/contacto" tone="white">Reserva tu cita</Button>
          </div>
        </div>
      </section>
    </>
  );
}
