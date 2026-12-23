import { useState } from "react";

import { DesktopIcon } from "./DesktopIcon";

import type { DesktopIconDefinition } from "../utils/desktopTypes";

export function DesktopIconGroup({ icons, isFolder }: DesktopIconGroupProps) {
  // Folders wrap to the window width. The desktop fills columns downwards and
  // uses fewer rows on short screens so none end up behind the taskbar.
  const layoutClassName = isFolder
    ? "m-1 grid grid-cols-[repeat(auto-fill,92px)] gap-x-1 gap-y-2 sm:m-4 sm:gap-x-2"
    : "m-4 inline-grid gap-2 grid-flow-col grid-rows-4 [@media(min-height:431px)_and_(max-height:650px)]:grid-rows-3 [@media(max-height:430px)]:grid-rows-2";
  const [focused, setFocused] = useState<string>("");

  return (
    <div>
      <div className={layoutClassName}>
        {icons.map((icon) => (
          <DesktopIcon
            isFolder={isFolder}
            key={icon.id}
            focused={focused}
            setFocused={setFocused}
            {...icon}
          />
        ))}
      </div>
    </div>
  );
}

export default DesktopIconGroup;

type DesktopIconGroupProps = {
  icons: DesktopIconDefinition[];
  isFolder: boolean;
};
