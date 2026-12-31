import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Toast } from "./Toast";

describe("Toast", () => {
  it("renders the message text", () => {
    render(<Toast message="Level up!" show={true} />);
    expect(screen.getByText("Level up!")).toBeInTheDocument();
  });

  it("shows a visible transform when show is true", () => {
    render(<Toast message="Level up!" show={true} />);
    expect(screen.getByRole("status").className).toContain("translate-y-0");
  });

  it("shows a hidden transform when show is false", () => {
    render(<Toast message="Level up!" show={false} />);
    expect(screen.getByRole("status").className).toContain("translate-y-32");
  });
});
