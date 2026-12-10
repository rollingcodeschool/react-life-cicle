import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

//setTimeout

// setTimeout(() => {
//   //acciones
//   console.log("pasaron 5 seg.");
//   alert("Hey no te vayas!!");
// }, 5000); //sucede despues del tiempo previsto

// //setInterval
// //sucede cada tiempo previsto
// let count = 0;
// const intervalo = setInterval(() => {
//   count++;
//   console.log(count);
// }, 1000);

// clearInterval(intervalo)
