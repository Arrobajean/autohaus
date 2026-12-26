import Button from "@/components/site/Button";
import FinanceCalculator from "@/components/site/FinanceCalculator";
import PageTitle from "@/components/site/PageTitle";
import PaymentOptions from "@/components/site/PaymentOptions";
import Seo from "@/components/Seo";
import { useCars } from "@/hooks/useCars";

const papers = [
  ["Si trabajas por cuenta ajena", "DNI, las dos últimas nóminas, la última renta y un recibo del banco."],
  ["Si eres autónomo", "DNI, la última renta, los pagos trimestrales del año y un recibo del banco."],
  ["Si compra tu empresa", "CIF, escrituras, el último impuesto de sociedades y las cuentas del año anterior."],
];

export default function Financing() {
  const { cars } = useCars();

  return (
    <>
      <Seo title="Financiación · AutoHaus" description="Calcula tu cuota y compara financiación, entrega de tu coche y leasing." />
      <div className="page-top">
        <PageTitle title="Financiación">Elige un coche, ajusta la entrada y el plazo, y sabrás cuánto pagas al mes antes de venir.</PageTitle>
      </div>
      <FinanceCalculator cars={cars} />

      <h2 className="title px-[--m] pb-10 pt-[--air] md:pb-16">Tres formas de pagarlo</h2>
      <PaymentOptions />

      <div className="px-[--m] py-[--air]">
        <h2 className="title">Qué papeles hacen falta</h2>
        <dl className="mt-10 border-t-2 border-ink md:mt-16">
          {papers.map(([who, what]) => (
            <div key={who} className="grid gap-3 border-b-2 border-ink py-7 lg:grid-cols-[1fr_1fr] lg:gap-16">
              <dt className="font-display text-3xl leading-none md:text-5xl">{who}</dt>
              <dd className="max-w-[48ch] text-pretty text-xl leading-snug">{what}</dd>
            </div>
          ))}
        </dl>
        <Button to="/contacto" className="mt-12">Reserva tu cita</Button>
      </div>
    </>
  );
}
