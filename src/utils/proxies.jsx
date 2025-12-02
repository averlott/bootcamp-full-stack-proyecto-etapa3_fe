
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