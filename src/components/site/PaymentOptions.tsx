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
    <ul>
      {options.map(({ title, text, image }) => (
        <li key={title} className="lane">
          <h3 className="font-display text-[clamp(3rem,7.4vw,7.5rem)] leading-[0.86]">{title}</h3>
          <p className="max-w-[36ch] self-end text-pretty text-xl leading-snug">{text}</p>
          <img src={image} alt="" loading="lazy" className="h-64 w-full object-cover md:h-full md:min-h-72" />
        </li>
      ))}
    </ul>
  );
}
