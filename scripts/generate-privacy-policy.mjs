import { readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const sourcePath = resolve(projectRoot, "src/model/entities/privacyPolicyContent.json");
const outputPath = resolve(projectRoot, "docs/publicacao/politica-de-privacidade.html");
const content = JSON.parse(await readFile(sourcePath, "utf8"));

const assertNoTrailingWhitespace = (value, label) => {
  const lineIndex = value.split(/\r?\n/).findIndex((line) => /[ \t]+$/.test(line));
  if (lineIndex !== -1) {
    throw new Error(`${label} contém espaço em branco no final da linha ${lineIndex + 1}.`);
  }
};

const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

const sections = content.sections
  .map((section) => {
    const paragraphs = section.paragraphs
      .map((paragraph) =>
        `<p>${escapeHtml(paragraph).replace("{updatedAt}", escapeHtml(content.updatedAt))}</p>`
      )
      .join("\n");
    const contact =
      section.id === "contato"
        ? `<address><a href="mailto:${escapeHtml(content.contactEmail)}">${escapeHtml(content.contactEmail)}</a></address>`
        : "";
    return `<section aria-labelledby="${escapeHtml(section.id)}">
      <h2 id="${escapeHtml(section.id)}">${escapeHtml(section.title)}</h2>
      ${paragraphs}
      ${contact}
    </section>`;
  })
  .join("\n");

const html = `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Política de Privacidade do aplicativo educacional FatiaMática.">
  <title>Política de Privacidade — ${escapeHtml(content.appName)}</title>
  <style>
    :root {
      color-scheme: light;
      font-family: Arial, Helvetica, sans-serif;
      color: #261911;
      background: #FBEAD2;
      line-height: 1.65;
    }
    * { box-sizing: border-box; }
    body { margin: 0; padding: 1.25rem; }
    main {
      width: min(100%, 52rem);
      margin: 0 auto;
      padding: clamp(1.25rem, 4vw, 2.5rem);
      border-radius: 1.25rem;
      background: #FFFDF8;
      box-shadow: 0 0.5rem 1.5rem rgb(38 25 17 / 12%);
    }
    h1, h2 { line-height: 1.25; }
    h1 { margin-top: 0; font-size: clamp(1.7rem, 5vw, 2.25rem); }
    h2 { margin: 0; font-size: 1.25rem; }
    section { padding: 1.25rem 0; border-top: 1px solid #E4CBB0; }
    section p { margin: 0.75rem 0 0; }
    .meta { color: #6A4F3E; }
    a { color: #A63308; overflow-wrap: anywhere; }
    a:hover { color: #7C2D12; }
    a:focus-visible { outline: 3px solid #A63308; outline-offset: 3px; }
    address { margin-top: 0.75rem; font-style: normal; font-weight: 700; }
    @media (max-width: 35rem) {
      body { padding: 0.75rem; }
      main { padding: 1.1rem; border-radius: 0.9rem; }
    }
    @media print {
      body { padding: 0; background: #fff; }
      main { width: 100%; padding: 0; box-shadow: none; }
    }
  </style>
</head>
<body>
  <main>
    <header>
      <p class="meta">${escapeHtml(content.appName)} · versão ${escapeHtml(content.appVersion)}</p>
      <h1>Política de Privacidade</h1>
      <p class="meta">Atualizada em ${escapeHtml(content.updatedAt)}</p>
    </header>
    ${sections}
  </main>
</body>
</html>
`.replace(/[ \t]+(?=\r?$)/gm, "");

assertNoTrailingWhitespace(html, "HTML gerado");

if (process.argv.includes("--check")) {
  const existingHtml = await readFile(outputPath, "utf8");
  assertNoTrailingWhitespace(existingHtml, "HTML público");
  if (existingHtml !== html) {
    throw new Error("O HTML público está desatualizado; execute node scripts/generate-privacy-policy.mjs.");
  }
  console.info("HTML público sincronizado com a fonte da política.");
} else {
  await writeFile(outputPath, html, "utf8");
  console.info(`Política gerada em ${outputPath}`);
}
