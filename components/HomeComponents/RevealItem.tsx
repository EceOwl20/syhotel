import type { ReactNode } from "react";

type RevealItemProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

export default function RevealItem({
  children,
  delay = 0,
  className = "",
}: RevealItemProps) {
  return (
    <div
      data-reveal-item
      data-revealed="false"
      style={{ transitionDelay: `${delay}ms` }}
      className={`translate-y-12 opacity-0 transition-all duration-900 ease-out will-change-transform data-[revealed=true]:translate-y-0 data-[revealed=true]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${className}`}
    >
      {children}
    </div>
  );
}
