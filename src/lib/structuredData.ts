import type { PortfolioContent } from "@/content/types";

/**
 * schema.org data for the home page: the site and the person it is about,
 * so search engines connect this address with the name and the profiles in
 * `sameAs`. Everything comes from content; nothing here is written by hand.
 */
export function personGraph(
  {
    profile,
    contact,
    experience,
    education,
  }: Pick<PortfolioContent, "profile" | "contact" | "experience" | "education">,
  siteUrl: string,
) {
  const home = new URL("/", siteUrl).href;
  const current = experience[0];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${home}#website`,
        url: home,
        name: profile.name,
        publisher: { "@id": `${home}#person` },
      },
      {
        "@type": "Person",
        "@id": `${home}#person`,
        name: profile.name,
        alternateName: profile.name.split(" ")[0],
        url: home,
        image: new URL(profile.photo, siteUrl).href,
        description: profile.tagline,
        ...(current && {
          jobTitle: current.role,
          worksFor: { "@type": "Organization", name: current.company },
        }),
        // "The George Washington University, USA" → the school's own name.
        alumniOf: education.map((e) => ({
          "@type": "CollegeOrUniversity",
          name: e.institution.split(",")[0],
        })),
        sameAs: contact.socials.map((s) => s.href),
      },
    ],
  };
}

/** JSON for a script tag, with `<` escaped so data can never close the tag. */
export const toJsonLd = (data: unknown) =>
  JSON.stringify(data).replace(/</g, "\\u003c");
