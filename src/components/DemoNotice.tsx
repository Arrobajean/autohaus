import { useEffect } from "react";
import { DEMO_CASE_URL, DEMO_CONTACT_URL, IS_DEMO, openDemoNotice } from "@/lib/demo";

/** Enlaces que en una demo no deben llegar a nadie: teléfono, correo, WhatsApp y redes. */
const CONTACT_LINKS =
  'a[href^="tel:"], a[href^="mailto:"], a[href*="wa.me"], a[href*="whatsapp.com"], a[href*="instagram.com"], a[href*="tiktok.com"], a[href*="youtube.com"], a[href*="facebook.com"]';

/** Etiqueta fija y aviso de que la web es un ejemplo de 404studios. */
export default function DemoNotice({ business }: { business: string }) {
  useEffect(() => {
    if (!IS_DEMO) return;
    const onClick = (event: MouseEvent) => {
      if (!(event.target as Element).closest?.(CONTACT_LINKS)) return;
      event.preventDefault();
      openDemoNotice();
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  if (!IS_DEMO) return null;

  return (
    <>
      <button
        type="button"
        onClick={openDemoNotice}
        className="fixed bottom-4 left-4 z-40 min-h-11 rounded-full bg-[#1D1D1F] px-5 py-2.5 font-sans text-sm font-medium text-white shadow-lg ring-1 ring-white/20 transition-colors hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10b981]"
      >
        Web de ejemplo<span className="text-[#34d399]"> · ¿La quieres?</span>
      </button>

      <dialog
        id="demo-notice"
        aria-labelledby="demo-notice-title"
        onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
        className="m-auto w-[min(30rem,calc(100vw-2rem))] rounded-2xl bg-[#1D1D1F] p-0 font-sans text-white backdrop:bg-black/60"
      >
        <div className="p-7 sm:p-8">
          <h2 id="demo-notice-title" className="text-balance text-2xl font-semibold leading-tight">
            Esta web es un ejemplo. La próxima puede ser la tuya.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/80">
            {business} no existe: los coches, los precios, las opiniones y los datos de contacto son de muestra, y aquí no se envía
            ni se guarda nada. En tu web, tus clientes te escribirían a ti.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href={DEMO_CONTACT_URL}
              className="flex min-h-12 items-center justify-center rounded-full bg-[#10b981] px-6 font-semibold text-black transition-colors hover:bg-[#34d399]"
            >
              Quiero una web así
            </a>
            <a
              href={DEMO_CASE_URL}
              className="flex min-h-12 items-center justify-center rounded-full px-6 font-medium text-white ring-1 ring-white/30 transition-colors hover:bg-white/10"
            >
              Ver qué incluye
            </a>
          </div>
          <form method="dialog" className="mt-4">
            <button className="min-h-11 text-sm text-white/70 underline underline-offset-4 hover:text-white">
              Seguir viendo la demo
            </button>
          </form>
        </div>
      </dialog>
    </>
  );
}
