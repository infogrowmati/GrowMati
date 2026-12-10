import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow, InteriorHero } from "@/components/PageParts";
import { InsightsCarousel } from "@/components/InsightsCarousel";
import aboutImage from "@/assets/pages/about.jpg";

export default function AboutPage() {
  return (
    <>
      <InteriorHero
        eyebrow="About growমাটি · A more resilient way forward"
        title="Good farming protects the land and the livelihood."
        description="We work alongside orchardists to make regenerative transition clear, credible and commercially useful. No jargon. No generic playbooks."
        image={aboutImage}
        imageAlt="An orange and white cat looking upward."
        showAssessmentLink={false}
      />
      <section className="detail-section">
        <div className="container detail-grid">
          <div>
            <Eyebrow>Why we exist</Eyebrow>
            <h2>The future of farming starts under our feet.</h2>
          </div>
          <div className="large-copy">
            <p>
              Orchards are living systems. Every decision about soil, water and
              trees shapes the next harvest—and the years after it.
            </p>
            <p>
              growমাটি brings farm knowledge, field observations and agricultural
              science together so growers can move forward with confidence. We
              believe a healthier landscape and a stronger livelihood should
              grow together.
            </p>
            <Link href="/work/orchard-transition" className="underlined-link">
              Explore orchard transition <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <section className="insights-section">
        <div className="container">
          <div className="insights-heading">
            <div>
              <Eyebrow>Ideas from the field</Eyebrow>
              <h2>growমাটি Insight</h2>
            </div>
            <Link href="/blog" className="underlined-link">
              Visit the blog <ArrowUpRight size={17} />
            </Link>
          </div>
          <InsightsCarousel />
        </div>
      </section>
    </>
  );
}
