import type { Metadata } from "next";
import { WorkDetail } from "@/components/PageParts";
import image from "@/assets/pages/orchard.jpg";
import { pageMetadata } from "@/lib/site";

// Keeps the route dynamic for fluid client-side GSAP and Lenis transitions
export const metadata: Metadata = pageMetadata("Orchard Transition Plan", "From orchard data to better decisions: practical regenerative transition for resilient soil and stronger trees.", "/work/orchard-transition", image.src);

export default function OrchardTransitionPage() {
  return (
    <WorkDetail
      eyebrow="Regenerative agriculture · Soil carbon · Intelligence"
      title="From orchard data to better decisions."
      description="We help orchard owners measure regenerative performance, assess soil-carbon readiness, plan practical transitions, and build the evidence required for credible carbon pathways."
      quote="Our relationship with the land is something we can restore. It begins when we stop talking and start listening."
      attribution="Inspired by Daniel Firth Griffith, Wild Like Flowers"
      problem="Regeneration is hard to manage when the evidence is fragmented."
      lists={[
        {
          label: "Orchard decisions live across",
          items: [
            "Soil reports",
            "Farm records",
            "Irrigation",
            "Inputs",
            "Weather",
            "Field observations",
            "Management history",
          ],
        },
        {
          label: "Carbon programmes add another layer",
          items: [
            "Baseline",
            "Additionality",
            "Monitoring",
            "Sampling",
            "Modelling",
            "Documentation",
          ],
        },
      ]}
      closing="We bring these layers together into one decision workflow."
      story={[
        "Running an orchard today feels like an uphill battle. Fertilizer prices keep climbing, water is harder to secure, and weather is unpredictable. You shouldn’t have to choose between healthy soil and your livelihood.",
        "We work side-by-side with orchardists to make regenerative farming practical. Small, manageable changes—protecting soil under trees, using water wisely and putting pruning waste back to work—can help reduce input costs.",
        "No complicated software to learn. No corporate guesswork. Just practical guidance from people who respect your land.",
      ]}
      image={image}
      imageAlt="Crates of apples at GibbsVille Orchard."
      canonicalPath="/work/orchard-transition"
    />
  );
}
