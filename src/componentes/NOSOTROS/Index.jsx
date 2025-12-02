import './Index.css'

export function Index() {
  return (
        <div className="nosotros">
          <h1>Nosotros</h1>
          <div className="nosotros-container">
              <p>
              En <span className="resaltado">Super Del Barrio</span>, somos más que un lugar donde hacer las compras: somos parte de tu día a día.
              Desde nuestros inicios, nos propusimos ser un supermercado de cercanía, donde cada cliente se sienta como en casa y encuentre
              todo lo que necesita sin alejarse del barrio.
              </p>
              <p>
              Llevamos años creciendo junto a nuestra comunidad, apostando siempre por la atención personalizada, los productos frescos
              y precios justos. Valoramos lo local, por eso trabajamos con proveedores de la zona y promovemos el consumo responsable
              y sustentable.
              </p>
              <p>
              Nuestro equipo está conformado por vecinos y vecinas que comparten el compromiso de brindar un servicio cálido y de confianza.
              Ya sea para una compra rápida o la despensa del mes, estamos acá para ayudarte.
              </p>
              <p><span className="resaltado">Super Del Barrio</span>: tu supermercado de siempre, a la vuelta de tu casa.</p>
              <img src="/images/super_del_barrio.jpg" alt="Supermercado El Barrio" />
          </div>
        </div>
  )
}