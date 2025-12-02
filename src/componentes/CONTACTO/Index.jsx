import { useState } from 'react';
import './Index.css'

export function Index() {

    const defaultForm = {
        nombre: '',
        email: '',
        mensaje: '',
        newsletter: false
    };

    const [contacto, setContacto] = useState(defaultForm);
    const [errores, setErrores] = useState({});
    const [mensaje, setMensaje] = useState('');

    /*
    const handleBlur = (campo) => {
        setErrores(prev => ({ ...prev, [campo]: validar(campo, contacto[campo]) }));
    };

    const handleChange = (campo, valor) => {
        setContacto(prev => ({ ...prev, [campo]: valor }));
        setErrores(prev => ({ ...prev, [campo]: prev[campo] ? validar(campo, valor) : '' }));
    };
    */
   
    const validarMensaje = (e) => {
        const campo = e.target.name;
        const valor = e.target.type === "checkbox" 
                        ? e.target.checked 
                        : e.target.value;

        setContacto(prev => ({ ...prev, [campo]: valor }));

        if (mensaje) setMensaje('');

        if (e.type === "blur") {
        setErrores(prev => ({
            ...prev,
            [campo]: validar(campo, valor)
        }));
        }

        if (e.type === "change") {
        setErrores(prev => ({
            ...prev,
            [campo]: prev[campo] ? validar(campo, valor) : ''
        }));
        }
    };

    const validar = (campo, valor) => {
        if (!valor || (typeof valor === 'string' && valor.trim() === '')) {
        return 'Este campo es obligatorio';
        }
        if (campo === 'email') {
        const re = /\S+@\S+\.\S+/;
        if (!re.test(valor)) return 'Email no válido';
        }
        return '';
    };

    const enviar = (e) => {
        e.preventDefault();
        const tempErrores = {};
        Object.keys(defaultForm).forEach(campo => {
        if (campo !== 'newsletter') {
            tempErrores[campo] = validar(campo, contacto[campo]);
        }
        });
        setErrores(tempErrores);

        const arrErrores = Object.values(tempErrores).some(e => e);
        if (arrErrores) {
        setMensaje('');
        return;
        }

        setMensaje('El mensaje ha sido enviado correctamente ✅'); // <-- mensaje de éxito
        setContacto(defaultForm);
        setErrores({});
    };

    return (
    <div className="contacto">
        <h1>Contacto</h1>

        <form className="form" onSubmit={enviar} noValidate>
            {/* <!-- campo nombre -->*/}
            <div className="input-group">
            <label htmlFor="nombre">Nombre (*)</label>
            <input
                id="nombre"
                name="nombre"
                type="text"
                value={contacto.nombre}
                onChange={e => validarMensaje(e)}
                onBlur={e => validarMensaje(e)}
                className={errores.nombre ? 'invalid' : ''}
            />
            {errores.nombre && <div className="error-detail">{errores.nombre}</div>}
            </div>

            {/* <!-- campo mail -->*/}
            <div className="input-group">
            <label htmlFor="email">Email (*)</label>
            <input
                id="email"
                name="email"
                type="email"
                value={contacto.email}
                onChange={e => validarMensaje(e)}
                onBlur={e => validarMensaje(e)}
                className={errores.email ? 'invalid' : ''}
            />
            {errores.email && <div className="error-detail">{errores.email}</div>}
            </div>

            {/* <!-- campo comentarios -->*/}
            <div className="input-group">
            <label htmlFor="mensaje">Mensaje (*)</label>
            <textarea
                id="mensaje"
                name="mensaje"
                value={contacto.mensaje}
                onChange={e => validarMensaje(e)}
                onBlur={e => validarMensaje(e)}
                className={errores.mensaje ? 'invalid' : ''}
                rows={2}
            />
            {errores.mensaje && <div className="error-detail">{errores.mensaje}</div>}
            </div>

            {/* <!-- campo subscripcion newsletter -->*/}
            <div className="input-group">
                <input
                    id="newsletter"
                    name="newsletter"
                    type="checkbox"
                    checked={contacto.newsletter}
                    onChange={e => validarMensaje(e)}
                />
                <label htmlFor="newsletter">subscripción a newsletter</label>
             </div>

            <button onClick={enviar}>Enviar</button>

            {/* Mensaje de éxito */}
            {mensaje && <div className="mensaje-ok">{mensaje}</div>}
        </form>

    </div>
  )
}