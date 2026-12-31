import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Chip } from "./Chip";

describe("Chip", () => {
  it("renders the label", () => {
    render(<Chip label="Java" />);
    expect(screen.getByText("Java")).toBeInTheDocument();
  });

  it("renders the count when provided", () => {
    render(<Chip label="Java" count={12} />);
    expect(screen.getByText("12")).toBeInTheDocument();
  });

  it("omits the count when not provided", () => {
    render(<Chip label="Java" />);
    expect(screen.queryByText("12")).not.toBeInTheDocument();
  });

  it("calls onClick when clicked", () => {
    const onClick = vi.fn();
    render(<Chip label="Java" onClick={onClick} />);
    fireEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("applies an active-state class difference when active is true vs false", () => {
    const { rerender } = render(<Chip label="Java" active={false} />);
    const button = screen.getByRole("button");
    expect(button.className).not.toContain("text-background");

    rerender(<Chip label="Java" active={true} color="java" />);
    expect(button.className).toContain("text-background");
    expect(button.className).toContain("bg-java");
  });
});
