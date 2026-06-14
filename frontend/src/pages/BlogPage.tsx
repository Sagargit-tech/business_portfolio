import { useEffect } from "react";

import { BlogCard } from "../components/Cards";
import { Section } from "../components/Section";
import { useApi } from "../hooks/useApi";
import { api } from "../services/api";
import { blogsFallback } from "../utils/fallbacks";
import { setSeo } from "../utils/seo";

export function BlogPage() {
  const posts = useApi(api.blogs, { count: blogsFallback.length, next: null, previous: null, results: blogsFallback }).data.results;
  useEffect(() => setSeo("Business Automation Articles | Sagar Kumar Sadana", "Business-focused articles about automation, CRM, inventory management, custom software, web applications, and Django.", "/blog"), []);
  return (
    <Section eyebrow="Blog" title="Useful software decisions explained for business owners.">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{posts.map((post) => <BlogCard key={post.id} post={post} />)}</div>
    </Section>
  );
}
