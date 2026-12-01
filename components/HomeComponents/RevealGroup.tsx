"use client";

import {
  useEffect,
  useRef,
  type ComponentPropsWithoutRef,
} from "react";

type RevealGroupProps = ComponentPropsWithoutRef<"div">;

export default function RevealGroup({
  children,
  ...props
}: RevealGroupProps) {
  const groupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const group = groupRef.current;
    if (!group) return;

    const items = group.querySelectorAll<HTMLElement>(
      "[data-reveal-item]",
    );

    if (typeof IntersectionObserver === "undefined") {
      items.forEach((item) => {
        item.dataset.revealed = "true";
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const item = entry.target as HTMLElement;
          item.dataset.revealed = "true";
          observer.unobserve(item);
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -60px 0px",
      },
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={groupRef} {...props}>
      {children}
    </div>
  );
}
