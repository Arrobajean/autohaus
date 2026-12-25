import { describe, expect, it } from "vitest";
import { monthlyPayment } from "@/lib/finance";

describe("monthlyPayment", () => {
  it("calcula la cuota de un préstamo conocido", () => {
    expect(monthlyPayment(10000, 12, 0.06)).toBeCloseTo(860.66, 2);
  });

  it("sin interés reparte el importe entre los meses", () => {
    expect(monthlyPayment(12000, 24, 0)).toBe(500);
  });

  it("si la entrada y el coche usado cubren el precio, no hay cuota", () => {
    expect(monthlyPayment(-3000, 36, 0.075)).toBe(0);
  });
});
