import { useEffect } from "react";

import { ServiceCard } from "../components/Cards";
import { Section } from "../components/Section";
import { useApi } from "../hooks/useApi";
import { api } from "../services/api";
import { siteFallback } from "../utils/fallbacks";
import { setSeo } from "../utils/seo";

export function ServicesPage() {
  const site = useApi(api.site, siteFallback).data;
  useEffect(() => setSeo("Business Software Services | Sagar Kumar Sadana", "Custom web applications, automation systems, customer portals, and lead-generation websites for growing businesses.", "/services"), []);
  return (
    <Section eyebrow="Services" title="Custom systems for teams that have outgrown manual work.">
      <div className="grid gap-4 md:grid-cols-2">{site.services.map((service) => <ServiceCard key={service.title} {...service} />)}</div>
    </Section>
  );
}
