import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Panel } from "./Panel";

describe("Panel", () => {
  it("renders its children", () => {
    render(<Panel>hello</Panel>);
    expect(screen.getByText("hello")).toBeInTheDocument();
  });
});
