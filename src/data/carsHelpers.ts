import type { Car } from "@/types";

/** «Lamborghini Huracán STO» → `lamborghini-huracan-sto`. */
export const generateCarSlug = (car: Pick<Car, "make" | "model">) =>
  `${car.make} ${car.model}`
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-");

/** Otros coches parecidos: primero la misma categoría y, dentro de ella, los de precio más cercano. */
export const similarCars = (current: Car, cars: Car[], limit = 3) =>
  cars
    .filter((car) => car.id !== current.id)
    .sort(
      (a, b) =>
        Number(b.category === current.category) - Number(a.category === current.category) ||
        Math.abs(a.price - current.price) - Math.abs(b.price - current.price),
    )
    .slice(0, limit);
