# Preguntas probables de la defensa - ByteStore

## React / JavaScript

**P: ¿Qué es React?**
R: Biblioteca de JavaScript para construir interfaces de usuario, basada en componentes.

**P: ¿Qué es JSX?**
R: Sintaxis que parece HTML dentro de JS; React la transforma en llamadas a `createElement`.

**P: ¿Qué es un componente?**
R: Bloque reutilizable de UI que recibe `props` y opcionalmente maneja `state`.

**P: ¿Qué son las props?**
R: Propiedades que un componente padre pasa a un hijo. Son de solo lectura.

**P: ¿Qué es el state?**
R: Memoria interna del componente. Cuando cambia, React re-renderiza.

**P: ¿Qué es el flujo unidireccional?**
R: Los datos van de padre a hijo por props, lo que hace la app predecible.

**P: ¿Qué es el Virtual DOM?**
R: Copia virtual del DOM real; React calcula diferencias y actualiza solo lo necesario.

**P: ¿Qué es un hook?**
R: Función que permite usar estado/efectos en componentes funcionales (`useState`, `useEffect`).

**P: ¿Para qué sirve useEffect?**
R: Ejecutar efectos secundarios (persistencia localStorage) cuando cambian dependencias.

**P: ¿Qué es Atomic Design?**
R: Organización por átomos, moléculas, organismos, templates y páginas.

## Responsive (Bootstrap)

**P: ¿Cómo se logra responsividad?**
R: Con Bootstrap grid (row/col), breakpoints (md, lg) y clases utilitarias.

**P: ¿Qué es mobile-first?**
R: Diseñar primero para móvil y luego ampliar a desktop.

**P: ¿Por qué usar Bootstrap?**
R: Acelera UI consistente y responsive con clases predefinidas.

## Pruebas (Jasmine/Karma/Jest)

**P: ¿Qué es una prueba unitaria?**
R: Verificar una unidad aislada (función o componente).

**P: ¿Qué es Jasmine?**
R: Framework de pruebas para JS (`describe`, `it`, `expect`).

**P: ¿Qué es Karma?**
R: Test runner que ejecuta pruebas en un navegador real y genera reportes/coverage.

**P: ¿Para qué sirve mocking?**
R: Simular dependencias para probar solo la unidad en aislamiento.

**P: ¿Qué es un espía (spy)?**
R: Objeto que registra llamadas para verificar comportamiento.

**P: ¿Qué prueba Button?**
R: Renderiza texto y responde a clic (`onClick`).

**P: ¿Qué prueba ProductCard?**
R: Render de nombre/categoría, estado sin stock, interacciones onAdd/onView y error de imagen.

**P: ¿Qué prueba ContactForm?**
R: Validaciones por campo y envío exitoso.

**P: ¿Dónde está el reporte de coverage?**
R: `coverage/` (generado por Karma) y reporte de Jest en consola.

## Arquitectura ByteStore

**P: ¿Por qué React y no HTML+JS?**
R: Mejor composición, estado reactivo, reutilización y escalabilidad.

**P: ¿Dónde persiste el carrito?**
R: En `localStorage` mediante `writeJSON/getCarrito`.

**P: ¿Cómo se valida el RUN?**
R: Con `runValido`, calculando el dígito verificador.

**P: ¿Cómo se valida el correo?**
R: Con `emailValido`, que exige formato y dominios permitidos.

**P: ¿Cómo se maneja el rol?**
R: Sesión en localStorage y `requireRole` (en original) / condicionales en React.

**P: ¿Cómo se prueba el flujo completo?**
R: Jest para componentes y Jasmine/Karma para funciones puras expuestas en `window`.

## Preguntas de cierre

**P: ¿Qué faltaría para 100% cobertura real?**
R: Casos de error de red, más validaciones de límites y componentes admin con roles.

**P: ¿Qué mejoraste visualmente?**
R: Paleta púrpura, hero con imagen, navbar con botones de autenticación y carrito amarillo, footer original.