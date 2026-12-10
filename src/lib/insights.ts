import careerImage from "@/assets/pages/career.jpg";
import orchardImage from "@/assets/pages/orchard.jpg";
import carbonImage from "@/assets/pages/carbon.jpg";
import mrvImage from "@/assets/pages/mrv.jpg";

import type { StaticImageData } from "next/image";

export type InsightSection = { heading: string; body: string };
export type InsightBodyBlock = { _type: string; _key?: string; [key: string]: unknown };

export type Insight = {
  slug: string;
  title: string;
  preview: string;
  image: StaticImageData | string;
  imageAlt?: string;
  sections: readonly InsightSection[];
  takeaway: string;
  body?: InsightBodyBlock[];
};

export const fallbackInsights = [
  {
    slug: "regenerative-orchard-transition",
    title: "A practical path through orchard transition",
    preview: "Small, well-understood changes to soil and water management can help make a transition easier to plan around each harvest.",
    image: orchardImage,
    sections: [
      { heading: "Start with what the orchard is telling you", body: "A useful transition begins with observation. Walk the orchard through the seasons and note where water settles, where soil dries quickly, and how trees respond to current practices. These details help turn broad goals into choices that fit the land." },
      { heading: "Make changes that fit the season", body: "Covering bare soil, improving organic matter, and adjusting irrigation are examples of steps growers can evaluate in context. Start with a manageable area, record what changes, and use those observations to guide the next decision." },
    ],
    takeaway: "A practical orchard transition is a sequence of informed decisions, reviewed season by season.",
  },
  {
    slug: "carbon-readiness",
    title: "Build a clear picture of carbon readiness",
    preview: "A useful starting point is knowing what farm records already show, what still needs measuring, and where evidence is missing.",
    image: carbonImage,
    sections: [
      { heading: "Build from the records you already have", body: "Soil tests, field boundaries, management records, and input histories can all contribute to a carbon baseline. Bringing them together first makes it easier to see what the data supports and where gaps remain." },
      { heading: "Separate measured facts from assumptions", body: "A credible readiness review makes uncertainty visible. It identifies what has been directly measured, what needs verification, and which additional observations would make future assessment more useful." },
    ],
    takeaway: "Carbon readiness starts with a clear inventory of evidence and its limits.",
  },
  {
    slug: "farm-data-that-guides-decisions",
    title: "Turn field observations into farm memory",
    preview: "Connecting seasonal notes and measurements makes it easier to understand what changed and decide what to try next.",
    image: mrvImage,
    sections: [
      { heading: "Keep useful context with each observation", body: "A measurement becomes more valuable when it includes where and when it was taken, what was happening in the field, and which practice was in place. Consistent notes help teams compare like with like." },
      { heading: "Turn records into learning", body: "Organised records make seasonal review possible. Over time, growers can connect actions with outcomes, spot patterns, and decide what to continue, adapt, or investigate further." },
    ],
    takeaway: "Farm data earns its keep when it helps people understand change and choose what to do next.",
  },
  {
    slug: "working-with-the-whole-orchard",
    title: "Look at the whole orchard, not one season",
    preview: "Trees, soil, water, and farm economics are connected; seeing the full picture supports more grounded decisions.",
    image: careerImage,
    sections: [
      { heading: "Orchards work as connected systems", body: "Tree health, soil structure, water availability, labor, and costs influence one another. Looking at one indicator in isolation can miss the conditions shaping it." },
      { heading: "Bring the different signals together", body: "Combining field observations with farm records and seasonal context offers a more balanced view. That wider picture can help growers weigh practical tradeoffs and plan changes with confidence." },
    ],
    takeaway: "Whole-orchard thinking connects ecological health with the realities of running a farm.",
  },
] satisfies readonly Insight[];
