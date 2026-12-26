import { type FormEvent, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Icon from "@/components/site/Icon";
import PageTitle from "@/components/site/PageTitle";
import Seo from "@/components/Seo";
import { generateCarSlug } from "@/data/carsHelpers";
import { company } from "@/data/company";
import { useCars } from "@/hooks/useCars";
import { IS_DEMO, openDemoNotice } from "@/lib/demo";
import { type Appointment, type AppointmentErrors, isoDay, sendAppointment, validateAppointment } from "@/lib/leads";

const EMPTY: Appointment = { coche: "", nombre: "", telefono: "", dia: "", franja: "mañana", comentario: "", website: "" };

export default function Contact() {
  const { cars } = useCars();
  const [params] = useSearchParams();
  const [data, setData] = useState<Appointment>({ ...EMPTY, coche: params.get("coche") ?? "" });
  const [errors, setErrors] = useState<AppointmentErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [failure, setFailure] = useState("");
  const today = isoDay(new Date());

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const found = validateAppointment(data, today);
    setErrors(found);
    const firstError = Object.keys(found)[0];
    if (firstError) {
      form.querySelector<HTMLElement>(`[name="${firstError}"]`)?.focus();
      return;
    }
    if (data.website) return;
    if (IS_DEMO) return openDemoNotice();

    setStatus("sending");
    setFailure("");
    try {
      await sendAppointment(data);
      setData(EMPTY);
      setStatus("sent");
    } catch (error) {
      setFailure(error instanceof Error ? error.message : "No hemos podido enviar la cita.");
      setStatus("idle");
    }
  };

  /** Lo común a todos los campos: valor, cambio y error enlazado. */
  const bind = (name: keyof Appointment) => ({
    id: name,
    name,
    value: data[name],
    onChange: (event: { target: { value: string } }) => {
      setData((current) => ({ ...current, [name]: event.target.value }));
      setErrors((current) => ({ ...current, [name]: undefined }));
    },
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? `error-${name}` : undefined,
    className: "field",
  });

  return (
    <>
      <Seo title="Reserva tu cita · AutoHaus" description="Elige coche y día para verlo y probarlo en Madrid." />
      <div className="page-top pb-[--air]">
        <PageTitle title="Reserva tu cita">Elige coche y día. Te llamamos para confirmar la hora.</PageTitle>

        <div className="mt-14 grid gap-16 md:mt-24 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
          <form onSubmit={onSubmit} noValidate className="grid gap-6 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="coche" className="text-lg font-semibold">Coche que quieres ver</label>
              <select {...bind("coche")}>
                <option value="">Todavía no lo sé</option>
                {cars.map((car) => (
                  <option key={car.id} value={generateCarSlug(car)}>{`${car.make} ${car.model} de ${car.year}`}</option>
                ))}
              </select>
            </div>
            <Field name="nombre" label="Nombre" error={errors.nombre}>
              <input type="text" autoComplete="name" {...bind("nombre")} />
            </Field>
            <Field name="telefono" label="Teléfono" error={errors.telefono}>
              <input type="tel" autoComplete="tel" {...bind("telefono")} />
            </Field>
            <Field name="dia" label="Día" error={errors.dia}>
              <input type="date" min={today} {...bind("dia")} />
            </Field>
            <Field name="franja" label="Cuándo te viene bien">
              <select {...bind("franja")}>
                <option value="mañana">Por la mañana</option>
                <option value="tarde">Por la tarde</option>
              </select>
            </Field>
            <div className="sm:col-span-2">
              <label htmlFor="comentario" className="text-lg font-semibold">Algo más (opcional)</label>
              <textarea rows={4} placeholder="Por ejemplo: entrego un BMW Serie 3 de 2018 con 90.000 km" {...bind("comentario")} />
            </div>
            <input {...bind("website")} tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
            <div className="sm:col-span-2">
              <button type="submit" disabled={status === "sending"} className="btn btn-blue">
                {status === "sending" ? "Enviando…" : "Reservar cita"}
                <span className="btn-band"><Icon name="arrow" /></span>
              </button>
              <p className="text-soft mt-4">
                Usamos tus datos solo para confirmar la cita.{" "}
                <Link to="/aviso" className="underline underline-offset-4">Más información</Link>
              </p>
              <p role="status" className="mt-4 font-semibold empty:hidden">
                {status === "sent" ? "Recibido. Te llamamos para confirmar la hora." : failure}
              </p>
            </div>
          </form>

          <address className="not-italic">
            <dl className="border-t-2 border-ink">
              <Row label="Teléfono"><a href={company.phoneHref} className="underline-offset-4 hover:underline">{company.phone}</a></Row>
              <Row label="Correo"><a href={`mailto:${company.email}`} className="underline-offset-4 hover:underline">{company.email}</a></Row>
              <Row label="Dirección">{company.address}</Row>
              <Row label="Horario">{company.hours.map((line) => <span key={line} className="block">{line}</span>)}</Row>
            </dl>
          </address>
        </div>
      </div>
    </>
  );
}

function Field(props: { name: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={props.name} className="text-lg font-semibold">{props.label}</label>
      {props.children}
      {props.error && <p id={`error-${props.name}`} className="mt-2 text-[#a3261d]">{props.error}</p>}
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-b-2 border-ink py-5">
      <dt className="text-soft">{label}</dt>
      <dd className="mt-1 text-xl font-semibold">{children}</dd>
    </div>
  );
}
