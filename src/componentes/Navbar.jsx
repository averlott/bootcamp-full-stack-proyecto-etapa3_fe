import { NavLink } from "react-router"

const Navbar = () =>
    <nav>
        <ul>
            <li> <NavLink to="/">Inicio</NavLink> </li>
            <li> <NavLink to="/alta">Alta</NavLink> </li>
            {/*
            <li> <NavLink to="/carrito">Carrito</NavLink> </li>
            */}
            <li> <NavLink to="/contacto">Contacto</NavLink> </li>
            <li> <NavLink to="/nosotros">Nosotros</NavLink> </li>
        </ul>
    </nav>   
    
export default Navbar