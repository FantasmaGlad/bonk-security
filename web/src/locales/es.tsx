// SPDX-License-Identifier: MIT
// SPDX-FileCopyrightText: 2026 FantasmaGlad
import { ADVISORY, MAIL } from "../links";
import type { Text } from "./text";

export const ES: Text = {
  lang: "es",
  copy: ["Copiar", "Copiado"],
  title: "Seguridad de Bonk",
  description:
    "Informe en privado una vulnerabilidad de Bonk: clave OpenPGP, huella y security.txt firmado.",
  lead: "Informe en privado las vulnerabilidades de cualquier repositorio o servicio de Bonk. Cifre el informe con la clave indicada abajo.",
  key: "Clave",
  labels: ["Identidad", "Huella", "Algoritmos", "Caducidad", "Archivos"],
  report: "Notificar",
  steps: [
    "1. Descargue la clave y compare su huella con la indicada arriba:",
    "2. Cifre el informe. Adjunte su propia clave pública para recibir una respuesta cifrada:",
    <>
      3. Envíe el archivo cifrado a <a href={`mailto:${MAIL}`}>{MAIL}</a>, o abra un{" "}
      <a href={ADVISORY}>informe privado en GitHub</a>.
    </>,
  ],
  file: "informe.txt",
  scope: {
    title: "Alcance",
    terms: [
      [
        "Incluido",
        "La última versión publicada de Bonk, el catálogo firmado, los repositorios de paquetes y los scripts de instalación, los sitios, el tap de Homebrew, el overlay de Gentoo, las copias en GitLab y los flujos de trabajo.",
      ],
      [
        "Plazos",
        "Acuse de recibo en 7 días, primer análisis en 30 días, divulgación con la corrección en 90 días.",
      ],
    ],
  },
  policy: "Política completa:",
  history: "Historial",
  events: [
    ["2026-11-01", "Puesta en servicio de este sitio."],
    ["2026-10-31", "Puesta en servicio de la clave actual."],
  ],
};
