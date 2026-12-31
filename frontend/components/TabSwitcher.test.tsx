import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TabSwitcher } from "./TabSwitcher";

const tabs = [
  {
    id: "pitch",
    label: "Pitch",
    hint: "tell me about yourself",
    content: <div>Pitch content</div>,
  },
  {
    id: "drill",
    label: "Drill",
    hint: "flashcards",
    content: <div>Drill content</div>,
  },
];

describe("TabSwitcher", () => {
  it("renders all tab labels", () => {
    render(<TabSwitcher tabs={tabs} />);
    expect(screen.getByText("Pitch")).toBeInTheDocument();
    expect(screen.getByText("Drill")).toBeInTheDocument();
  });

  it("shows the first tab's content by default", () => {
    render(<TabSwitcher tabs={tabs} />);
    expect(screen.getByText("Pitch content")).toBeInTheDocument();
    expect(screen.queryByText("Drill content")).not.toBeInTheDocument();
  });

  it("swaps the visible content when a second tab is clicked", () => {
    render(<TabSwitcher tabs={tabs} />);
    fireEvent.click(screen.getByText("Drill"));
    expect(screen.getByText("Drill content")).toBeInTheDocument();
    expect(screen.queryByText("Pitch content")).not.toBeInTheDocument();
  });

  it("respects defaultTabId", () => {
    render(<TabSwitcher tabs={tabs} defaultTabId="drill" />);
    expect(screen.getByText("Drill content")).toBeInTheDocument();
    expect(screen.queryByText("Pitch content")).not.toBeInTheDocument();
  });
});
