import React from "react";
import ReactDOM from "react-dom/client";

// Bootstrap CSS
import "bootstrap/dist/css/bootstrap.min.css";

// Our Global CSS
import "./styles/main.css";

// Main Component
import App from "./App";

// Create Root
const root = ReactDOM.createRoot(document.getElementById("root"));

// Render Application
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);