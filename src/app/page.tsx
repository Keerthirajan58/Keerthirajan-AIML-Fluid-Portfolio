import { homeSections } from "@/content/site";
import { sectionComponents } from "@/components/sections";
import { StructuredData } from "@/components/ui/StructuredData";
import { loadContent } from "@/lib/content/load";
import { getSiteUrl } from "@/lib/site";
import { personGraph } from "@/lib/structuredData";

export default async function Home() {
  const content = await loadContent();
  // Every section sits directly on the living background (see Atmosphere).
  return (
    <>
      <StructuredData data={personGraph(content, getSiteUrl())} />
      {homeSections.map(({ id }) => {
        const Section = sectionComponents[id];
        return <Section key={id} content={content} />;
      })}
    </>
  );
}
