import Button from "@/components/Button";
import Container from "@/components/Container";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { featuredProjects } from "@/content/projects";
import { selectedWork } from "@/content/site";

/** contained=false drops the Container and uses tighter spacing (dashboard column) */
export default function SelectedWork({ contained = true }: { contained?: boolean }) {
  const Wrap = contained ? Container : "div";
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className={`scroll-mt-20 ${contained ? "py-16 md:py-24" : "py-10 md:py-14 lg:scroll-mt-6"}`}
    >
      <Wrap>
        <Reveal>
          <SectionHeading eyebrow={selectedWork.eyebrow} title={selectedWork.title} id="work-title" />
        </Reveal>

        <ul className="grid gap-6 md:grid-cols-2">
          {featuredProjects.map((project, i) => {
            const large = i === 0;
            return (
              <li key={project.slug} className={large ? "md:col-span-2" : undefined}>
                <Reveal delay={large ? 0 : (i - 1) * 0.1} className="h-full">
                  <ProjectCard
                    project={project}
                    large={large}
                    sizes={large ? "(min-width: 1200px) 1140px, 100vw" : "(min-width: 768px) 50vw, 100vw"}
                  />
                </Reveal>
              </li>
            );
          })}
        </ul>

        <div className="mt-10">
          <Button href={selectedWork.viewAll.href} variant="secondary" arrow>
            {selectedWork.viewAll.label}
          </Button>
        </div>
      </Wrap>
    </section>
  );
}
