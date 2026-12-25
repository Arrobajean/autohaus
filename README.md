# AutoHaus

Web de ejemplo de 404studios para concesionarios. La empresa no existe: los coches, los precios, las opiniones y los datos de contacto son de muestra.

**Demo:** https://autohaus-sable.vercel.app · **Ficha:** https://www.404studios.es/casos-de-exito/autohaus

## Qué enseña

- Catálogo con precio y cuota a la vista, filtro por marca y orden por precio, kilómetros o potencia.
- Ficha de cada coche con fotos, datos técnicos y coches parecidos.
- Simulador de financiación: entrada, coche que se entrega y plazo.
- Reserva de cita con el coche ya elegido desde su ficha.
- Panel de gestión en `/admin` (coches, usuarios y textos de la portada).

## Stack

Vite, React 18, TypeScript, Tailwind CSS y React Router. El panel y los datos de un cliente real van sobre Firebase (Auth, Firestore, Storage y Functions). La demo no carga Firebase: usa `src/data/carsData.ts`.

## Cómo ejecutarlo

```bash
npm install
npm run dev         # desarrollo, en el puerto 8080
npm run build       # tipos + build en dist/
npm test            # cuota, validación de la cita y acceso al panel
npm run test:rules  # reglas de Firestore y Storage (necesita el emulador)
npm run lint
```

## Adaptarla a un cliente

1. `src/lib/demo.ts`: `IS_DEMO = false`. Desaparece el aviso, los coches y los textos salen de Firestore y la cita se envía a la función `contactFormHandler`.
2. Rellenar `.env.local` (y las variables de Vercel) con los valores de `.env.example`.
3. Desplegar reglas y funciones: `firebase deploy --only firestore:rules,storage,functions`.
4. Dar acceso al panel: `node scripts/set-admin-claim.mjs correo@cliente.es`. Después, guardar una vez los ajustes de portada para crear `settings/public`.
5. `src/lib/finance.ts`: poner el TIN y las condiciones de su financiera, con la TAE y el texto legal que le exijan.
6. `src/data/company.ts`, las opiniones de `src/pages/site/Home.tsx` y el aviso legal de `src/pages/site/Notice.tsx`.
7. `index.html`: quitar `noindex` y poner el dominio en `og:image`.
