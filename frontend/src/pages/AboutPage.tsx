import { useEffect } from "react";

import { Section } from "../components/Section";
import { useApi } from "../hooks/useApi";
import { api } from "../services/api";
import { siteFallback } from "../utils/fallbacks";
import { setSeo } from "../utils/seo";

export function AboutPage() {
  const site = useApi(api.site, siteFallback).data;
  useEffect(() => setSeo("About Sagar Kumar Sadana | Django Business Software Developer", "Experience, technical expertise, and business outcomes for custom web application and automation projects.", "/about"), []);
  return (
    <Section eyebrow="About" title="I build software solutions that centralize data, automate repetitive work, and improve visibility.">
      <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
        <div className="space-y-5 text-lg leading-8 text-slate-300">
          <p>I specialize in building software solutions that help organizations automate repetitive tasks, centralize data, improve visibility, and streamline operations.</p>
          <p>My experience spans backend development, REST APIs, database design, automation workflows, and scalable application architecture.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {Object.entries(site.technologies).map(([group, items]) => (
            <div key={group} className="glass rounded-lg p-5">
              <h3 className="font-bold">{group}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">{items.join(" · ")}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
