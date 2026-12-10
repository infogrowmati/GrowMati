import type { Metadata } from "next";
import Image from "next/image";
import { SimpleForm } from "@/components/Forms";
import { Eyebrow } from "@/components/PageParts";
import waitlistSoil from "@/assets/soil_ideawaitlist.jpg";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata("Join the Growmati Waitlist", "Be among the first to explore Growmati's regenerative decision intelligence for orchard growers.", "/waitlist", waitlistSoil.src);

export default function WaitlistPage() {
  return (
    <div className="form-page waitlist-page">
      <div className="waitlist-background-frame" aria-hidden="true" style={{ position: "absolute", inset: 0 }}>
        <Image
          src={waitlistSoil}
          alt=""
          fill
          priority
          sizes="100vw"
          className="waitlist-background-image"
        />
      </div>
      <div className="waitlist-background-wash" aria-hidden="true" />
      <div className="container contact-layout waitlist-content">
        <div>
          <Eyebrow>Building what comes next</Eyebrow>
          <h1>
            Grow with
            <br />
            <em>us from day one.</em>
          </h1>
          <p>
            We’re developing the platform alongside farmers and agricultural organisations. 
            Join the waitlist to hear when it’s ready.
          </p>
        </div>
        <div className="waitlist-form-panel">
          <SimpleForm kind="waitlist" />
        </div>
      </div>
    </div>
  );
}
