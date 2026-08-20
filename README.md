# SubTrack

Dashboard para el seguimiento de suscripciones y renovaciones: resumen de gasto mensual, alertas de vencimiento y un centro de notificaciones, con soporte bilingüe (ES/EN) y tema claro/oscuro.

Proyecto de portafolio de **Julio Gustavo Campos Yerrén**.

## Por qué este proyecto

Refleja, en un dominio propio y sin código propietario, el tipo de trabajo que hago en mi día a día como Analista Programador FrontEnd: dashboards con lógica de negocio real, notificaciones de vencimiento, y una suite de tests que respalda el código.

## Stack

- Vite + React 19 + TypeScript
- Tailwind CSS v4
- TanStack Query para el manejo de datos asíncronos (loading/error/mutaciones)
- react-i18next (ES/EN)
- Vitest + React Testing Library para tests unitarios y de componentes
- Playwright + axe-core para e2e y accesibilidad

## Datos

No hay backend: una capa de "repositorio" (`src/lib/repository.ts`) envuelve `localStorage` con async/latencia simulada, para ejercitar estados reales de carga y error sin depender de un servidor. Al abrir la app por primera vez se siembran datos de ejemplo.

## Desarrollo

```bash
npm install
npm run dev
```

## Tests

```bash
npm run test          # watch mode
npm run test:run      # una sola corrida
npm run test:coverage # con reporte de cobertura
npm run test:e2e      # Playwright (levanta el build de producción)
```

## Build de producción

```bash
npm run build
npm run preview
```

## Despliegue en GitHub Pages

```bash
npm run deploy
```

El repo se publica como project page en `itsjulius29.github.io/subtrack/`, por eso `base: '/subtrack/'` en [vite.config.ts](vite.config.ts) coincide con el nombre del repo.
