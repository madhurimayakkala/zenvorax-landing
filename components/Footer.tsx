"use client";
import SeamHeading from "./SeamHeading";
import MagneticLink from "./MagneticLink";
import { LINKEDIN_URL, NAV, WHATSAPP_URL } from "@/lib/site";

export default function Footer() {
  return (
    <footer id="contact" className="relative scroll-mt-16 bg-aubergine">
      <SeamHeading from="light" lines={["Let’s build", "something."]} second="text-gold" />
      <div className="relative z-20 px-5 pb-10 md:px-10">
        <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <p className="max-w-sm text-ivory/80">
            Tell us what you&apos;re building. We&apos;ll figure out the rest together.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <MagneticLink href={WHATSAPP_URL} external>
              Start a conversation on WhatsApp
            </MagneticLink>
            <MagneticLink href={LINKEDIN_URL} external variant="outline">
              LinkedIn
            </MagneticLink>
          </div>
        </div>
        <div className="mt-20 flex flex-col gap-4 border-t border-gold/30 pt-6 text-sm text-ivory/70 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} Zenvorax Technologies, Greater Noida</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 whitespace-nowrap">
            {NAV.map((l) => (
              <a key={l.id} href={`#${l.id}`} className="hover:text-gold">
                {l.label}
              </a>
            ))}
            <a href="#top" className="hover:text-gold">
              Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}