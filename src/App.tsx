import { useEffect } from "react";
import { BrowserRouter } from "react-router-dom";

import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { HomePage } from "./pages/HomePage";

function RevealObserver() {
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
  }, []);

  return null;
}

function AppRoutes() {
  return <HomePage />;
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "") || undefined}>
      <main className="wrap">
        <SiteHeader />
        <RevealObserver />
        <AppRoutes />
        <div className="container">
          <SiteFooter />
        </div>
      </main>
    </BrowserRouter>
  );
}
