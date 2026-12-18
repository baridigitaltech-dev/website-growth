"use client";

import { useEffect, useState } from "react";
import { BookLink } from "@/components/analytics/TrackedActions";

export function StickyMobileCta({ funnel }: { funnel: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("overview");
    const onScroll = () => {
      if (!hero) {
        setVisible(window.scrollY > 520);
        return;
      }
      setVisible(hero.getBoundingClientRect().bottom < 64);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/95 p-3 shadow-[0_-10px_30px_rgba(15,23,42,0.06)] backdrop-blur transition duration-300 motion-reduce:transition-none md:hidden ${
        visible ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
      inert={visible ? undefined : true}
    >
      <BookLink funnel={funnel} location="sticky-mobile" className="w-full">
        Book a Strategy Call
      </BookLink>
    </div>
  );
}
