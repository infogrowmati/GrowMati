import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ClosingCTA, Eyebrow, InteriorHero } from "@/components/PageParts";
import careerImage from "@/assets/pages/career.jpg";

export default function CareersPage() {
  return (
    <>
      <InteriorHero 
        eyebrow="Careers · Grow with us" 
        title="Build what comes next, together." 
        description="We’re bringing together people who care about the land, the science and the future of farming."
        image={careerImage}
        imageAlt="Hands holding soil and a young plant."
      />
      
      <section className="detail-section">
        <div className="container detail-grid">
          <div>
            <Eyebrow>Work with purpose</Eyebrow>
            <h2>Curiosity looks good on you.</h2>
          </div>
          <div className="large-copy">
            <p>
              From the orchard floor to the intelligence layer, meaningful change takes many kinds of minds. 
              We’re interested in people who listen closely, think carefully and build practically.
            </p>
            <p>
              There are no open roles listed right now, but we’d still love to hear from you.
            </p>
            <Link href="/contact" className="underlined-link">
              Introduce yourself <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <ClosingCTA 
        eyebrow="Build with us" 
        title={
          <>
            Let’s make a better
            <br />
            future take root.
          </>
        } 
      />
    </>
  );
}
