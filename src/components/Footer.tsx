import { profile } from "@/data/portfolio";
import { GithubIcon, LeetCodeIcon, LinkedinIcon } from "@/components/BrandIcons";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <a className="brand" href="#home">
          SD<span>.</span>
        </a>
        <p>Designed and built by {profile.name} with Next.js and TypeScript.</p>
        <div className="footer-socials">
          <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <GithubIcon size={16} />
          </a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <LinkedinIcon size={16} />
          </a>
          <a href={profile.links.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode">
            <LeetCodeIcon size={16} />
          </a>
        </div>
        <span className="copyright">© {new Date().getFullYear()} {profile.name.toUpperCase()}</span>
      </div>
    </footer>
  );
}
