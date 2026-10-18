import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { GuestProvider, useGuest } from "@/contexts/GuestContext";
import WeddingNav from "@/components/wedding/WeddingNav";
import HomePage from "./pages/HomePage";
import ReceptionSeatingPage from "./pages/ReceptionSeatingPage";
import EventsPage from "./pages/EventsPage";
import TravelPage from "./pages/TravelPage";
import RegistryPage from "./pages/RegistryPage";
import RSVPPage from "./pages/RSVPPage";
import FAQPage from "./pages/FAQPage";
import GalleryPage from "./pages/GalleryPage";

import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useGuest();
  if (!isAuthenticated) return <Navigate to="/" replace />;
  return <>{children}</>;
};

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

const WeddingRoutes = () => {
  const { pathname } = useLocation();
  return (
  <>
    <ScrollToTop />
    {!pathname.startsWith('/reception-seating') && <WeddingNav />}
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/reception-seating/:accessKey" element={<ReceptionSeatingPage />} />
      <Route path="/events" element={<ProtectedRoute><EventsPage /></ProtectedRoute>} />
      <Route path="/travel" element={<ProtectedRoute><TravelPage /></ProtectedRoute>} />
      <Route path="/registry" element={<ProtectedRoute><RegistryPage /></ProtectedRoute>} />
      <Route path="/rsvp" element={<ProtectedRoute><RSVPPage /></ProtectedRoute>} />
      <Route path="/faq" element={<ProtectedRoute><FAQPage /></ProtectedRoute>} />
      <Route path="/moments" element={<ProtectedRoute><GalleryPage /></ProtectedRoute>} />
      
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <GuestProvider>
        <BrowserRouter>
          <WeddingRoutes />
        </BrowserRouter>
      </GuestProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
