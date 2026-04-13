import Link from 'next/link';
import { MapPin } from 'lucide-react';
import type { Project } from '@/lib/mockData';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link href={`/projects/${project.id}`}>
      <div className="group h-full rounded-lg border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
        <div className="mb-4 flex items-center gap-2">
          <span className="rounded-full bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
            {project.category}
          </span>
        </div>
        <h3 className="mb-2 text-xl font-semibold group-hover:text-primary">
          {project.title}
        </h3>
        <p className="mb-4 text-sm text-muted-foreground line-clamp-2">
          {project.description}
        </p>
        <div className="mb-4">
          <div className="mb-1 flex items-center justify-between text-sm">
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
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-1 text-muted-foreground">
            <MapPin className="h-3 w-3" />
            {project.location}
          </div>
          <div className="font-medium">${project.dripRate}/mo</div>
        </div>
      </div>
    </Link>
  );
}
