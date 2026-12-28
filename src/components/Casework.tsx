import { projects } from "../data/projects";
import AnimatedSection from "./AnimatedSection";
import ProjectCard, { ProjectStatusBadge } from "./ProjectCard";
import Stamp from "./Stamp";

const featuredProjects = projects.filter(({ placement }) => placement === "featured");
const moreProjects = projects.filter(({ placement }) => placement === "more");

export default function Casework() {
  return (
    <section id="casework" className="bg-[#F4F1EA]">
      <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
        <hr className="hairline-thick" />

        <AnimatedSection className="mt-10">
          <div className="flex items-center gap-4">
            <Stamp text="The Casework" />
          </div>
          <p className="body-text mt-4 max-w-xl text-sm sm:text-base">
            Collaborative builds, AI applications, and security projects.
          </p>
        </AnimatedSection>

        <div className="mt-12 grid gap-0 divide-y divide-dashed divide-[#D4CFC4]">
          {featuredProjects.map((project, index) => (
            <AnimatedSection key={project.title} delay={index * 0.05}>
              <ProjectCard project={project} index={index} />
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className="mt-8 border-t border-dashed border-[#D4CFC4] pt-8 sm:px-4">
          <h3 className="headline-md text-xl sm:text-2xl">More builds</h3>
          <ul className="mt-4 divide-y divide-dashed divide-[#D4CFC4]">
            {moreProjects.map((project) => (
              <li key={project.title} className="flex flex-wrap items-start justify-between gap-3 py-4">
                <div className="max-w-xl">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h4 className="headline-md text-lg">
                      {project.repoUrl || project.liveUrl ? (
                        <a
                          href={project.repoUrl || project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline focus-visible:underline"
                        >
                          {project.title}
                        </a>
                      ) : (
                        project.title
                      )}
                    </h4>
                    {project.repoUrl && project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Live demo for ${project.title}`}
                        className="font-serif text-sm text-[#C41E3A] hover:underline focus-visible:underline"
                      >
                        Live demo <span aria-hidden="true">→</span>
                      </a>
                    )}
                  </div>
                  <p className="body-text mt-1 text-sm">{project.summary ?? project.description}</p>
                </div>
                <ProjectStatusBadge status={project.status} fallback={project.linkNote} />
              </li>
            ))}
          </ul>
        </AnimatedSection>

        <hr className="hairline mt-8" />
      </div>
    </section>
  );
}
