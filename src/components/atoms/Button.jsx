// Átomo: botón reutilizable de ByteStore.
// Props:
// - children: texto o iconos dentro del botón.
// - type: 'button' | 'submit' | 'reset'.
// - onClick: función que se ejecuta al hacer clic.
// - variant: clase visual de Bootstrap (primary, outline-dark, etc.).
// - disabled: desactiva el botón.
function Button({ children, type = 'button', onClick, variant = 'primary', disabled = false, className = '' }) {
  return (
    <button
      type={type}
      className={`btn btn-${variant} ${className}`.trim()}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export default Button;