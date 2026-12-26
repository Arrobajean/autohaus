import { useState } from "react";
import { Link } from "react-router-dom";
import { generateCarSlug } from "@/data/carsHelpers";
import { useActiveStep } from "@/hooks/useActiveStep";
import { sampleMonthlyPayment } from "@/lib/finance";
import { euros, km, thousands } from "@/lib/format";
import { paintOf } from "@/lib/paint";
import type { Car } from "@/types";
import Icon from "./Icon";
import Plate from "./Plate";

/** Lo que puede marcar la matrícula. */
const READINGS = {
  precio: { tab: "Precio", unit: "€", read: (car: Car) => car.price, say: (car: Car) => euros(car.price) },
  km: { tab: "Kilómetros", unit: "km", read: (car: Car) => car.mileage, say: (car: Car) => km(car.mileage) },
  mes: {
    tab: "Al mes",
    unit: "€",
    read: (car: Car) => Math.round(sampleMonthlyPayment(car.price)),
    say: (car: Car) => `desde ${euros(sampleMonthlyPayment(car.price))} al mes`,
  },
};

/** La palabra más larga del modelo manda en el tamaño de la letra: así no se sale. */
const longestWord = (model: string) => Math.max(7, ...model.split(" ").map((word) => word.length));

/** Un coche por pantalla, sobre su color de carrocería. La matrícula se queda quieta y sus cifras giran de uno a otro. */
export default function Showroom({ cars }: { cars: Car[] }) {
  const { list, active } = useActiveStep<HTMLOListElement>();
  const [reading, setReading] = useState<keyof typeof READINGS>("precio");
  const car = cars[active] ?? cars[0];
  const { unit, read, say } = READINGS[reading];

  return (
    <section aria-label="Coches que puedes ver esta semana" className="showroom">
      <ol ref={list}>
        {cars.map((item) => (
          <li key={item.id} className="act" style={{ ...paintOf(item.exterior), "--chars": item.model.length, "--long": longestWord(item.model) } as React.CSSProperties}>
            <Link to={`/coches/${generateCarSlug(item)}`} className="group act-link">
              <span className="act-photo">
                <img src={item.images[0]} alt="" loading="lazy" />
              </span>
              <span className="act-name">
                <span className="block text-[max(1.15rem,0.2em)] leading-tight tracking-normal">{item.make}</span>
                <span className="block">{item.model}</span>
                <span className="act-more">
                  Ver la ficha
                  <span className="act-disc"><Icon name="arrow" /></span>
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ol>

      <div className="dock-rail">
        <div className="dock">
          <Plate value={thousands(read(car))} unit={unit} label={`${car.make} ${car.model}: ${say(car)}`} />
          <div role="group" aria-label="Qué marca la matrícula" className="dock-tabs">
            {Object.entries(READINGS).map(([key, { tab }]) => (
              <button key={key} type="button" aria-pressed={reading === key} onClick={() => setReading(key as keyof typeof READINGS)}>
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
