import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom";
import type { ReactNode } from "react";
import Index from "./pages/Index";
import About from "./pages/About";
import Course from "./pages/Course";
import SelfCheckPage from "./pages/SelfCheckPage";
import Speaking from "./pages/Speaking";
import WorkWithMe from "./pages/WorkWithMe";
import Impressum from "./pages/Impressum";
import Datenschutz from "./pages/Datenschutz";
import Privacy from "./pages/Privacy";
import Gulf from "./pages/Gulf";
import NotFound from "./pages/NotFound";
import ScrollToTop from "./components/ScrollToTop";
import ErrorBoundary from "./components/ErrorBoundary";

const queryClient = new QueryClient();

// Providers and routes, shared by the browser (BrowserRouter) and the build-time prerender
// (StaticRouter, src/entry-server.tsx). Routes are case sensitive: /COURSE is a 404.
export const AppShell = ({ router: Router }: { router: (p: { children: ReactNode }) => JSX.Element }) => (
  <ErrorBoundary>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <Router>
          <ScrollToTop />
          <Routes>
            {/* English (default) */}
            <Route caseSensitive path="/" element={<Index />} />
            <Route caseSensitive path="/self-check" element={<SelfCheckPage />} />
            <Route caseSensitive path="/course" element={<Course />} />
            <Route caseSensitive path="/work-with-me" element={<WorkWithMe />} />
            <Route caseSensitive path="/speaking" element={<Speaking />} />
            <Route caseSensitive path="/about" element={<About />} />
            <Route caseSensitive path="/gulf" element={<Gulf />} />
            <Route caseSensitive path="/privacy" element={<Privacy />} />
            <Route caseSensitive path="/impressum" element={<Impressum />} />
            {/* German, under /de. The Gulf page is English only. */}
            <Route caseSensitive path="/de" element={<Index />} />
            <Route caseSensitive path="/de/self-check" element={<SelfCheckPage />} />
            <Route caseSensitive path="/de/course" element={<Course />} />
            <Route caseSensitive path="/de/work-with-me" element={<WorkWithMe />} />
            <Route caseSensitive path="/de/speaking" element={<Speaking />} />
            <Route caseSensitive path="/de/about" element={<About />} />
            <Route caseSensitive path="/de/datenschutz" element={<Datenschutz />} />
            <Route caseSensitive path="/de/impressum" element={<Impressum />} />
            <Route caseSensitive path="/de/gulf" element={<Navigate to="/gulf" replace />} />
            <Route caseSensitive path="/de/privacy" element={<Navigate to="/de/datenschutz" replace />} />
            <Route caseSensitive path="/de/*" element={<NotFound />} />
            {/* Old addresses that may still be shared or indexed. */}
            <Route caseSensitive path="/datenschutz" element={<Navigate to="/de/datenschutz" replace />} />
            <Route caseSensitive path="/booking" element={<Navigate to="/work-with-me" replace />} />
            <Route caseSensitive path="/achievements" element={<Navigate to="/about" replace />} />
            <Route caseSensitive path="/frameworks" element={<Navigate to="/#path" replace />} />
            <Route caseSensitive path="*" element={<NotFound />} />
          </Routes>
        </Router>
      </TooltipProvider>
    </QueryClientProvider>
  </ErrorBoundary>
);

const Browser = ({ children }: { children: ReactNode }) => <BrowserRouter>{children}</BrowserRouter>;
const App = () => <AppShell router={Browser} />;

export default App;
