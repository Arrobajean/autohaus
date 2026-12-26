import { useLayoutEffect, useRef } from "react";

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** Foto de portada: su proporción y dónde está la matrícula (centro y ancho, en tanto por uno). */
export interface PlateSpot {
  ratio: number;
  x: number;
  y: number;
  width: number;
}

/**
 * Calcula, para la pantalla de cada visita, dónde cae la matrícula de la foto y cuánto hay que acercarse para que la
 * matrícula grande la tape justa. Deja las medidas en variables CSS; el movimiento va atado al scroll en index.css.
 */
export function usePlateZoom<T extends HTMLElement>({ ratio, x, y, width }: PlateSpot) {
  const stage = useRef<T>(null);

  useLayoutEffect(() => {
    const element = stage.current;
    if (!element) return;
    const measure = () => {
      const { offsetWidth: w, offsetHeight: h } = element;
      const plate = element.querySelector<HTMLElement>(".hero-plate")?.offsetWidth ?? w;
      const photoW = Math.max(w, h * ratio);
      const photoH = photoW / ratio;
      const left = clamp(w * 0.5 - x * photoW, w - photoW, 0);
      const top = clamp(h * 0.62 - y * photoH, h - photoH, 0);
      const vars = {
        "--photo-w": `${photoW}px`,
        "--photo-h": `${photoH}px`,
        "--photo-x": `${left}px`,
        "--photo-y": `${top}px`,
        "--spot-x": `${left + x * photoW}px`,
        "--spot-y": `${top + y * photoH}px`,
        "--zoom": String(plate / (width * photoW)),
      };
      Object.entries(vars).forEach(([name, value]) => element.style.setProperty(name, value));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [ratio, x, y, width]);

  return stage;
}
