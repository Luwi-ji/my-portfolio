import { featuredProjects, otherProjects } from "@/content/projects";
import { FeaturedProjectCard } from "@/components/projects/ProjectCard";
import ProjectGrid from "@/components/projects/ProjectGrid";
import { Section, SectionHeader } from "@/components/ui/primitives";

export default function Projects() {
  return (
    <Section id="projects" className="border-t border-line">
      <SectionHeader
        id="projects"
        index="02"
        command="ls ~/projects"
        title="Products I build and systems I've shipped."
        lede="Two products I founded and lead, followed by internship, team, and academic work. Each case study separates what I built from what the team built."
      />
      <div className="space-y-6">
        {featuredProjects.map((p, i) => (
          <FeaturedProjectCard key={p.slug} project={p} index={i} />
        ))}
      </div>
      <h3 className="mb-6 mt-20 font-mono text-xs uppercase tracking-wider text-fg-muted">More projects</h3>
      <ProjectGrid projects={otherProjects} />
    </Section>
  );
}
