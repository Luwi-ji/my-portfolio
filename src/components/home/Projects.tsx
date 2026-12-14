import { featuredProjects, otherProjects } from "@/content/projects";
import FeaturedProject from "@/components/projects/FeaturedProject";
import ProjectIndex from "@/components/projects/ProjectIndex";
import { Section } from "@/components/ui/primitives";

export default function Projects() {
  return (
    <Section
      id="projects"
      index="03"
      label="Selected work"
      title="Products I build and systems I’ve shipped."
      lede="Two products I founded and lead, then shorter builds in AI, security, and campus systems. Each case study separates what I built from what the team built."
    >
      <div className="space-y-24 sm:space-y-28">
        {featuredProjects.map((p, i) => (
          <FeaturedProject key={p.slug} project={p} index={i} />
        ))}
        <ProjectIndex projects={otherProjects} offset={featuredProjects.length} />
      </div>
    </Section>
  );
}
