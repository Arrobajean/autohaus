const STARS = Array.from({ length: 12 }, (_, index) => {
  const angle = (index * Math.PI) / 6;
  return [10 + 7.6 * Math.sin(angle), 10 - 7.6 * Math.cos(angle)];
});

interface Props {
  /** Lo que se estampa, ya con sus puntos: «279.900». Las cifras giran al cambiar. */
  value: string;
  /** Lo que va en la franja azul: €, km, €/mes. */
  unit?: string;
  /** Cómo lo lee un lector de pantalla. Sin él, la matrícula es un adorno. */
  label?: string;
  className?: string;
}

/** Matrícula española con el dato estampado. Su tamaño sale del `font-size`. */
export default function Plate({ value, unit = "", label, className = "" }: Props) {
  return (
    <span className={`plate ${className}`}>
      {label && <span className="sr-only">{label}</span>}
      <span aria-hidden className="plate-band">
        <svg viewBox="0 0 20 20" fill="#ffd42a">
          {STARS.map(([x, y]) => (
            <circle key={`${x}${y}`} cx={x} cy={y} r="1.15" />
          ))}
        </svg>
        <span>{unit}</span>
      </span>
      <span aria-hidden className="plate-number">
        {[...value].map((char, index) => {
          // La clave cuenta desde la derecha: las unidades siguen siendo las unidades aunque cambie el largo.
          const place = value.length - index;
          return /\d/.test(char) ? (
            <span key={place} className="plate-digit">
              <span style={{ "--n": char, "--i": place } as React.CSSProperties}>0123456789</span>
            </span>
          ) : (
            <span key={place}>{char}</span>
          );
        })}
      </span>
    </span>
  );
}
