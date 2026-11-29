import { useState } from 'react';
import { REGIONES } from '../../data/productos';
import { emailValido, runValido } from '../../utils/validaciones';
import FormField from '../molecules/FormField';
import Button from '../atoms/Button';

// Organismo: registro de clientes con regiones y comunas dinámicas.
function RegisterForm({ onRegistered }) {
  const [values, setValues] = useState({
    run: '', nombres: '', apellidos: '', correo: '', password: '1234', fechaNacimiento: '',
    region: '', comuna: '', direccion: ''
  });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');

  const comunas = REGIONES[values.region] || [];

  function validateField(name, value) {
    switch (name) {
      case 'run': return !value.trim() ? 'El RUN es obligatorio.' : !runValido(value) ? 'RUN inválido. Usa formato sin puntos ni guion.' : '';
      case 'nombres': return !value.trim() ? 'El nombre es obligatorio.' : value.length > 50 ? 'Máximo 50 caracteres.' : '';
      case 'apellidos': return !value.trim() ? 'Los apellidos son obligatorios.' : value.length > 100 ? 'Máximo 100 caracteres.' : '';
      case 'correo': return !value.trim() ? 'El correo es obligatorio.' : value.length > 100 ? 'Máximo 100 caracteres.' : !emailValido(value.trim()) ? 'Usa @duoc.cl, @profesor.duoc.cl o @gmail.com.' : '';
      case 'password': return !value ? 'La contraseña es obligatoria.' : value.length < 4 || value.length > 10 ? 'Debe tener entre 4 y 10 caracteres.' : '';
      case 'direccion': return !value.trim() ? 'La dirección es obligatoria.' : value.length > 300 ? 'Máximo 300 caracteres.' : '';
      default: return '';
    }
  }

  function handleChange(event) {
    const { name, value } = event.target;
    // Si cambia la región, limpiamos la comuna seleccionada.
    if (name === 'region') {
      setValues((prev) => ({ ...prev, region: value, comuna: '' }));
    } else {
      setValues((prev) => ({ ...prev, [name]: value }));
    }
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = {};
    Object.keys(values).forEach((key) => {
      if (key !== 'region' && key !== 'comuna' && key !== 'fechaNacimiento') {
        nextErrors[key] = validateField(key, values[key]);
      }
    });
    if (!values.region) nextErrors.region = 'Selecciona una región.';
    if (!values.comuna) nextErrors.comuna = 'Selecciona una comuna.';

    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    const nuevoUsuario = {
      id: Date.now(),
      run: values.run.trim().toUpperCase(),
      nombres: values.nombres.trim(),
      apellidos: values.apellidos.trim(),
      correo: values.correo.trim().toLowerCase(),
      password: values.password,
      fechaNacimiento: values.fechaNacimiento,
      tipo: 'Cliente',
      region: values.region,
      comuna: values.comuna,
      direccion: values.direccion.trim(),
      estado: 'Activo'
    };

    onRegistered(nuevoUsuario);
    setSuccess('Registro realizado correctamente.');
    setValues({ run: '', nombres: '', apellidos: '', correo: '', password: '1234', fechaNacimiento: '', region: '', comuna: '', direccion: '' });
    setTimeout(() => setSuccess(''), 3000);
  }

  return (
    <form className="card p-4 shadow-sm" onSubmit={handleSubmit}>
      <h2 className="h4 mb-3">Crear cuenta</h2>
      <FormField label="RUN" name="run" placeholder="123456789" value={values.run} onChange={handleChange} error={errors.run} required />
      <FormField label="Nombres" name="nombres" value={values.nombres} onChange={handleChange} error={errors.nombres} required />
      <FormField label="Apellidos" name="apellidos" value={values.apellidos} onChange={handleChange} error={errors.apellidos} required />
      <FormField label="Correo" name="correo" type="email" value={values.correo} onChange={handleChange} error={errors.correo} required />
      <FormField label="Contraseña" name="password" type="password" value={values.password} onChange={handleChange} error={errors.password} required />
      <FormField label="Fecha de nacimiento" name="fechaNacimiento" type="date" value={values.fechaNacimiento} onChange={handleChange} />

      <div className="mb-3">
        <label className="form-label fw-semibold" htmlFor="region">Región *</label>
        <select id="region" name="region" className="form-select" value={values.region} onChange={handleChange}>
          <option value="">Seleccione una región</option>
          {Object.keys(REGIONES).map((key) => (
            <option key={key} value={key}>{key.charAt(0).toUpperCase() + key.slice(1)}</option>
          ))}
        </select>
        {errors.region ? <div className="invalid-feedback d-block">{errors.region}</div> : null}
      </div>

      <div className="mb-3">
        <label className="form-label fw-semibold" htmlFor="comuna">Comuna *</label>
        <select id="comuna" name="comuna" className="form-select" value={values.comuna} onChange={handleChange} disabled={!values.region}>
          <option value="">Seleccione una comuna</option>
          {comunas.map((comuna) => (
            <option key={comuna} value={comuna}>{comuna}</option>
          ))}
        </select>
        {errors.comuna ? <div className="invalid-feedback d-block">{errors.comuna}</div> : null}
      </div>

      <FormField label="Dirección" name="direccion" value={values.direccion} onChange={handleChange} error={errors.direccion} required />
      <Button type="submit">Registrarse</Button>
      {success ? <div className="alert alert-success mt-3 mb-0">{success}</div> : null}
    </form>
  );
}

export default RegisterForm;