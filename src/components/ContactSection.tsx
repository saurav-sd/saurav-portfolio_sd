import { ArrowUpRight, Download, Mail } from "lucide-react";
import { profile } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { LinkedinIcon } from "@/components/BrandIcons";

export function ContactSection() {
  return (
    <section className="section container" id="contact">
      <Reveal className="contact-panel glow-border">
        <div className="contact-glow" />
        <p className="eyebrow">
          <span className="eyebrow-line" /> LET&apos;S WORK TOGETHER
        </p>
        <h2>
          Hiring, or have a
          <br />
          <span>project in mind?</span>
        </h2>
        <p className="contact-copy">
          I&apos;m open to full-time roles and freelance work. If you&apos;re building something ambitious, I&apos;d
          love to hear about it. I usually reply within a day.
        </p>
        <div className="contact-actions">
          <a className="button button-primary" href={`mailto:${profile.email}?subject=Let's%20connect`}>
            <Mail size={17} /> {profile.email}
          </a>
          <a className="button button-secondary" href={profile.links.linkedin} target="_blank" rel="noreferrer">
            <LinkedinIcon size={16} /> Message on LinkedIn
          </a>
          <a className="button button-secondary" href={profile.resume} target="_blank" rel="noreferrer">
            <Download size={16} /> Resume
          </a>
        </div>
        <div className="contact-bottom">
          <span>BASED IN {profile.location.toUpperCase()} · OPEN TO REMOTE</span>
          <a href="#home">
            BACK TO TOP <ArrowUpRight size={12} />
          </a>
        </div>
      </Reveal>
    </section>
  );
}
