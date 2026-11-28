import type { ReactNode } from "react";

export function OrbitFrame({
  children,
  className = "",
  animated = true,
}: {
  children: ReactNode;
  className?: string;
  animated?: boolean;
}) {
  return (
    <div className={`relative ${animated ? "orbit-animated" : ""} ${className}`}>
      <span className="orbit orbit-a" aria-hidden="true" />
      <span className="orbit orbit-b" aria-hidden="true" />
      <div className="relative">{children}</div>
    </div>
  );
}
