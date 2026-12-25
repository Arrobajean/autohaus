import { Link } from "react-router-dom";
import { generateCarSlug } from "@/data/carsHelpers";
import { sampleMonthlyPayment } from "@/lib/finance";
import { euros, km } from "@/lib/format";
import type { Car } from "@/types";

export default function CarCard({ car }: { car: Car }) {
  return (
    <Link to={`/coches/${generateCarSlug(car)}`} className="group flex flex-col overflow-hidden rounded-2xl bg-white">
      <div className="aspect-[4/3] overflow-hidden bg-[#e6e4e0]">
        {car.images[0] && (
          <img
            src={car.images[0]}
            alt=""
            loading="lazy"
            className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        )}
      </div>
      <div className="flex grow flex-col p-5 md:p-6">
        <h3 className="text-xl font-semibold tracking-tight md:text-2xl">
          {car.make} {car.model}
        </h3>
        <p className="text-soft mt-1">
          {car.year} · {km(car.mileage)}{car.power ? ` · ${car.power} CV` : ""}
        </p>
        <p className="mt-auto flex flex-wrap items-baseline justify-between gap-x-4 pt-6">
          <span className="text-2xl font-semibold tracking-tight">{euros(car.price)}</span>
          <span className="text-soft">desde {euros(sampleMonthlyPayment(car.price))} al mes</span>
        </p>
      </div>
    </Link>
  );
}

export function CarGrid({ cars }: { cars: Car[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
      {cars.map((car) => (
        <CarCard key={car.id} car={car} />
      ))}
    </div>
  );
}
