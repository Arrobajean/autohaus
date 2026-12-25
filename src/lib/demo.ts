/** Esta web es una demo de 404studios. Al adaptarla a un cliente: `IS_DEMO = false`. */
export const IS_DEMO: boolean = true;

export const DEMO_CASE_URL = "https://www.404studios.es/casos-de-exito/autohaus";
export const DEMO_CONTACT_URL = "https://www.404studios.es/contacto";

/** Abre el aviso de demo (ver DemoNotice). */
export const openDemoNotice = () =>
  (document.getElementById("demo-notice") as HTMLDialogElement | null)?.showModal();
