"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button, buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Container } from "./Container";

interface NavItem {
  label: string;
  href: string;
}

export function HeaderClient({ nav }: { nav: readonly NavItem[] }) {
  const [scrolled, setScrolled] = React.useState(false);
  const [isOpen, setIsOpen] = React.useState(false);
  const pathname = usePathname();

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Check on mount
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-colors duration-200",
        scrolled ? "bg-paper/92 backdrop-blur-sm border-b border-line" : "bg-transparent border-b border-transparent"
      )}
    >
      <Container>
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="text-xl font-display font-medium tracking-tight hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sprout rounded-sm">
            PlotInNaviMumbai
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {nav.map((item) => {
                const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
                return (
                  <li key={item.href}>
                    <Link 
                      href={item.href}
                      className={cn(
                        "text-[0.9375rem] font-medium transition-colors hover:text-moss focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sprout rounded-sm relative py-1",
                        isActive ? "text-ink" : "text-muted-foreground"
                      )}
                    >
                      {item.label}
                      {isActive && (
                        <span className="absolute bottom-0 left-0 w-full h-[2px] bg-sprout rounded-full" />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Link href="/contact" className={cn(buttonVariants(), "font-medium bg-canopy text-white hover:bg-moss h-10 px-6 rounded-[8px]")}>
              Talk to us
            </Link>
          </nav>

          {/* Mobile Nav Trigger */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger render={<Button variant="ghost" size="icon" className="md:hidden text-ink hover:bg-panel rounded-[8px]" />}>
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle navigation menu</span>
            </SheetTrigger>
            <SheetContent side="right" className="w-full sm:max-w-md bg-paper flex flex-col p-0 border-l border-line">
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              <div className="p-6 border-b border-line flex items-center justify-between">
                <Link href="/" className="text-xl font-display font-medium" onClick={() => setIsOpen(false)}>
                  PlotInNaviMumbai
                </Link>
                {/* The Shadcn sheet has a built-in close button, we just rely on it */}
              </div>
              
              <div className="flex-1 overflow-y-auto px-6 py-8">
                <ul className="flex flex-col gap-5">
                  {nav.map((item) => {
                    const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
                    return (
                      <li key={item.href}>
                        <Link 
                          href={item.href}
                          onClick={() => setIsOpen(false)}
                          className={cn(
                            "text-xl font-medium block py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sprout rounded-sm",
                            isActive ? "text-canopy" : "text-ink"
                          )}
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="p-6 bg-panel border-t border-line mt-auto">
                <div className="flex flex-col gap-3">
                  <Link href="/contact" onClick={() => setIsOpen(false)} className={cn(buttonVariants(), "w-full h-12 bg-canopy hover:bg-moss text-white rounded-[8px] justify-start gap-3 text-base")}>
                    <MessageCircle className="h-5 w-5" />
                    WhatsApp us
                  </Link>
                  <Link href="/contact" onClick={() => setIsOpen(false)} className={cn(buttonVariants({ variant: "outline" }), "w-full h-12 border-line text-ink hover:bg-paper rounded-[8px] justify-start gap-3 text-base")}>
                    <Phone className="h-5 w-5" />
                    Call us
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </Container>
    </header>
  );
}
