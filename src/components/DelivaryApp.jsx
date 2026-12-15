import { useState } from "react";
import tienda from "../assets/tienda.gif";
import aviso from "../assets/aviso.gif";
import cocinando from "../assets/cocinando.gif";

const DelivaryApp = () => {
  const [loading, setLoading] = useState(false);
  const [imagen, setImagen] = useState(tienda);
  const [mensaje, setMensaje] = useState("");

  const pedidoEnProceso = () => {
    setImagen(cocinando);
    setLoading(true);

    setTimeout(() => {
      setMensaje("Podés retirar tu pedido 🍔🍟");
      setImagen(aviso);
    }, 5000); //despúes de 5 seg

    setTimeout(() => {
      setMensaje("");
      setImagen(tienda);
      setLoading(false);
    }, 10000);
  };
  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      <article style={{ width: "300px", marginBottom: "30px" }}>
        <div>
          <img style={{ width: "100%" }} src={imagen} alt="Imagen" />
        </div>
        <div>
          <h5
            style={{
              fontSize: "50px",
              margin: "5px 0px",
              fontFamily: "fantasy ",
            }}
          >
            Pedido online
          </h5>
          <button
            onClick={pedidoEnProceso}
            className="delivery__button"
            style={{
              fontSize: "20px",
              fontFamily: "fantasy",
            }}
            disabled={loading}
          >
            <p>🍔</p>
            <p>Realizar pedido</p>
          </button>
        </div>
        <footer style={{ margin: "20px, 0px", padding: "10px 5px" }}>
          <div
            style={{
              backgroundColor: "green",
              borderRadius: "10px",
            }}
          >
            <p
              style={{
                fontFamily: "fantasy",
                fontSize: "30px",
                color: "white",
              }}
            >
              {mensaje}
            </p>
          </div>
        </footer>
      </article>
    </div>
  );
};

export default DelivaryApp;

{
  /* <div class="card" style="width: 18rem">
            <img
              id="imagen"
              src="./assets/tienda.gif"
              class="card-img-top"
              alt="cocinando"
            />
            <div class="card-body">
              <h5 class="card-title fs-3">Pedido online</h5>
              <button class="btn btn-warning">
                <p class="fs-2 m-0">🍔</p>
                <p class="m-0 fw-bold">Realizar pedido</p>
              </button>
            </div>
            <div class="card-footer">
              <!-- aparezca el mensaje -->
            </div>
          </div> */
}
