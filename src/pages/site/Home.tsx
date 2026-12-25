import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { CarGrid } from "@/components/site/CarCard";
import FinanceCalculator from "@/components/site/FinanceCalculator";
import PaymentOptions from "@/components/site/PaymentOptions";
import Seo from "@/components/Seo";
import { useCars } from "@/hooks/useCars";
import { usePublicSettings } from "@/hooks/usePublicSettings";

const sampleReviews = [
  ["Llegué con la cuota ya calculada en la web. En la cita solo hubo que verlo y probarlo.", "Compra con financiación"],
  ["Me dieron un precio por mi coche antes de ir y lo mantuvieron cuando lo vieron.", "Compra entregando su coche"],
  ["Pedí cita un martes por la noche y el jueves lo estaba conduciendo.", "Prueba de conducción"],
];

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
  const featured = [...cars].sort((a, b) => Number(!!b.featured) - Number(!!a.featured)).slice(0, homepage.featuredCarsCount);

  return (
    <>
      <Seo title={seo.siteTitle} description={seo.siteDescription} />

      <section className="relative flex min-h-[max(100svh,58vw)] flex-col overflow-hidden bg-[#19609a] text-white">
        <img
          src={homepage.heroImageUrl}
          alt=""
          fetchPriority="high"
          className="absolute bottom-0 h-[56%] w-full object-cover object-[80%_bottom] [mask-image:linear-gradient(transparent,#000_30%)] md:h-auto"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-[#19609a] from-20% via-[#19609a]/60 via-45% to-transparent to-65%" />
        <div className="wrap relative flex flex-col items-center pt-28 text-center md:pt-32">
          <h1 className="max-w-4xl text-balance text-[2.75rem] font-medium leading-[1.02] tracking-[-0.04em] sm:text-6xl md:text-[5rem]">
            {homepage.heroTitle}
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed md:text-xl">{homepage.heroSubtitle}</p>
          <div className="mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
            <Link to="/coches" className="btn-light">Ver los coches</Link>
            <Link to="/financiacion" className="btn border border-white text-white hover:bg-white/15">Calcular mi cuota</Link>
          </div>
        </div>
      </section>

      {sections.featuredVehicles && featured.length > 0 && (
        <section className="wrap py-20 md:py-28">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="title">Coches que puedes ver esta semana</h2>
            <Link to="/coches" className="shrink-0 py-2 font-medium underline underline-offset-8">Ver los {cars.length}</Link>
          </div>
          <CarGrid cars={featured} />
        </section>
      )}

      {cars.length > 0 && (
        <section className="wrap pb-20 md:pb-28">
          <h2 className="title mb-10 max-w-3xl">Mueve los mandos y mira cuánto pagarías al mes</h2>
          <FinanceCalculator cars={cars} />
        </section>
      )}

      {sections.whyChoose && (
        <section className="wrap pb-20 md:pb-28">
          <h2 className="title mb-10">Tres formas de pagarlo</h2>
          <PaymentOptions />
        </section>
      )}

      {sections.reviews && (
        <section className="wrap pb-20 md:pb-28">
          <h2 className="title">Qué dirían tus clientes</h2>
          <p className="text-soft mt-4 text-lg">Opiniones de ejemplo. En tu web irían las tuyas.</p>
          <div className="mt-10 grid gap-10 md:grid-cols-3">
            {sampleReviews.map(([quote, context]) => (
              <figure key={quote} className="border-t border-black pt-6">
                <blockquote className="text-pretty text-xl leading-snug tracking-tight">«{quote}»</blockquote>
                <figcaption className="text-soft mt-4">{context}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {sections.faq && (
        <section className="wrap grid gap-10 pb-20 md:pb-28 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <h2 className="title">Antes de venir</h2>
          <div className="border-t border-black/15">
            {faqs.map(([question, answer]) => (
              <details key={question} className="group border-b border-black/15">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium [&::-webkit-details-marker]:hidden">
                  {question}
                  <ChevronDown aria-hidden className="shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <p className="text-soft max-w-[65ch] pb-6 text-lg leading-relaxed">{answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      <section className="wrap pb-24 text-center md:pb-32">
        <h2 className="title mx-auto max-w-3xl">Ven a verlo y pruébalo</h2>
        <p className="text-soft mx-auto mt-5 max-w-xl text-lg">Elige coche y día. Lo tendremos listo para salir a conducir y con los papeles a mano.</p>
        <Link to="/contacto" className="btn-dark mt-8">Reserva tu cita</Link>
      </section>
    </>
  );
}
