import type { Metadata } from "next";
import projectsData from "@/src/content/projects.json";
import { breadcrumbJsonLd, buildMetadata, JsonLd } from "@/src/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { ProjectsClient } from "@/components/ProjectsClient";
import { FinalCta } from "@/components/FinalCta";

export const metadata: Metadata = buildMetadata(projectsData.seo, "/projects");

export default function ProjectsPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
  ];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ])}
      />

      <PageHero
        eyebrow={projectsData.hero.eyebrow}
        title={projectsData.hero.title}
        subtitle={projectsData.hero.subtitle}
        image={projectsData.hero.image}
        imageAlt={projectsData.hero.imageAlt}
        breadcrumbs={crumbs}
      />

      <Section variant="mesh">
        <ProjectsClient
          filters={projectsData.filters}
          projects={projectsData.projects}
        />
      </Section>

      <FinalCta {...projectsData.cta} />
    </>
  );
}
