import { Fragment } from "react";
import type { KeyFacts } from "./key";
import { MAIL, POLICY, SITE } from "./links";
import { EN } from "./locales/en";
import { FR } from "./locales/fr";
import type { Text } from "./locales/text";

const urlOf = (text: Text): string => `${SITE}${text.path}`;

function Head({ text }: { text: Text }) {
  return (
    <head>
      <meta charSet="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>{text.title}</title>
      <meta name="description" content={text.description} />
      <link rel="canonical" href={urlOf(text)} />
      <link rel="alternate" hrefLang="en" href={`${SITE}/`} />
      <link rel="alternate" hrefLang="fr" href={`${SITE}/fr/`} />
      <link rel="icon" href="/logo.png" />
      <link rel="stylesheet" href="/site.css" />
      <script src="/copy.js" defer />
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
        <dd>{keyFacts.identity}</dd>
        <dt>{fingerprint}</dt>
        <dd>
          <code>{keyFacts.fingerprint}</code>
        </dd>
        <dt>{algorithms}</dt>
        <dd>{keyFacts.algorithms.join(", ")}</dd>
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

function Footer({ text }: { text: Text }) {
  return (
    <footer>
      <p>
        <a href="https://bonk-os.app">bonk-os.app</a> · <a href="https://docs.bonk-os.app">docs</a>{" "}
        · <a href="https://packages.bonk-os.app">packages</a> ·{" "}
        <a href="https://catalog.bonk-os.app">catalog</a> ·{" "}
        <a href="https://github.com/FantasmaGlad/Bonk">GitHub</a> ·{" "}
        <a href={text.other.href} lang={text.other.lang} hrefLang={text.other.lang}>
          {text.other.label}
        </a>
      </p>
    </footer>
  );
}

function Page({ text, keyFacts }: { text: Text; keyFacts: KeyFacts }) {
  return (
    <html lang={text.lang}>
      <Head text={text} />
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
        <Footer text={text} />
      </body>
    </html>
  );
}

export const pages = (keyFacts: KeyFacts) =>
  [EN, FR].map((text) => ({
    path: `${text.path.slice(1)}index.html`,
    url: urlOf(text),
    page: <Page text={text} keyFacts={keyFacts} />,
  }));
