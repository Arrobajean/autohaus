import { Link } from "react-router-dom";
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
      <div className="page">
        <PageTitle title="Financiación">Elige un coche, ajusta la entrada y el plazo, y sabrás cuánto pagas al mes antes de venir.</PageTitle>
        <div className="mt-12">
          <FinanceCalculator cars={cars} />
        </div>

        <h2 className="title mb-10 mt-20 md:mt-28">Tres formas de pagarlo</h2>
        <PaymentOptions />

        <div className="mt-20 grid gap-10 md:mt-28 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <h2 className="title">Qué papeles hacen falta</h2>
          <dl className="border-t border-black/15">
            {papers.map(([who, what]) => (
              <div key={who} className="border-b border-black/15 py-6">
                <dt className="text-xl font-semibold tracking-tight">{who}</dt>
                <dd className="text-soft mt-2 text-lg leading-relaxed">{what}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Link to="/contacto" className="btn-dark mt-12">Reserva tu cita</Link>
      </div>
    </>
  );
}
