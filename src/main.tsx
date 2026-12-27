import { createRoot } from "react-dom/client";
import App from "./App";
import { AdminToaster } from "./components/AdminToaster";
import { InstallButton } from "./components/InstallButton";
import "./styles.css";
createRoot(document.getElementById("root")!).render(
  <>
    <App />
    <InstallButton />
    <AdminToaster />
  </>,
);
