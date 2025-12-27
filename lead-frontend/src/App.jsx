import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import SubmitLead from "./pages/SubmitLead";
import Allocate from "./pages/Allocate";
import Dashboard from "./pages/Dashboard";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/submit" element={<SubmitLead />} />
        <Route path="/allocate" element={<Allocate />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}
