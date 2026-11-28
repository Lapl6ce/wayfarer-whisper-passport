import type { ReactNode } from "react";

// HTML inside the SVG preserves word wrapping in a fixed sign area at every scale.
export function SignLabel({ x, y, width, height, className, children }: {
  x: number;
  y: number;
  width: number;
  height: number;
  className: string;
  children: ReactNode;
}) {
  return (
    <foreignObject x={x} y={y} width={width} height={height} data-scene-sign>
      <div className={`flex h-full w-full items-center justify-center text-center leading-tight ${className}`}>
        <span className="min-w-0 max-w-full [overflow-wrap:anywhere]">{children}</span>
      </div>
    </foreignObject>
  );
}