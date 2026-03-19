# Kanban MVP

Aplicacion web de gestion de proyectos estilo Kanban.
Desarrollada en Next.js. 

Cuenta con interfaz de arrastrar y soltar (Drag and Drop), 5 columnas fijas configurables, y un diseno visual con colores especificos. Incluye modo Glassmorphism interactivo y animaciones fluidas desarrolladas en Vanilla CSS puro. Sin persistencia ni gestion de usuarios.

## Ejecucion local

1. Navega al subdirectorio `frontend`.
2. Instala dependencias con `npm install`.
3. Inicia la aplicacion local con `npm run dev`.

## Pruebas

Para ejecutar la suite de pruebas:
- **Unitarias (Vitest, React Testing Library)**: dentro de `frontend` ejecuta `npm test`.
- **Integracion (Playwright)**: Ejecutar `npx playwright test`.
