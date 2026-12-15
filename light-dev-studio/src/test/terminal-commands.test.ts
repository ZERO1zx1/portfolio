import { describe, expect, it } from "vitest";

import { projects } from "@/content/portfolio";
import { resolveCommand } from "@/lib/terminal-commands";

describe("terminal commands", () => {
  it("opens Gungoo with `open gungoo`", () => {
    const result = resolveCommand("open gungoo", projects);
    expect(result).toMatchObject({ kind: "open", project: { id: "gungoo" } });
  });

  it.each(["whoami", "projects", "services", "contact"] as const)("understands `%s`", (name) => {
    expect(resolveCommand(`  ${name.toUpperCase()} `, projects)).toEqual({
      kind: "section",
      section: name,
    });
  });

  it("reports a project it does not know instead of opening something else", () => {
    expect(resolveCommand("open nothing", projects)).toEqual({
      kind: "open-missing",
      name: "nothing",
    });
  });

  it("reports an unknown command", () => {
    expect(resolveCommand("sudo rm -rf", projects)).toEqual({
      kind: "unknown",
      input: "sudo rm -rf",
    });
  });

  it("lists Gungoo first", () => {
    expect(projects[0]?.id).toBe("gungoo");
  });
});
