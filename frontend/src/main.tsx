import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import "./index.css";

import { NGOProvider } from "./context/NGOContext";


<NGOProvider>
  <BrowserRouter>
    <App />
  </BrowserRouter>
</NGOProvider>

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <NGOProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </NGOProvider>
  </React.StrictMode>
);