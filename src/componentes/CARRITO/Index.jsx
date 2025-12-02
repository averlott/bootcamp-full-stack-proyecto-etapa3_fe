import { useEffect, useState } from 'react'
import './Index.css'
import { useStateLocalStorage } from '../../Hooks/useStateLocalStorage'

import servicioCarrito from '../../servicios/carrito'
import './Checkout'
import { Wallet } from '@mercadopago/sdk-react';
import { useNavigate } from 'react-router'
import CheckoutStatus from './CheckoutStatus'

import { useDispatch } from 'react-redux'
import { actionSetCantidad } from '../../state/actions'

export function Index() {
  const [ carrito, setCarrito ] = useStateLocalStorage('carrito', [])
 
  const [ pagar, setPagar ] = useState(false)
  const [ compraStatus, setCompraStatus ] = useState({
    payment_id: 'null',
    status: 'null',
    merchant_order_id: 'null'
  })

  const [ errorPago, setErrorPago ] = useState(false)

  const navigate = useNavigate()

  const dispatch = useDispatch()

  {/*
  useEffect(() => {
     //https://localhost:5173/#/carrito?collection_id=null&collection_status=null&payment_id=null&status=null&external_reference=null&payment_type=null&merchant_order_id=null&preference_id=1608436973-21a2136f-9ad6-489e-8c00-1164a11dbe5d&site_id=MLA&processing_mode=aggregator&merchant_account_id=null
    console.error('useEffect carrito')

    async function recibirDatosPago() {
      const parameters = new URL(window.location.href.replace(/#\//g, ''))
      //console.log(parameters)

      //console.log(parameters.searchParams.get('payment_id'))
      //console.log(parameters.searchParams.get('status'))
      //console.log(parameters.searchParams.get('merchant_order_id'))

      const compra = {}
      compra.payment_id = parameters.searchParams.get('payment_id') || 'null'
      compra.status = parameters.searchParams.get('status') || 'null'
      compra.merchant_order_id = parameters.searchParams.get('merchant_order_id') ||'null'

      console.log('compra:', compra)

      if(compra.status != 'null') {
        if(compra.status != compraStatus.status) {
          setCompraStatus(compra)

          if(compra.status == 'approved') {
            await generarPedido(compra)
            navigate('/carrito')
            await new Promise(r => setTimeout(r,3000))  // esperar 3 segundos
            navigate('/')
          }
        }
      }
    }
    recibirDatosPago()
  },[])
  */}

  useEffect(() => {
    const cantidad = carrito.length
    console.warn(cantidad)

    dispatch(actionSetCantidad(cantidad))
  },[carrito, dispatch])

  useEffect(() => {
    console.error('useEffect carrito');

    async function generarPedido(compra) {
      //if(confirm('¿Está seguro de generar el pedido?')) {
      //const pedido = { fyh: new Date().toLocaleString(), pedido: carrito }
      console.log('carrito', carrito)
      if(carrito.length > 0)
      {
        const pedido = { fyh: new Date().toLocaleString(), compra, pedido: carrito }
        console.log(pedido)
        console.error('Enviar pedido...')
        await servicioCarrito.enviar(pedido)
        console.warn('Pedido recibido!')
        setCarrito([])
        setPagar(false)
      }
      //}
    }

    async function recibirDatosPago() {
      const parameters = new URL(window.location.href.replace(/#\//g, ''));

      const compra = {};
      compra.payment_id = parameters.searchParams.get('payment_id') || 'null';
      compra.status = parameters.searchParams.get('status') || 'null';
      compra.merchant_order_id = parameters.searchParams.get('merchant_order_id') || 'null';

      console.log('compra:', compra);

      if (compra.status !== 'null') {
        if (compra.status !== compraStatus.status) {
          setCompraStatus(compra);

          if (compra.status === 'approved') {
            await generarPedido(compra);
            navigate('/carrito');
            await new Promise(r => setTimeout(r, 3000));  // esperar 3 segundos
            navigate('/');
          }
        }
      }
    }
    recibirDatosPago();
  }, [compraStatus.status, navigate, carrito, setCarrito]);

  function borrarCarrito() {
    console.log('borrarCarrito')

    if(confirm('¿Está seguro que quiere eliminar todos los productos del carrito?')) {
        setCarrito([])
        setPagar(false)
    }
  }

  {/*
  //async function generarPedido() { 
  async function generarPedido(compra) {
      //if(confirm('¿Está seguro de generar el pedido?')) {
      //const pedido = { fyh: new Date().toLocaleString(), pedido: carrito }
      console.log('carrito', carrito)
      if(carrito.length > 0)
      {
        const pedido = { fyh: new Date().toLocaleString(), compra, pedido: carrito }
        console.log(pedido)
        console.error('Enviar pedido...')
        await servicioCarrito.enviar(pedido)
        console.warn('Pedido recibido!')
        setCarrito([])
        setPagar(false)
      }
      //}
  }
  */}

  async function enviarPedido() {
      //if(confirm('¿Está seguro de generar el pedido?')) {
      //const pedido = { fyh: new Date().toLocaleString(), pedido: carrito }
      const compra = {};
      console.log('carrito', carrito)
      if(carrito.length > 0)
      {
        const pedido = { fyh: new Date().toLocaleString(), compra, pedido: carrito }
        console.log(pedido)
        console.error('Enviar pedido...')
        await servicioCarrito.enviar(pedido)
        console.warn('Pedido recibido!')
        setCarrito([])
        setPagar(false)
      }
      //}
  }
 

  function incrementarItem(id) {
    console.log('incrementarItem', id)
    const carritoClon = [...carrito]
    const producto = carritoClon.find(p => p.id == id)
    if(producto.cantidad < producto.stock) {
        producto.cantidad++
        setCarrito(carritoClon)
        setPagar(false)
    }
  }

  function decrementarItem(id) {
    console.log('decrementarItem', id)
    const carritoClon = [...carrito]
    const producto = carritoClon.find(p => p.id == id)
    if(producto.cantidad > 1) {
        producto.cantidad--
        setCarrito(carritoClon)
        setPagar(false)
    }
  }  

  function borrarItem(id) {
    console.log('borrarItem', id)

    if(confirm(`¿Está seguro de borrar el producto de id ${id}?`)) {
      const carritoClon = [...carrito]
      const index = carritoClon.findIndex(p => p.id == id)
      carritoClon.splice(index, 1)
      setCarrito(carritoClon)
      setPagar(false)
    }
  }  

  // --------------- CONFIGURACIÓN y CONTROL DEL BOTÓN DE PAGO (Wallet) ----------------
  const customization = {
    // https://www.mercadopago.com.ar/developers/es/docs/checkout-pro/additional-settings/configure-button-appearance
    theme:'default'
    ,valueProp: 'security_safety'
    /*
    ,customStyle: {
        valuePropColor: 'black'
        ,buttonHeight: '48px'
        ,borderRadius: '5px'
        ,verticalPadding: '8px'
        ,horizontalPadding: '0px'
    }
    */
  }

  const onReady = () => {
    console.log('onReady')
  }

  const onError = error => {
    console.error('onError', error.message)
    setErrorPago(true)
  }
  
  const onSubmit = () => {
    console.warn('onSubmit')

    //return Promise.resolve('1608436973-3b80a0e9-ea08-49aa-bae2-0d3a63e1b35a')
    return new Promise((resolve, reject) => {
      //resolve('1608436973-3b80a0e9-ea08-49aa-bae2-0d3a63e1b35a')
      servicioCarrito.getPreferenceId(carrito)
        .then(preferenceId => {
          console.log(preferenceId)
          resolve(preferenceId)
        })
        .catch(error => reject(error))
    })

  }
 
  // -----------------------------------------------------------------------------------  
  return (
    <div className="carrito">
        <h1>Carrito de Compras</h1>

        {/* --------- Cartel del resultado de la operación de pago -------- */}
        {/*
          compraStatus.status != 'null' &&
          <div style={{
            backgroundColor: compraStatus.status == 'approved'? 'lightgreen':'lightpink',
            width: '50%',
            margin: '0 auto',
            padding: '10px',
            borderRadius: '20px',
            fontSize: '22px'
          }}>
            <h2>Pago { compraStatus.status == 'approved'? 'exitoso' : 'rechazado' }</h2>
            <hr />
            <h3><i><u>Estado de compra</u></i></h3>
            <ul>
              <li><h4>payment_id: { compraStatus.payment_id }</h4></li>
              <li><h4>status: { compraStatus.status }</h4></li>
              <li><h4>merchant_order_id: { compraStatus.merchant_order_id }</h4></li>
            </ul>
          </div>
        */}
        {!pagar && compraStatus.status !== 'null' && (
            <CheckoutStatus compraStatus={compraStatus} />
        )}
        {/* --------------------------------------------------------------- */}

        { carrito.length
          ?<>
            <div className="table-responsive">
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>nombre</th>
                    <th>precio/unidad</th>
                    <th>stock</th>
                    <th>marca</th>
                    <th>imagen</th>
                    <th>cantidad</th>
                    <th>subtotal</th>
                    <th>acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {
                    carrito.map((producto,i) =>
                      <tr key={i}>
                          {/* <td className="centrar">{producto.id}</td> */}
                          <td className="centrar">{i+1}</td>
                          <td>{producto.nombre}</td>
                          <td className="centrar">${producto.precio}/{producto.unidad}</td>
                          <td className="centrar">{producto.stock}</td>
                          <td>{producto.marca}</td>
                          <td><img width="125px" height="125px" src={producto.imagen} alt={"imagen de " + producto.nombre} /></td>
                          <td className="centrar">
                              {producto.cantidad}
                              <button className="btnIncDec" onClick={
                                () => decrementarItem(producto.id)
                              }>-</button>
                              <button className="btnIncDec" onClick={
                                () => incrementarItem(producto.id)
                              }>+</button>
                          </td>
                          <td className="centrar">
                            ${ producto.precio * producto.cantidad }
                          </td>
                          <td>
                              <button className="btnBorrar" onClick={
                                () => borrarItem(producto.id)
                              }>Borrar</button>
                          </td>
                      </tr>              
                    )
                  }
                  <tr>
                    <th></th>
                    <th></th>
                    <th></th>
                    <th></th>
                    <th></th>
                    <th></th>
                    <th className="total">TOTAL</th>
                    <th>${ carrito.reduce((acc, p) => acc + p.precio * p.cantidad, 0) }</th>
                    <th></th>
                  </tr>
                </tbody>
              </table>
              <table className="buttonTable">
                <tr>
                  <td align="right">
                    <button onClick={borrarCarrito}>Vaciar Carrito</button>
                  </td>
                </tr>
                <tr>
                  <td align="center">
                    {/* 
                    <button onClick={generarPedido}>Finalizar Compra</button>
                    */}
                    { !pagar
                        ?
                        <button onClick={() => {
                          setPagar(true)
                        }}>Finalizar Compra y Pagar</button>
                        : <div id="wallet-container">
                          {/* <Wallet initialization={{ preferenceId: '1608436973-3b80a0e9-ea08-49aa-bae2-0d3a63e1b35a' }} /> */}
                          <Wallet
                            customization={customization}
                            onReady={onReady}
                            onError={onError}
                            onSubmit={onSubmit}
                          />              
                        </div>
                    }
                  </td>
                </tr>
                { errorPago
                ?
                <tr>
                  <td>
                        <span>En caso de error en la generación del pago. Puede enviar la compra igualmente si lo desea.</span>
                        <br></br>
                        <button onClick={() => {
                            enviarPedido()
                        }}>Enviar Compra</button>
                  </td>
                </tr>
                : ''
                }
              </table>
            </div>
          </>
          : <h2>No se encontraron productos en el carrito de compras</h2>
        }
    </div>    
  )
}