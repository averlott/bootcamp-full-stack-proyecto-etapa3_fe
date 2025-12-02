import { useEffect, useState } from 'react'
import './Index.css'

import servicioProductos from '../../servicios/productos'
import { useStateLocalStorage } from '../../Hooks/useStateLocalStorage'
import { actionSetCantidad } from '../../state/actions'
import { useDispatch } from 'react-redux'

export function Index() {
  // estado local del componente
  const [ productos, setProductos ] = useState([])
  //const [ carrito, setCarrito ] = useState([])
  const [ carrito, setCarrito ] = useStateLocalStorage('carrito', [])

  const [mensajeExito, setMensajeExito] = useState({})

  const dispatch = useDispatch()

  useEffect(() => {
    const cantidad = carrito.length
    console.warn(cantidad)

    dispatch(actionSetCantidad(cantidad))
  },[carrito, dispatch])

  // Hook de efecto
  useEffect(() => {
    console.warn('Componente inicio (montado)')

    ;( async () => {
      // Obtengo los productos del recurso remoto
      const productos = await servicioProductos.getAll()
      //console.log(productos)

      // Guardamos esos productos en el recurso local
      setProductos(productos)
      //Marcar productos ya agregados al carrito
      const productoCarrito = {}
      carrito.forEach(prod => {
        productoCarrito[prod.id] = true
      })
      setMensajeExito(productoCarrito)

    })()

    return () => {
      //console.error('Componente inicio (desmontado)')
    }
  },[carrito])


  function agregar(producto) {
    //console.log(producto)
    const carritoClon = [...carrito]
    const id = producto.id

    const productoExistente = carritoClon.find(p => p.id == id)
    console.log(productoExistente)

    if(!productoExistente) {
        producto.cantidad = 1
        carritoClon.push(producto)
    }
    else {
        productoExistente.cantidad++
        const index = carritoClon.findIndex(p => p.id == id)
        carritoClon.splice(index, 1, productoExistente)
    }
    setCarrito(carritoClon)
    setMensajeExito(prev => ({ ...prev, [id]: true }))
  }

  return (
    <div className="inicio">
        <div className="section-cards">
            <div className="section-cards-header">
                <h1>Listado de Productos</h1>
            </div>

            {/* <!-- https://www.iconfinder.com/free_icons --> */}
            <div className="section-cards-body">
                {
                  productos.length                  
                    ? productos.map((producto,i) => 
                      <section className="producto" key={i}>
                          <h3>{producto.nombre}</h3>
                          <img src={producto.imagen} alt={"imagen de " + producto.nombre + ' ' + producto.marca} className="producto-imagen"/>
                          <p className="descripcion">{producto.descripcion}</p>
                          <p className="precio">Precio: ${producto.precio}/{producto.unidad}</p>
                          <p className="generico">Stock: {producto.stock}</p>
                          <p className="generico">Marca: {producto.marca}</p>
                          <p className="generico">Categoría: {producto.categoria}</p>
                          <br/> 
                          <p className="generico">Acepta Envío: {producto.envio? 'Si' : 'No'}</p>
                          <br/>
                          <button className="boton" onClick={
                            () => agregar(producto)
                          }>Agregar al carrito</button>
                          {mensajeExito[producto.id] && (
                            <p className="mensaje-exito">Producto agregado al carrito.</p>
                          )}
                      </section>              
                    )
                    : <h2></h2>
                }
            </div>
            { !productos.length && <h2>No se encontraron productos para mostrar</h2> }
        </div>
    </div>
  )
}