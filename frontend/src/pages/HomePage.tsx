import { useEffect } from "react";

import { BlogCard, ProjectCard, ServiceCard, TestimonialCard } from "../components/Cards";
import { ContactForm } from "../components/ContactForm";
import { Hero } from "../components/Hero";
import { Section } from "../components/Section";
import { useApi } from "../hooks/useApi";
import { api } from "../services/api";
import { blogsFallback, projectsFallback, siteFallback, testimonialsFallback } from "../utils/fallbacks";
import { injectStructuredData, setSeo } from "../utils/seo";

export function HomePage() {
  const site = useApi(api.site, siteFallback).data;
  const projects = useApi(api.projects, { count: projectsFallback.length, next: null, previous: null, results: projectsFallback }).data.results;
  const testimonials = useApi(api.testimonials, { count: testimonialsFallback.length, next: null, previous: null, results: testimonialsFallback }).data.results;
  const blogs = useApi(api.blogs, { count: blogsFallback.length, next: null, previous: null, results: blogsFallback }).data.results;

  useEffect(() => {
    setSeo("Business Software & Web Application Developer | Sagar Kumar Sadana", "Django developer building custom business software, automation systems, CRMs, inventory platforms, dashboards, and scalable web applications.");
    injectStructuredData();
  }, []);

  return (
    <>
      <Hero />
      <Section eyebrow="Services" title="Software built around the way your business actually operates.">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">{site.services.map((service) => <ServiceCard key={service.title} {...service} />)}</div>
      </Section>
      <Section eyebrow="Featured Projects" title="Business products for operations, sales, scheduling, and reporting.">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{projects.slice(0, 6).map((project) => <ProjectCard key={project.id} project={project} />)}</div>
      </Section>
      <Section eyebrow="Why Businesses Hire Me" title="More than just websites. Systems that make work visible, repeatable, and easier to manage.">
        <div className="grid gap-3 md:grid-cols-3">{site.reasons.map((reason) => <div key={reason} className="glass rounded-lg p-5 font-semibold">{reason}</div>)}</div>
      </Section>
      <Section eyebrow="Proof" title="Realistic outcomes business owners care about.">
        <div className="grid gap-4 md:grid-cols-3">{testimonials.map((testimonial) => <TestimonialCard key={testimonial.id} testimonial={testimonial} />)}</div>
      </Section>
      <Section eyebrow="Insights" title="Practical articles for owners deciding what to automate next.">
        <div className="grid gap-4 md:grid-cols-3">{blogs.slice(0, 3).map((post) => <BlogCard key={post.id} post={post} />)}</div>
      </Section>
      <Section eyebrow="Free Business Process Audit" title="Tell me what process is slowing your team down. I’ll suggest a software solution.">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="text-lg leading-8 text-slate-300">
            <p>Use the form to describe the manual task, spreadsheet, reporting process, or customer workflow that is creating friction.</p>
            <p className="mt-5 text-slate-400">You will get a practical recommendation focused on time savings, data clarity, and implementation scope.</p>
          </div>
          <ContactForm />
        </div>
      </Section>
    </>
  );
}
