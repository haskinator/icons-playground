import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./index.css"
import App from "./App.tsx"
import { IconContext, Heart, ArrowRight } from "my-icons"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <IconContext.Provider value={{ size: 24, weight: "regular", color: "currentColor" }}>
      <App />
    </IconContext.Provider>
  </StrictMode>
)
