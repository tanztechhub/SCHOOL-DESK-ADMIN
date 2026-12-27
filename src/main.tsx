import { createRoot } from "react-dom/client";
import App from "./App";
import { AdminToaster } from "./components/AdminToaster";
import "./styles.css";
createRoot(document.getElementById("root")!).render(
  <>
    <App />
    <AdminToaster />
  </>,
);
