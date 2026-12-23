import { ArrowUpRight, Check } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { GithubIcon } from "@/components/BrandIcons";

/** Lightweight, code-drawn product mockups, so the cards look rich without screenshots. */
export function ProductVisual({ type }: { type: Project["visual"] }) {
  return (
    <div className={`product-visual visual-${type}`} aria-hidden="true">
      <div className="mock-window">
        <div className="mock-topbar">
          <i />
          <i />
          <i />
          <span>{type === "ai" ? "insights / ask" : type === "commerce" ? "store / orders" : "workflow / editor"}</span>
        </div>

        {type === "ai" ? (
          <div className="ai-ui">
            <div className="ai-bubble ai-user">Why did week-2 retention drop?</div>
            <div className="ai-bubble ai-bot">
              <small>GROWTH AGENT</small>
              Retention fell 12% for users who skipped onboarding. Cohort chart below.
              <div className="ai-bars">
                <span style={{ height: "90%" }} />
                <span style={{ height: "72%" }} />
                <span style={{ height: "58%" }} />
                <span style={{ height: "51%" }} />
                <span style={{ height: "46%" }} />
              </div>
            </div>
            <div className="ai-agents">
              <span>data</span>
              <span className="on">growth</span>
              <span>risk</span>
            </div>
          </div>
        ) : null}

        {type === "commerce" ? (
          <div className="commerce-ui">
            <div className="commerce-kpis">
              <div>
                <small>Revenue</small>
                <b>$48.2k</b>
              </div>
              <div>
                <small>Orders</small>
                <b>1,284</b>
              </div>
              <div>
                <small>Cart</small>
                <b>3 items</b>
              </div>
            </div>
            <div className="commerce-grid">
              {[0, 1, 2, 3].map((i) => (
                <div className="commerce-item" key={i}>
                  <i />
                  <span />
                  <span className="short" />
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {type === "workflow" ? (
          <div className="workflow-canvas">
            <svg className="flow-lines" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M28 50 L38 50" />
              <path d="M62 50 C67 50 67 25 72 25" />
              <path d="M62 50 C67 50 67 75 72 75" />
            </svg>
            <div className="flow-node node-a">
              <b>Webhook</b>
              <small>Trigger</small>
            </div>
            <div className="flow-node node-b">
              <b>AI Agent</b>
              <small>Classify input</small>
            </div>
            <div className="flow-node node-c">
              <b>Postgres</b>
              <small>Insert row</small>
            </div>
            <div className="flow-node node-d">
              <b>Slack</b>
              <small>Notify team</small>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="project-card spotlight">
      <ProductVisual type={project.visual} />
      <div className="project-content">
        <div className="project-meta">
          <span>{String(index + 1).padStart(2, "0")}</span>
          <span>{project.category}</span>
        </div>
        <h3>{project.name}</h3>
        <p className="project-summary">{project.summary}</p>
        <ul className="project-highlights">
          {project.highlights.map((item) => (
            <li key={item}>
              <Check size={14} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="tag-list">
          {project.stack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <div className="project-actions">
          {project.live ? (
            <a className="button button-primary button-sm" href={project.live} target="_blank" rel="noreferrer">
              Live demo <ArrowUpRight size={15} />
            </a>
          ) : null}
          {project.repo ? (
            <a className="button button-secondary button-sm" href={project.repo} target="_blank" rel="noreferrer">
              <GithubIcon size={15} /> Source code
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
