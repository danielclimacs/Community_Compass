import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home";
import Activities from "./pages/Activities";
import Community from "./pages/Community";
import Contributors from "./pages/Contributors";
import SavedActivities from "./pages/SavedActivities";
import Support from "./pages/Support";

function App() {

  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          
          <Route path="/activities" element={<Activities />} />
          <Route path="/community" element={<Community />} />
          <Route path="/contributors" element={<Contributors />} />
          <Route path="/saved" element={<SavedActivities />} />
          <Route path="/support" element={<Support />} />

        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}

export default App;
