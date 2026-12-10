import { useState, useEffect } from "react";

const BitacoraApp = () => {
  const [texto, setTexto] = useState("");

  useEffect(() => {
    const cargarTexto = () => {
      //verificar si hay algo en localStorage con la clave bitacora

      const store = JSON.parse(localStorage.getItem("bitacora")) || "";
      setTexto(store);
    };

    cargarTexto();
  }, []);

  useEffect(() => {
    const guardarActualizacion = () => {
      localStorage.setItem("bitacora", JSON.stringify(texto));
    };

    if (texto) guardarActualizacion();
  }, [texto]);

  const handleChange = (event) => {
    setTexto(event.target.value);
    // console.log(event.target.value);
  };
  return (
    <section>
      <h1>Bitácora de momentos</h1>
      <textarea
        value={texto}
        onChange={handleChange}
        name="bio"
        id="bio"
        style={{
          borderRadius: "10px",
          padding: "5px 10px",
          width: "500px",
          minHeight: "300px",
          fontFamily: "monospace",
          fontSize: "20px",
        }}
      ></textarea>
    </section>
  );
};

export default BitacoraApp;
