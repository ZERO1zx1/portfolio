import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Terminal } from "@/components/terminal";

describe("Portfolio terminal", () => {
  it("exposes project and service destinations without requiring a command", () => {
    render(<Terminal />);
    expect(screen.getByRole("link", { name: "View projects" })).toHaveAttribute(
      "href",
      "#projects",
    );
    expect(screen.getByRole("link", { name: "Work with me" })).toHaveAttribute("href", "#services");
  });

  it("keeps typed and tappable terminal commands working", () => {
    render(<Terminal />);
    const log = screen.getByRole("log");
    const input = screen.getByRole("textbox", { name: "Terminal command" });
    fireEvent.change(input, { target: { value: "open gungoo" } });
    fireEvent.submit(input.closest("form")!);
    expect(within(log).getByRole("link", { name: /Gungoo: Visit/ })).toHaveAttribute(
      "href",
      "https://gungoo.org/",
    );
    fireEvent.click(screen.getByRole("button", { name: "services" }));
    expect(within(log).getByRole("link", { name: "Tell me what you need" })).toHaveAttribute(
      "href",
      expect.stringMatching(/^mailto:/),
    );
    fireEvent.click(screen.getByRole("button", { name: "clear" }));
    expect(within(log).queryByText("Tell me what you need")).not.toBeInTheDocument();
  });
});
