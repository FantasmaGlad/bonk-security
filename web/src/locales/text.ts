import type { ReactNode } from "react";

export type Text = {
  lang: "en" | "fr";
  path: string;
  title: string;
  description: string;
  lead: string;
  key: string;
  labels: [string, string, string, string, string];
  report: string;
  steps: [string, string, ReactNode];
  file: string;
  policy: string;
  history: string;
  events: [string, string][];
  other: { href: string; lang: string; label: string };
};
