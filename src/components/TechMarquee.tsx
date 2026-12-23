const tech = [
  "React",
  "Next.js",
  "TypeScript",
  "Redux Toolkit",
  "React Flow",
  "Tailwind CSS",
  "Python",
  "FastAPI",
  "PostgreSQL",
  "Gemini API",
  "Multi-agent AI",
  "Docker",
  "Jest",
  "Playwright",
];

/** An endlessly scrolling strip of technologies. The list is rendered twice so the loop is seamless. */
export function TechMarquee() {
  return (
    <div className="marquee" aria-label="Technologies I work with">
      <div className="marquee-track">
        {[...tech, ...tech].map((item, index) => (
          <span key={`${item}-${index}`} aria-hidden={index >= tech.length}>
            {item}
            <i />
          </span>
        ))}
      </div>
    </div>
  );
}
