// Átomo: etiqueta de formulario.
function Label({ children, htmlFor }) {
  return <label className="form-label fw-semibold" htmlFor={htmlFor}>{children}</label>;
}

export default Label;