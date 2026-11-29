# DIÁLOGO DE PRESENTACIÓN - Evaluación Parcial 2

## Participantes
- **Profesor/a**
- **Estudiante 1** (Frontend y diseño)
- **Estudiante 2** (Componentes y estado)
- **Estudiante 3** (Pruebas y testing)

---

## APERTURA

**Estudiante 1:** Buenas tardes profesor. Somos el grupo ByteStore. Hoy vamos a presentar la Evaluación Parcial 2: la actualización de nuestra tienda online desde HTML estático a una aplicación React con pruebas unitarias.

**Profesor/a:** Adelante, comiencen.

---

## PARTE 1: DISEÑO CON FRAMEWORK JAVASCRIPT (IE2.1.1, IE2.1.3)

**Estudiante 1:** En la primera entrega, ByteStore era un sitio con archivos HTML separados: index.html, productos.html, carrito.html. Cada página era un archivo diferente y el JavaScript insertaba HTML dinámicamente.

**Estudiante 2:** El problema era que, si queríamos mostrar 100 productos, el código se hacía muy repetitivo y difícil de mantener.

**Estudiante 1:** Por eso, en esta evaluación migramos a **React**, un framework moderno de JavaScript desarrollado por Facebook. React nos permite construir la interfaz con **componentes reutilizables** en vez de HTML repetitivo.

**Profesor/a:** ¿Qué significa que React sea basado en componentes?

**Estudiante 1:** Significa que dividimos la interfaz en piezas independientes. Por ejemplo, el botón "Añadir" es un componente que podemos usar en cualquier parte del sitio. Solo lo escribimos una vez.

**Estudiante 2:** Usamos **Atomic Design** para organizar los componentes por tamaño: átomos como Button e Input, moléculas como ProductCard, organismos como Header y CartList.

**Profesor/a:** Muy bien. ¿Cómo estructuran la aplicación?

**Estudiante 1:** La aplicación es una **SPA** (Single Page Application). En vez de recargar la página completa, React actualiza solo la parte que cambia. Tenemos un componente principal `App.jsx` que funciona como el cerebro.

**Estudiante 2:** `App.jsx` maneja el estado: qué página mostrar, los productos, el carrito y la sesión del usuario. Según el estado, renderiza un componente u otro.

**Profesor/a:** Excelente. ¿Qué tecnologías adicionales usaron?

**Estudiante 1:** **Bootstrap 5** para el diseño responsivo. Usamos su sistema de grillas (row/col), componentes predefinidos (navbar, cards, forms) y utilidades (botones, badges).

**Estudiante 2:** Bootstrap nos da responsividad automática: la página se adapta a móvil, tablet y desktop sin escribir CSS extra.

---

## PARTE 2: COMPONENTES REACT CON PROPS Y STATE (IE2.1.2, IE2.1.4)

**Estudiante 3:** Voy a explicar cómo gestionamos los componentes con **props** y **state**.

**Profesor/a:** Adelante.

**Estudiante 3:** Las **props** son los datos que un componente padre envía a un hijo. Son de solo lectura. Por ejemplo, el componente `ProductCard` recibe un producto:

```jsx
<ProductCard product={producto} onAdd={addToCart} />
```

Aquí `product` y `onAdd` son props. La tarjeta no los puede cambiar, solo los usa.

**Profesor/a:** ¿Y el state?

**Estudiante 3:** El **state** es la memoria interna de un componente. Cuando cambia, React vuelve a renderizar automáticamente. En `App.jsx`:

```jsx
const [products, setProducts] = useState(getProductos());
const [cart, setCart] = useState(getCarrito());
const [session, setSession] = useState(getSession());
const [page, setPage] = useState('home');
```

**Estudiante 1:** Usamos el hook `useState` para crear estado y `useEffect` para persistir los datos en `localStorage`. Así, si el usuario recarga la página, el carrito no se pierde.

**Estudiante 3:** Por ejemplo, cuando agregamos al carrito:

```jsx
function addToCart(id) {
  const product = products.find(p => p.id === Number(id));
  if (!product || product.stock <= 0) return;
  setCart(prev => {
    const existing = prev.find(item => item.id === product.id);
    if (existing) {
      return prev.map(item => item.id === product.id ? {...item, cantidad: item.cantidad + 1} : item);
    }
    return [...prev, { id: product.id, nombre: product.nombre, precio: product.precio, imagen: product.imagen, cantidad: 1 }];
  });
}
```

**Profesor/a:** ¿Cómo funciona el diseño responsivo?

**Estudiante 1:** Con las clases de Bootstrap. Por ejemplo, en `ProductList`:

```jsx
<div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4">
```

Esto significa: en móvil 1 columna, en tablet 2 columnas, en desktop 3 columnas.

**Estudiante 2:** El header tiene un botón colapsable para móvil (`navbar-toggler`) que despliega el menú en pantallas pequeñas. Los formularios usan `form-control` y `mb-3` para espaciado consistente.

**Profesor/a:** Muy bien. ¿Cómo validan los formularios?

