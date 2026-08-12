"use client";

import * as React from "react";
import { MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export function WhatsAppFloat() {
  const [isVisible, setIsVisible] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      // Show when scrolled > 25% of the page
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollDepth = window.scrollY / scrollHeight;
      setIsVisible(scrollDepth > 0.25);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Check initial state
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <a
      href="/contact" // We route to /contact until the WhatsApp utility deep-link is ready
      className={cn(
        "hidden md:flex fixed bottom-8 right-8 z-40 w-14 h-14 bg-canopy text-white rounded-full items-center justify-center shadow-[var(--shadow-float)] transition-all duration-300 hover:scale-105 hover:bg-moss focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sprout focus-visible:ring-offset-2",
        isVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0 pointer-events-none"
      )}
      aria-label="Talk to us on WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
    </a>
  );
}
