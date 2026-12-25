import { useState } from "react";
import { CarGrid } from "@/components/site/CarCard";
import PageTitle from "@/components/site/PageTitle";
import Seo from "@/components/Seo";
import { useCars } from "@/hooks/useCars";
import type { Car } from "@/types";

const orders: Record<string, { label: string; compare: (a: Car, b: Car) => number }> = {
  precio: { label: "Precio, de menor a mayor", compare: (a, b) => a.price - b.price },
  "precio-mayor": { label: "Precio, de mayor a menor", compare: (a, b) => b.price - a.price },
  km: { label: "Menos kilómetros", compare: (a, b) => a.mileage - b.mileage },
  potencia: { label: "Más potencia", compare: (a, b) => (b.power ?? 0) - (a.power ?? 0) },
};

export default function Cars() {
  const { cars, status } = useCars();
  const [make, setMake] = useState("");
  const [order, setOrder] = useState("precio");

  const makes = [...new Set(cars.map((car) => car.make))].sort();
  const shown = cars.filter((car) => !make || car.make === make).sort(orders[order].compare);

  return (
    <>
      <Seo title="Coches · AutoHaus" description="Todos los coches disponibles, con precio, kilómetros y cuota." />
      <div className="page">
        <PageTitle title="Coches">Todos con el precio a la vista. Entra en uno para calcular tu cuota o pedir cita.</PageTitle>

        {status === "loading" && <p className="mt-12 text-lg">Cargando el catálogo…</p>}
        {status === "error" && (
          <p role="alert" className="mt-12 text-lg">No hemos podido cargar el catálogo. Recarga la página o llámanos.</p>
        )}
        {status === "ready" && (
          <>
            <div className="mb-8 mt-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div role="group" aria-label="Filtrar por marca" className="flex flex-wrap gap-2">
                {["", ...makes].map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={make === option}
                    onClick={() => setMake(option)}
                    className="min-h-11 rounded-full bg-white px-5 font-medium transition-colors hover:bg-[#e6e4e0] aria-pressed:bg-black aria-pressed:text-white"
                  >
                    {option || "Todas las marcas"}
                  </button>
                ))}
              </div>
              <label className="flex shrink-0 items-center gap-3">
                Ordenar
                <select value={order} onChange={(event) => setOrder(event.target.value)} className="field mt-0 w-auto py-2">
                  {Object.entries(orders).map(([value, { label }]) => (
                    <option key={value} value={value}>{label}</option>
                  ))}
                </select>
              </label>
            </div>
            <p role="status" className="text-soft mb-6">
              {shown.length === 1 ? "1 coche" : `${shown.length} coches`}
            </p>
            <CarGrid cars={shown} />
          </>
        )}
      </div>
    </>
  );
}
