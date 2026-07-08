import { lazy, Suspense, useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import { PageTransition } from "./components/PageTransition";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";

// Lazy-load das páginas — cada rota vira um bundle separado.
// Reduz o initial bundle e melhora o TTI (Time To Interactive).
const HomePage = lazy(() => import("./pages/HomePage").then((m) => ({ default: m.HomePage })));
const SolucoesPage = lazy(() => import("./pages/SolucoesPage").then((m) => ({ default: m.SolucoesPage })));
const InvestimentoPage = lazy(() => import("./pages/InvestimentoPage").then((m) => ({ default: m.InvestimentoPage })));
const ContatoPage = lazy(() => import("./pages/ContatoPage").then((m) => ({ default: m.ContatoPage })));

function RevealObserver() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [location.pathname]);

  useEffect(() => {
    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    if (prefersReduced) {
      document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -10%", threshold: 0.12 },
    );

    const observeTargets = (parent: ParentNode = document) => {
      const els = parent.querySelectorAll("[data-reveal]");
      els.forEach((el) => {
        if (!el.classList.contains("is-visible")) {
          observer.observe(el);
        }
      });
    };

    // Observe immediately available elements
    observeTargets();

    // Setup MutationObserver to watch for lazy-loaded elements (e.g. from Suspense)
    const mutationObserver = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          if (node.nodeType === Node.ELEMENT_NODE) {
            observeTargets(node as Element);
          }
        }
      }
    });

    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [location.pathname]);

  return null;
}

function AppRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <PageTransition key={location.pathname}>
        <Suspense fallback={<div className="page-loading" aria-hidden="true" />}>
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/solucoes" element={<SolucoesPage />} />
            <Route path="/investimento" element={<InvestimentoPage />} />
            <Route path="/contato" element={<ContatoPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </PageTransition>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <main className="wrap">
      <SiteHeader />
      <RevealObserver />
      <AppRoutes />
      <div className="container">
        <SiteFooter />
      </div>
    </main>
  );
}
