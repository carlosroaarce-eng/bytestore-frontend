# Cobertura de testing - ByteStore

## Herramientas
- Jest + React Testing Library: componentes React (Button, ProductCard, etc.).
- Jasmine + Karma: funciones puras y utilidades expuestas en window.

## Elementos cubiertos
- validación de correo (emailValido)
- validación de RUN (runValido)
- formateo de moneda (money)
- cálculo total de carrito (totalCarrito)
- storage (getProductos, getCarrito, getUsuarios, sesión)
- Button, Input, Label, Badge
- FormField, ProductCard, ProductList, CartList
- ContactForm, LoginForm, RegisterForm, ProductTable
- Header, MainTemplate, ProductList
- App (navegación y flujos de carrito)

## Resultado actual
- Tests Jest: 74 pruebas pasando.
- Cobertura global aproximada: 85% statements / 86% lines.
- Los gaps restantes son ramas defensivas y líneas jsdom no testeables (window.alert en botón disabled, ramas de orígenes de error).

## Ejecución
- `npm test`: ejecuta Jest.
- `npm run test:karma`: ejecuta Jasmine/Karma y genera reporte en `coverage/`.