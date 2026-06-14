import { useEffect } from "react";

import { ProjectCard } from "../components/Cards";
import { Section } from "../components/Section";
import { useApi } from "../hooks/useApi";
import { api } from "../services/api";
import { projectsFallback } from "../utils/fallbacks";
import { setSeo } from "../utils/seo";

export function ProjectsPage() {
  const projects = useApi(api.projects, { count: projectsFallback.length, next: null, previous: null, results: projectsFallback }).data.results;
  useEffect(() => setSeo("Business Software Projects | Sagar Kumar Sadana", "Examples of CRM, inventory, appointment, coaching, real estate, and analytics software built for business operations.", "/projects"), []);
  return (
    <Section eyebrow="Projects" title="Software products shaped around real business problems.">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{projects.map((project) => <ProjectCard key={project.id} project={project} />)}</div>
    </Section>
  );
}
