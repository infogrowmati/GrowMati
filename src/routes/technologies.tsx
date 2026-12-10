"use client"

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ClosingCTA, Eyebrow } from "@/components/PageParts";
import ScrollReveal from "@/components/ScrollReveal";

const stages = [
  {
    title: "Observe",
    eyebrow: "01 / Understand the farm",
    text: "Every decision starts with context.",
    items: ["Farm", "Soil", "Crop", "Weather", "Management", "Economics"],
  },
  {
    title: "Reason",
    eyebrow: "02 / Connect the evidence",
    text: "Scientific models, evidence and farm-specific constraints work together.",
    items: ["SOC", "GIS", "Climate", "Economics", "Carbon", "History"],
  },
  {
    title: "Decide",
    eyebrow: "03 / Explore the options",
    text: "Compare interventions before putting them into the field.",
    items: ["Cover crop", "Mulch", "Reduced tillage", "No change"],
  },
  {
    title: "Remember",
    eyebrow: "04 / Build farm memory",
    text: "Every action becomes part of the farm’s history.",
    items: ["2026", "2027", "2028", "Beyond"],
  },
  {
    title: "Learn",
    eyebrow: "05 / Improve with evidence",
    text: "What worked? What didn’t? Why?",
    items: [
      "Prediction",
      "Intervention",
      "Measurement",
      "Outcome",
      "Updated confidence",
    ],
  },
];

const processColors = ["var(--gold)", "#DE7272", "#FFCA88", "#B4E4D6", "#FFF6A9"];

export default function TechnologiesPage() {
  const [active, setActive] = useState(0);
  const stage = stages[active] ?? stages[0];

  if (!stage) return null;

  return (
    <>
      <section className="tech-hero" data-reveal>
        <div className="container">
          <Eyebrow>Decision intelligence layer</Eyebrow>
          <ScrollReveal italicFromWord="for">The intelligence layer for regenerative agriculture.</ScrollReveal>
          <p>
            Built to understand the farm, reason across evidence, evaluate
            regenerative interventions and continuously learn from measured
            outcomes.
          </p>
        </div>
      </section>

      <section className="tech-process" data-reveal style={{ "--process-background": processColors[active] } as React.CSSProperties}>
        <div className="container">
          <Eyebrow>How it takes shape</Eyebrow>
          <div className="process-card">
            <div className="process-top">
              <span>{stage.eyebrow}</span>
              <span>{String(active + 1).padStart(2, "0")} / 05</span>
            </div>
            <h2>
              {stage.title}
              <span>.</span>
            </h2>
            <p>{stage.text}</p>
            <div className="process-tags">
              {stage.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <div className="process-controls">
              <Button
                variant="default"
                size="icon"
                aria-label="Previous stage"
                onClick={() => setActive((active + 4) % 5)}
              >
                <ArrowLeft />
              </Button>
              <Button
                variant="default"
                size="icon"
                aria-label="Next stage"
                onClick={() => setActive((active + 1) % 5)}
              >
                <ArrowRight />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="detail-section">
        <div className="container detail-grid">
          <div>
            <Eyebrow>Built for the real farm</Eyebrow>
            <h2>Useful answers, even when the picture is incomplete.</h2>
          </div>
          <div>
            <p className="large-copy">
              Evidence can be measured, modelled, estimated or still unknown. A
              good decision system makes that distinction visible.
            </p>
            <div className="tag-list">
              {[
                "Farm memory",
                "SOC intelligence",
                "GIS",
                "Decision engine",
                "Scenario engine",
                "MRV",
                "Voice",
                "Reports",
              ].map((x) => (
                <span key={x}>↗ {x}</span>
              ))}
            </div>
            <p className="detail-closing">
              We’re interviewing farmers and agricultural organisations across
              countries and developing the first version with real-world
              evidence.
            </p>
            <Link href="/waitlist" className="pill-link">
              Join the platform waitlist <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <ClosingCTA
        eyebrow="Regeneration is a journey"
        title={
          <>
            The next chapter
            <br />
            starts in the field.
          </>
        }
      />
    </>
  );
}
