import { useState } from "react";
import aviso from "../assets/aviso.gif";
import cocinando from "../assets/cocinando.gif";
import tienda from "../assets/tienda.gif";

const DeliveryApp = () => {
  const [imagen, setImagen] = useState(tienda);
  const [loading, setLoading] = useState(false);
  const [showMessage, setShowMessage] = useState(false);

  const procesarPedido = () => {
    setLoading(true);
    setImagen(cocinando);

    setTimeout(() => {
      setImagen(aviso);
      setShowMessage(true);
    }, 5000);

    setTimeout(() => {
      setImagen(tienda);
      setLoading(false);
      setShowMessage(false);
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
            onClick={procesarPedido}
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
          {showMessage && (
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
                Retirá tu comida!😋
              </p>
            </div>
          )}
        </footer>
      </article>
    </div>
  );
};

export default DeliveryApp;
