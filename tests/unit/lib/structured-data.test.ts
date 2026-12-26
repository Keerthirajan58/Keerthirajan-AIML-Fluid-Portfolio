import { describe, expect, it } from "vitest";
import { localContent } from "@/content";
import { personGraph, toJsonLd } from "@/lib/structuredData";

const site = "https://example.com";

describe("structured data", () => {
  it("describes the site and its person from content", () => {
    const [website, person] = personGraph(localContent, site)["@graph"];
    expect(website).toEqual({
      "@type": "WebSite",
      "@id": "https://example.com/#website",
      url: "https://example.com/",
      name: "Keerthirajan Senthilkumar",
      publisher: { "@id": "https://example.com/#person" },
    });
    expect(person).toMatchObject({
      "@type": "Person",
      "@id": "https://example.com/#person",
      name: "Keerthirajan Senthilkumar",
      alternateName: "Keerthirajan",
      url: "https://example.com/",
      image: "https://example.com/images/profile.jpg",
      description: localContent.profile.tagline,
      jobTitle: "AI Engineer",
      worksFor: { "@type": "Organization", name: "EventDone LLC" },
      alumniOf: [
        {
          "@type": "CollegeOrUniversity",
          name: "The George Washington University",
        },
        {
          "@type": "CollegeOrUniversity",
          name: "Sri Venkateswara College of Engineering",
        },
      ],
      sameAs: [
        "https://www.linkedin.com/in/keerthirajans58/",
        "https://github.com/Keerthirajan58/",
        "https://leetcode.com/u/keerthirajan58/",
      ],
    });
  });

  it("leaves out the job when there is no role", () => {
    const person = personGraph({ ...localContent, experience: [] }, site)[
      "@graph"
    ][1];
    expect(person).not.toHaveProperty("jobTitle");
    expect(person).not.toHaveProperty("worksFor");
  });

  it("can never close its script tag", () => {
    const json = toJsonLd({ text: "</script><script>alert(1)</script>" });
    expect(json).not.toContain("<");
    expect(JSON.parse(json)).toEqual({
      text: "</script><script>alert(1)</script>",
    });
  });
});
