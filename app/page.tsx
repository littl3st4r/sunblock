import HomeSection from "@/components/section/home-section";
import AboutSection from "@/components/section/about-section";
import ProjectsSection from "@/components/section/projects-section";
import ServiceSection from "@/components/section/service-section";
import ContactSection from "@/components/section/contact-section";
import { SITE, TOOLS } from "@/lib/content";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE.url}/#person`,
      name: SITE.name,
      url: SITE.url,
      image: `${SITE.url}/skin.webp`,
      jobTitle: SITE.role,
      description: SITE.description,
      email: `mailto:${SITE.email}`,
      address: {
        "@type": "PostalAddress",
        addressCountry: SITE.country,
      },
      sameAs: [SITE.github],
      knowsAbout: TOOLS.map((tool) => tool.name),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      description: SITE.description,
      inLanguage: "en",
      publisher: { "@id": `${SITE.url}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE.url}/#profile`,
      url: SITE.url,
      name: SITE.title,
      isPartOf: { "@id": `${SITE.url}/#website` },
      mainEntity: { "@id": `${SITE.url}/#person` },
      inLanguage: "en",
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <main id="main">
        <HomeSection />
        <AboutSection />
        <ProjectsSection />
        <ServiceSection />
        <ContactSection />
      </main>
    </>
  );
}
