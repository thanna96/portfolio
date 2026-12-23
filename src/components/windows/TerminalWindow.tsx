import { useEffect, useEffectEvent, useState } from "react";

import { RetroWindow } from "./RetroWindow";

import type { WindowProps } from "./windowTypes";

type TerminalWindowProps = WindowProps & {
  title: string;
  icon: string;
  /** Executable name shown at the prompt, without its extension. */
  program: string;
} & (
    { href: string; onLaunch?: never } | { onLaunch: () => void; href?: never }
  );

// Browsers only allow a new tab for a few seconds after a click, so keep the
// whole sequence short.
const LINE_DELAY_MS = 350;

function openInNewTab(href: string) {
  // The "noopener" feature makes window.open always return null, which would
  // hide a blocked popup, so the opener is cleared by hand instead.
  const tab = window.open("", "_blank");
  if (!tab) return false;
  tab.opener = null;
  tab.location.href = href;
  return true;
}

/**
 * Plays a program launch, then closes itself after opening the program: a page
 * in a new tab, or another desktop window through onLaunch.
 */
export function TerminalWindow({
  visible,
  close,
  title,
  icon,
  program,
  href,
  onLaunch,
}: TerminalWindowProps) {
  const lines = [
    `C:\\>${program}.exe`,
    `Loading ${program}...`,
    "Initializing modules......... OK",
    onLaunch
      ? "Laying mines................. OK"
      : "Connecting to server......... OK",
    "Starting application......... OK",
  ];
  const lineCount = lines.length;
  const [shown, setShown] = useState(0);
  const [blocked, setBlocked] = useState(false);

  const launch = useEffectEvent(() => {
    if (href !== undefined && !openInNewTab(href)) {
      setBlocked(true);
      return;
    }
    onLaunch?.();
    close();
  });

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (shown < lineCount) setShown(shown + 1);
      else launch();
    }, LINE_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [shown, lineCount]);

  return (
    <RetroWindow
      visible={visible}
      close={close}
      title={title}
      icon={icon}
      width={560}
      height={300}
      contentClassName="terminal-screen"
    >
      <div role="log" aria-label={`${program} startup`}>
        <p>Microsoft Windows 2000 [Version 5.00.2195]</p>
        <p>(C) Copyright 1985-2000 Microsoft Corp.</p>
        <br />
        {lines.slice(0, shown).map((line) => (
          <p key={line}>{line}</p>
        ))}
        {blocked && (
          <p>
            Your browser blocked the new tab.{" "}
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
            >
              Open {program}
            </a>
          </p>
        )}
        <span className="terminal-cursor" aria-hidden="true" />
      </div>
    </RetroWindow>
  );
}

export default TerminalWindow;
