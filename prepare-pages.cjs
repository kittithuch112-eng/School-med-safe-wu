const fs = require("node:fs");
const path = require("node:path");

const root = process.cwd();
const pagesDir = path.join(root, "pages");

for (const file of ["page.tsx", "layout.tsx", "globals.css"]) {
  if (!fs.existsSync(path.join(root, file))) {
    throw new Error(`Missing required root file: ${file}`);
  }
}

fs.mkdirSync(pagesDir, { recursive: true });
fs.copyFileSync(path.join(root, "page.tsx"), path.join(pagesDir, "index.tsx"));

fs.writeFileSync(
  path.join(pagesDir, "_app.tsx"),
  `import type { AppProps } from "next/app";\nimport "../globals.css";\n\nexport default function App({ Component, pageProps }: AppProps) {\n  return <Component {...pageProps} />;\n}\n`,
  "utf8"
);

fs.writeFileSync(
  path.join(pagesDir, "_document.tsx"),
  `import { Html, Head, Main, NextScript } from "next/document";\n\nexport default function Document() {\n  return (\n    <Html lang="th">\n      <Head>\n        <meta name="description" content="ระบบคัดกรองอาการและความปลอดภัยในการใช้ยาในโรงเรียน" />\n        <meta name="application-name" content="School MedSafe" />\n        <title>School MedSafe | ห้องพยาบาลออนไลน์</title>\n      </Head>\n      <body>\n        <Main />\n        <NextScript />\n      </body>\n    </Html>\n  );\n}\n`,
  "utf8"
);

console.log("School MedSafe: generated pages/ from root-level source files.");
