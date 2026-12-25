export const euros = (amount: number) =>
  amount.toLocaleString("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0, useGrouping: "always" });

export const km = (distance: number) => `${distance.toLocaleString("es-ES", { useGrouping: "always" })} km`;
