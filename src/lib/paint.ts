/** Color de carrocería y del texto que va encima, sacados del campo «Color exterior» de la ficha. Gana el primero que encaje. */
const PAINTS: [RegExp, string, string][] = [
  [/gris oscuro|antracita/, "#363b43", "#ffffff"],
  [/azul claro|celeste/, "#55b9e6", "#121416"],
  [/negro/, "#1d1f22", "#ffffff"],
  [/blanco/, "#f1f2f0", "#121416"],
  [/gris|plata/, "#a5a9ab", "#121416"],
  [/azul/, "#1457c9", "#ffffff"],
  [/verde/, "#2fbe4b", "#121416"],
  [/rojo/, "#c4202a", "#ffffff"],
  [/amarillo/, "#f6c71e", "#121416"],
  [/naranja/, "#f0701f", "#121416"],
];

export const paintOf = (exterior = ""): React.CSSProperties => {
  const [, paint, on] = PAINTS.find(([name]) => name.test(exterior.toLowerCase())) ?? [null, "#d5d8d9", "#121416"];
  return { "--paint": paint, "--on": on } as React.CSSProperties;
};
