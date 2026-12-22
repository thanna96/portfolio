import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { TerminalWindow } from "./TerminalWindow";

const href = "https://example.com/";

function renderTerminal() {
  const close = vi.fn();
  const view = render(
    <TerminalWindow
      visible
      close={close}
      title="cmd.exe"
      icon="/command-prompt.svg"
      program="Example"
      href={href}
    />,
  );
  return { close, ...view };
}

// Each line schedules the next one after rendering, so step through them.
async function finishLoading() {
  for (let step = 0; step < 10; step += 1) {
    await act(() => vi.advanceTimersByTimeAsync(350));
  }
}

describe("TerminalWindow", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("loads, opens the page in a new tab and closes itself", async () => {
    const tab = { opener: window, location: { href: "" } };
    const open = vi
      .spyOn(window, "open")
      .mockReturnValue(tab as unknown as Window);
    const { close } = renderTerminal();
    await act(() => vi.advanceTimersByTimeAsync(350));
    expect(screen.getByText("C:\\>Example.exe")).toBeInTheDocument();
    expect(open).not.toHaveBeenCalled();
    await finishLoading();
    expect(open).toHaveBeenCalledTimes(1);
    expect(tab).toEqual({ opener: null, location: { href } });
    expect(close).toHaveBeenCalledTimes(1);
  });

  it("stays open with a link when the browser blocks the new tab", async () => {
    vi.spyOn(window, "open").mockReturnValue(null);
    const { close } = renderTerminal();
    await finishLoading();
    expect(close).not.toHaveBeenCalled();
    expect(screen.getByRole("link", { name: "Open Example" })).toHaveAttribute(
      "href",
      href,
    );
  });

  it("does not open the page when closed while loading", async () => {
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    const { unmount } = renderTerminal();
    await act(() => vi.advanceTimersByTimeAsync(350));
    unmount();
    await finishLoading();
    expect(open).not.toHaveBeenCalled();
  });
});
