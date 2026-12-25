/** Cuota mensual constante de un préstamo (sistema francés). `annualRate` en tanto por uno. */
export function monthlyPayment(principal: number, months: number, annualRate: number) {
  if (principal <= 0) return 0;
  const rate = annualRate / 12;
  if (rate === 0) return principal / months;
  return (principal * rate) / (1 - (1 + rate) ** -months);
}

/** Condiciones de muestra: cámbialas por las de la financiera del concesionario. */
export const SAMPLE_TERMS = { annualRate: 0.075, months: 72, downPayment: 0.3 };

/** «Desde X €/mes» de las fichas, con las condiciones de muestra. */
export const sampleMonthlyPayment = (price: number) =>
  monthlyPayment(price * (1 - SAMPLE_TERMS.downPayment), SAMPLE_TERMS.months, SAMPLE_TERMS.annualRate);
