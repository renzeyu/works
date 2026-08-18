"use client";

import { useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { basePath, portfolio, withBasePath } from "../lib/portfolio";
import { SocialIcon } from "./SocialIcon";

const socialLabels = {
  linkedin: "LinkedIn",
  instagram: "Instagram",
  vimeo: "Vimeo",
} as const;

function currentRoute(pathname: string) {
  const route = basePath && pathname.startsWith(basePath)
    ? pathname.slice(basePath.length)
    : pathname;
  return route.replace(/\/$/, "") || "/";
}

function NavigationLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = currentRoute(usePathname());
  const workActive = pathname === "/" || pathname === "/work";

  return (
    <>
      <nav className="project-navigation" aria-label="Portfolio">
        <a
          className="nav-link nav-link--work"
          href={withBasePath("/work/")}
          aria-current={workActive ? "page" : undefined}
          onClick={onNavigate}
        >
          Work
        </a>
        <ul>
          {portfolio.covers.map((project) => {
            const route = `/${project.slug}`;
            return (
              <li key={project.slug}>
                <a
                  className="nav-link"
                  href={withBasePath(`${route}/`)}
                  aria-current={pathname === route ? "page" : undefined}
                  onClick={onNavigate}
                >
                  {project.title}
                </a>
              </li>
            );
          })}
        </ul>
        <a
          className="nav-link nav-link--about"
          href={withBasePath("/contact/")}
          aria-current={pathname === "/contact" ? "page" : undefined}
          onClick={onNavigate}
        >
          About
        </a>
      </nav>
      <nav className="social-links" aria-label="Social profiles">
        {Object.entries(portfolio.socials).map(([network, href]) => (
          <a
            key={network}
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={socialLabels[network as keyof typeof socialLabels]}
          >
            <SocialIcon network={network as keyof typeof socialLabels} />
          </a>
        ))}
      </nav>
    </>
  );
}

function Identity() {
  return (
    <div className="identity">
      <a className="wordmark" href={withBasePath("/work/")}>
        {portfolio.brand.name}
      </a>
      <p>{portfolio.brand.role}</p>
    </div>
  );
}

export function DesktopSidebar() {
  return (
    <aside className="desktop-sidebar">
      <Identity />
      <NavigationLinks />
    </aside>
  );
}

export function MobileHeader() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  function openMenu() {
    setIsOpen(true);
    dialogRef.current?.showModal();
  }

  function closeMenu() {
    dialogRef.current?.close();
    setIsOpen(false);
  }

  return (
    <header className="mobile-header">
      <Identity />
      <button
        className="menu-button"
        type="button"
        aria-label="Open navigation"
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        onClick={openMenu}
      >
        <span />
        <span />
        <span />
      </button>
      <dialog
        ref={dialogRef}
        id="mobile-navigation"
        className="mobile-menu"
        aria-label="Site navigation"
        onClose={() => setIsOpen(false)}
      >
        <div className="mobile-menu__top">
          <Identity />
          <button
            className="menu-close"
            type="button"
            aria-label="Close navigation"
            onClick={closeMenu}
          >
            <span />
            <span />
          </button>
        </div>
        <div className="mobile-menu__content">
          <NavigationLinks onNavigate={closeMenu} />
        </div>
      </dialog>
    </header>
  );
}
