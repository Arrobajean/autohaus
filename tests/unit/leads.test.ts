import { describe, expect, it } from "vitest";
import { validateAppointment } from "@/lib/leads";

const today = "2026-12-28"; // lunes
const ok = { coche: "", nombre: "Ana", telefono: "600 000 000", dia: "2026-12-29", franja: "mañana", comentario: "", website: "" };

describe("validateAppointment", () => {
  it("acepta una cita con nombre, teléfono y día", () => {
    expect(validateAppointment(ok, today)).toEqual({});
  });

  it("no deja reservar en el pasado ni en domingo", () => {
    expect(validateAppointment({ ...ok, dia: "2026-12-26" }, today).dia).toBeTruthy();
    expect(validateAppointment({ ...ok, dia: "2027-01-03" }, today).dia).toMatch(/domingos/);
  });

  it("señala cada campo vacío o mal escrito", () => {
    const errors = validateAppointment({ ...ok, nombre: "", telefono: "12", dia: "" }, today);
    expect(Object.keys(errors).sort()).toEqual(["dia", "nombre", "telefono"]);
  });
});
