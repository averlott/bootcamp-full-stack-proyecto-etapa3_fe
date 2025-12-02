/* function Footer(props) {
    const { texto } = props
    return (
      <footer>
          <h3>&copy; {texto}</h3>
      </footer>
    )
} */
/*
const Footer = props => 
    <footer>
        <h3>&copy; {props.texto}</h3>
    </footer>
*/

const Footer = () =>
    <footer className="footer">
      <div className="redes-sociales">
        <a href="https://facebook.com" target="_blank">Facebook</a>
        &nbsp;
        <a href="https://instagram.com" target="_blank">Instagram</a>
        &nbsp;
        <a href="https://twitter.com" target="_blank">Twitter</a>
      </div>
      <p className="mail"><a href="mailto:contacto@superdelbarrio.com.ar">contacto@superdelbarrio.com.ar</a></p>
      <p className="derechos">© 2025 Super Del Barrio. Todos los derechos reservados.</p>
    </footer>

export default Footer