import { NavLink } from "react-router"
import { useSelector } from 'react-redux'

const Header = () => {

    const cantidad = useSelector(state => state.cantidad)

    return(
        <div>
        <div id="logo">
            <NavLink to="/inicio">
                <img src="/images/super_del_barrio_logo_chico.gif"/>
            </NavLink>
        </div>
        <div id="barra-busqueda">
                    <form action="">
                      <label htmlFor="buscar"></label>
                      <input type="text" />
                      <input type="submit" value="Buscar"></input>                      
                    </form>
        </div>
        <div id="boton-carrito" className="carrito-icono">
            <span><NavLink to="/carrito">🛒</NavLink></span>
            { cantidad > 0 && <span className="carrito-cantidad">{cantidad}</span> }
        </div>
    </div>
    )
}

export default Header