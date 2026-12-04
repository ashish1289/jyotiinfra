"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

/**
 * Brand mark pinned to the top-left of every page.
 * Large over the hero while the page is at the top; shrinks into the header bar once scrolled.
 */
export function StickyLogo() {
  const pathname = usePathname() ?? "/";
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div
      className={cn(
        "fixed left-0 right-0 z-[60] pointer-events-none transition-all duration-500 ease-out",
        isScrolled ? "top-3" : "top-6"
      )}
    >
      <div className="container mx-auto px-6 md:px-12">
        <Link
          href="/"
          onClick={handleClick}
          aria-label="Jyoti Infrastructure – Home"
          className="pointer-events-auto inline-block"
        >
          <Image
            src="/logo.svg"
            alt="Jyoti Infrastructure Logo"
            width={100}
            height={180}
            priority
            className={cn(
              "w-auto drop-shadow-[0_4px_14px_rgba(0,155,224,0.35)] transition-all duration-500 ease-out",
              isScrolled ? "h-11 md:h-12" : "h-28 md:h-36 lg:h-44"
            )}
          />
        </Link>
      </div>
    </div>
  );
}
