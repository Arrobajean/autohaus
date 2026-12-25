import { ArrowLeft } from "lucide-react";
import { Link, useParams } from "react-router-dom";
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

  if (status === "loading") return <p className="page text-lg">Cargando el coche…</p>;
  if (!car) return <NotFound />;

  return (
    <>
      <Seo
        title={`${car.make} ${car.model} de ${car.year} · AutoHaus`}
        description={`${car.make} ${car.model} de ${car.year} por ${euros(car.price)}. ${car.description}`}
      />
      <div className="page">
        <Link to="/coches" className="mb-8 inline-flex min-h-11 items-center gap-2 font-medium underline-offset-8 hover:underline">
          <ArrowLeft aria-hidden className="size-5" /> Todos los coches
        </Link>
        <CarSheet key={car.id} car={car} />

        <h2 className="title mb-10 mt-20 md:mt-28">Calcula tu cuota</h2>
        <FinanceCalculator cars={[car]} />

        <h2 className="title mb-10 mt-20 md:mt-28">También te pueden encajar</h2>
        <CarGrid cars={similarCars(car, cars)} />
      </div>
    </>
  );
}
