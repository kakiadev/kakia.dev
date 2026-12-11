export interface Product {
  name: string;
  slug?: string;
  summary: string;
  status: string;
  live: boolean;
  repo?: string;
}

export const products: Product[] = [
  {
    name: "Kakia Wiki",
    slug: "wiki",
    summary: "A MediaWiki-style wiki engine rebuilt on Astro. Runs on Cloudflare Workers and D1.",
    status: "Open source",
    live: true,
    repo: "https://github.com/kakiadev/wiki",
  },
  {
    name: "Kakia DB",
    slug: "db",
    summary: "A native macOS database client, written in Swift.",
    status: "Open source",
    live: true,
    repo: "https://github.com/kakiadev/db",
  },
  {
    name: "shellrewind",
    slug: "shellrewind",
    summary: "Spotify Wrapped, but for your terminal: your year in shell commands. Fully offline.",
    status: "Open source",
    live: true,
    repo: "https://github.com/kakiadev/shellrewind",
  },
  {
    name: "Epicenter",
    slug: "epicenter",
    summary: "Agent skills that keep your AI on the one thing you are building, not everything it can.",
    status: "Open source",
    live: true,
    repo: "https://github.com/kakiadev/epicenter",
  },
  {
    name: "Rust apps",
    summary: "Fast, memory-safe tools written in Rust.",
    status: "Next",
    live: false,
  },
];
