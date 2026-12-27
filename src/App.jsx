import { BrowserRouter } from "react-router-dom";
import { lazy, Suspense, useEffect } from "react";
import { Navbar, Hero, JSONLD } from "@/components";
import { Helmet, HelmetProvider } from "react-helmet-async";
import "@/performance-monitor.js";

const Works = lazy(() => import("@/components/Works.jsx"));
const About = lazy(() => import("@/components/About.jsx"));
const Experience = lazy(() => import("@/components/Experience.jsx"));
const Tech = lazy(() => import("@/components/Tech.jsx"));
const Contact = lazy(() => import("@/components/Contact.jsx"));

const LoadingFallback = () => (
  <div className="min-h-[160px] flex items-center justify-center">
    <div className="w-5 h-5 rounded-full border-2 border-white/10 border-t-gengar-soft animate-spin" />
  </div>
);

const App = () => {
  useEffect(() => {
    const gaId = import.meta.env.VITE_GA_ID;
    if (gaId) {
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
      document.head.appendChild(script);

      window.dataLayer = window.dataLayer || [];
      function gtag() {
        window.dataLayer.push(arguments);
      }
      window.gtag = gtag;
      gtag("js", new Date());
      gtag("config", gaId);
    }
  }, []);

  return (
    <HelmetProvider>
      <BrowserRouter>
        <div className="relative z-0 bg-primary min-h-screen text-white-100">
          <JSONLD />
          <Helmet>
            <title>
              Daniel Alvarez — Digital Partner &amp; Full Stack Software
              Engineer
            </title>
            <meta
              name="description"
              content="Portfolio of Daniel Alvarez, Digital Partner & Full Stack Software Engineer."
            />
          </Helmet>

          <Navbar />
          <Hero />

          <main
            className="below-fold"
            style={{ contentVisibility: "auto", containIntrinsicSize: "500px" }}
          >
            <Suspense fallback={<LoadingFallback />}>
              <Works />
            </Suspense>
            <Suspense fallback={<LoadingFallback />}>
              <About />
            </Suspense>
            <Suspense fallback={<LoadingFallback />}>
              <Experience />
            </Suspense>
            <Suspense fallback={<LoadingFallback />}>
              <Tech />
            </Suspense>
            <Suspense fallback={<LoadingFallback />}>
              <Contact />
            </Suspense>
          </main>

          <footer className="bg-primary border-t border-white/[0.08] text-secondary">
            <div className="py-8 px-6 sm:px-10 max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px]">
              <p>© {new Date().getFullYear()} Daniel Alvarez</p>
              <p>Digital Partner &amp; Full-Stack Software Engineer</p>
            </div>
          </footer>
        </div>
      </BrowserRouter>
    </HelmetProvider>
  );
};

export default App;
