import type { ProjectStatus } from "./data/projects";

export const statusLabel: Record<ProjectStatus, string> = {
  live: "Live",
  nda: "Under NDA",
  discontinued: "Discontinued",
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return <span className={`status ${status}`}>{statusLabel[status]}</span>;
}
