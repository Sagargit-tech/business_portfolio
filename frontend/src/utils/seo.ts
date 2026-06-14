const siteUrl = import.meta.env.VITE_SITE_URL ?? "http://localhost:5173";

export function setSeo(title: string, description: string, path = "/") {
  document.title = title;
  const canonical = `${siteUrl.replace(/\/$/, "")}${path}`;
  const entries: Record<string, string> = {
    description,
    "og:title": title,
    "og:description": description,
    "og:type": "website",
    "og:url": canonical,
    "twitter:card": "summary_large_image",
  };
  Object.entries(entries).forEach(([name, content]) => {
    const selector = name.startsWith("og:") ? `meta[property="${name}"]` : `meta[name="${name}"]`;
    let tag = document.head.querySelector<HTMLMetaElement>(selector);
    if (!tag) {
      tag = document.createElement("meta");
      name.startsWith("og:") ? tag.setAttribute("property", name) : tag.setAttribute("name", name);
      document.head.appendChild(tag);
    }
    tag.content = content;
  });
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.rel = "canonical";
    document.head.appendChild(link);
  }
  link.href = canonical;
}

export function injectStructuredData() {
  const id = "structured-data";
  if (document.getElementById(id)) return;
  const script = document.createElement("script");
  script.id = id;
  script.type = "application/ld+json";
  script.text = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Sagar Kumar Sadana Business Software Development",
    url: siteUrl,
    areaServed: "India",
    serviceType: ["Custom Web Applications", "CRM Systems", "Inventory Systems", "Business Process Automation"],
  });
  document.head.appendChild(script);
}
