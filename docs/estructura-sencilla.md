# GUÍA SENCILLA: Entendiendo el proyecto ByteStore React

## ANALOGÍA PARA ENTENDER TODO

Imagina que estás construyendo una casa:

| Concepto React | Analogía de la casa |
|---|---|
| Componente | Una pieza prefabricada (puerta, ventana, pared) |
| Props | Las instrucciones que le das a la pieza ("esta puerta es roja") |
| State | Lo que puede cambiar dentro de la pieza (la puerta puede estar abierta o cerrada) |
| JSX | Los planos que dicen cómo se ven las piezas |
| Atomic Design | Organizar las piezas por tamaño: tornillos → muebles → habitaciones → casa |

---

## ESTRUCTURA DE CARPETAS

```
ByteStore-react/
│
├── public/                    ← Estáticos (no cambian)
│   └── index.html             ← La página base (esqueleto)
│
├── src/                       ← Código fuente (lo que escribes)
│   │
│   ├── components/            ← Piezas reutilizables de la interfaz
│   │   │
│   │   ├── atoms/             ← Piezas MÁS PEQUEÑAS (átomos)
│   │   │   ├── Button.jsx         ← Botón reutilizable
│   │   │   ├── Input.jsx          ← Campo de texto
│   │   │   ├── Label.jsx          ← Etiqueta de texto
│   │   │   └── Badge.jsx          ← Insignia/etiqueta pequeña
│   │   │
│   │   ├── molecules/         ← Piezas formadas de átomos
│   │   │   ├── FormField.jsx      ← Label + Input + error (formulario)
│   │   │   └── ProductCard.jsx    ← Tarjeta de producto
│   │   │
│   │   ├── organisms/         ← Piezas GRANDES (bloques funcionales)
│   │   │   ├── Header.jsx         ← Barra de navegación
│   │   │   ├── ProductList.jsx    ← Grilla de productos
│   │   │   ├── CartList.jsx       ← Lista del carrito
│   │   │   ├── ContactForm.jsx    ← Formulario de contacto
│   │   │   ├── LoginForm.jsx      ← Formulario de login
│   │   │   ├── RegisterForm.jsx   ← Formulario de registro
│   │   │   └── ProductTable.jsx   ← Tabla de admin
│   │   │
│   │   └── templates/         ← Estructura de página
│   │       └── MainTemplate.jsx   ← Header + contenido + footer
│   │
│   ├── utils/                 ← Funciones auxiliares (lógica pura)
│   │   ├── validaciones.js        ← Validar email, RUN
│   │   ├── money.js               ← Formato de moneda
│   │   └── storage.js             ← Guardar/leer localStorage
│   │
│   ├── data/                  ← Datos estáticos
│   │   └── productos.js           ← Lista de productos y regiones
│   │
│   ├── App.jsx                ← El cerebro de la aplicación
│   ├── main.jsx               ← Punto de entrada (inicia React)
│   ├── index.js               ← Importa main.jsx
│   ├── styles.css             ← Estilos CSS
│   └── setupTests.js          ← Configuración de pruebas
│
├── test/                      ← Pruebas unitarias (Jasmine/Karma)
│   └── validaciones.spec.js       ← 16 pruebas de funciones
│
├── docs/                      ← Documentación
│   ├── ERS.md                     ← Especificación de requisitos
│   ├── cobertura-testing.md       ← Reporte de cobertura
│   ├── preguntas-defensa.md       ← Preguntas y respuestas
│   └── guia-defensa.docx          ← Guía para estudiar
│
├── coverage/                  ← Reporte generado (no editar)
├── build/                     ← Versión de producción (no editar)
└── node_modules/              ← Librerías instaladas (no editar)
```

---

## ¿POR QUÉ ESTA ORGANIZACIÓN?

### Atomic Design (Diseño Atómico)

Es una metodología para organizar componentes por tamaño:

1. **Átomos**: No se dividen más (botón, input, etiqueta)
2. **Moléculas**: Unión de átomos (campo de formulario = label + input)
3. **Organismos**: Secciones completas (header, lista de productos)
4. **Templates**: Estructura de página (header + contenido + footer)
5. **Páginas**: Pantallas finales (home, productos, carrito)

**Ventaja**: Si necesitas un botón, lo usas en cualquier lugar. Si necesitas un campo de formulario, lo reutilizas.

---

## CADA ARCHIVO EXPLICADO

### public/index.html
Es el **esqueleto** de la página. Solo tiene:
```html
<div id="root"></div>
```
React todo lo que está dentro de este div. El resto (botones, listas, etc.) lo genera React.

