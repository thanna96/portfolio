import imageFile from "../files/icons/Windows 2000 Bitmap Image-4.png";
import bookmarkIcon from "../files/icons/Windows 2000 Internet Document-5.png";
import textDocument from "../files/icons/Windows 2000 Text Document-2.png";
import { projects } from "../utils/projects";

import type { DesktopIconDefinition } from "../utils/desktopTypes";
import type { ProjectId } from "../utils/projects";

export const getMyDocsIcons = (
  openProfile: () => void,
  openResume: () => void,
): DesktopIconDefinition[] => [
  {
    id: "my-resume",
    text: "My Resume",
    image: textDocument,
    onClick: openResume,
  },
  {
    id: "profile-picture",
    text: "Profile Picture",
    image: imageFile,
    onClick: openProfile,
  },
];
export const languageIcons: DesktopIconDefinition[] = [
  {
    id: "javascript",
    text: "Javascript",
    image: bookmarkIcon,
    href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
  },
  {
    id: "react",
    text: "React",
    image: bookmarkIcon,
    href: "https://react.dev/learn",
  },
  {
    id: "angular",
    text: "Angular",
    image: bookmarkIcon,
    href: "https://angular.dev/overview",
  },
  {
    id: "java",
    text: "Java",
    image: bookmarkIcon,
    href: "https://docs.oracle.com/en/java/",
  },
  {
    id: "c",
    text: "C",
    image: bookmarkIcon,
    href: "https://devdocs.io/c/",
  },
  {
    id: "python",
    text: "Python",
    image: bookmarkIcon,
    href: "https://docs.python.org/3/",
  },
  {
    id: "sql",
    text: "SQL",
    image: bookmarkIcon,
    href: "https://learn.microsoft.com/en-us/sql/",
  },
];
export const getProjectIcons = (
  openProject: (id: ProjectId) => void,
): DesktopIconDefinition[] =>
  projects.map(({ id, text }) => ({
    id,
    text,
    image: "/command-prompt.svg",
    onClick: () => openProject(id),
  }));
export const bookmarkIcons: DesktopIconDefinition[] = [
  {
    id: "twitter",
    text: "Twitter",
    image: bookmarkIcon,
    href: "https://twitter.com/ThomasHanna96",
  },
  {
    id: "linkedin",
    text: "LinkedIn",
    image: bookmarkIcon,
    href: "https://www.linkedin.com/in/thomashanna96/",
  },
  {
    id: "github",
    text: "Github",
    image: bookmarkIcon,
    href: "https://github.com/thanna96",
  },
];
