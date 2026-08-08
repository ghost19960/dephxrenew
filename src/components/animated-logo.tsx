
import { cn } from "@/lib/utils";

export function AnimatedLogo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center", className)}>
      <svg viewBox="0 0 120 40" className="w-full h-full">
        <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle">
          <tspan className="depth-text">Depth</tspan>
          <tspan className="x-text" dy="-0.05em">X</tspan>
        </text>
      </svg>
    </div>
  );
}
