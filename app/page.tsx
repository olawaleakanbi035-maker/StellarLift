import Link from 'next/link';
import { ArrowRight, Heart, Users, Globe } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              <span className="text-primary">Stellar</span>Lift
            </h1>
            <p className="mb-10 text-xl text-muted-foreground sm:text-2xl">
              Transparent humanitarian funding powered by Stellar&apos;s
              streaming payments. Support individuals and communities in need
              with real-time, traceable drips.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link
                href="/projects"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-8 py-4 text-lg font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
              >
                Explore Projects
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-input bg-background px-8 py-4 text-lg font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                Start a Project
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="flex flex-col items-center text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <Heart className="h-8 w-8 text-primary" />
            </div>
            <h3 className="mb-2 text-xl font-semibold">Transparent Giving</h3>
            <p className="text-muted-foreground">
              Every contribution is traceable on the Stellar blockchain. Know
              exactly where your funds go.
            </p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <Users className="h-8 w-8 text-primary" />
            </div>
            <h3 className="mb-2 text-xl font-semibold">Community Driven</h3>
            <p className="text-muted-foreground">
              Support verified projects and causes. Join a global community of
              changemakers.
            </p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <Globe className="h-8 w-8 text-primary" />
            </div>
            <h3 className="mb-2 text-xl font-semibold">Global Impact</h3>
            <p className="text-muted-foreground">
              Send help anywhere in the world instantly with minimal fees using
              Stellar.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
