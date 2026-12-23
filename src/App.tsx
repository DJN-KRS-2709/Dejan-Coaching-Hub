import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Course from "./pages/Course";
import Individuals from "./pages/Individuals";
import SelfCheckPage from "./pages/SelfCheckPage";
import Speaking from "./pages/Speaking";
import WorkWithMeRedirect from "./components/WorkWithMeRedirect";
import Impressum from "./pages/Impressum";
import Datenschutz from "./pages/Datenschutz";
import NotFound from "./pages/NotFound";
import ScrollToTop from "./components/ScrollToTop";
import Canonical from "./components/Canonical";
import ErrorBoundary from "./components/ErrorBoundary";
import CookieConsent from "./components/CookieConsent";

const queryClient = new QueryClient();

const App = () => (
  <ErrorBoundary>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <Canonical />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/self-check" element={<SelfCheckPage />} />
            <Route path="/individuals" element={<Individuals />} />
            <Route path="/course" element={<Course />} />
            <Route path="/work-with-me" element={<WorkWithMeRedirect />} />
            <Route path="/speaking" element={<Speaking />} />
            <Route path="/about" element={<About />} />
            <Route path="/impressum" element={<Impressum />} />
            <Route path="/datenschutz" element={<Datenschutz />} />
            <Route path="/booking" element={<Navigate to="/work-with-me" replace />} />
            <Route path="/achievements" element={<Navigate to="/about" replace />} />
            <Route path="/frameworks" element={<Navigate to="/#path" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <CookieConsent />
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </ErrorBoundary>
);

export default App;