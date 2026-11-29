import { useState } from 'react';
import { emailValido } from '../../utils/validaciones';
import FormField from '../molecules/FormField';
import Button from '../atoms/Button';

// Organismo: formulario de contacto con validación en tiempo real.
function ContactForm({ onEnviar }) {
  const [values, setValues] = useState({ nombre: '', correo: '', comentario: '' });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');
  const [failure, setFailure] = useState('');

  // Calcula el mensaje de error para un campo, reutilizando la misma lógica
  // que teníamos en validaciones.js del proyecto HTML original.
  function validateField(name, value) {
    switch (name) {
      case 'nombre':
        if (!value.trim()) return 'El nombre es obligatorio.';
        if (value.trim().length > 100) return 'Máximo 100 caracteres.';
        return '';
      case 'correo':
        if (!value.trim()) return 'El correo es obligatorio.';
        if (value.length > 100) return 'Máximo 100 caracteres.';
        if (!emailValido(value.trim())) return 'Usa @duoc.cl, @profesor.duoc.cl o @gmail.com.';
        return '';
      case 'comentario':
        if (!value.trim()) return 'El comentario es obligatorio.';
        if (value.length > 500) return 'Máximo 500 caracteres.';
        return '';
      default:
        return '';
    }
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = Object.keys(values).reduce((acc, key) => {
      acc[key] = validateField(key, values[key]);
      return acc;
    }, {});
    setErrors(nextErrors);

    if (Object.values(nextErrors).some(Boolean)) return;

    if (onEnviar) {
      try {
        await onEnviar(values);
      } catch (error) {
        setFailure(error.response?.data?.mensaje || 'No se pudo enviar el mensaje a la API.');
        return;
      }
    }

    setFailure('');
    setSuccess('Mensaje enviado correctamente.');
    setValues({ nombre: '', correo: '', comentario: '' });
    // Limpia los mensajes luego de 3 segundos.
    setTimeout(() => setSuccess(''), 3000);
  }

  return (
    <form className="card p-4 shadow-sm" onSubmit={handleSubmit} noValidate>
      <h2 className="h4 mb-3">Contacto</h2>
      <FormField
        label="Nombre"
        name="nombre"
        placeholder="Tu nombre"
        value={values.nombre}
        onChange={handleChange}
        error={errors.nombre}
        required
      />
      <FormField
        label="Correo"
        name="correo"
        type="email"
        placeholder="tu@correo.com"
        value={values.correo}
        onChange={handleChange}
        error={errors.correo}
        required
      />
      <div className="mb-3">
        <label className="form-label fw-semibold" htmlFor="comentario">Comentario *</label>
        <textarea
          id="comentario"
          name="comentario"
          className="form-control"
          rows="4"
          placeholder="Escribe tu mensaje"
          value={values.comentario}
          onChange={handleChange}
        />
        {errors.comentario ? <div className="invalid-feedback d-block">{errors.comentario}</div> : null}
      </div>
      <Button type="submit">Enviar mensaje</Button>
      {failure ? <div className="alert alert-danger mt-3 mb-0">{failure}</div> : null}
      {success ? <div className="alert alert-success mt-3 mb-0">{success}</div> : null}
    </form>
  );
}

export default ContactForm;