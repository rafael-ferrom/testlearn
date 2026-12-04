import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import Action from "./Action";

describe("Actions", () => {
  test("Error for have mopre buttons", () => {
    render(<Action></Action>);
    expect(() => screen.getByRole("button")).toThrow();
  });
  test("Find button for label", () => {
    render(<Action />);
    expect(screen.getByRole("button", { name: "Save" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Cancel" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Delete" })).toBeInTheDocument();
  });
  test("renderiza os três botões", () => {
    render(<Action />);

    expect(screen.getAllByRole("button")).toHaveLength(3);
  });
});
