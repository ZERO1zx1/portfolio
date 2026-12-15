import type { Project } from "@/content/portfolio";

export const sectionCommands = [
  "whoami",
  "projects",
  "services",
  "security",
  "about",
  "contact",
] as const;
export type SectionCommand = (typeof sectionCommands)[number];

export type CommandResult =
  | { kind: "empty" }
  | { kind: "clear" }
  | { kind: "help" }
  | { kind: "section"; section: SectionCommand }
  | { kind: "open"; project: Project }
  | { kind: "open-missing"; name: string }
  | { kind: "unknown"; input: string };

const aliases: Record<string, SectionCommand> = { ls: "projects", work: "projects", hire: "services" };

/** Turns what was typed or tapped into what the terminal should show. */
export function resolveCommand(input: string, projects: Project[]): CommandResult {
  const text = input.trim().toLowerCase().replace(/\s+/g, " ");
  if (text === "") return { kind: "empty" };
  if (text === "clear") return { kind: "clear" };
  if (text === "help" || text === "?") return { kind: "help" };

  const section = sectionCommands.find((name) => name === text) ?? aliases[text];
  if (section) return { kind: "section", section };

  if (text === "open" || text.startsWith("open ")) {
    const name = text.slice(4).trim().replace(/\s+/g, "-");
    const project = projects.find(
      (item) => item.id === name || (item.aliases ?? []).includes(name),
    );
    return project ? { kind: "open", project } : { kind: "open-missing", name };
  }

  return { kind: "unknown", input: input.trim() };
}
