import { Link, useLocation, useNavigate } from "react-router-dom";
import CarSheet from "@/components/site/CarSheet";
import type { Car } from "@/types";

/** Vista previa de una ficha sin guardar, abierta desde el panel de gestión. */
export default function CarPreview() {
  const navigate = useNavigate();
  const { car, returnTo = "/admin/cars" } = (useLocation().state ?? {}) as { car?: Car; returnTo?: string };

  if (!car) {
    return (
      <div className="page">
        <h1 className="title">No hay nada que previsualizar</h1>
        <p className="text-soft mt-4 text-lg">Abre un coche en el panel y pulsa «Vista previa ficha».</p>
        <Link to="/" className="btn-dark mt-8">Volver al inicio</Link>
      </div>
    );
  }

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-50 bg-black text-white">
        <div className="wrap flex flex-wrap items-center justify-between gap-3 py-3">
          <p>Vista previa: los cambios sin guardar no se ven en la web.</p>
          <div className="flex gap-3">
            <button type="button" onClick={() => navigate(returnTo)} className="btn min-h-11 border border-white py-2">Volver</button>
            <button type="button" onClick={() => navigate(returnTo, { state: { autoSave: true } })} className="btn-light min-h-11 py-2">
              Guardar cambios
            </button>
          </div>
        </div>
      </div>
      <main className="page">
        <CarSheet car={car} />
      </main>
    </>
  );
}
