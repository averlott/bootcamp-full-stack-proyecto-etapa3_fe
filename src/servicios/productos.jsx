//https://www.npmjs.com/package/axios
//https://axios-http.com/

//console.log('MODO:', import.meta.env.MODE)

import axios from "axios";
import { eliminarProps } from '../utils/objetos';
import { proxyProducto } from '../utils/proxies';

/*
const url = 'https://690aa2fe1a446bb9cc232e83.mockapi.io/api/productos/'
*/
//const url = 'http://localhost:8080/api/productos/'      // para ambiente de desarrollo
//const url = '/api/productos/'                             // para ambiente de producción


const production = import.meta.env.MODE == 'production'
const url = production? '/api/productos/' : 'http://localhost:8080/api/productos/'

/*
const url = import.meta.env.VITE_API_PRODUCTOS;
*/

/*
export const proxyProducto = producto => {
    const handler = {
        get(target, prop) {
            //if(prop == 'id') prop = '_id'
            if(target['_id'] && prop == 'id') prop = '_id'
            return target[prop]
        }
    }

    return new Proxy(producto, handler)
}
*/

/*
const eliminarPropiedad = (obj, prop) => {
    const objClon = {...obj}        // clono el objeto fuente para evitar efecto secundarios en la eliminación de la propiedad
    delete objClon[prop]
    return objClon
}
*/

const getAll = async () => (await axios.get(url)).data.map(producto => proxyProducto(producto))

const guardar = async prod => proxyProducto((await axios.post(url, prod)).data)

//debo eliminar la propiedad _id e id tambien si es que el backend realiza la validacion del objeto a actualizar tambien
/*
const actualizar = async (id,prod) => proxyProducto((await axios.put(url+id, eliminarPropiedad(prod, '_id'))).data)
*/
/*
const actualizar = async (id,prod) => proxyProducto((await axios.put(url+id, eliminarProps(prod, '_id'))).data)
*/

const actualizar = async (id,prod) => proxyProducto((await axios.put(url+id, eliminarProps(prod, '_id','id'))).data)

const eliminar = async id => proxyProducto((await axios.delete(url+id)).data)

/* const getAll = () => fetch(url).then(r => r.json())

const guardar = prod => fetch(url, {
    method: 'POST',
    body: JSON.stringify(prod),
    headers: { 'content-type':'application/json'}
}).then(r => r.json())

const actualizar = (id,prod) => fetch(url+id, {
    method: 'PUT',
    body: JSON.stringify(prod),
    headers: { 'content-type':'application/json'}
}).then(r => r.json())

const eliminar = id => fetch(url+id, {
    method: 'DELETE'
}).then(r => r.json()) */

// demo de axios
/* ;(async () => {
    //const rta = await axios(url)

    //const rta = await axios.get(url)
    //console.log(rta.data)

    const {data:productos} = await axios.get(url)
    console.log(productos)
})() */


/* ---------------------------------- */
/*            exportación             */
/* ---------------------------------- */
export default {
    getAll          // GET
    ,guardar        // POST
    ,actualizar     // PUT
    ,eliminar       // DELETE
}

