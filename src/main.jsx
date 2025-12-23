import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { library } from "@fortawesome/fontawesome-svg-core";
import { fas } from "@fortawesome/free-solid-svg-icons";
import { far } from "@fortawesome/free-regular-svg-icons";
import { fab } from "@fortawesome/free-brands-svg-icons";
import { CommonDataProvider } from "./components/Sample";
import App from "./App.jsx";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./styles/custom-bootstrap.scss";
import "./index.css";
library.add(fas, far, fab);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <CommonDataProvider>
        <App />
      </CommonDataProvider>
    </BrowserRouter>
  </StrictMode>
);
