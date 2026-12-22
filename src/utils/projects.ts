export type ProjectId =
  | "portfolio-website"
  | "calculator-web-app"
  | "ai-risk-intelligence-platform"
  | "ecommerce-store"
  | "crypto-chat"
  | "termgrid"
  | "az-auto";

type Project = {
  id: ProjectId;
  text: string;
  /** Executable name shown in the terminal, without its extension. */
  program: string;
  href: string;
};

/** Each project launches from its own terminal window, keyed by its id. */
export const projects: Project[] = [
  {
    id: "portfolio-website",
    text: "Portfolio Website",
    program: "Portfolio",
    href: "/",
  },
  {
    id: "calculator-web-app",
    text: "Calculator Web App",
    program: "Calculator",
    href: "https://github.com/thanna96/calculator-web-app",
  },
  {
    id: "ai-risk-intelligence-platform",
    text: "AI Risk Intelligence Platform",
    program: "AIRiskPlatform",
    href: "https://github.com/thanna96/lenses-hackathon",
  },
  {
    id: "ecommerce-store",
    text: "Ecommerce Store",
    program: "EcommerceStore",
    href: "https://test-store-thomas-hanna.netlify.app/",
  },
  {
    id: "crypto-chat",
    text: "Crypto Chat",
    program: "CryptoChat",
    href: "https://cryptochat-next.onrender.com/",
  },
  {
    id: "termgrid",
    text: "Termgrid",
    program: "Termgrid",
    href: "https://app.termgrid.com/",
  },
  {
    id: "az-auto",
    text: "AZ-Auto",
    program: "AZ-Auto",
    href: "https://az-auto.netlify.app/",
  },
];
