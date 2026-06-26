"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 z-50 flex min-h-11 min-w-11 items-center justify-center rounded-full bg-intel-primary text-white shadow-lg hover:bg-intel-primary-hover transition-colors"
      aria-label="Back to top"
    >
      <ArrowUp size={20} />
    </button>
  );
}
