import { Clock, Pause, Play } from 'lucide-react';
import type { DripCard } from '@/lib/mockData';

interface DripCardProps {
  drip: DripCard;
}

export function DripCard({ drip }: DripCardProps) {
  return (
    <div className="rounded-lg border bg-card p-4 shadow-sm">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm font-medium">{drip.recipientName}</span>
        <span
          className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${
            drip.status === 'active'
              ? 'bg-green-100 text-green-700'
              : 'bg-yellow-100 text-yellow-700'
          }`}
        >
          {drip.status === 'active' ? (
            <Play className="h-3 w-3" />
          ) : (
            <Pause className="h-3 w-3" />
          )}
          {drip.status}
        </span>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <Clock className="h-3 w-3" />
          {drip.frequency}
        </div>
        <span className="font-semibold">${drip.amount}</span>
      </div>
    </div>
  );
}
