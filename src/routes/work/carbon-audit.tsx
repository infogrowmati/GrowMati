import type { Metadata } from "next";
import { WorkDetail } from "@/components/PageParts";
import image from "@/assets/pages/carbon.jpg";
import { pageMetadata } from "@/lib/site";

// Force the page to render dynamically on every single request 
// This makes integration with scroll animations, path shifts, or Lenis initialization seamless.
export const metadata: Metadata = pageMetadata("Carbon Audit Readiness", "Know your orchard carbon baseline before you chase credits. Understand what is known, missing, and ready to verify.", "/work/carbon-audit", image.src);

export default function CarbonAuditPage() {
  return (
    <WorkDetail
      eyebrow="Soil organic carbon · Carbon readiness · MRV"
      title="Know your carbon baseline before you chase credits."
      description="We assess your orchard’s soil-carbon data, management history, regenerative practices and evidence readiness to identify what is known, what is missing and what needs to happen next."
      quote="It is enough to smell, to crumble the dark earth, while the robin sings over again sad songs of Autumn mirth."
      attribution="Edward Thomas, Digging"
      problem="Carbon readiness is difficult when the baseline is uncertain."
      lists={[
        {
          label: "The evidence is often scattered across",
          items: [
            "Soil tests",
            "Management records",
            "Field observations",
            "Crop history",
            "GPS boundaries",
            "Input records",
            "Photographs",
          ],
        },
      ]}
      closing="Before asking how many credits an orchard might generate, we first need to understand what can actually be measured, evidenced and verified."
      story={[
        "Carbon markets and monitoring protocols shouldn’t require a computer science degree to navigate. Our job is to help organise the evidence and assess carbon readiness so you can focus on farming.",
        "The old playbook of clean-tilling and chemical dependency can drain land and margins. We help orchardists explore regenerative systems that strengthen tree resilience and create a credible foundation for future carbon opportunities.",
      ]}
      image={image}
      imageAlt="A tractor spraying a field."
      canonicalPath="/work/carbon-audit"
    />
  );
}
