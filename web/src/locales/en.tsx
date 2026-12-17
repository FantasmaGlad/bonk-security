import { ADVISORY, MAIL } from "../links";
import type { Text } from "./text";

export const EN: Text = {
  lang: "en",
  copy: ["Copy", "Copied"],
  path: "/",
  title: "Bonk security",
  description:
    "Report a Bonk vulnerability privately: OpenPGP key, fingerprint and signed security.txt.",
  lead: "Report vulnerabilities in Bonk, its websites or its signed package repositories privately. Encrypt the report with the key below.",
  key: "Key",
  labels: ["Identity", "Fingerprint", "Algorithms", "Expires", "Files"],
  report: "Report",
  steps: [
    "1. Fetch the key and check its fingerprint against the one above:",
    "2. Encrypt the report. Attach your own public key to get an encrypted reply:",
    <>
      3. Send the encrypted file to <a href={`mailto:${MAIL}`}>{MAIL}</a>, or open a{" "}
      <a href={ADVISORY}>private GitHub report</a>.
    </>,
  ],
  file: "report.txt",
  policy: "Full policy:",
  history: "History",
  events: [
    ["2026-11-01", "Site put into service."],
    ["2026-10-31", "Current key put into service."],
  ],
  other: { href: "/fr/", lang: "fr", label: "Français" },
};
