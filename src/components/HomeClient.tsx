import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";

import { HomeHeroControls } from "@/components/HomeHeroControls";
import { DeferredHeroVideo } from "@/components/DeferredHeroVideo";
import { ClosingCTA, Eyebrow, WorkGrid } from "@/components/PageParts";
import type { CharacterCarouselCard } from "@/shaders/character-carousel/CharacterCarousel";
import { DeferredCharacterCarousel } from "@/components/DeferredCharacterCarousel";
import "@/shaders/threeui.css";
import field from "@/assets/orchard-field.jpg";
import mango from "@/assets/crop/mango.jpg";
import apples from "@/assets/crop/Apple.jpg";
import grapes from "@/assets/crop/Grape.jpg";
import citrus from "@/assets/crop/Citrus.jpg";
import olive from "@/assets/crop/olive.jpg";
import timber from "@/assets/crop/Timber.jpg";
import nuts from "@/assets/crop/nuts.jpg";
import datePalm from "@/assets/crop/Date.jpg";

const orchardCrops: CharacterCarouselCard[] = [
  { name: "Mango", image: mango.src },
  { name: "Apples", image: apples.src },
  { name: "Grapes", image: grapes.src },
  { name: "Citrus", image: citrus.src },
  { name: "Olive", image: olive.src },
  { name: "Timber", image: timber.src },
  { name: "Nuts", image: nuts.src },
  { name: "Date palm", image: datePalm.src },
];

export default function IndexPage() {
  return (
    <>
      {/* HOME HERO */}
      <section className="home-hero">
        <DeferredHeroVideo />
        <div className="home-hero-shade" />
        
        <div className="hero-content">
          <span className="hero-overline block">
            Orchard transition · Carbon readiness · Field intelligence
          </span>
          <h1>
            Carbon sustainability
            <br />
            <em>for a regenerative future.</em>
          </h1>
          <p className="text-white max-w-150 mx-auto mt-4">
            Rooted in the land. Built for what comes next.
          </p>
        </div>

        <div className="hero-bottom">
          <span className="hero-index">01 / A new way forward</span>
          <div className="hero-actions">
            <HomeHeroControls />
            <Link href="/our-work" className="hero-explore">
              Explore our work <ArrowUpRight size={18} />
            </Link>
          </div>
          <a
            href="#intro"
            className="hero-scroll"
            aria-label="Scroll to introduction"
          >
            <ArrowDown size={20} />
          </a>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section id="intro" className="intro-section" data-reveal>
        <div className="container">
          <Eyebrow>
            Orchard transition · Carbon readiness · Field intelligence
          </Eyebrow>
          <div className="intro-grid">
            <h2>
              Let the orchard
              <br />
              <em>tell its story.</em>
            </h2>
            <p>
              growমাটি helps farmers establish healthier soil, smarter water systems,
              and a credible path to carbon value without losing sight of the
              next harvest.
            </p>
          </div>
        </div>
      </section>

      {/* WHY US SECTION */}
      <section className="why-section" data-reveal>
        <div className="container">
          <Eyebrow>A more resilient way forward</Eyebrow>
          <h2>
            Good farming protects 
            <br />
            <em>the land and the livelihood.</em>
          </h2>
          <div className="why-bottom">
            <p>
              We work alongside orchardists to make regenerative transition
              clear, credible and commercially useful. No jargon. No generic
              playbooks.
            </p>
            <Link href="/about" className="round-arrow" aria-label="Why growmati">
              <ArrowUpRight size={30} />
            </Link>
          </div>
        </div>
      </section>

      {/* WORK SECTION */}
      <section className="work-section" data-reveal>
        <div className="container">
          <Eyebrow>What we make possible</Eyebrow>
          <div className="section-heading-row">
            <h2>
              One intelligence layer.
              <br />
              <em>Many ways forward.</em>
            </h2>
            <span>OUR WORK / 01—03</span>
          </div>
          <WorkGrid />
        </div>
      </section>

      {/* PLATFORM OVERVIEW */}
      <section className="platform-section" data-reveal>
        <div className="platform-image relative w-full h-280">
          <Image
            src={field}
            alt="Living cover crops in a regenerative orchard"
            className="object-cover"
            placeholder="blur"
            fill
            sizes="(max-width: 700px) 100vw, 50vw"
          />
        </div>
        <div className="platform-content">
          <Eyebrow>What we’re building</Eyebrow>
          <h2>
            From the ground
            <br />
            <em>up and beyond.</em>
          </h2>
          <p>
            Farm knowledge, field evidence and decision intelligence layer connected
            in one place to enumerate good decisions at root level.
          </p>
          <Link href="/technologies" className="underlined-link">
            Our Approach <ArrowUpRight size={20} />
          </Link>
          <Link href="/waitlist" className="pill-link">
            Join the platform waitlist <ArrowUpRight size={20} />
          </Link>
        </div>
      </section>

      {/* SUPPORTED CROPS MATRICES */}
      <section className="crops-section" data-reveal>
        <div className="container">
          <Eyebrow>Different orchards, one intelligence interface</Eyebrow>
          <DeferredCharacterCarousel
              variant="filmstrip"
              speed={1.00}
              scale={1.00}
              opacity={1.00}
              hue={0}
              saturation={1.00}
              brightness={1.00}
              cards={orchardCrops}
            />
        </div>
      </section>

      {/* ASSESSMENT CTA PROMO */}
      <section className="assessment-promo" data-reveal>
        <div className="container assessment-promo-inner">
          <div>
            <Eyebrow>Start with your orchard</Eyebrow>
            <h2>
              Every orchard has
              <br />
              <em>a story worth knowing.</em>
            </h2>
          </div>
          <div>
            <p>
              Tell us about your land, your practices and what matters most.
              We’ll start with the whole picture.
            </p>
            <Link href="/assessment" className="pill-link">
              Assess your orchard <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <ClosingCTA />
    </>
  );
}
