import { describe, it, expect, vi } from "vitest";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { ErrorBoundary } from "../ErrorBoundary.jsx";

function ThrowingComponent({ shouldThrow }) {
  if (shouldThrow) {
    throw new Error("Horizon Network Timeout");
  }
  return <div>Safe Content</div>;
}

describe("ErrorBoundary Component", () => {
  it("renders children normally when no error occurs", () => {
    const { container } = render(
      <ErrorBoundary>
        <ThrowingComponent shouldThrow={false} />
      </ErrorBoundary>
    );
    expect(container.textContent).toContain("Safe Content");
  });

  it("catches errors and renders fallback UI with retry", () => {
    // Suppress console.error in test output for intentional render error
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});

    const { container } = render(
      <ErrorBoundary>
        <ThrowingComponent shouldThrow={true} />
      </ErrorBoundary>
    );

    expect(container.textContent).toContain("Something went wrong");
    expect(container.textContent).toContain("Horizon Network Timeout");
    expect(container.querySelector(".stellar-ui-btn")).toBeTruthy();

    spy.mockRestore();
  });

  it("passes the error and a reset callback to a fallback render function", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    const onError = vi.fn();
    const onReset = vi.fn();
    const fallback = vi.fn((error, reset) => (
      <button type="button" onClick={reset}>
        Reset after: {error.message}
      </button>
    ));
    const tree = (shouldThrow) => (
      <ErrorBoundary fallback={fallback} onError={onError} onReset={onReset}>
        <ThrowingComponent shouldThrow={shouldThrow} />
      </ErrorBoundary>
    );

    const { container, rerender } = render(tree(true));
    const button = container.querySelector("button");
    expect(button.textContent).toBe("Reset after: Horizon Network Timeout");
    expect(container.querySelector(".stellar-ui-error-boundary")).toBeNull();
    expect(onError).toHaveBeenCalledTimes(1);
    expect(onError).toHaveBeenCalledWith(
      expect.objectContaining({ message: "Horizon Network Timeout" }),
      expect.objectContaining({ componentStack: expect.any(String) })
    );
    expect(onReset).not.toHaveBeenCalled();

    // The fallback stays until reset, even once the child would render again.
    rerender(tree(false));
    expect(container.textContent).not.toContain("Safe Content");
    fireEvent.click(container.querySelector("button"));
    expect(onReset).toHaveBeenCalledTimes(1);
    expect(container.textContent).toBe("Safe Content");

    spy.mockRestore();
  });

  it("shows the fallback again when the child still throws after a reset", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    const onError = vi.fn();
    const onReset = vi.fn();

    const { container } = render(
      <ErrorBoundary onError={onError} onReset={onReset}>
        <ThrowingComponent shouldThrow={true} />
      </ErrorBoundary>
    );
    fireEvent.click(container.querySelector(".stellar-ui-btn"));

    expect(onReset).toHaveBeenCalledTimes(1);
    expect(onError).toHaveBeenCalledTimes(2);
    expect(container.textContent).toContain("Horizon Network Timeout");

    spy.mockRestore();
  });
});
