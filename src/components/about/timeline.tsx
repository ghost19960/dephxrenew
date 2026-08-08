
"use client";

import { type TimelineEvent } from "@/lib/data";
import { cn } from "@/lib/utils";
import React, { useEffect, useRef, useState } from "react";
import { Calendar, Sparkles } from "lucide-react";

const useOnScreen = (ref: React.RefObject<HTMLElement | null>) => {
  const [isIntersecting, setIntersecting] = useState(false);

  useEffect(() => {
    const currentRef = ref.current;
    const observer = new IntersectionObserver(
      ([entry]) => setIntersecting(entry.isIntersecting),
      { threshold: 0.3 }
    );
    if (currentRef) {
      observer.observe(currentRef);
    }
    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [ref]);

  return isIntersecting;
};

const TimelineItem = ({
  event,
  index,
  isLeft,
}: {
  event: TimelineEvent;
  index: number;
  isLeft: boolean;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useOnScreen(ref);

  return (
    <div className="relative my-8 md:my-12">
      <div className="md:grid md:grid-cols-2 md:gap-16 items-center">
        {/* Content Card */}
        <div
          ref={ref}
          className={cn(
            "w-full transition-all duration-700 ease-out",
            isLeft ? "md:col-start-1 md:text-right" : "md:col-start-2 md:text-left",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          <div className="p-6 md:p-8 rounded-3xl bg-card/80 border border-border/80 backdrop-blur-md hover:border-primary/40 transition-all shadow-xl group hover:-translate-y-1">
            <div className={cn("flex items-center gap-2 mb-3", isLeft ? "md:justify-end" : "justify-start")}>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-mono font-semibold">
                <Calendar className="w-3.5 h-3.5" />
                {event.year}
              </span>
              <span className="text-xs font-mono text-foreground uppercase tracking-widest">
                Milestone 0{index + 1}
              </span>
            </div>

            <h3 className="text-xl md:text-2xl font-bold tracking-tight mb-3 text-foreground group-hover:text-primary transition-colors">
              {event.title}
            </h3>

            <p className="text-foreground font-light text-sm md:text-base leading-relaxed">
              {event.description}
            </p>
          </div>
        </div>

        {/* Central Node Marker */}
        <div
          className={cn(
            "z-20 absolute left-0 md:left-1/2 top-8 md:top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center transition-all duration-700",
            isVisible ? "scale-100 opacity-100" : "scale-0 opacity-0"
          )}
        >
          <div className="relative flex items-center justify-center">
            <div className="w-10 h-10 rounded-full bg-background border-2 border-primary shadow-lg shadow-primary/30 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-primary animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export function Timeline({ events }: { events: TimelineEvent[] }) {
  return (
    <div className="relative pl-6 md:pl-0 max-w-5xl mx-auto">
      {/* Central Connecting Vertical Line */}
      <div className="absolute left-0 md:left-1/2 top-4 bottom-4 w-0.5 md:-translate-x-1/2 bg-gradient-to-b from-primary/20 via-primary to-primary/20"></div>

      <div className="space-y-4">
        {events.map((event, index) => (
          <TimelineItem
            key={event.id || index}
            event={event}
            index={index}
            isLeft={index % 2 === 0}
          />
        ))}
      </div>
    </div>
  );
}

