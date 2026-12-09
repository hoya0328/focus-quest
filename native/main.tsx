import { createRoot } from "react-dom/client";
import "../app/globals.css";
import "../app/adventure-motion-v2.css";
import "../app/focus-quest-2026.css";
import Home from "../app/page";
import { PUBLIC_SERVICE_URL } from "../lib/service-config";

// Pages such as /privacy are not bundled; open them on the website.
document.addEventListener("click", (event) => {
  const link = (event.target as Element | null)?.closest?.("a[href^='/']");
  if (link) link.setAttribute("href", PUBLIC_SERVICE_URL + link.getAttribute("href"));
}, true);

createRoot(document.getElementById("root")!).render(<Home />);
