export interface Appointment {
  coche: string;
  nombre: string;
  telefono: string;
  dia: string;
  franja: string;
  comentario: string;
  /** Campo trampa: vacío si escribe una persona. */
  website: string;
}

export type AppointmentErrors = Partial<Record<keyof Appointment, string>>;

/** Fecha local en formato `aaaa-mm-dd`, el de los campos de fecha. */
export const isoDay = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

export function validateAppointment(data: Appointment, today: string): AppointmentErrors {
  const errors: AppointmentErrors = {};
  if (data.nombre.trim().length < 2) errors.nombre = "Escribe tu nombre.";
  if (!/^\+?[0-9\s-]{9,16}$/.test(data.telefono.trim())) errors.telefono = "Escribe un teléfono de 9 cifras.";
  if (!data.dia) errors.dia = "Elige un día.";
  else if (data.dia < today) errors.dia = "Ese día ya ha pasado.";
  else if (new Date(`${data.dia}T12:00`).getDay() === 0) errors.dia = "Los domingos cerramos. Elige otro día.";
  return errors;
}

/** Envía la cita a la función de Firebase (`functions/`). Lanza un error legible si falla. */
export async function sendAppointment(data: Appointment) {
  const response = await fetch(
    `https://us-central1-${import.meta.env.VITE_FIREBASE_PROJECT_ID}.cloudfunctions.net/contactFormHandler`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nombre: data.nombre,
        telefono: data.telefono,
        mensaje: `Cita para ver: ${data.coche || "sin decidir"}\nDía: ${data.dia} (${data.franja})\n${data.comentario}`,
        website: data.website,
        userAgent: navigator.userAgent,
      }),
    },
  );
  if (response.status === 429) throw new Error("Has enviado varias citas seguidas. Espera unos minutos.");
  if (!response.ok) throw new Error("No hemos podido enviar la cita. Prueba otra vez o llámanos.");
}
