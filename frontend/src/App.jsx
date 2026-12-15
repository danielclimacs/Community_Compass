import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home";
import Events from "./pages/Events";
import Community from "./pages/Community";
import Contributors from "./pages/Contributors";
import SavedEvents from "./pages/SavedEvents";
import Support from "./pages/Support";

function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/events" element={<Events />} />
          <Route path="/community" element={<Community />} />
          <Route path="/contributors" element={<Contributors />} />
          <Route path="/saved" element={<SavedEvents />} />
          <Route path="/support" element={<Support />} />

        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}

export default App;
