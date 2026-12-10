import BitacoraApp from "./components/BitacoraApp";
import DeliveryApp from "./components/DeliveryApp";

const App = () => {
  return (
    <div className="container">
      <BitacoraApp />
      <div style={{ margin: "20px 0px" }}>
        <button className="pomodoro__button">Mostrar | Cerrar</button>
      </div>

      <DeliveryApp />
    </div>
  );
};

export default App;
