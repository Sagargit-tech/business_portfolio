import { useEffect } from "react";

import { ContactForm } from "../components/ContactForm";
import { Section } from "../components/Section";
import { setSeo } from "../utils/seo";

export function ContactPage() {
  useEffect(() => setSeo("Free Business Process Audit | Sagar Kumar Sadana", "Request a free audit for manual business processes, CRM workflows, inventory operations, or custom web application ideas.", "/contact"), []);
  return (
    <Section eyebrow="Contact" title="Let's discuss your business challenge.">
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-5 text-lg leading-8 text-slate-300">
          <p>Tell me what process is slowing your team down, and I’ll suggest a software solution.</p>
          <p className="text-slate-400">Best fit: CRM systems, inventory platforms, dashboards, booking tools, customer portals, and workflow automation.</p>
        </div>
        <ContactForm />
      </div>
    </Section>
  );
}
