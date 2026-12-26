import { useState } from "react";
import { generateCarSlug } from "@/data/carsHelpers";
import { monthlyPayment, SAMPLE_TERMS } from "@/lib/finance";
import { euros, thousands } from "@/lib/format";
import { paintOf } from "@/lib/paint";
import type { Car } from "@/types";
import Button from "./Button";
import Plate from "./Plate";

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
    <div className="calc">
      <div className="grid content-start gap-10 px-[--m] py-14 md:py-20 lg:pr-16">
        {cars.length > 1 && (
          <div>
            <label htmlFor="sim-coche" className="text-xl font-semibold">Coche</label>
            <select id="sim-coche" value={car.id} onChange={(event) => setCarId(event.target.value)} className="field">
              {cars.map(({ id, make, model, price }) => (
                <option key={id} value={id}>{`${make} ${model}, ${euros(price)}`}</option>
              ))}
            </select>
          </div>
        )}
        <Slider id="sim-entrada" label="Entrada" value={downPercent} max={70} step={5} onChange={setDownPercent}>
          {euros(downPayment)} <span className="text-lg font-normal">({downPercent} %)</span>
        </Slider>
        <Slider id="sim-cambio" label="Lo que vale tu coche actual" value={tradeIn} max={80000} step={1000} onChange={setTradeIn}>
          {tradeIn ? euros(tradeIn) : "No entrego coche"}
        </Slider>
        <fieldset>
          <legend className="text-xl font-semibold">Plazo en meses</legend>
          <div className="mt-4 flex flex-wrap gap-2">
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
                <span className="chip peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-4 peer-focus-visible:outline-euro">
                  {term}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="calc-result" style={paintOf(car.exterior)}>
        <p className="font-display text-4xl leading-none md:text-5xl">Al mes</p>
        <output htmlFor="sim-coche sim-entrada sim-cambio" className="mt-6 block text-[clamp(5.5rem,11vw,11rem)]">
          <Plate value={thousands(payment)} unit="€" label={`${euros(payment)} al mes`} />
        </output>
        <dl className="mt-10 max-w-lg">
          <Row label="Financias">{euros(financed)}</Row>
          <Row label="Intereses en total">{euros(Math.max(0, payment * months - financed))}</Row>
          <Row label="TIN">{(SAMPLE_TERMS.annualRate * 100).toLocaleString("es-ES", { minimumFractionDigits: 2 })} %</Row>
        </dl>
        <p className="mb-10 mt-5 max-w-lg">
          Cálculo orientativo, sin comisiones ni seguros. La oferta final depende del estudio de la financiera.
        </p>
        <Button to={`/contacto?coche=${generateCarSlug(car)}`} tone="ink" className="mt-auto self-start">Verlo en persona</Button>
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
        <label htmlFor={props.id} className="text-xl font-semibold">{props.label}</label>
        <span className="font-display text-3xl">{props.children}</span>
      </div>
      <input
        id={props.id}
        type="range"
        min={0}
        max={props.max}
        step={props.step}
        value={props.value}
        onChange={(event) => props.onChange(Number(event.target.value))}
        className="road"
      />
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex justify-between gap-4 border-b-2 border-current py-3 text-lg">
      <dt>{label}</dt>
      <dd className="font-semibold tabular-nums">{children}</dd>
    </div>
  );
}
