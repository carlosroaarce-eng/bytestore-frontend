# ByteStore React

Frontend del proyecto ByteStore para la Evaluación Parcial 3 (DSY1104): tienda React conectada a la API REST de `bytestore-backend` con autenticación JWT, roles y checkout.

## Requisitos

- Node.js 20 o 22
- npm 9 o superior

## Instalación

Antes de iniciar el frontend hay que instalar las dependencias:

```bash
npm ci
```

Si el comando anterior falla, usar:

```bash
npm install
```

No es necesario instalar `react-scripts` de forma global: queda instalado dentro del proyecto.

## Ejecutar

```bash
npm start
```

La aplicación queda disponible en http://localhost:3000.

## Scripts
- `npm start`: abre la aplicación en modo desarrollo.
- `npm test`: ejecuta las pruebas de componentes con Jest.
- `npm run test:karma`: ejecuta las pruebas unitarias con Jasmine y Karma.
- `npm run build`: genera el build de producción.

## Estructura
- `src/components/atoms`: componentes básicos reutilizables.
- `src/components/molecules`: combinación de átomos.
- `src/components/organisms`: bloques funcionales (formularios, listas).
- `src/components/templates`: estructura de página.
- `src/utils`: validaciones y utilidades puras.
- `docs/`: ERS y cobertura de testing.
- `src/services/`: cliente axios, interceptores JWT y funciones REST.

## Repositorios

- Frontend: https://github.com/carlosroaarce-eng/bytestore-frontend
- Backend: https://github.com/carlosroaarce-eng/bytestore-backend