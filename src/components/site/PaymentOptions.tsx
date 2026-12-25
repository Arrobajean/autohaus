const options = [
  {
    title: "Financiación",
    text: "Das una entrada y pagas el resto en cuotas iguales, de tres a siete años. El coche es tuyo desde el primer día.",
    image: "/images/autos/financiacion.webp",
  },
  {
    title: "Tu coche como entrada",
    text: "Lo tasamos y descontamos su valor del precio. Si vale más que la entrada, bajas también la cuota.",
    image: "/images/autos/cambio.webp",
  },
  {
    title: "Leasing",
    text: "Para empresas y autónomos: pagas una cuota por usarlo y al final decides si te lo quedas, lo cambias o lo devuelves.",
    image: "/images/autos/lamborghini-huracan-sto-1.webp",
  },
];

export default function PaymentOptions() {
  return (
    <div className="grid gap-5 md:grid-cols-3 lg:gap-6">
      {options.map(({ title, text, image }) => (
        <article key={title} className="overflow-hidden rounded-2xl bg-white">
          <img src={image} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          <div className="p-6 md:p-7">
            <h3 className="text-2xl font-semibold tracking-tight">{title}</h3>
            <p className="text-soft mt-3 text-pretty leading-relaxed">{text}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
