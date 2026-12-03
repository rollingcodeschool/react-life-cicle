const PomodoroApp = () => {
  //se activan los segundos
  //cuando llega a 60 segundos marca 1 minuto

  return (
    <div className="pomodoro">
      <div className="pomodoro__display" role="timer"></div>

      <button className="pomodoro__button"></button>
    </div>
  );
};

export default PomodoroApp;
