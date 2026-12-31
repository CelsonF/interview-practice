import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AccordionCard } from "./AccordionCard";

describe("AccordionCard", () => {
  it("does not render body content when defaultOpen is omitted", () => {
    render(<AccordionCard title="Question?">Body content</AccordionCard>);
    expect(screen.queryByText("Body content")).not.toBeInTheDocument();
  });

  it("does not render body content when defaultOpen is false", () => {
    render(
      <AccordionCard title="Question?" defaultOpen={false}>
        Body content
      </AccordionCard>,
    );
    expect(screen.queryByText("Body content")).not.toBeInTheDocument();
  });

  it("renders body content when defaultOpen is true", () => {
    render(
      <AccordionCard title="Question?" defaultOpen={true}>
        Body content
      </AccordionCard>,
    );
    expect(screen.getByText("Body content")).toBeInTheDocument();
  });

  it("toggles body visibility when the header is clicked", () => {
    render(<AccordionCard title="Question?">Body content</AccordionCard>);

    const header = screen.getByRole("button", { name: /question\?/i });
    expect(screen.queryByText("Body content")).not.toBeInTheDocument();

    fireEvent.click(header);
    expect(screen.getByText("Body content")).toBeInTheDocument();

    fireEvent.click(header);
    expect(screen.queryByText("Body content")).not.toBeInTheDocument();
  });

  it("reflects open state via aria-expanded", () => {
    render(<AccordionCard title="Question?">Body content</AccordionCard>);
    const header = screen.getByRole("button", { name: /question\?/i });

    expect(header).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(header);
    expect(header).toHaveAttribute("aria-expanded", "true");
  });

  it("renders the eyebrow before the title when provided", () => {
    render(
      <AccordionCard title="Question?" eyebrow="Q1">
        Body content
      </AccordionCard>,
    );
    expect(screen.getByText("Q1")).toBeInTheDocument();
  });
});
