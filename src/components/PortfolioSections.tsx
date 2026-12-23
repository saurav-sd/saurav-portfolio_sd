import { ArrowUpRight, BrainCircuit, Briefcase, Gauge, GraduationCap, Layers3, Server } from "lucide-react";
import { education, experience, featuredWork, profile, projects, skillGroups } from "@/data/portfolio";
import { ProductVisual, ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { GithubIcon, LeetCodeIcon, LinkedinIcon } from "@/components/BrandIcons";

export function ProjectsSection() {
  return (
    <section className="section section-alt" id="projects">
      <div className="container">
        <SectionHeading
          eyebrow="SELECTED PROJECTS"
          title={"Things I've built,\nlive and ready to try."}
          description="Full-stack products I designed and built end to end, from the database to the UI. Click through to the live demos."
        />
        <div className="projects-grid">
          {projects.map((project, index) => (
            <Reveal key={project.name} delay={index * 0.1}>
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </div>

        <Reveal className="featured-work spotlight">
          <div className="featured-copy">
            <p className="featured-label">
              <Briefcase size={14} /> PROFESSIONAL HIGHLIGHT · {featuredWork.company}
            </p>
            <h3>{featuredWork.name}</h3>
            <p>{featuredWork.summary}</p>
            <div className="featured-metrics">
              {featuredWork.metrics.map((metric) => (
                <div key={metric.label}>
                  <b>{metric.value}</b>
                  <span>{metric.label}</span>
                </div>
              ))}
            </div>
            <div className="tag-list">
              {featuredWork.stack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <small className="project-note">{featuredWork.note}</small>
          </div>
          <ProductVisual type="workflow" />
        </Reveal>
      </div>
    </section>
  );
}

export function ExperienceSection() {
  return (
    <section className="section container" id="experience">
      <div className="experience-layout">
        <div className="experience-intro">
          <SectionHeading
            eyebrow="EXPERIENCE"
            title={"5+ years of\nshipping at scale."}
            description="From enterprise commerce used in 10+ countries to AI-powered workflow automation, I've owned complex frontends from architecture to release."
          />
          <Reveal>
            <a className="text-link" href={profile.resume} target="_blank" rel="noreferrer">
              View full resume <ArrowUpRight size={16} />
            </a>
          </Reveal>
        </div>
        <div className="timeline">
          {experience.map((job, index) => (
            <Reveal className="timeline-item" key={job.company} delay={index * 0.08}>
              <div className={`timeline-marker ${index === 0 ? "is-current" : ""}`} />
              <div className="timeline-head">
                <div>
                  <h3>{job.role}</h3>
                  <h4>{job.company}</h4>
                </div>
                <span className="timeline-period">{job.period}</span>
              </div>
              <ul>
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const skillIcons = [Layers3, BrainCircuit, Gauge, Server];

export function SkillsSection() {
  return (
    <section className="section section-alt" id="skills">
      <div className="container">
        <SectionHeading
          eyebrow="SKILLS"
          title={"The toolkit behind\nthe work."}
          description="Deep frontend expertise, backed by hands-on experience in backend, AI and testing."
        />
        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = skillIcons[index % skillIcons.length];
            return (
              <Reveal className="skill-card spotlight" key={group.title} delay={index * 0.08}>
                <div className="skill-icon">
                  <Icon size={20} />
                </div>
                <h3>{group.title}</h3>
                <div className="skill-items">
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section className="section container" id="about">
      <div className="about-grid">
        <div>
          <SectionHeading eyebrow="ABOUT ME" title={"Product-minded.\nDetail-obsessed."} />
          <Reveal>
            <p className="body-copy">
              I&apos;m {profile.firstName}, a software engineer who loves turning complex requirements into interfaces that
              feel simple. Most of my work sits where hard UI problems meet real business needs: drag-and-drop
              builders, data-heavy tables, real-time dashboards and AI-driven features.
            </p>
            <p className="body-copy">
              I care about both the pixels and what&apos;s under them: clean component architecture, predictable state
              and fast rendering. Lately I&apos;ve been working across the full stack with Python and FastAPI, and
              building multi-agent AI systems from scratch.
            </p>
          </Reveal>
        </div>
        <Reveal className="about-aside spotlight" delay={0.1}>
          <div className="aside-row">
            <GraduationCap size={20} />
            <div>
              <b>{education.degree}</b>
              <span>{education.school}</span>
              <small>
                {education.period} · {education.grade}
              </small>
            </div>
          </div>
          <div className="aside-row">
            <Briefcase size={20} />
            <div>
              <b>Currently</b>
              <span>Senior Frontend Engineer at AREX</span>
              <small>Based in {profile.location} · Open to remote</small>
            </div>
          </div>
          <blockquote>
            &ldquo;Good engineering makes the complex feel simple.&rdquo;
          </blockquote>
          <div className="aside-orb" />
        </Reveal>
      </div>
    </section>
  );
}

const profileCards = [
  { name: "GitHub", caption: "Code, side projects and experiments", href: profile.links.github, Icon: GithubIcon, handle: "@saurav-sd" },
  {
    name: "LinkedIn",
    caption: "Career history and recommendations",
    href: profile.links.linkedin,
    Icon: LinkedinIcon,
    handle: "Saurav Daware",
  },
  { name: "LeetCode", caption: "Data structures and algorithms practice", href: profile.links.leetcode, Icon: LeetCodeIcon, handle: "@sauravdaware" },
];

export function ProfilesSection() {
  return (
    <section className="section section-alt" id="profiles">
      <div className="container">
        <SectionHeading
          eyebrow="FIND ME ONLINE"
          title={"Explore the code.\nCheck the track record."}
        />
        <div className="profile-cards">
          {profileCards.map(({ name, caption, href, Icon, handle }, index) => (
            <Reveal key={name} delay={index * 0.08}>
              <a className={`profile-card spotlight profile-${name.toLowerCase()}`} href={href} target="_blank" rel="noreferrer">
                <div className="profile-card-top">
                  <span className="profile-card-icon">
                    <Icon size={22} />
                  </span>
                  <ArrowUpRight size={20} className="profile-card-arrow" />
                </div>
                <b>{name}</b>
                <span className="profile-handle">{handle}</span>
                <small>{caption}</small>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
