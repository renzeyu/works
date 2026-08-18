import { portfolio, withBasePath } from "../lib/portfolio";
import { LoopVideo } from "./LoopVideo";

export function PortfolioGrid() {
  return (
    <section aria-labelledby="work-heading">
      <h1 id="work-heading" className="sr-only">
        Motion design work by Zeyu Ren
      </h1>
      <div className="portfolio-grid">
        {portfolio.covers.map((project) => (
          <a
            className="project-card"
            href={withBasePath(`/${project.slug}/`)}
            key={project.slug}
            aria-label={`View ${project.title}`}
          >
            <LoopVideo
              {...project.asset}
              label={`${project.title} animated cover`}
            />
            <span className="project-card__overlay" aria-hidden="true">
              <span>{project.title}</span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

