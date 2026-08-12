"use client";

import * as React from "react";
import { MessageCircle, Phone } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function StickyContactBar() {
  const [isHidden, setIsHidden] = React.useState(false);

  React.useEffect(() => {
    // Hide bar when virtual keyboard might be open (inputs focused)
    const handleFocus = (e: FocusEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT"
      ) {
        setIsHidden(true);
      }
    };
    
    const handleBlur = () => {
      setIsHidden(false);
    };

    window.addEventListener("focusin", handleFocus);
    window.addEventListener("focusout", handleBlur);

    return () => {
      window.removeEventListener("focusin", handleFocus);
      window.removeEventListener("focusout", handleBlur);
    };
  }, []);

  if (isHidden) return null;

  return (
    <div 
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-paper border-t border-line shadow-[var(--shadow-float)] transition-transform duration-300 transform"
      style={{ paddingBottom: "max(env(safe-area-inset-bottom), 16px)" }}
    >
      <div className="grid grid-cols-2 gap-3 px-4 pt-4">
        <a href="/contact" className={cn(buttonVariants(), "h-12 bg-canopy hover:bg-moss text-white rounded-[8px] flex items-center justify-center gap-2")}>
          <MessageCircle className="h-5 w-5" />
          <span className="font-medium text-[0.9375rem]">WhatsApp</span>
        </a>
        <a href="/contact" className={cn(buttonVariants({ variant: "outline" }), "h-12 border-line text-ink hover:bg-panel rounded-[8px] flex items-center justify-center gap-2")}>
          <Phone className="h-5 w-5" />
          <span className="font-medium text-[0.9375rem]">Call</span>
        </a>
      </div>
    </div>
  );
}
