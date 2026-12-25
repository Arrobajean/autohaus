import { useState } from "react";
import { Link } from "react-router-dom";
import { generateCarSlug } from "@/data/carsHelpers";
import { sampleMonthlyPayment } from "@/lib/finance";
import { euros, km } from "@/lib/format";
import type { Car } from "@/types";

/** Cabecera, fotos y datos de un coche. La usan la ficha pública y la vista previa del panel. */
export default function CarSheet({ car }: { car: Car }) {
  const name = `${car.make} ${car.model}`;
  const [selected, setSelected] = useState(0);
  const photo = car.images[selected] ?? car.images[0];

  const specs: [string, string | number | undefined][] = [
    ["Año", car.year],
    ["Kilómetros", km(car.mileage)],
    ["Potencia", car.power && `${car.power} CV`],
    ["De 0 a 100 km/h", car.acceleration && `${car.acceleration.toLocaleString("es-ES")} s`],
    ["Velocidad máxima", car.topSpeed && `${car.topSpeed} km/h`],
    ["Motor", car.engine],
    ["Combustible", car.fuelType],
    ["Cambio", car.transmission],
    ["Tracción", car.drivetrain],
    ["Color", car.exterior],
    ["Interior", car.interior],
    ["Plazas", car.seats],
  ];

  return (
    <>
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-balance text-5xl font-medium leading-[1.02] tracking-[-0.04em] md:text-7xl">
            {car.heroTitle || name}
          </h1>
          <p className="text-soft mt-4 text-lg">
            {car.year} · {km(car.mileage)}{car.power ? ` · ${car.power} CV` : ""}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
          <p>
            <span className="block text-4xl font-medium tracking-[-0.04em]">{euros(car.price)}</span>
            <span className="text-soft">desde {euros(sampleMonthlyPayment(car.price))} al mes</span>
          </p>
          <Link to={`/contacto?coche=${generateCarSlug(car)}`} className="btn-dark">
            Reservar cita para verlo
          </Link>
        </div>
      </div>

      {photo && (
        <img src={photo} alt={name} className="mt-10 aspect-[4/3] w-full rounded-3xl object-cover md:aspect-[16/9]" />
      )}
      {car.images.length > 1 && (
        <div className="mt-4 flex gap-3">
          {car.images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setSelected(index)}
              aria-label={`Foto ${index + 1} de ${car.images.length}`}
              aria-pressed={index === selected}
              className="overflow-hidden rounded-xl aria-pressed:ring-2 aria-pressed:ring-black aria-pressed:ring-offset-2 aria-pressed:ring-offset-offwhite"
            >
              <img src={image} alt="" className="h-16 w-24 object-cover md:h-20 md:w-32" />
            </button>
          ))}
        </div>
      )}

      <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <div>
          <h2 className="title">{car.parallaxTitle || "Cómo es"}</h2>
          <p className="text-soft mt-5 max-w-[60ch] text-lg leading-relaxed">{car.description}</p>
          {car.parallaxSubtitle && (
            <p className="text-soft mt-4 max-w-[60ch] text-lg leading-relaxed">{car.parallaxSubtitle}</p>
          )}
        </div>
        <dl className="border-t border-black/15">
          {specs.map(
            ([label, value]) =>
              value && (
                <div key={label} className="flex justify-between gap-6 border-b border-black/15 py-4">
                  <dt className="text-soft">{label}</dt>
                  <dd className="text-right font-medium">{value}</dd>
                </div>
              ),
          )}
        </dl>
      </div>
    </>
  );
}
