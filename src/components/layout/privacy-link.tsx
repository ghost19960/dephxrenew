import Link from "next/link";

export function PrivacyLink() {
  return (
    <div className="fixed bottom-10 right-4 z-50 hidden md:block md:bottom-4">
      <Link href="/privacy" className="text-xs text-foreground hover:text-primary transition-colors">
        Privacy Policy
      </Link>
    </div>
  );
}
