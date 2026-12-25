import { useState } from "react";
import { Link } from "react-router-dom";
import { generateCarSlug } from "@/data/carsHelpers";
import { monthlyPayment, SAMPLE_TERMS } from "@/lib/finance";
import { euros } from "@/lib/format";
import type { Car } from "@/types";

const TERMS = [36, 48, 60, 72, 84];

/** Simulador de cuota. Con varios coches deja elegir; con uno, calcula sobre ese. */
export default function FinanceCalculator({ cars }: { cars: Car[] }) {
  const [carId, setCarId] = useState(cars[0]?.id);
  const [downPercent, setDownPercent] = useState(SAMPLE_TERMS.downPayment * 100);
  const [tradeIn, setTradeIn] = useState(0);
  const [months, setMonths] = useState(SAMPLE_TERMS.months);

  // Al pasar de una ficha a otra cambia la lista, y el coche elegido puede no estar.
  const car = cars.find(({ id }) => id === carId) ?? cars[0];
  if (!car) return null;

  const downPayment = (car.price * downPercent) / 100;
  const financed = Math.max(0, car.price - downPayment - tradeIn);
  const payment = monthlyPayment(financed, months, SAMPLE_TERMS.annualRate);

  return (
    <div className="grid overflow-hidden rounded-3xl bg-white lg:grid-cols-[1.3fr_1fr]">
      <div className="grid content-start gap-7 p-6 md:p-10">
        {cars.length > 1 && (
          <div>
            <label htmlFor="sim-coche" className="font-medium">Coche</label>
            <select id="sim-coche" value={car.id} onChange={(event) => setCarId(event.target.value)} className="field">
              {cars.map(({ id, make, model, price }) => (
                <option key={id} value={id}>{`${make} ${model} · ${euros(price)}`}</option>
              ))}
            </select>
          </div>
        )}
        <Slider id="sim-entrada" label="Entrada" value={downPercent} max={70} step={5} onChange={setDownPercent}>
          {euros(downPayment)} <span className="text-soft font-normal">({downPercent} %)</span>
        </Slider>
        <Slider id="sim-cambio" label="Lo que vale tu coche actual" value={tradeIn} max={80000} step={1000} onChange={setTradeIn}>
          {tradeIn ? euros(tradeIn) : "No entrego coche"}
        </Slider>
        <fieldset>
          <legend className="font-medium">Plazo en meses</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {TERMS.map((term) => (
              <label key={term} className="cursor-pointer">
                <input
                  type="radio"
                  name="sim-plazo"
                  value={term}
                  checked={months === term}
                  onChange={() => setMonths(term)}
                  className="peer sr-only"
                />
                <span className="grid min-h-12 min-w-16 place-items-center rounded-full border border-[#8b8884] px-4 peer-checked:border-black peer-checked:bg-black peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4">
                  {term}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="flex flex-col bg-black p-6 text-white md:p-10">
        <p>Tu cuota</p>
        <output htmlFor="sim-coche sim-entrada sim-cambio" className="mt-1 text-5xl font-medium tracking-[-0.04em] md:text-6xl">
          {euros(payment)}
          <span className="text-xl font-normal tracking-normal"> al mes</span>
        </output>
        <dl className="mt-8 grid gap-3 border-t border-white/20 pt-6">
          <Row label="Financias">{euros(financed)}</Row>
          <Row label="Intereses en total">{euros(Math.max(0, payment * months - financed))}</Row>
          <Row label="TIN">{(SAMPLE_TERMS.annualRate * 100).toLocaleString("es-ES", { minimumFractionDigits: 2 })} %</Row>
        </dl>
        <p className="mb-8 mt-6 text-sm leading-relaxed text-white/75">
          Cálculo orientativo, sin comisiones ni seguros. La oferta final depende del estudio de la financiera.
        </p>
        <Link to={`/contacto?coche=${generateCarSlug(car)}`} className="btn-light mt-auto">
          Verlo en persona
        </Link>
      </div>
    </div>
  );
}

function Slider(props: {
  id: string;
  label: string;
  value: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <label htmlFor={props.id} className="font-medium">{props.label}</label>
        <span className="text-lg font-semibold tabular-nums">{props.children}</span>
      </div>
      <input
        id={props.id}
        type="range"
        min={0}
        max={props.max}
        step={props.step}
        value={props.value}
        onChange={(event) => props.onChange(Number(event.target.value))}
        className="mt-2 h-11 w-full cursor-pointer accent-black"
      />
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-white/75">{label}</dt>
      <dd className="font-medium tabular-nums">{children}</dd>
    </div>
  );
}
