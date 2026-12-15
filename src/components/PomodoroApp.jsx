import { useEffect, useState } from "react";

const PomodoroApp = () => {
  const [segundos, setSegundos] = useState(0);
  const [activo, setActivo] = useState(false);

  useEffect(() => {
    if (!activo) return;
    const interval = setInterval(() => {
      setSegundos((segundos) => segundos + 1);
      /*
      
El hook de React `useEffect` tiene una dependencia faltante: 'segundos'. Inclúyela o elimina el array de dependencias. También puedes realizar una actualización funcional 'setSegundos(s => ...)' si solo necesitas 'segundos' dentro de la llamada a 'setSegundos'.
      */
      console.log("Segundero funcionando ✅");
    }, 1000);

    return () => {
      clearInterval(interval);
      console.log("Segundero detenido ❌");
    };
  }, [activo]);

  //se activan los segundos
  //cuando llega a 60 segundos marca 1 minuto

  return (
    <div className="pomodoro">
      <div className="pomodoro__display" role="timer">
        {/* minutos  */}
        {String(Math.floor(segundos / 60)).padStart(2, "0")}:{/* segundo  */}
        {String(segundos % 60).padStart(2, "0")}
        {/* String(5).padStart(2, "0"); // "05" */}
      </div>

      <button className="pomodoro__button" onClick={() => setActivo(!activo)}>
        {activo ? "Detener" : "Iniciar"}
      </button>
    </div>
  );
};

export default PomodoroApp;