**Estudiante 3:** Usamos validación en tiempo real. En `ContactForm`, cada input tiene una función `validateField` que se ejecuta al escribir (`handleChange`):

```jsx
function validateField(name, value) {
  if (name === 'correo') {
    if (!value.trim()) return 'El correo es obligatorio.';
    if (!emailValido(value.trim())) return 'Usa @duoc.cl, @profesor.duoc.cl o @gmail.com.';
    return '';
  }
  // ...
}
```

**Estudiante 1:** Las funciones de validación están en `utils/validaciones.js`. Son funciones puras: reciben un valor y devuelven un mensaje de error o string vacío. Así podemos reutilizarlas en login, registro y contacto.

**Profesor/a:** Excelente.

---

## PARTE 3: PRUEBAS UNITARIAS CON JASMINE Y KARMA (IE2.2.1, IE2.2.2)

**Estudiante 1:** Voy a explicar las pruebas unitarias. Usamos **Jasmine** como framework de pruebas y **Karma** como test runner.

**Profesor/a:** ¿Qué significa eso?

**Estudiante 1:** Jasmine escribe las pruebas con una sintaxis fácil de leer:

```js
describe('Validaciones de ByteStore', function () {
  it('valida un correo con dominio permitido', function () {
    expect(window.emailValido('cliente@gmail.com')).toBe(true);
  });
});
```

**Estudiante 3:** Karma ejecuta esas pruebas en un navegador real (Chrome o Brave en modo headless). Genera reportes de cobertura.

**Profesor/a:** ¿Qué prueban exactamente?

**Estudiante 1:** Tenemos 16 pruebas en `test/validaciones.spec.js`. Prueban:
- Validación de correo (dominios permitidos)
- Validación de RUN chileno (dígito verificador)
- Formato de moneda chilena
- Cálculo del total del carrito
- Espías de Jasmine (mocking)

**Estudiante 3:** Por ejemplo, para el RUN:

```js
it('valida un RUN correcto', function () {
  expect(window.runValido('111111111')).toBe(true);
});

it('valida RUN con dígito K', function () {
  expect(window.runValido('11111112K')).toBe(true);
});
```

**Profesor/a:** ¿Qué es un espía (spy)?

**Estudiante 1:** Es una función falsa que registra llamadas. En la prueba:

```js
it('demuestra un espía de Jasmine', function () {
  var espia = jasmine.createSpy('onAdd');
  espia(1);
  expect(espia).toHaveBeenCalled();
});
```

Verificamos que el espía fue llamado con los argumentos correctos, sin ejecutar la función real.

**Estudiante 3:** También tenemos 74 pruebas con **Jest** y **React Testing Library** que prueban los componentes React: que renderizan correctamente, que responden a clics, que validan formularios.

**Profesor/a:** Muy bien. ¿Qué resultado obtienen?

**Estudiante 1:** Al ejecutar `npm run test:karma`, obtenemos:

```text
Executed 16 of 16 SUCCESS
TOTAL: 16 SUCCESS
```

Y el reporte de cobertura muestra 100% en statements, branches, functions y lines de las funciones probadas.

**Profesor/a:** Excelente.

---

## PARTE 4: PROCESO DE TESTEO (IE2.3.1, IE2.3.2)

**Estudiante 2:** Voy a explicar el proceso de testing completo.

**Profesor/a:** Adelante.

**Estudiante 2:** El proceso tiene 4 fases:

**Fase 1: Configuración**
- Instalamos Karma y Jasmine como dependencias de desarrollo
- Configuramos `karma.conf.js` con los frameworks, archivos y reporter

```js
frameworks: ['jasmine'],
files: ['src/karma/**/*.js', 'test/**/*.spec.js'],
browsers: ['ChromeHeadless'],
reporters: ['progress', 'coverage']
```

**Fase 2: Escritura de pruebas**
- Creamos funciones puras en `src/karma/bytestoreKarma.js` expuestas en `window`
- Escribimos las pruebas en `test/validaciones.spec.js` con `describe` e `it`

**Fase 3: Ejecución y análisis**
- Ejecutamos `npm run test:karma`
- Karma abre el navegador headless, ejecuta las pruebas y genera el reporte en `coverage/`

**Fase 4: Cobertura**
- Verificamos que las ramas estén cubiertas (if/else, ternarios)
- Agregamos pruebas adicionales para cubrir casos límite: null, vacío, dígito K

**Estudiante 1:** El mocking lo usamos cuando necesitamos probar un componente sin depender de una API real. Por ejemplo, en Jest usamos `jest.fn()` para simular funciones.

**Estudiante 3:** También usamos `render` y `fireEvent` de React Testing Library para probar componentes: renderizamos el componente, simulamos clics y verificamos el resultado en el DOM.

**Estudiante 2:** Con esto aseguramos que los componentes funcionan antes de integrarlos y que los cambios no rompen nada (regresión).

**Profesor/a:** Muy completo. ¿Qué herramientas adicionales usaron?

**Estudiante 3:** **Jest** para pruebas de componentes React, **React Testing Library** para interacciones con el DOM, y **Brave/Chrome Headless** como navegador de ejecución.

