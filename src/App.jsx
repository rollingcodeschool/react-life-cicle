import { useState } from "react";
import BitacoraApp from "./components/BitacoraApp";
import DeliveryApp from "./components/DeliveryApp";
import PomodoroApp from "./components/PomodoroApp";

const App = () => {
  const [show, setShow] = useState(false);
  return (
    <div className="container">
      <BitacoraApp />
      <div style={{ margin: "20px 0px" }}>
        <button className="pomodoro__button" onClick={() => setShow(!show)}>
          Mostrar | Cerrar
        </button>
        {show && <PomodoroApp />}
      </div>

      <DeliveryApp />
    </div>
  );
};

export default App;
