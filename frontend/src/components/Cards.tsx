import { CheckCircle2 } from "lucide-react";

import type { BlogPost, Project, Testimonial } from "../types/api";

export function ServiceCard({ title, price, items }: { title: string; price: string; items: string[] }) {
  return (
    <article className="glass rounded-lg p-6">
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="mt-2 text-brand">{price}</p>
      <ul className="mt-6 grid gap-3 text-sm text-slate-300">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-2"><CheckCircle2 size={16} className="text-brand" />{item}</li>
        ))}
      </ul>
    </article>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="glass rounded-lg p-6">
      <div className="mb-5 flex items-center justify-between gap-3">
        <h3 className="text-xl font-bold">{project.title}</h3>
        <span className="rounded-md bg-white/10 px-2 py-1 text-xs uppercase text-slate-300">{project.category.replace("_", " ")}</span>
      </div>
      <p className="text-sm leading-6 text-slate-400">{project.problem}</p>
      <p className="mt-4 text-sm leading-6 text-slate-200">{project.outcome}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {project.tech_stack.map((tech) => <span key={tech} className="rounded-md border border-line px-2 py-1 text-xs text-slate-300">{tech}</span>)}
      </div>
    </article>
  );
}

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <article className="glass rounded-lg p-6">
      <p className="leading-7 text-slate-200">“{testimonial.quote}”</p>
      <div className="mt-6 border-t border-line pt-5">
        <p className="font-semibold text-white">{testimonial.client_name}</p>
        <p className="text-sm text-slate-400">{testimonial.role}, {testimonial.company}</p>
        <p className="mt-3 text-sm text-brand">{testimonial.result}</p>
      </div>
    </article>
  );
}

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="glass rounded-lg p-6">
      <p className="text-sm text-brand">{post.reading_time} min read</p>
      <h3 className="mt-3 text-xl font-bold">{post.title}</h3>
      <p className="mt-4 leading-7 text-slate-400">{post.excerpt}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {post.tags.map((tag) => <span key={tag} className="rounded-md bg-white/10 px-2 py-1 text-xs text-slate-300">{tag}</span>)}
      </div>
    </article>
  );
}

