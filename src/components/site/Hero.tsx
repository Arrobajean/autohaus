import type { CSSProperties } from "react";
import { usePlateZoom } from "@/hooks/usePlateZoom";
import { sampleMonthlyPayment } from "@/lib/finance";
import { euros, km, thousands } from "@/lib/format";
import { paintOf } from "@/lib/paint";
import type { Car, HomepageSettings } from "@/types";
import Button from "./Button";
import Plate from "./Plate";

/** Dónde está la matrícula en `lamborghini-urus.webp`. Con otra foto de portada hay que volver a medirla. */
const SPOT = { ratio: 1600 / 1066, x: 0.2663, y: 0.628, width: 0.1 };

/** Portada: el coche lleva su precio en la matrícula y, al bajar, la cámara se acerca hasta que la llena. */
export default function Hero({ car, homepage }: { car: Car; homepage: HomepageSettings }) {
  const stage = usePlateZoom<HTMLDivElement>(SPOT);

  return (
    <section className="hero" style={paintOf(car.exterior)}>
      <div ref={stage} className="hero-stage">
        <img src={homepage.heroImageUrl} alt="" className="hero-photo" />
        <div className="hero-shade" />
        <div className="hero-plate">
          <Plate value={thousands(car.price)} unit="€" label={`${car.make} ${car.model}: ${euros(car.price)}`} />
        </div>

        <div className="hero-copy">
          <h1 className="hero-title" style={{ "--chars": homepage.heroTitle.length } as CSSProperties}>{homepage.heroTitle}</h1>
          <div className="hero-foot">
            <p className="max-w-[34ch] text-pretty text-lg leading-snug md:text-xl">{homepage.heroSubtitle}</p>
            <div className="flex flex-wrap gap-2.5">
              <Button to="/coches">Ver los coches</Button>
              <Button to="/financiacion" tone="white" className="max-md:hidden">Calcular mi cuota</Button>
            </div>
          </div>
        </div>

        <p className="hero-caption">
          <span className="block font-display text-[clamp(2rem,5vw,4.5rem)] leading-none">{car.make} {car.model}</span>
          <span className="mt-3 block text-lg md:text-xl">
            {car.year}, {km(car.mileage)}. Desde {euros(sampleMonthlyPayment(car.price))} al mes.
          </span>
        </p>
      </div>
    </section>
  );
}
