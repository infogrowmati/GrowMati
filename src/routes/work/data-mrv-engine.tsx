import type { Metadata } from "next";
import { WorkDetail } from "@/components/PageParts";
import image from "@/assets/pages/mrv.jpg";
import { pageMetadata } from "@/lib/site";

// Keeps the route dynamic for fluid client-side GSAP and Lenis transitions
export const metadata: Metadata = pageMetadata("Data MRV Engine", "Turn farm activity into usable evidence with structured records, regenerative KPIs, and monitoring workflows.", "/work/data-mrv-engine", image.src);

export default function DataMrvEnginePage() {
  return (
    <WorkDetail
      eyebrow="MRV · Farm data · Regenerative intelligence"
      title="Turn farm activity into usable evidence."
      description="We organise fragmented farm data into structured records, regenerative KPIs, monitoring workflows and decision-ready reports that help teams understand what changed and what to do next."
      quote="The ultimate goal of farming is not the growing of crops, but the cultivation and perfection of human beings."
      attribution="Masanobu Fukuoka, The One-Straw Revolution"
      problem="Agricultural data exists. It just rarely exists in one place."
      lists={[
        {
          label: "Farm intelligence can be scattered across",
          items: [
            "Soil reports",
            "Spreadsheets",
            "Invoices",
            "Farm logs",
            "Photographs",
            "GPS data",
            "Irrigation records",
            "Weather data",
            "Field observations",
          ],
        },
        {
          label: "Monitoring creates another layer",
          items: [
            "Sampling",
            "Measurements",
            "Management activities",
            "Dates",
            "Locations",
            "Evidence",
            "Reports",
          ],
        },
      ]}
      closing="We turn fragmented farm information into a structured evidence layer that can be monitored, analysed and acted upon."
      story={[
        "MRV—Monitoring, Reporting and Verification—is the process of gathering and checking evidence behind environmental outcomes. It makes claims more transparent and accountable.",
        "For organisations engaging with carbon markets, robust measurement matters. Better records help teams see what is changing in the field, reduce uncertainty and make better decisions for the next season.",
      ]}
      image={image}
      imageAlt="Farmers working in a rice field among mountain terraces."
      canonicalPath="/work/data-mrv-engine"
    />
  );
}
