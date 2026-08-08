import { cn } from "@/lib/utils";

export default function PageWrapper({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <main className={cn("animate-page-in pt-32 pb-32", className)}>
      <div className="container mx-auto px-4">
        {children}
      </div>
    </main>
  );
}
