import { DesktopSidebar, MobileHeader } from "./SiteNavigation";
import { portfolio } from "../lib/portfolio";
import { SocialIcon } from "./SocialIcon";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="site-frame" id="top">
        <DesktopSidebar />
        <MobileHeader />
        <div className="main-column">
          <main id="main-content" className="site-main" tabIndex={-1}>
            {children}
          </main>
          <footer className="site-footer">
            <div className="footer-actions">
              <a className="footer-back-to-top" href="#top">
                <span aria-hidden="true">↑</span> Back to Top
              </a>
              <a className="back-to-top" href="#top">
                <span aria-hidden="true">↑</span>
                <span className="sr-only">Back to Top</span>
              </a>
              <nav className="footer-socials" aria-label="Footer social profiles">
                <a href={portfolio.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <SocialIcon network="linkedin" />
                </a>
                <a href={portfolio.socials.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
                  <SocialIcon network="instagram" />
                </a>
                <a href={portfolio.socials.vimeo} target="_blank" rel="noreferrer" aria-label="Vimeo">
                  <SocialIcon network="vimeo" />
                </a>
              </nav>
            </div>
            <p>Copyright © {new Date().getFullYear()} Zeyu Ren</p>
          </footer>
        </div>
      </div>
    </>
  );
}
