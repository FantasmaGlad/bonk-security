// SPDX-License-Identifier: MIT
// SPDX-FileCopyrightText: 2026 FantasmaGlad
import { ADVISORY, MAIL } from "../links";
import type { Text } from "./text";

export const FR: Text = {
  lang: "fr",
  copy: ["Copier", "Copié"],
  title: "Sécurité de Bonk",
  description:
    "Signaler en privé une faille de Bonk : clé OpenPGP, empreinte et security.txt signé.",
  lead: "Signalez en privé les failles de tout dépôt ou service de Bonk. Chiffrez le rapport avec la clé ci-dessous.",
  key: "Clé",
  labels: ["Identité", "Empreinte", "Algorithmes", "Expiration", "Fichiers"],
  report: "Signaler",
  steps: [
    "1. Récupérez la clé et comparez son empreinte avec celle ci-dessus :",
    "2. Chiffrez le rapport. Joignez votre propre clé publique pour recevoir une réponse chiffrée :",
    <>
      3. Envoyez le fichier chiffré à <a href={`mailto:${MAIL}`}>{MAIL}</a>, ou ouvrez un{" "}
      <a href={ADVISORY}>signalement privé sur GitHub</a>.
    </>,
  ],
  file: "rapport.txt",
  scope: {
    title: "Périmètre",
    terms: [
      [
        "Couvert",
        "La dernière version publiée de Bonk, le catalogue signé, les dépôts de paquets et les scripts d'installation, les sites, le tap Homebrew, l'overlay Gentoo, les copies GitLab et les workflows.",
      ],
      [
        "Objectifs",
        "Accusé de réception sous 7 jours, première analyse sous 30 jours, divulgation avec le correctif sous 90 jours.",
      ],
    ],
  },
  policy: "Politique complète :",
  history: "Historique",
  events: [
    ["2026-11-01", "Publication de ce site."],
    ["2026-10-31", "Mise en service de la clé actuelle."],
  ],
};
