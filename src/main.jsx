import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import DealerGuide from "./DealerGuide";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <DealerGuide />
  </StrictMode>
);
