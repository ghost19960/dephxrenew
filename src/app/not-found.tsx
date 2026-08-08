import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] text-center px-4">
      <h2 className="text-3xl font-bold tracking-tight mb-4 text-foreground">Page Not Found</h2>
      <p className="text-muted-foreground mb-8">Could not find the requested resource.</p>
      <Link 
        href="/" 
        className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
      >
        Return Home
      </Link>
    </div>
  );
}
