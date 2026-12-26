import { useState } from "react";
import { generateCarSlug } from "@/data/carsHelpers";
import { sampleMonthlyPayment } from "@/lib/finance";
import { euros, km, thousands } from "@/lib/format";
import { paintOf } from "@/lib/paint";
import type { Car } from "@/types";
import Button from "./Button";
import Plate from "./Plate";

/** Cabecera, fotos y datos de un coche. La usan la ficha pública y la vista previa del panel. */
export default function CarSheet({ car }: { car: Car }) {
  const name = `${car.make} ${car.model}`;
  const [selected, setSelected] = useState(0);
  const photo = car.images[selected] ?? car.images[0];

  const figures: [string, string | undefined, string][] = [
    ["CV", car.power?.toString(), "de potencia"],
    ["s", car.acceleration?.toLocaleString("es-ES"), "de 0 a 100 km/h"],
    ["km/h", car.topSpeed?.toString(), "de velocidad máxima"],
  ];
  const specs: [string, string | number | undefined][] = [
    ["Año", car.year],
    ["Kilómetros", km(car.mileage)],
    ["Motor", car.engine],
    ["Combustible", car.fuelType],
    ["Cambio", car.transmission],
    ["Tracción", car.drivetrain],
    ["Color", car.exterior],
    ["Interior", car.interior],
    ["Plazas", car.seats],
  ];

  return (
    <article>
      <div className="sheet-top" style={paintOf(car.exterior)}>
        <h1 className="px-[--m]">
          <span className="block text-2xl md:text-4xl">{car.heroTitle ? name : car.make}</span>
          <span className="block text-balance font-display text-[clamp(4.25rem,15vw,15rem)] leading-[0.82] tracking-[-0.015em]">
            {car.heroTitle || car.model}
          </span>
        </h1>
        {photo && <img src={photo} alt={name} className="sheet-photo" />}
      </div>

      <div className="sheet-price">
        <Plate value={thousands(car.price)} unit="€" label={euros(car.price)} />
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <p className="text-xl">desde {euros(sampleMonthlyPayment(car.price))} al mes</p>
          <Button to={`/contacto?coche=${generateCarSlug(car)}`}>Reservar cita para verlo</Button>
        </div>
      </div>

      {car.images.length > 1 && (
        <div className="mt-8 flex gap-2.5 px-[--m]">
          {car.images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setSelected(index)}
              aria-label={`Foto ${index + 1} de ${car.images.length}`}
              aria-pressed={index === selected}
              className="overflow-hidden rounded-lg border-[3px] border-transparent aria-pressed:border-euro"
            >
              <img src={image} alt="" className="h-20 w-28 rounded-[5px] object-cover md:h-28 md:w-44" />
            </button>
          ))}
        </div>
      )}

      <dl className="figures">
        {figures.map(
          ([unit, value, what]) =>
            value && (
              <div key={unit}>
                <dt className="order-last text-lg text-soft">{what}</dt>
                <dd className="font-display text-[clamp(4.5rem,13vw,13rem)] leading-[0.82]">
                  {value}
                  <span className="ml-[0.12em] text-[0.32em]">{unit}</span>
                </dd>
              </div>
            ),
        )}
      </dl>

      <div className="grid gap-12 px-[--m] lg:grid-cols-[1.2fr_1fr] lg:gap-20">
        <div>
          {car.parallaxTitle && <h2 className="title mb-6">{car.parallaxTitle}</h2>}
          <p className="max-w-[26ch] text-pretty font-display text-4xl leading-[1.02] md:text-6xl">{car.description}</p>
          {car.parallaxSubtitle && <p className="text-soft mt-6 max-w-[50ch] text-xl">{car.parallaxSubtitle}</p>}
        </div>
        <dl className="self-start border-b-2 border-ink">
          {specs.map(
            ([label, value]) =>
              value && (
                <div key={label} className="grid grid-cols-[7.5rem_1fr] gap-4 border-t-2 border-ink py-3.5 text-lg">
                  <dt className="text-soft">{label}</dt>
                  <dd className="font-semibold">{value}</dd>
                </div>
              ),
          )}
        </dl>
      </div>
    </article>
  );
}
