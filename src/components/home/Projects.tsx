import { featuredProjects, otherProjects } from "@/content/projects";
import FeaturedProject from "@/components/projects/FeaturedProject";
import ProjectIndex from "@/components/projects/ProjectIndex";
import { Section } from "@/components/ui/primitives";

export default function Projects() {
  return (
    <Section
      id="projects"
      index="02"
      label="Selected work"
      title="Products I build and systems I’ve shipped."
      lede="Two products I founded and lead, followed by internship, team, and academic work. Each case study separates what I built from what the team built."
    >
      <div className="space-y-32 sm:space-y-40">
        {featuredProjects.map((p, i) => (
          <FeaturedProject key={p.slug} project={p} index={i} />
        ))}
        <ProjectIndex projects={otherProjects} offset={featuredProjects.length} />
      </div>
    </Section>
  );
}