### src/main.jsx
Es el **motor de arranque**. Hace 3 cosas:
1. Busca el div#root en el HTML
2. Renderiza el componente App dentro de ese div
3. StrictMode ayuda a detectar errores

```jsx
root.render(<App />)  // "React, muestra el componente App aquí"
```

### src/App.jsx
Es el **cerebro** de la aplicación. Contiene:
- El estado (productos, carrito, sesión, página actual)
- La lógica (agregar al carrito, cambiar cantidad, etc.)
- Qué componente mostrar según la página

**Analogía**: Es como el director de orquesta. No instruments, pero dice qué toca cada músico.

### src/components/atoms/Button.jsx
Un **botón reutilizable**. Recibe props (instrucciones):
```jsx
function Button({ children, variant, onClick }) {
  return <button className={`btn btn-${variant}`} onClick={onClick}>{children}</button>;
}
```

**Uso**:
```jsx
<Button variant="primary" onClick={() => alert('Hola')}>Comprar</Button>
```

### src/components/molecules/ProductCard.jsx
Una **tarjeta de producto**. Muestra imagen, nombre, precio, stock.

### src/components/organisms/Header.jsx
La **barra de navegación**. Tiene los enlaces y el carrito.

### src/components/templates/MainTemplate.jsx
El **marco de página**. Tiene Header arriba, Footer abajo, y el contenido en medio.

### src/utils/validaciones.js
Funciones **puras** (sin React). Solo reciben datos y devuelven resultado:
```js
function emailValido(email) {
  // Devuelve true o false
}
```

### src/utils/storage.js
Funciones para **guardar datos en localStorage** (memoria del navegador).

### src/data/productos.js
Los **datos** de los productos y regiones de Chile.

---

## SINTAXIS JSX EXPLICADA

JSX parece HTML pero es JavaScript:

```jsx
// Esto es JSX
<div className="card">
  <h1>{producto.nombre}</h1>
  <p>${producto.precio}</p>
</div>
```

**Reglas**:
1. `className` en vez de `class` (porque `class` es palabra reservada de JS)
2. `{}` para insertar variables de JavaScript: `{producto.nombre}`
3. Etiquetas que se cierran solas: `<img />`

---

## SINTAXIS COMPONENTES

```jsx
// Así se define un componente
function NombreDelComponente({ prop1, prop2 }) {
  return (
    // JSX aquí
  );
}

// Así se usa
<NombreDelComponente prop1="valor" prop2={variable} />
```

---

## SINTAXIS STATE

```jsx
const [valor, setValor] = useState(valorInicial);
```

- `valor`: el dato actual
- `setValor`: función para cambiarlo
- `useState`: hook que crea estado

**Ejemplo**:
```jsx
const [cart, setCart] = useState([]);  // carrito vacío

// Agregar producto
setCart([...cart, nuevoProducto]);
```

---

## FLUJO DE DATOS EN BYTESTORE

```
App.jsx (cerebro)
  │
  ├── Header.jsx (navegación)
  │     └── Button.jsx (botón carrito)
  │
  ├── ProductList.jsx (lista de productos)
  │     └── ProductCard.jsx (tarjeta individual)
  │           └── Button.jsx (botón "Añadir")
  │
  ├── CartList.jsx (carrito)
  │     └── Button.jsx (botones +, -, eliminar)
  │
  └── MainTemplate.jsx (marco)
```

**Los datos fluyen de arriba hacia abajo** (padre → hijo) a través de props.

---

## ¿QUÉ HACE CADA PARTE EN LA PRÁCTICA?

| Parte | En ByteStore |
|---|---|
| Button | Botones de "Añadir", "Comprar", "Eliminar" |
| Input | Campos de formulario (nombre, email, etc.) |
| ProductCard | Tarjeta con imagen, nombre, precio |
| Header | Barra superior con menú y carrito |
| CartList | Lista de productos en el carrito |
| MainTemplate | Estructura de todas las páginas |
| validaciones.js | Valida emails y RUN |
| money.js | Formatea precios ($45.000) |
| storage.js | Guarda carrito en localStorage |
| productos.js | Los 6 productos de la tienda |

---

## RESUMEN PARA LA DEFENSA

1. **React** = biblioteca para construir interfaces con componentes
2. **Componente** = pieza reutilizable de la interfaz
3. **Props** = datos que recibe un componente (padre → hijo)
4. **State** = memoria interna que puede cambiar
5. **JSX** = código que mezcla HTML y JavaScript
6. **Atomic Design** = organización por tamaño (átomos → organismos)
7. **Utils** = funciones auxiliares sin React
8. **Test** = pruebas que verifican que todo funcione
