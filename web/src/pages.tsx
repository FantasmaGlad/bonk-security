// SPDX-License-Identifier: MIT
// SPDX-FileCopyrightText: 2026 FantasmaGlad
import { Fragment } from "react";
import { Alternates, LanguageLinks, Preview, Structured } from "./head";
import type { KeyFacts } from "./key";
import { LANGUAGES, type Language, type LanguageEntry, pathOf, urlOf } from "./languages";
import { MAIL, POLICY } from "./links";
import { AR } from "./locales/ar";
import { EN } from "./locales/en";
import { ES } from "./locales/es";
import { FR } from "./locales/fr";
import { HI } from "./locales/hi";
import type { Text } from "./locales/text";
import { ZH } from "./locales/zh";

export const TEXTS: Record<Language, Text> = { en: EN, fr: FR, es: ES, zh: ZH, hi: HI, ar: AR };

function Head({ language, text }: { language: LanguageEntry; text: Text }) {
  return (
    <head>
      <meta charSet="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>{text.title}</title>
      <meta name="description" content={text.description} />
      <link rel="canonical" href={urlOf(language.code)} />
      <Alternates />
      <Preview language={language} text={text} />
      <link rel="icon" href="/logo.png" />
      <link rel="stylesheet" href="/site.css" />
      <script src="/copy.js" defer />
      <Structured language={language} text={text} />
    </head>
  );
}

function KeySection({ text, keyFacts }: { text: Text; keyFacts: KeyFacts }) {
  const [identity, fingerprint, algorithms, expires, files] = text.labels;
  return (
    <section>
      <h2>{text.key}</h2>
      <dl>
        <dt>{identity}</dt>
        <dd>
          <bdi dir="ltr">{keyFacts.identity}</bdi>
        </dd>
        <dt>{fingerprint}</dt>
        <dd>
          <code>{keyFacts.fingerprint}</code>
        </dd>
        <dt>{algorithms}</dt>
        <dd>
          <bdi dir="ltr">{keyFacts.algorithms.join(", ")}</bdi>
        </dd>
        <dt>{expires}</dt>
        <dd>{keyFacts.expires}</dd>
        <dt>{files}</dt>
        <dd>
          <a href="/security.asc">security.asc</a> ·{" "}
          <a href="/.well-known/security.txt">security.txt</a>
        </dd>
      </dl>
    </section>
  );
}

function ReportSection({ text }: { text: Text }) {
  return (
    <section>
      <h2>{text.report}</h2>
      <p>{text.steps[0]}</p>
      <pre>
        <code>{`gpg --locate-keys ${MAIL}\ngpg --fingerprint ${MAIL}`}</code>
      </pre>
      <p>{text.steps[1]}</p>
      <pre>
        <code>{`gpg --armor --encrypt --recipient ${MAIL} ${text.file}`}</code>
      </pre>
      <p>{text.steps[2]}</p>
    </section>
  );
}

function Terms({ terms }: { terms: [string, string][] }) {
  return (
    <dl>
      {terms.map(([term, definition]) => (
        <Fragment key={term}>
          <dt>{term}</dt>
          <dd>{definition}</dd>
        </Fragment>
      ))}
    </dl>
  );
}

function ScopeSection({ text }: { text: Text }) {
  return (
    <section>
      <h2>{text.scope.title}</h2>
      <Terms terms={text.scope.terms} />
      <p>
        {text.policy} <a href={POLICY}>docs.bonk-os.app</a>.
      </p>
    </section>
  );
}

function HistorySection({ text }: { text: Text }) {
  return (
    <section>
      <h2>{text.history}</h2>
      <Terms terms={text.events} />
    </section>
  );
}

function Footer({ language }: { language: LanguageEntry }) {
  return (
    <footer>
      <p>
        <a href="https://bonk-os.app">bonk-os.app</a> · <a href="https://docs.bonk-os.app">docs</a>{" "}
        · <a href="https://packages.bonk-os.app">packages</a> ·{" "}
        <a href="https://catalog.bonk-os.app">catalog</a> ·{" "}
        <a href="https://discord.bonk-os.app">discord</a> ·{" "}
        <a href="https://github.com/FantasmaGlad/Bonk">GitHub</a>
        <LanguageLinks current={language} />
      </p>
    </footer>
  );
}

type PageProps = { language: LanguageEntry; text: Text; keyFacts: KeyFacts };

function Page({ language, text, keyFacts }: PageProps) {
  return (
    <html lang={language.tag} dir={language.dir}>
      <Head language={language} text={text} />
      <body data-copy={text.copy[0]} data-copied={text.copy[1]}>
        <main>
          <header>
            <h1>{text.title}</h1>
            <p className="lead">{text.lead}</p>
          </header>
          <KeySection text={text} keyFacts={keyFacts} />
          <ReportSection text={text} />
          <ScopeSection text={text} />
          <HistorySection text={text} />
        </main>
        <Footer language={language} />
      </body>
    </html>
  );
}

export const pages = (keyFacts: KeyFacts) =>
  LANGUAGES.map((language) => ({
    path: `${pathOf(language.code).slice(1)}index.html`,
    url: urlOf(language.code),
    page: <Page language={language} text={TEXTS[language.code]} keyFacts={keyFacts} />,
  }));
