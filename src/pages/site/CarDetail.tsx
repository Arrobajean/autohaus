import { useParams } from "react-router-dom";
import Button from "@/components/site/Button";
import { CarGrid } from "@/components/site/CarCard";
import CarSheet from "@/components/site/CarSheet";
import FinanceCalculator from "@/components/site/FinanceCalculator";
import Seo from "@/components/Seo";
import { generateCarSlug, similarCars } from "@/data/carsHelpers";
import { useCars } from "@/hooks/useCars";
import { euros } from "@/lib/format";
import NotFound from "./NotFound";

export default function CarDetail() {
  const { slug } = useParams();
  const { cars, status } = useCars();
  const car = cars.find((candidate) => generateCarSlug(candidate) === slug);

  if (status === "loading") return <p className="page-top text-lg">Cargando el coche…</p>;
  if (!car) return <NotFound />;

  return (
    <>
      <Seo
        title={`${car.make} ${car.model} de ${car.year} · AutoHaus`}
        description={`${car.make} ${car.model} de ${car.year} por ${euros(car.price)}. ${car.description}`}
      />
      <CarSheet key={car.id} car={car} />

      <h2 className="title px-[--m] pb-10 pt-[--air] md:pb-16">Calcula tu cuota</h2>
      <FinanceCalculator cars={[car]} />

      <div className="bg-asphalt pt-[--air] text-white">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6 px-[--m] pb-10 md:pb-16">
          <h2 className="title">También te pueden encajar</h2>
          <Button to="/coches" tone="white">Todos los coches</Button>
        </div>
        <CarGrid cars={similarCars(car, cars, 2)} />
      </div>
    </>
  );
}
