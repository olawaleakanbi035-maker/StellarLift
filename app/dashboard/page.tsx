import Link from 'next/link';
import { Wallet, TrendingUp, Users } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-8 text-3xl font-bold">Dashboard</h1>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-lg border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <Wallet className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Funds</p>
              <p className="text-2xl font-bold">$12,450</p>
            </div>
          </div>
        </div>

        <div className="rounded-lg border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <TrendingUp className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Active Drips</p>
              <p className="text-2xl font-bold">8</p>
            </div>
          </div>
        </div>

        <div className="rounded-lg border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Contributors</p>
              <p className="text-2xl font-bold">156</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 rounded-lg border bg-card p-6 shadow-sm">
        <h2 className="mb-4 text-xl font-semibold">Recent Activity</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b pb-4">
            <div>
              <p className="font-medium">
                New contribution to Clean Water Initiative
              </p>
              <p className="text-sm text-muted-foreground">2 hours ago</p>
            </div>
            <p className="font-medium text-green-600">+$50</p>
          </div>
          <div className="flex items-center justify-between border-b pb-4">
            <div>
              <p className="font-medium">Started drip for Education Fund</p>
              <p className="text-sm text-muted-foreground">Yesterday</p>
            </div>
            <p className="font-medium">$25/month</p>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Project milestone reached</p>
              <p className="text-sm text-muted-foreground">3 days ago</p>
            </div>
            <p className="font-medium text-primary">Healthcare Access</p>
          </div>
        </div>
      </div>
    </div>
  );
}
