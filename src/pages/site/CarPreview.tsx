import { useLocation, useNavigate } from "react-router-dom";
import Button from "@/components/site/Button";
import CarSheet from "@/components/site/CarSheet";
import type { Car } from "@/types";

/** Vista previa de una ficha sin guardar, abierta desde el panel de gestión. */
export default function CarPreview() {
  const navigate = useNavigate();
  const { car, returnTo = "/admin/cars" } = (useLocation().state ?? {}) as { car?: Car; returnTo?: string };

  if (!car) {
    return (
      <div className="page-top">
        <h1 className="title">No hay nada que previsualizar</h1>
        <p className="mt-4 text-xl">Abre un coche en el panel y pulsa «Vista previa ficha».</p>
        <Button to="/" className="mt-8">Volver al inicio</Button>
      </div>
    );
  }

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-50 bg-asphalt text-white">
        <div className="flex flex-wrap items-center justify-between gap-3 px-[--m] py-3">
          <p>Vista previa: los cambios sin guardar no se ven en la web.</p>
          <div className="flex gap-3">
            <button type="button" onClick={() => navigate(returnTo)} className="chip">Volver</button>
            <button type="button" onClick={() => navigate(returnTo, { state: { autoSave: true } })} className="chip bg-white text-ink">
              Guardar cambios
            </button>
          </div>
        </div>
      </div>
      <main className="pb-24">
        <CarSheet car={car} />
      </main>
    </>
  );
}
