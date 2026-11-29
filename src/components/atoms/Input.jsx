// Átomo: campo de entrada controlado por React.
// value y onChange permiten que el estado viva en el componente padre.
function Input({ type = 'text', placeholder, value, onChange, name, id, className = '' }) {
  return (
    <input
      id={id}
      name={name}
      type={type}
      className={`form-control ${className}`.trim()}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
    />
  );
}

export default Input;