import { SITE_CONFIG, getSiteUrl } from "@/lib/site";

export interface JsonLdGraph {
  "@context": "https://schema.org";
  "@graph": Array<Record<string, unknown>>;
}

export function buildProfileStructuredData(
  siteUrl: string = getSiteUrl()
): JsonLdGraph {
  const normalizedUrl = siteUrl.replace(/\/+$/, "");
  const personId = `${normalizedUrl}/#person`;
  const profilePageId = `${normalizedUrl}/#profilepage`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": profilePageId,
        url: normalizedUrl,
        name: SITE_CONFIG.defaultTitle,
        description: SITE_CONFIG.description,
        inLanguage: "en-US",
        mainEntity: {
          "@id": personId,
        },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: SITE_CONFIG.name,
        url: normalizedUrl,
        email: `mailto:${SITE_CONFIG.email}`,
        description: SITE_CONFIG.heroBio,
        homeLocation: {
          "@type": "Place",
          name: SITE_CONFIG.location,
        },
        affiliation: {
          "@type": "CollegeOrUniversity",
          name: SITE_CONFIG.university,
        },
        worksFor: SITE_CONFIG.organizations.map((org) => ({
          "@type": "Organization",
          name: org.name,
          url: org.url,
        })),
        knowsAbout: [...SITE_CONFIG.skills],
        sameAs: [
          SITE_CONFIG.socials.github,
          SITE_CONFIG.socials.linkedin,
          ...SITE_CONFIG.organizations.map((org) => org.url),
        ],
      },
    ],
  };
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
