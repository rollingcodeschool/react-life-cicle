import { useState, useEffect } from "react";

const BitacoraApp = () => {
  const [texto, setTexto] = useState("");

  useEffect(() => {
    const cargarTexto = () => {
      const store = JSON.parse(localStorage.getItem("bitacora")) || "";

      setTexto(store);
    };
    cargarTexto();
  }, []);

  useEffect(() => {
    const guardarActualizaciones = () => {
      localStorage.setItem("bitacora", JSON.stringify(texto));
    };

    if (texto) guardarActualizaciones();
  }, [texto]);
  return (
    <section>
      <h1>Bitácora de momentos</h1>
      <textarea
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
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
