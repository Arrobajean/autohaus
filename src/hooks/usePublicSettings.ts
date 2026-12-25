import { useEffect, useState } from "react";
import { DEFAULT_HOMEPAGE, DEFAULT_SEO } from "@/data/siteDefaults";
import { IS_DEMO } from "@/lib/demo";
import type { SiteSettings } from "@/types";

type PublicSettings = Pick<SiteSettings, "seo" | "homepage">;

const loadSettings = async () => {
  const [{ db }, { doc, getDoc }] = await Promise.all([import("@/lib/firebase"), import("firebase/firestore")]);
  // `settings/site` lleva correos privados y las reglas no dejan leerlo sin ser administrador.
  return db ? ((await getDoc(doc(db, "settings", "public"))).data() as Partial<PublicSettings> | undefined) : undefined;
};

/** Textos de portada y SEO que el dueño edita en el panel; si no hay, los de siempre. */
export const usePublicSettings = (): PublicSettings => {
  const [settings, setSettings] = useState<PublicSettings>({ seo: DEFAULT_SEO, homepage: DEFAULT_HOMEPAGE });

  useEffect(() => {
    if (IS_DEMO) return;
    loadSettings()
      .then((saved) => saved && setSettings((defaults) => ({ ...defaults, ...saved })))
      .catch((error) => console.error("No se han podido leer los ajustes de la web:", error));
  }, []);

  return settings;
};
