import { BrowserRouter, Outlet, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home";
import Events from "./pages/Events";
import Community from "./pages/Community";
import Contributors from "./pages/Contributors";
import SavedEvents from "./pages/SavedEvents";
import Support from "./pages/Support";
import AdminArea from "./pages/admin/AdminArea";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin/*" element={<AdminArea />} />
        <Route element={<MainLayout><Outlet /></MainLayout>}>
          <Route path="/" element={<Home />} />

          <Route path="/events" element={<Events />} />
          <Route path="/community" element={<Community />} />
          <Route path="/contributors" element={<Contributors />} />
          <Route path="/saved" element={<SavedEvents />} />
          <Route path="/support" element={<Support />} />
          <Route path="*" element={null} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
