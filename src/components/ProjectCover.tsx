import styles from "./projects/Projects.module.css";
import { SHOT_HEIGHT, SHOT_WIDTH, type Project } from "../lib/projects";

/**
 * What stands at the top of a project: its screenshot when it has one.
 * Without one, a finished or set-aside project gets its name as a wordmark,
 * and an ongoing one an empty dashed frame, dashed for what's still to come.
 */
export default function ProjectCover({
  project,
  lazy = false,
}: {
  project: Project;
  lazy?: boolean;
}) {
  if (project.img) {
    return (
      <img
        className={styles.cover}
        src={project.img}
        alt={project.img_alt ?? ""}
        width={SHOT_WIDTH}
        height={SHOT_HEIGHT}
        loading={lazy ? "lazy" : undefined}
      />
    );
  }
  // The name is right beside it as text, so both are hidden from screen readers
  if (project.status === "Ongoing") {
    return <span className={`${styles.cover} ${styles.noShot}`} aria-hidden="true" />;
  }
  return (
    <span className={`${styles.cover} ${styles.wordmark}`} aria-hidden="true">
      <span>{project.name}</span>
    </span>
  );
}
