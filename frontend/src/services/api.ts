import type { BlogPost, ContactPayload, Paginated, Project, SiteProfile, Testimonial } from "../types/api";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000/api";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...options?.headers },
    ...options,
  });
  if (!response.ok) {
    const detail = await response.json().catch(() => ({}));
    throw new Error(detail.message ?? detail.detail ?? "Request failed");
  }
  return response.json() as Promise<T>;
}

export const api = {
  site: () => request<SiteProfile>("/site/"),
  projects: () => request<Paginated<Project>>("/projects/?page_size=12"),
  blogs: () => request<Paginated<BlogPost>>("/blogs/?page_size=12"),
  testimonials: () => request<Paginated<Testimonial>>("/testimonials/"),
  contact: (payload: ContactPayload) =>
    request<{ message: string }>("/contact/", { method: "POST", body: JSON.stringify(payload) }),
};

