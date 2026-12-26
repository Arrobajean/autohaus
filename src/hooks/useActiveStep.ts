import { useEffect, useRef, useState } from "react";

/** Por qué elemento de la lista va la lectura: el último que ha pasado de media pantalla. */
export function useActiveStep<T extends HTMLElement>() {
  const list = useRef<T>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!list.current) return;
    const passed = new Set<Element>();
    // El margen de arriba es enorme a propósito: lo que ya ha salido por arriba sigue contando, aunque se baje muy deprisa.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ isIntersecting, target }) => (isIntersecting ? passed.add(target) : passed.delete(target)));
        setActive(Math.max(0, passed.size - 1));
      },
      { rootMargin: "100000px 0px -42% 0px" },
    );
    [...list.current.children].forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return { list, active };
}
