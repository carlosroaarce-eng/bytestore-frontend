import Input from '../atoms/Input';
import Label from '../atoms/Label';

// Molécula: combina etiqueta + input + mensaje de error.
function FormField({ label, name, type = 'text', placeholder, value, onChange, error, required }) {
  return (
    <div className="mb-3">
      <Label htmlFor={name}>{label}{required ? ' *' : ''}</Label>
      <Input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
      {error ? <div className="invalid-feedback d-block">{error}</div> : null}
    </div>
  );
}

export default FormField;