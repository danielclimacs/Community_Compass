import { useEffect } from "react";
import { BrowserRouter, Navigate, Outlet, Routes, Route, useLocation, useParams } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home";
import Activities from "./pages/Activities";
import ActivityDetails from "./pages/ActivityDetails";
import Community from "./pages/Community";
import Contributors from "./pages/Contributors";
import SavedActivities from "./pages/SavedActivities";
import Support from "./pages/Support";
import AuthPage from "./pages/auth/AuthPage";
import RequireAuth from "./auth/RequireAuth";
import AdminArea from "./pages/admin/AdminArea";
import OrganiserArea from "./pages/organiser/OrganiserArea";

function DocumentTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (/^\/activities\/[^/]+\/?$/.test(pathname)) {
      document.title = "Activity - Community Compass";
      return;
    }

    let title = {
      "/": "Home",
      "/activities": "Activities",
      "/community": "Community",
      "/contributors": "Contributors",
      "/saved": "Saved Activities",
      "/support": "Support",
      "/admin": "Admin",
      "/admin/approved": "Approved Activities",
      "/organiser": "Organiser Dashboard",
      "/organiser/create": "Create Activity",
    }[pathname];

    if (pathname.startsWith("/admin/review/")) {
      title = "Review Activity";
    } else if (pathname.startsWith("/organiser/edit/")) {
      title = "Edit Activity";
    }

    document.title = title
      ? `${title} | Community Compass`
      : "Community Compass";
  }, [pathname]);

  return null;
}

function LegacyActivityRoute() {
  const { activityId } = useParams();
  const { search, hash } = useLocation();
  return <Navigate replace to={{
    pathname: activityId ? "/activities/" + encodeURIComponent(activityId) : "/activities",
    search,
    hash,
  }} />;
}

function App() {

  return (
    <BrowserRouter>
      <DocumentTitle />
      <Routes>
        <Route path="/admin/*" element={<RequireAuth role="admin"><AdminArea /></RequireAuth>} />
        <Route path="/organiser/*" element={<RequireAuth role="organiser"><OrganiserArea /></RequireAuth>} />
        <Route path="/events/:activityId?" element={<LegacyActivityRoute />} />
        <Route element={<MainLayout><Outlet /></MainLayout>}>
          <Route path="/" element={<Home />} />

          <Route path="/activities" element={<Activities />} />
          <Route path="/activities/:activityId" element={<ActivityDetails />} />
          <Route path="/community" element={<Community />} />
          <Route path="/contributors" element={<Contributors />} />
          <Route path="/saved" element={<RequireAuth><SavedActivities /></RequireAuth>} />
          <Route path="/support" element={<Support />} />
          <Route path="/login" element={<AuthPage key="login" />} />
          <Route path="/register" element={<AuthPage key="register" register />} />
          <Route path="*" element={null} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
