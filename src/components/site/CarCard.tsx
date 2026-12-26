import { Link } from "react-router-dom";
import { generateCarSlug } from "@/data/carsHelpers";
import { sampleMonthlyPayment } from "@/lib/finance";
import { euros, km, thousands } from "@/lib/format";
import type { Car } from "@/types";
import Plate from "./Plate";

/** Un coche en su plaza. La matrícula es el precio y monta sobre la foto, como en el parachoques. */
function Bay({ car }: { car: Car }) {
  return (
    <Link to={`/coches/${generateCarSlug(car)}`} className="bay group">
      <span className="bay-photo">
        {car.images[0] && <img src={car.images[0]} alt="" loading="lazy" />}
      </span>
      <Plate value={thousands(car.price)} unit="€" label={euros(car.price)} className="bay-plate" />
      <h3 className="mt-5 text-balance font-display text-[clamp(2rem,3.4vw,3.4rem)] leading-[0.95]">
        {car.make} {car.model}
      </h3>
      <p className="mt-3 flex flex-wrap gap-x-5 text-lg text-white/80">
        <span>{car.year}</span>
        <span>{km(car.mileage)}</span>
        {car.power && <span>{car.power} CV</span>}
        <span>desde {euros(sampleMonthlyPayment(car.price))} al mes</span>
      </p>
    </Link>
  );
}

/** Los coches, aparcados: asfalto y líneas blancas entre plaza y plaza. */
export function CarGrid({ cars }: { cars: Car[] }) {
  return (
    <div className="parking">
      {cars.map((car) => (
        <Bay key={car.id} car={car} />
      ))}
    </div>
  );
}
