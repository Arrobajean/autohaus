import { useEffect, useState } from "react";
import { doc, onSnapshot, serverTimestamp, writeBatch } from "firebase/firestore";
import { toast } from "sonner";
import { DEFAULT_EMAILS, DEFAULT_HOMEPAGE, DEFAULT_SEO } from "@/data/siteDefaults";
import { db } from "@/lib/firebase";
import type { EmailSettings, HomepageSettings, SEOSettings, SiteSettings } from "@/types";

const DEFAULTS = { seo: DEFAULT_SEO, homepage: DEFAULT_HOMEPAGE, emails: DEFAULT_EMAILS };

/** Ajustes de la web en el panel. La parte pública los lee con `usePublicSettings`. */
export const useSiteSettings = () => {
  const [settings, setSettings] = useState<Required<SiteSettings>>(DEFAULTS);
  const [loading, setLoading] = useState(!!db);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!db) return;
    return onSnapshot(
      doc(db, "settings", "site"),
      (snapshot) => {
        setSettings({ ...DEFAULTS, ...(snapshot.data() as Partial<SiteSettings> | undefined) });
        setLoading(false);
      },
      (error) => {
        console.error("Error al leer los ajustes:", error);
        toast.error("Error al cargar la configuración");
        setLoading(false);
      },
    );
  }, []);

  const save = async (changes: Partial<SiteSettings>, label: string) => {
    if (!db) {
      toast.error("Firebase no está configurado");
      return false;
    }
    const next = { ...settings, ...changes };
    setSaving(true);
    try {
      // `site` guarda todo (con los correos, solo para administradores); `public`, lo que lee la web.
      const batch = writeBatch(db);
      batch.set(doc(db, "settings", "site"), { ...next, updatedAt: serverTimestamp() }, { merge: true });
      batch.set(doc(db, "settings", "public"), { seo: next.seo, homepage: next.homepage, updatedAt: serverTimestamp() });
      await batch.commit();
      setSettings(next);
      toast.success(`${label}: cambios guardados`);
      return true;
    } catch (error) {
      console.error(`Error al guardar ${label}:`, error);
      toast.error(`${label}: no se han podido guardar los cambios`);
      return false;
    } finally {
      setSaving(false);
    }
  };

  return {
    seoSettings: settings.seo,
    homepageSettings: settings.homepage,
    emailSettings: settings.emails,
    loading,
    saving,
    updateSEOSettings: (seo: Partial<SEOSettings>) => save({ seo: { ...settings.seo, ...seo } }, "SEO"),
    updateHomepageSettings: (homepage: Partial<HomepageSettings>) =>
      save({ homepage: { ...settings.homepage, ...homepage } }, "Portada"),
    updateEmailSettings: (emails: Partial<EmailSettings>) => save({ emails: { ...settings.emails, ...emails } }, "Correos"),
  };
};
