import Link from 'next/link';
import { Wallet } from 'lucide-react';

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold">
          <span className="text-primary">Stellar</span>Lift
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          <Link
            href="/projects"
            className="text-sm font-medium hover:text-primary"
          >
            Projects
          </Link>
          <Link
            href="/dashboard"
            className="text-sm font-medium hover:text-primary"
          >
            Dashboard
          </Link>
          <Link
            href="/profile"
            className="text-sm font-medium hover:text-primary"
          >
            Profile
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
            <Wallet className="h-4 w-4" />
            Connect Wallet
          </button>
        </div>
      </div>
    </header>
  );
}
