import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Hero } from "./Hero";

describe("Hero", () => {
  it("renders the kicker and title", () => {
    render(<Hero kicker="Tell me about yourself" title="Your story" />);
    expect(screen.getByText("Tell me about yourself")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 1, name: "Your story" }),
    ).toBeInTheDocument();
  });

  it("renders lead text when provided", () => {
    render(<Hero kicker="Kicker" title="Title" lead="Decore a estrutura." />);
    expect(screen.getByText("Decore a estrutura.")).toBeInTheDocument();
  });

  it("omits the lead paragraph when not provided", () => {
    const { container } = render(<Hero kicker="Kicker" title="Title" />);
    expect(container.querySelector("p")).toBeNull();
  });

  it("renders JSX title and lead content", () => {
    render(
      <Hero
        kicker="Kicker"
        title={
          <>
            Say it <span className="text-amber">before</span> you read it.
          </>
        }
        lead={
          <>
            Decore a <b>estrutura</b>, não o texto.
          </>
        }
      />,
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Say it before you read it.",
    );
    expect(screen.getByText("estrutura")).toBeInTheDocument();
  });

  it("merges in the className prop", () => {
    const { container } = render(
      <Hero kicker="Kicker" title="Title" className="custom-class" />,
    );
    expect(container.firstChild).toHaveClass("custom-class");
  });
});
