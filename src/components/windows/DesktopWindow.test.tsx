import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import { projects } from "../../utils/projects";
import { DesktopWindow } from "./DesktopWindow";

afterEach(cleanup);

describe("DesktopWindow projects", () => {
  it.each(projects)(
    "launches $text from a terminal",
    async ({ id, text, program }) => {
      const user = userEvent.setup();
      const onOpen = vi.fn();
      const { unmount } = render(
        <DesktopWindow id="my_projects" onClose={vi.fn()} onOpen={onOpen} />,
      );
      await user.click(await screen.findByRole("button", { name: text }));
      expect(onOpen).toHaveBeenCalledWith(id);
      unmount();

      render(<DesktopWindow id={id} onClose={vi.fn()} onOpen={vi.fn()} />);
      expect(
        await screen.findByRole("log", { name: `${program} startup` }),
      ).toBeInTheDocument();
    },
  );
});
