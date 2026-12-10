import { ClosingCTA, Eyebrow, WorkGrid } from "@/components/PageParts";

export default function OurWorkPage() {
  return (
    <>
      <section className="work-section our-work-page" data-reveal>
        <div className="container">
          <Eyebrow>
            Orchard transition · Carbon readiness · Field intelligence
          </Eyebrow>
          <div className="section-heading-row">
            <h1>
              One intelligence layer.
              <br />
              <em>Many ways forward.</em>
            </h1>
            <span>OUR WORK / 01—03</span>
          </div>
          <WorkGrid />
        </div>
      </section>
      <ClosingCTA />
    </>
  );
}

