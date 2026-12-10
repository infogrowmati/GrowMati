"use client"

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { ArrowUpRight, Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { NewsletterForm } from "@/components/Forms";
import mark from "@/assets/growmati-mark.svg";
import { workItems } from "@/lib/work-items";
import { CONTACT_EMAIL, WHATSAPP_URL } from "@/lib/contact-links";

const links = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Our Work", to: "/our-work" },
  { label: "Technologies", to: "/technologies" },
  { label: "Careers", to: "/careers" },
  { label: "Contact", to: "/contact" },
];

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  // Handle body locking and keyboard trap accessibility
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    
    if (open) {
      // Focus first interactive link when menu mounts
      const firstLink = overlayRef.current?.querySelector<HTMLElement>(".menu-nav a");
      firstLink?.focus();

      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          setOpen(false);
          menuButtonRef.current?.focus();
        }
        if (event.key !== "Tab") return;

        const focusableLinks = [
          ...document.querySelectorAll<HTMLElement>(".menu-overlay a[href]"),
        ];
        const first = focusableLinks[0];
        const last = focusableLinks.at(-1);

        if (!first || !last) return;

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      };

      document.addEventListener("keydown", onKeyDown);
      return () => {
        document.body.style.overflow = "";
        document.removeEventListener("keydown", onKeyDown);
      };
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div>
      <header
        className={`site-header ${
          !open && ["/assessment", "/contact", "/waitlist"].includes(pathname)
            ? "site-header-on-light"
            : ""
        }`}
      >
        <Link href="/" className="brand-name" aria-label="growmati home">
          growমাটি<span className="brand-period">.</span>
        </Link>
        <Button
          ref={menuButtonRef}
          variant="ghost"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="site-navigation"
          aria-label={open ? "Close menu" : "Open menu"}
          className="menu-trigger"
        >
          {open ? (
            <>
              <X size={17} /> Close
            </>
          ) : (
            <>
              <Menu size={17} /> Menu
            </>
          )}
        </Button>
        <Link href="/" aria-label="growmati home" className="brand-mark">
          <Image src={mark} alt="" width={32} height={32} priority />
        </Link>
      </header>

      {/* Menu Overlay Container (Controlled by GSAP) */}
      <div
        data-lenis-prevent
        ref={overlayRef}
        id="site-navigation"
        className={`menu-overlay${open ? " is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
      >
        <div className="menu-inner">
          <nav className="menu-nav" aria-label="Main navigation">
            {links.slice(0, 3).map((item) => (
              <Link key={item.to} href={item.to} onClick={() => setOpen(false)}>
                {item.label}
                <ArrowUpRight />
              </Link>
            ))}
            <div className="menu-work">
              <div>
                {workItems.map((item) => (
                  <Link key={item.to} href={item.to} onClick={() => setOpen(false)}>
                    {item.menuLabel}
                    <ArrowUpRight />
                  </Link>
                ))}
              </div>
            </div>
            {links.slice(3).map((item) => (
              <Link key={item.to} href={item.to} onClick={() => setOpen(false)}>
                {item.label}
                <ArrowUpRight />
              </Link>
            ))}
          </nav>
          <div className="menu-bottom">
            <div>
              <small>Request a call</small>
              <Link href="/contact#book-a-call" onClick={() => setOpen(false)}>Book a call ↗</Link>
            </div>
            <div>
              <small>Follow us</small>
              <span>Instagram · LinkedIn</span>
            </div>
            <div>
              <small>Join our team</small>
              <Link href="/careers" onClick={() => setOpen(false)}>Explore careers ↗</Link>
            </div>
            <div>
              <small>Find us</small>
              <span>Working across orchards</span>
            </div>
            <div>
            <small>© growমাটি 2026</small>
            </div>
          </div>
        </div>
      </div>

      <main id="main-content" key={pathname}>{children}</main>

      <a
        className="whatsapp-float"
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with growmati on WhatsApp"
      >
        <svg viewBox="0 0 24 24" width="27" height="27" aria-hidden="true" fill="none">
          <path d="M20.1 11.7a8.1 8.1 0 0 1-11.9 7.1L4 20l1.2-4A8.1 8.1 0 1 1 20.1 11.7Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M9 8.1c.2-.4.5-.4.8-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4 0 .6l-.5.7c-.1.2-.2.3 0 .5.5.9 1.2 1.6 2.1 2.1.2.1.4.1.5-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.3.1.4.3.4.5 0 .4-.2 1.1-.7 1.5-.5.5-1.2.7-1.9.6-1.1-.1-2.5-.8-3.9-2.1-1.2-1.1-2-2.5-2.2-3.5-.2-.9 0-1.5.4-1.9.2-.2.4-.4.4-.4Z" fill="currentColor" />
        </svg>
        <span>Chat on WhatsApp</span>
      </a>

      <footer className="site-footer">
        <div className="footer-grid">
          <div>
            <span className="eyebrow">Stay close to the ground</span>
            <h2>
              Notes from
              <br />
              the field.
            </h2>
            <NewsletterForm />
          </div>
          <div className="footer-links">
            <div>
              <span>Explore</span>
              <Link href="/about">About</Link>
              <Link href="/technologies">Technologies</Link>
              <Link href="/assessment">Assess your orchard</Link>
              <Link href="/careers">Careers</Link>
            </div>
            <div>
              <span>Our work</span>
              {workItems.map((item) => (
                <Link key={item.to} href={item.to}>
                  {item.menuLabel}
                </Link>
              ))}
            </div>
            <div>
              <span>Connect</span>
              <Link href="/contact">Get in touch</Link>
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </div>
          </div>
        </div>
        <div className="footer-word">growমাটি</div>
        <div className="footer-legal">
          <span>© growমাটি 2026</span>
          <span>Regeneration begins with listening.</span>
        </div>
      </footer>
    </div>
  );
}
