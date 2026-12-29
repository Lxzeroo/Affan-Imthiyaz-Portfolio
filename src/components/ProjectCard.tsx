import type { Project, ProjectStatus } from "../data/projects";
import Stamp from "./Stamp";

const statusColors: Record<ProjectStatus, "red" | "amber" | "ink"> = {
  Shipped: "red",
  "Open Source": "ink",
  "In Progress": "amber",
  "Client Work": "ink",
};

export function ProjectStatusBadge({
  status,
  fallback = "No public link",
}: {
  status: Project["status"];
  fallback?: string;
}) {
  return status ? (
    <Stamp text={status} color={statusColors[status]} />
  ) : (
    <span className="stamp-text text-[10px] text-[#4A4A4A]">{fallback}</span>
  );
}

export function ProjectLiveLink({ project }: { project: Project }) {
  if (!project.liveUrl) return null;

  const label = project.status === "In Progress" ? "Project site" : "Live demo";

  return (
    <a
      href={project.liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} for ${project.title}`}
      className="inline-flex items-center gap-1.5 whitespace-nowrap font-serif text-sm text-[#C41E3A] hover:underline focus-visible:underline"
    >
      {label} <span aria-hidden="true">→</span>
    </a>
  );
}

function exhibitLetter(index: number): string {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let label = "";
  for (let position = index + 1; position > 0; position = Math.floor((position - 1) / 26)) {
    label = alphabet[(position - 1) % 26] + label;
  }
  return label;
}

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const links = [
    { url: project.repoUrl, label: "View source" },
    { url: project.caseStudyUrl, label: "Read case study" },
  ].filter(({ url }) => url);
  const details = [project.period, project.role].filter(Boolean).join(" · ");

  return (
    <article className="group py-8 transition-colors hover:bg-[#EDE9DF] sm:px-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:gap-6">
        <div className="shrink-0">
          <div className="flex h-12 w-12 items-center justify-center border-2 border-[#1A1A1A] bg-[#1A1A1A] text-[#F4F1EA] font-serif text-lg font-bold">
            {exhibitLetter(index)}
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-1">
              <h3 className="headline-md text-xl sm:text-2xl">{project.title}</h3>
              <ProjectLiveLink project={project} />
            </div>
            <ProjectStatusBadge status={project.status} />
          </div>

          <p className="body-text mt-3 text-sm sm:text-base">{project.description}</p>

          {project.contributions && (
            <ul className="body-text mt-3 list-disc space-y-1 pl-5 text-sm sm:text-base">
              {project.contributions.map((contribution) => (
                <li key={contribution}>{contribution}</li>
              ))}
            </ul>
          )}

          <p className="stamp-text mt-3 text-[11px] text-[#4A4A4A] leading-relaxed">
            Tech: {project.tech}
          </p>

          {(links.length > 0 || details || !project.liveUrl) && (
            <div className="mt-4 flex flex-wrap items-center gap-4">
              {links.map(({ url, label }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-serif text-sm text-[#C41E3A] hover:underline"
                >
                  <span>{label}</span>
                  <span aria-hidden="true">→</span>
                </a>
              ))}
              {links.length === 0 && !project.liveUrl && (
                <span className="stamp-text text-[10px] text-[#4A4A4A]">
                  {project.linkNote ?? "No public link"}
                </span>
              )}
              {details && <span className="stamp-text text-[10px] text-[#8C8679]">{details}</span>}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
