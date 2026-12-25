import { lazy, Suspense, useEffect } from "react";
import { HelmetProvider } from "react-helmet-async";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import PublicLayout from "@/components/site/PublicLayout";
import About from "@/pages/site/About";
import CarDetail from "@/pages/site/CarDetail";
import Cars from "@/pages/site/Cars";
import Contact from "@/pages/site/Contact";
import Financing from "@/pages/site/Financing";
import Home from "@/pages/site/Home";
import NotFound from "@/pages/site/NotFound";
import Notice from "@/pages/site/Notice";

// El panel arrastra Firebase entero: solo se descarga al entrar en él.
const AdminApp = lazy(() => import("@/pages/admin/AdminApp"));
const CarPreview = lazy(() => import("@/pages/site/CarPreview"));

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    // Con llaves: en Chrome reciente `scrollTo` devuelve una promesa y React la tomaría por la limpieza.
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Suspense fallback={<p className="grid min-h-dvh place-items-center">Cargando…</p>}>
          <Routes>
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/coches" element={<Cars />} />
              <Route path="/coches/:slug" element={<CarDetail />} />
              <Route path="/financiacion" element={<Financing />} />
              <Route path="/nosotros" element={<About />} />
              <Route path="/contacto" element={<Contact />} />
              <Route path="/aviso" element={<Notice />} />
              <Route path="/servicios" element={<Navigate to="/financiacion" replace />} />
              {["/aviso-legal", "/politica-privacidad", "/politica-cookies", "/privacy"].map((path) => (
                <Route key={path} path={path} element={<Navigate to="/aviso" replace />} />
              ))}
              <Route path="*" element={<NotFound />} />
            </Route>
            <Route path="/preview/coche" element={<CarPreview />} />
            <Route path="/admin/*" element={<AdminApp />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </HelmetProvider>
  );
}
