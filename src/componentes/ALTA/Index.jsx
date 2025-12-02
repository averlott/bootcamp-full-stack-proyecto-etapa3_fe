import { useEffect, useState } from 'react';
import './Index.css';
import servicioProductos from '../../servicios/productos';
import { UploadImage } from './Upload';
import { setearValorProp } from "../../utils/objetos";

export function Index() {

  console.log('index alta')
  
  const defaultForm = {
    nombre: '',
    precio: '',
    stock: '',
    unidad: '',
    marca: '',
    categoria: '',
    descripcion: '',
    imagen: '',
    envio: false
   };

  const [productos, setProductos] = useState([]);
  const [producto, setProducto] = useState(defaultForm);
  const [editarID, setEditarID] = useState(null);

  // Para manejar los errores y mensajes
  const [errores, setErrores] = useState({});
  const [mensaje, setMensaje] = useState('');
  const [tipoMensaje, setTipoMensaje] = useState('');

  useEffect(() => {
    (async () => {
      const productos = await servicioProductos.getAll();
      setProductos(productos);
    })();
  }, []);

/*
  useEffect(() => {
    //console.warn('Componente alta (montado)')
    ;( async () => {
      // Obtengo los productos del recurso remoto
      const productos = await servicioProductos.getAll()
      //console.log(productos)
      // Guardamos esos productos en el recurso local
      setProductos(productos)
    })()
    return () => {
      //console.error('Componente alta (desmontado)')
    }
  },[])
*/

// Función de validacion de mensaje
const validarMensaje = (e) => {
    const campo = e.target.name;

    let valor;

    if (e.target.type === "checkbox") {
        valor = e.target.checked;
    } else if (e.target.type === "number") {
        valor = Number(e.target.value);
    } else {
        valor = e.target.value;
    }

    setProducto(prev => ({ ...prev, [campo]: valor }));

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

  // Función de validación
  const validar = (campo, valor) => {
    //if (!valor || (typeof valor === 'string' && valor.trim() === '')) {
    if ((typeof valor === 'string' && valor.trim() === '')) {
      return 'Este campo es obligatorio';
    }
    if (campo === 'nombre' && (valor.trim().length < 3 || valor.trim().length > 20)) {
      return 'Este campo debe tener un valor alfanumérico entre 3 y 20 caracteres';
    }
    if (campo === 'precio' && (isNaN(valor) || valor < 0 || valor > 1000000)) {
      return 'Este campo debe tener un valor numérico entre 0 y 1000000';
    }
    if (campo === 'stock' && (isNaN(valor) || !Number.isInteger(valor) ||valor < 0 || valor > 999)) {
      return 'Este campo debe tener un valor entero entre 0 y 999';
    }
    return '';
  };

  /*
  const handleBlur = (campo) => {
    setErrores(prev => ({
      ...prev,
      [campo]: validar(campo, producto[campo])
    }));
  };

  const handleChange = (campo, valor) => {
    setProducto(prev => ({ ...prev, [campo]: valor }));

    if (mensaje) setMensaje('');

    // Validación en tiempo real para borde
    setErrores(prev => ({
      ...prev,
      [campo]: prev[campo] ? validar(campo, valor) : ''
    }));
  };
  */

  const agregar = async (e) => {
    e.preventDefault();

    console.log('agregar producto')
    console.log(producto)

    // Validar todos los campos
    const tempErrores = {};
    Object.keys(defaultForm).forEach(campo => {
      if (campo !== 'envio') {
        tempErrores[campo] = validar(campo, producto[campo]);
      }
    });
    setErrores(tempErrores);

    // Si hay errores, no enviar
    const arrErrores = Object.values(tempErrores).some(e => e);
    if (arrErrores) return;

    if (editarID) {
      //actualizamos el producto en el recurso remoto
      try{
        const actualizado = await servicioProductos.actualizar(editarID, producto);
        //console.log("actualizado ANTES")
        //console.log(actualizado)
        //console.log("actualizado DESPUES")
        // actualizamos el producto en el recurso local
        const clon = [...productos];
        /*
        const index = clon.findIndex(p => p.id === actualizado.id);
        */
        console.log(clon)
        const index = clon.findIndex(p => p.id === actualizado.id);
        console.log(index)
        clon.splice(index, 1, actualizado);
        setProductos(clon);
        setEditarID(null);
        setTipoMensaje("ok");
        setMensaje('El producto ha sido actualizado correctamente ✅');
      }catch (error) {
        console.error(error)
        setTipoMensaje("error");
        setMensaje('El producto no ha sido actualizado correctamente ❌');
        return;
      }

    } else {
      //guardamos el producto en el recurso remoto
      try{
        const guardado = await servicioProductos.guardar(producto);
        console.log(guardado)

        // guardamos el producto en el recurso local
        setProductos(prev => [...prev, guardado]);
        setTipoMensaje("ok");
        setMensaje('El producto ha sido agregado correctamente ✅');
      }catch (error) {
        console.error(error)
        setTipoMensaje("error");
        setMensaje('El producto no ha sido agregado correctamente ❌');
        return;
      }
    }

    setProducto(defaultForm);
    setErrores({});
   };

  /*
  async function agregar(e) {
    e.preventDefault();

    console.log('agregar producto')
    console.log(producto)

    // Validar todos los campos
    const tempErrores = {};
    Object.keys(defaultForm).forEach(campo => {
      if (campo !== 'envio') {
        tempErrores[campo] = validar(campo, producto[campo]);
      }
    });
    setErrores(tempErrores);

    console.log(tempErrores)

    // Si hay errores, no enviar
    const arrErrores = Object.values(tempErrores).some(e => e);
    if (arrErrores) return;

    if (editarID) {
      // actualizamos el producto en el recurso remoto
      const actualizado = await servicioProductos.actualizar(editarID, producto);
      console.log(actualizado)

      // actualizamos el producto en el recurso local
      const clon = [...productos];
      const index = clon.findIndex(p => p.id === actualizado.id);
      clon.splice(index, 1, actualizado);
      setProductos(clon);
      setEditarID(null);
      setMensaje('El producto ha sido actualizado correctamente ✅');
    } else {
      // guardamos el producto en el recurso remoto
      const guardado = await servicioProductos.guardar(producto);
      console.log(guardado)

      // guardamos el producto en el recurso local
      const clon = [...productos]
      clon.push(guardado)
      setProductos(clon);
      setMensaje('El producto ha sido agregado correctamente ✅');
    }

    setProducto(defaultForm);
    setErrores({});
  };
  */

  const borrar = async (id) => {
    console.log('borrar',id)

    if (!confirm(`¿Está seguro de borrar el producto de id ${id}?`)) return;
    //borramos el producto en el recurso remoto
    const eliminado = await servicioProductos.eliminar(id);
    //borramos el producto en el recurso local
    setProductos(prev => prev.filter(p => p.id !== eliminado.id));
  };

  /*
  async function borrar(id) {
    console.log('borrar',id)

    if(confirm(`¿Está seguro de borrar el producto de id ${id}?`)) {

      // borramos el producto en el recurso remoto
      const eliminado = await servicioProductos.eliminar(id)

      // borramos el producto en el recurso local
      const clon = [...productos]    // ... spread operator
      const index = clon.findIndex(p => p.id == eliminado.id)
      clon.splice(index, 1)
      setProductos(clon)
    }    
  }
  */

  const editar = (id) => {
    console.log('editar',id)

    setEditarID(id);
    const p = productos.find(p => p.id === id);
    setProducto(p);
    setMensaje('');
  };

  /*
  function editar(id) {
    console.log('editar',id)

    setEditarID(id)

    const producto = productos.find(p => p.id == id)
    setProducto(producto)
  }
  */

  const cancelar = () => {
    console.log('cancelar')

    setEditarID(null);
    setProducto(defaultForm);
    setErrores({});
    setMensaje('')
  };

  /*
  function cancelar(id) {
    console.log('cancelar',id)

    setEditarID(null)

    setProducto(defaultForm)
  }
  */

  const setearValor = (urlFile) => {
    setProducto(prev => setearValorProp(prev, "imagen", urlFile));
  };  

  return (
    <div className="alta">
      <h1>Alta de Productos</h1>

      <form className="form" onSubmit={agregar} noValidate>
        {/* Nombre */}
        <div className="input-group">
          <label htmlFor="nombre">Nombre (*)</label>
          <input
            id="nombre"
            name="nombre"
            type="text"
            value={producto.nombre}
            onChange={e => validarMensaje(e)}
            onBlur={e => validarMensaje(e)}
            className={errores.nombre ? 'invalid' : ''}
          />
          {errores.nombre && <div className="error-detail">{errores.nombre}</div>}
        </div>

        {/* Precio */}
        <div className="input-group">
          <label htmlFor="precio">Precio (*)</label>
          <input
            id="precio"
            name="precio"
            type="number"
            value={producto.precio}
            onChange={e => validarMensaje(e)}
            onBlur={e => validarMensaje(e)}
            className={errores.precio ? 'invalid' : ''}
          />
          {errores.precio && <div className="error-detail">{errores.precio}</div>}
        </div>

        {/* Stock */}
        <div className="input-group">
          <label htmlFor="stock">Stock (*)</label>
          <input
            id="stock"
            name="stock"
            type="number"
            value={producto.stock}
            onChange={e => validarMensaje(e)}
            onBlur={e => validarMensaje(e)}
            className={errores.stock ? 'invalid' : ''}
          />
          {errores.stock && <div className="error-detail">{errores.stock}</div>}
        </div>

        {/* Unidad */}
        <div className="input-group">
          <label htmlFor="unidad">Unidad (*)</label>
          <select
            id="unidad"
            name="unidad"
            value={producto.unidad || 'seleccionar'}
            onChange={e => validarMensaje(e)}
            onBlur={e => validarMensaje(e)}
            className={errores.unidad ? 'invalid' : ''}
          >
            <option value="seleccionar" disabled>Seleccionar</option>
            <option value="kg">kg</option>
          </select>
          {errores.unidad && <div className="error-detail">{errores.unidad}</div>}
        </div>

        {/* Marca */}
        <div className="input-group">
          <label htmlFor="marca">Marca (*)</label>
          <input
            id="marca"
            name="marca"
            type="text"
            value={producto.marca}
            onChange={e => validarMensaje(e)}
            onBlur={e => validarMensaje(e)}
            className={errores.marca ? 'invalid' : ''}
          />
          {errores.marca && <div className="error-detail">{errores.marca}</div>}
        </div>

        {/* Categoría */}
        <div className="input-group">
          <label htmlFor="categoria">Categoría (*)</label>
          <input
            id="categoria"
            name="categoria"
            type="text"
            value={producto.categoria}
            onChange={e => validarMensaje(e)}
            onBlur={e => validarMensaje(e)}
            className={errores.categoria ? 'invalid' : ''}
          />
          {errores.categoria && <div className="error-detail">{errores.categoria}</div>}
        </div>

        {/* Descripción */}
        <div className="input-group">
          <label htmlFor="descripcion">Descripción (*)</label>
          <textarea
            id="descripcion"
            name="descripcion"
            value={producto.descripcion}
            onChange={e => validarMensaje(e)}
            onBlur={e => validarMensaje(e)}
            className={errores.descripcion ? 'invalid' : ''}
            rows="2"
          />
          {errores.descripcion && <div className="error-detail">{errores.descripcion}</div>}
        </div>

        {/* Imagen */}
        <div className="input-group">
          <label htmlFor="imagen">Imagen (*)</label>
          <input
            id="imagen"
            name="imagen"
            type="text"
            value={producto.imagen}
            onChange={e => validarMensaje(e)}
            onBlur={e => validarMensaje(e)}
            className={errores.imagen ? 'invalid' : ''}
          />
          {errores.imagen && <div className="error-detail">{errores.imagen}</div>}
          {/* Obtiene la imagen del producto para subir al servidor por input file o drag and drop */}
          <UploadImage setearValor={setearValor} />
        </div>

        {/* Envío */}
        <div className="input-group">
          <input
            id="envio"
            name="envio"
            type="checkbox"
            checked={producto.envio}
            onChange={e => validarMensaje(e)}
          />
          <label htmlFor="envio">Envío</label>
        </div>

        <button className={editarID ? 'btnActualizar' : 'btnAgregar'}>
          {editarID ? 'Actualizar' : 'Agregar'}
        </button>
        {editarID && <button type="button" onClick={cancelar}>Cancelar</button>}

        {/* Mensaje */}
        {mensaje && (
          <div className={tipoMensaje === 'ok' ? 'mensaje-ok' : 'mensaje-error'}>
              {mensaje}
          </div>
        )}

      </form>

      <hr/>

      <h1>Lista de productos disponibles</h1>

      { productos.length > 0 &&
        <div className="table-responsive">
        <table>
          <thead>
              <tr>
                  <th>#</th>
                  <th>nombre</th>
                  <th>precio/unidad</th>
                  <th>stock</th>
                  <th>marca</th>
                  <th>categoría</th>
                  <th>descripción</th>
                  <th>imagen</th>
                  <th>envío</th>
                  <th>acciones</th>
              </tr>
          </thead>
          <tbody>
            {
              productos.map((producto, i) => 
                <tr key={i}>
                    {/*<td className="centrar">{producto.id}</td>*/}
                    <td className="centrar">{i+1}</td>
                    <td>{producto.nombre}</td>
                    <td className="centrar">${producto.precio}/{producto.unidad}</td>
                    <td className="centrar">{producto.stock}</td>
                    <td>{producto.marca}</td>
                    <td>{producto.categoria}</td>
                    <td>{producto.descripcion}</td>
                    <td><img width="125px" height="125px" src={producto.imagen} alt={"imagen de " + producto.nombre} /></td>
                    <td className="centrar">{producto.envio? 'Si':'No'}</td>
                    <td>
                        <button disabled={editarID} className="borrar-editar btnBorrar" onClick={
                          () => borrar(producto.id)
                        }>Borrar</button>

                        { editarID && (editarID == producto.id)
                          ?<button className="borrar-editar btnCancelar" onClick={
                            () => cancelar(producto.id)
                          }>Cancelar</button>

                          :<button className="borrar-editar btnEditar" onClick={
                            () => editar(producto.id)
                          }>Editar</button>
                        }
                    </td>                
                </tr>
              )
            }
          </tbody>
        </table>
        </div>
      }
      { !productos.length && <h2>No se encontraron productos para mostrar</h2> }
    </div>
  )
}