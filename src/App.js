import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LoggerProvider } from "./context/LoggerContext";
import Home from "./pages/home";
import Redirect from "./pages/Redirect";
import Stats from "./pages/Stats";

function App() {
  return (
    <LoggerProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/:shortcode" element={<Redirect />} />
          <Route path="/stats/:shortcode" element={<Stats />} />
        </Routes>
      </BrowserRouter>
    </LoggerProvider>
  );
}

export default App;