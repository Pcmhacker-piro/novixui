import { createRoot } from "react-dom/client";
import "@fontsource-variable/geist/index.css";
import "./novix.css";
import Page from "./app/page";
import AccordionPage from "./app/accordion/page";

const App = window.location.pathname.replace(/\/$/, "") === "/accordion" ? AccordionPage : Page;
createRoot(document.getElementById("root")!).render(<App />);
