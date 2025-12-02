import axios from "axios"

/*
const url = 'https://68bee8d29c70953d96ee2758.mockapi.io/api/pedidos/'
*/
/*
const url = 'https://690aa2fe1a446bb9cc232e83.mockapi.io/api/pedidos'
*/

//const url = 'http://localhost:8080/api/pedidos/'      // para ambiente de desarrollo
//const url = '/api/pedidos/'                             // para ambiente de producción


const production = import.meta.env.MODE == 'production'
const url =  production? '/api/pedidos/' : 'http://localhost:8080/api/pedidos/'

/*
const url = import.meta.env.VITE_API_PEDIDOS;
*/

const backUrl = production
  ? 'http://localhost:8080/#/carrito'
  : 'https://localhost:5173/#/carrito'

/*
const backUrl = 'https://localhost:5173/#/carrito'
*/

const enviar = async pedido => (await axios.post(url, pedido)).data

const getPreferenceId = async carrito => {
    console.log(carrito.map(p => ({...p})))

    const prefItems = {
        body: {
            items: carrito.map(p => ({
                title: p.nombre,
                quantity: p.cantidad,
                unit_price: p.precio
            }))
            /* 
            items: [
                {
                    title: 'CPU',
                    quantity: 3,
                    unit_price: 2500
                },
                {
                    title: 'Mouse',
                    quantity: 2,
                    unit_price: 500
                }
            ]
            */
            /*
            ,back_urls: {
                success: "https://localhost:5173/#/carrito"
                ,failure: "https://localhost:5173/#/carrito"
                ,pending: "https://localhost:5173/#/carrito"
            },
            */
           /*
            ,back_urls: {
                success: import.meta.env.VITE_BACK_URL
                ,failure: import.meta.env.VITE_BACK_URL
                ,pending: import.meta.env.VITE_BACK_URL
            },
            */
            ,back_urls: {
                success: backUrl
                ,failure: backUrl
                ,pending: backUrl
            },
            auto_return: "approved",    
        }
    }

    const datos = { prefItems }
    console.log(datos)

    try {
        const { data:preferenceId } = await axios.post(url + 'mp/create_preference', datos)
        console.log(preferenceId)
        return preferenceId
    }
    catch(error) {
        console.error('ERROR getPreferenceId:', error.message)
    }
}

/* ---------------------------------- */
/*            exportación             */
/* ---------------------------------- */
export default {
    enviar        // POST
    ,getPreferenceId
}
