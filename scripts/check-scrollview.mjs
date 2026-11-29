import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(process.cwd(), "src");
const EXTS = new Set([".ts", ".tsx"]);
const offenders = [];

const walk = (dir) => {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const info = statSync(full);
    if (info.isDirectory()) {
      walk(full);
      continue;
    }
    if (!EXTS.has(entry.slice(entry.lastIndexOf(".")))) continue;
    const source = readFileSync(full, "utf8");
    const rel = full.slice(process.cwd().length + 1);
    if (/\bScrollView\b/.test(source)) {
      offenders.push(`${rel}: uso de ScrollView`);
    }
    if (/\bscrollable\b/.test(source)) {
      offenders.push(`${rel}: prop "scrollable" remanescente`);
    }
  }
};

walk(ROOT);

if (offenders.length > 0) {
  console.error("ScrollView/scrollable indevido detectado:");
  for (const item of offenders) console.error(`  - ${item}`);
  console.error("\nUse FlatList para coleções e View/Flexbox para conteúdo fixo.");
  process.exit(1);
}

console.log("ScrollView OK: nenhum ScrollView ou prop scrollable em src/.");