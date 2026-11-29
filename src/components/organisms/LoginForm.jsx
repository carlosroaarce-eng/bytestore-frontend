import { useState } from 'react';
import { DEMO_USERS } from '../../data/productos';
import { emailValido } from '../../utils/validaciones';
import FormField from '../molecules/FormField';
import Button from '../atoms/Button';

// Organismo: login con validación y credenciales demo.
function LoginForm({ onSuccess }) {
  const [values, setValues] = useState({ correo: '', password: '' });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');

  function validate() {
    const next = {};
    if (!values.correo.trim()) next.correo = 'El correo es obligatorio.';
    else if (values.correo.length > 100) next.correo = 'Máximo 100 caracteres.';
    else if (!emailValido(values.correo.trim())) next.correo = 'Usa @duoc.cl, @profesor.duoc.cl o @gmail.com.';

    if (!values.password) next.password = 'La contraseña es obligatoria.';
    else if (values.password.length < 4 || values.password.length > 10) next.password = 'Debe tener entre 4 y 10 caracteres.';

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!validate()) return;

    const user = DEMO_USERS.find(
      (item) => item.correo === values.correo.trim().toLowerCase() && item.password === values.password
    );

    if (!user) {
      setMessage('Credenciales de demostración no válidas.');
      return;
    }

    // Se entrega la credencial al contenedor para que pueda autenticar contra la API;
    // App.jsx la elimina antes de guardar la sesión en localStorage.
    onSuccess({ ...user });
    setMessage(`Bienvenido ${user.nombres} (${user.tipo}).`);
  }

  return (
    <form className="card p-4 shadow-sm" onSubmit={handleSubmit}>
      <h2 className="h4 mb-3">Iniciar sesión</h2>
      <FormField label="Correo" name="correo" type="email" value={values.correo} onChange={handleChange} error={errors.correo} required />
      <FormField label="Contraseña" name="password" type="password" value={values.password} onChange={handleChange} error={errors.password} required />
      <Button type="submit">Ingresar</Button>
      {message ? <div className="alert alert-info mt-3 mb-0">{message}</div> : null}
      <small className="text-secondary mt-3 d-block">
        Demos: admin@gmail.com / vendedor@gmail.com / cliente@gmail.com con contraseña 1234.
      </small>
    </form>
  );
}

export default LoginForm;