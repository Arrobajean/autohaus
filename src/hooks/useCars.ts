import { useEffect, useState } from "react";
import { CARS_DATA } from "@/data/carsData";
import { IS_DEMO } from "@/lib/demo";
import type { Car } from "@/types";

/** Firebase se carga solo si hace falta: la demo no lo usa y pesa más que el resto de la web. */
const loadCars = async () => {
  const [{ db }, { collection, getDocs, query, where }] = await Promise.all([
    import("@/lib/firebase"),
    import("firebase/firestore"),
  ]);
  if (!db) throw new Error("Firebase no está configurado");
  const snapshot = await getDocs(query(collection(db, "cars"), where("status", "==", "available")));
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }) as Car);
};

/** Coches disponibles: los de muestra en la demo, los del panel de gestión en la web de un cliente. */
export const useCars = () => {
  const [cars, setCars] = useState<Car[]>(IS_DEMO ? CARS_DATA : []);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(IS_DEMO ? "ready" : "loading");

  useEffect(() => {
    if (IS_DEMO) return;
    loadCars().then(
      (loaded) => {
        setCars(loaded);
        setStatus("ready");
      },
      () => setStatus("error"),
    );
  }, []);

  return { cars, status };
};