**Estudiante 1:** También documentamos todo en `docs/cobertura-testing.md` con el alcance y los resultados.

---

## PARTE 5: DEMOSTRACIÓN EN VIVO

**Estudiante 1:** Vamos a mostrar la aplicación funcionando.

*(Inician la app con npm start)*

**Estudiante 1:** Esta es la página de inicio. Tenemos el hero con imagen y gradiente púrpura, los productos destacados, y la barra de navegación con los botones de iniciar sesión, registrarse y el carrito amarillo.

**Estudiante 2:** Si hacen clic en "Productos", ven el catálogo con búsqueda. El estado de búsqueda es un `useState` que filtra los productos en tiempo real.

**Estudiante 3:** Si hacen clic en "Ver detalle", ven la página del producto con imagen grande, descripción, precio y stock. El botón "Añadir al carrito" usa la función `addToCart` que actualiza el estado.

**Estudiante 1:** En el carrito, pueden aumentar cantidad, decrementar, eliminar o vaciar. El total se calcula con la función `totalCarrito`.

**Estudiante 2:** Los formularios tienen validación en tiempo real. Si escriben un correo inválido, aparece el mensaje de error automáticamente.

**Estudiante 3:** El registro tiene región y comuna dinámicas: al seleccionar la región, se cargan las comunas correspondientes.

**Estudiante 1:** El login tiene usuarios demo: admin@gmail.com, vendedor@gmail.com y cliente@gmail.com, todos con contraseña 1234.

**Estudiante 2:** Si inician sesión como admin, aparece el enlace "Admin" en la barra de navegación con la tabla de productos.

**Profesor/a:** Excelente. ¿Cómo se ve en móvil?

**Estudiante 1:** El diseño se adapta automáticamente con Bootstrap. El menú se colapsa en un botón hamburguesa, las tarjetas se apilan en una columna, y el carrito se reorganiza.

**Profesor/a:** Muy bien. Últimas preguntas.

---

## PARTE 6: CIERRE Y PREGUNTAS DEL PROFESOR

**Profesor/a:** ¿Qué aprendieron con esta evaluación?

**Estudiante 1:** Aprendí que React organiza mejor el código que HTML repetitivo. Los componentes reutilizables hacen el proyecto más fácil de mantener y escalar.

**Estudiante 2:** Aprendí a manejar estado con hooks y a estructurar la información de forma que fluya de padre a hijo. También la importancia del diseño responsivo.

**Estudiante 3:** Aprendí que las pruebas unitarias son esenciales: nos dan confianza para saber que el código funciona y que los cambios no rompen nada. Jasmine y Karma son herramientas poderosas para eso.

**Profesor/a:** Muy bien. ¿Tienen documentación?

**Estudiante 1:** Sí, tenemos:
- `docs/ERS.md` con la especificación de requisitos
- `docs/cobertura-testing.md` con el alcance y resultados
- `docs/preguntas-defensa.md` con preguntas y respuestas
- `docs/estructura-sencilla.md` con la explicación de la estructura
- `docs/guia-defensa.docx` con la guía completa de estudio

**Profesor/a:** Excelente trabajo. Pueden sentarse.

---

## Notas para los estudiantes

### Tips para la presentación
1. **Practiquen el diálogo** antes de la presentación
2. **Tengan la app corriendo** antes de empezar
3. **Tengan las pruebas listas** para ejecutar en vivo
4. **Respiren hondo** y hablen con calma
5. **Miren al profesor** y entre ustedes cuando sea natural

### Preguntas probables extra del profesor

**P: ¿Por qué React y no Angular o Vue?**
R: React es el más usado en la industria, tiene gran comunidad y es ideal para SPAs con componentes reutilizables.

**P: ¿Qué es exactamente JSX?**
R: Es una sintaxis que mezcla HTML con JavaScript. React la transforma en llamadas a funciones que crean elementos del DOM.

**P: ¿Cómo saben que las pruebas están bien?**
R: Porque verifican comportamiento específico con expectativas claras (toBe, toContain, toHaveBeenCalled).

**P: ¿Qué pasa si una prueba falla?**
R: Karma muestra el error y en qué línea falló. Corregimos el código o la prueba y volvemos a ejecutar.

**P: ¿Para qué sirve el reporte de cobertura?**
R: Muestra qué porcentaje del código se ejecutó durante las pruebas. Nos ayuda a identificar qué partes necesitan más pruebas.

**P: ¿Qué es el Virtual DOM?**
R: Es una copia virtual del DOM real. React calcula las diferencias y solo actualiza lo que cambió, mejorando el rendimiento.

---

## Checklist final

- [ ] App corriendo en localhost:3000
- [ ] Pruebas Karma ejecutándose (16/16 SUCCESS)
- [ ] Pruebas Jest ejecutándose (74/74 SUCCESS)
- [ ] Documentación en docs/
- [ ] Repositorio GitHub actualizado
- [ ] Proyecto comprimido (sin node_modules)
- [ ] Diálogo practicado
