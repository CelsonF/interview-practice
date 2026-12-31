import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StackBadge } from "./StackBadge";

describe("StackBadge", () => {
  it("renders the Java label", () => {
    render(<StackBadge stack="java" />);
    expect(screen.getByText("Java")).toBeInTheDocument();
  });

  it("renders the C# / .NET label", () => {
    render(<StackBadge stack="csharp" />);
    expect(screen.getByText("C# / .NET")).toBeInTheDocument();
  });

  it("renders the React label", () => {
    render(<StackBadge stack="react" />);
    expect(screen.getByText("React")).toBeInTheDocument();
  });

  it("renders the Angular label", () => {
    render(<StackBadge stack="angular" />);
    expect(screen.getByText("Angular")).toBeInTheDocument();
  });

  it("applies an additional className when provided", () => {
    render(<StackBadge stack="java" className="extra-class" />);
    expect(screen.getByText("Java")).toHaveClass("extra-class");
  });
});
