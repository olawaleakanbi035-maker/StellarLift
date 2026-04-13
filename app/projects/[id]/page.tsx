import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ProjectCard } from '@/components/ProjectCard';
import { projects, dripCards } from '@/lib/mockData';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ProjectDetailsPage({ params }: PageProps) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  const relatedDrips = dripCards.filter((d) => d.projectId === id).slice(0, 3);

  return (
    <div className="container mx-auto px-4 py-8">
      <Link
        href="/projects"
        className="mb-6 inline-block text-sm text-muted-foreground hover:text-foreground"
      >
        ← Back to Projects
      </Link>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="rounded-lg border bg-card p-6 shadow-sm">
            <h1 className="mb-4 text-3xl font-bold">{project.title}</h1>
            <p className="mb-6 text-muted-foreground">{project.description}</p>

            <div className="mb-6">
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Progress</span>
                <span className="font-medium">
                  {Math.round((project.raised / project.goal) * 100)}%
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-secondary">
                <div
                  className="h-2 rounded-full bg-primary"
                  style={{
                    width: `${Math.min((project.raised / project.goal) * 100, 100)}%`,
                  }}
                />
              </div>
            </div>

            <div className="flex gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Raised</p>
                <p className="text-2xl font-bold">
                  ${project.raised.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Goal</p>
                <p className="text-2xl font-bold">
                  ${project.goal.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Drip Rate</p>
                <p className="text-2xl font-bold">${project.dripRate}/mo</p>
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-lg border bg-card p-6 shadow-sm">
            <h2 className="mb-4 text-xl font-semibold">About this project</h2>
            <p className="text-muted-foreground">{project.fullDescription}</p>
          </div>
        </div>

        <div>
          <div className="rounded-lg border bg-card p-6 shadow-sm">
            <h2 className="mb-4 text-xl font-semibold">Support this project</h2>
            <p className="mb-4 text-sm text-muted-foreground">
              Start a streaming payment to provide consistent support.
            </p>
            <button className="w-full rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground hover:bg-primary/90">
              Start Drip
            </button>
          </div>

          {relatedDrips.length > 0 && (
            <div className="mt-6 rounded-lg border bg-card p-6 shadow-sm">
              <h2 className="mb-4 text-xl font-semibold">Active Drips</h2>
              <div className="space-y-4">
                {relatedDrips.map((drip) => (
                  <div key={drip.id} className="border-b pb-4 last:border-0">
                    <p className="font-medium">{drip.recipientName}</p>
                    <p className="text-sm text-muted-foreground">
                      {drip.amount}/month
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
