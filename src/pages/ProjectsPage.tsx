import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react";
import { NavLink } from "react-router";

import Footer from "../components/Footer";
import ProjectCover from "../components/ProjectCover";
import ProjectWhen from "../components/ProjectWhen";
import styles from "../components/projects/Projects.module.css";
import { projects } from "../lib/projects";
import { usePageTitle } from "../lib/usePageTitle";

/** The arrow stays with the name's last word, so it never wraps alone */
function TileName({ name }: { name: string }) {
  const cut = name.lastIndexOf(" ") + 1;
  return (
    <span className={styles.tileName}>
      {name.slice(0, cut)}
      <span className={styles.nowrap}>
        {name.slice(cut)}
        <ArrowRightIcon weight="light" className="ph-light" />
      </span>
    </span>
  );
}

export default function ProjectsPage() {
  usePageTitle("Projects");
  return (
    <div className="column" id="project-page-main-container">
      <header className="row">
        <nav>
          <NavLink className={`block-main hover-accent ${styles.back}`} to="/">
            <ArrowLeftIcon weight="light" className="ph-light" />
            Back
          </NavLink>
        </nav>
        <div className="block-main">
          <h1>Projects</h1>
        </div>
      </header>

      <main className={styles.grid}>
        {projects.map((p, i) => (
          <NavLink
            key={p.slug}
            to={`/projects/${p.slug}`}
            className={`block-main hover-accent ${styles.tile}`}
          >
            <ProjectCover
              project={p}
              // the first is on screen straight away, even on a phone
              lazy={i !== 0}
            />
            <TileName name={p.name} />
            <span className={styles.tileSummary}>{p.summary}</span>
            <span className={styles.meta}>
              <ProjectWhen project={p} />
            </span>
          </NavLink>
        ))}
      </main>
      <Footer />
    </div>
  );
}
