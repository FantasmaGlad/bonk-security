// SPDX-License-Identifier: MIT
// SPDX-FileCopyrightText: 2026 FantasmaGlad
import type { ReactNode } from "react";
import type { Language } from "../languages";

export type Text = {
  lang: Language;
  copy: [string, string];
  title: string;
  description: string;
  lead: string;
  key: string;
  labels: [string, string, string, string, string];
  report: string;
  steps: [string, string, ReactNode];
  file: string;
  scope: { title: string; terms: [string, string][] };
  policy: string;
  history: string;
  events: [string, string][];
};
