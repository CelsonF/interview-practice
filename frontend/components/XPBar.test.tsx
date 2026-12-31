import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { XPBar } from "./XPBar";

describe("XPBar", () => {
  it("renders the level name and xp/xpNext text", () => {
    render(<XPBar levelName="Level 1 · Push" xp={0} xpNext={100} />);
    expect(screen.getByText("Level 1 · Push")).toBeInTheDocument();
    expect(screen.getByText("0")).toBeInTheDocument();
    expect(screen.getByText(/100 XP/)).toBeInTheDocument();
  });

  it("sets the fill width based on the xp/xpNext ratio", () => {
    const { container } = render(
      <XPBar levelName="Level 2 · Pull" xp={50} xpNext={100} />,
    );
    const fill = container.querySelector("div.bg-gradient-to-r");
    expect(fill).toHaveStyle({ width: "50%" });
  });

  it("clamps the fill width to 100% when xp exceeds xpNext", () => {
    const { container } = render(
      <XPBar levelName="Level 3 · Legs" xp={150} xpNext={100} />,
    );
    const fill = container.querySelector("div.bg-gradient-to-r");
    expect(fill).toHaveStyle({ width: "100%" });
  });

  it("treats an xpNext of 0 as an empty bar", () => {
    const { container } = render(
      <XPBar levelName="Level 4 · Core" xp={10} xpNext={0} />,
    );
    const fill = container.querySelector("div.bg-gradient-to-r");
    expect(fill).toHaveStyle({ width: "0%" });
  });
});
