import { HashRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import Success from "./pages/success";
import Admin from "./pages/admin";

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/success" element={<Success />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </HashRouter>
  );
}
