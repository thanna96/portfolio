import imageIcon from "../files/icons/Windows 2000 Bitmap Image-4.png";
import folderIcon from "../files/icons/Windows 2000 Closed Folder-6.png";
import computer from "../files/icons/Windows 2000 My Computer-3.png";
import documentIcon from "../files/icons/Windows 2000 Text Document-2.png";
import internet from "../files/icons/Windows 2000 The Internet-2.png";
import { projects } from "./projects";

import type { WindowId } from "./desktopTypes";
import type { ProjectId } from "./projects";

type WindowMetadata = { title: string; icon: string };

const terminalWindow = (program: string): WindowMetadata => ({
  title: `C:\\WINNT\\system32\\cmd.exe - ${program}`,
  icon: "/command-prompt.svg",
});

const projectWindows = Object.fromEntries(
  projects.map(({ id, program }) => [id, terminalWindow(program)]),
) as Record<ProjectId, WindowMetadata>;

export const windowMetadata: Record<WindowId, WindowMetadata> = {
  minesweeper: { title: "Minesweeper", icon: "/minesweeper.svg" },
  minesweeper_launcher: terminalWindow("Minesweeper"),
  my_information: { title: "About This Person", icon: computer },
  internet: { title: "Internet Explorer", icon: internet },
  my_documents: { title: "My Documents", icon: folderIcon },
  my_languages: { title: "Favorite Languages", icon: folderIcon },
  my_projects: { title: "My Projects", icon: folderIcon },
  my_bookmarks: { title: "Bookmarks", icon: folderIcon },
  ...projectWindows,
  contact: { title: "New Message - Outlook Express", icon: documentIcon },
  resume: { title: "Thomas Hanna Resume", icon: documentIcon },
  profile_picture: { title: "Profile Picture - Paint", icon: imageIcon },
};

export const desktopShortcuts: { id: WindowId; text: string }[] = [
  { id: "my_information", text: "My Information" },
  { id: "internet", text: "Internet Explorer" },
  { id: "my_documents", text: "My Documents" },
  { id: "my_languages", text: "Favorite Languages" },
  { id: "my_projects", text: "Projects" },
  { id: "my_bookmarks", text: "Bookmarks" },
  { id: "minesweeper", text: "Minesweeper" },
];
