import { execSync } from "node:child_process";
import fs from "node:fs";

const routes = [
  { name: "/", url: "http://127.0.0.1:3030/" },
  { name: "/events/bfc-2026", url: "http://127.0.0.1:3030/events/bfc-2026" },
  { name: "/athletes", url: "http://127.0.0.1:3030/athletes" },
  { name: "/news", url: "http://127.0.0.1:3030/news" },
];

console.log("Running Lighthouse Audits...");
console.log("-----------------------------------------------------------------------------------");
console.log("| Route                | Performance | Accessibility | Best Practices | SEO       |");
console.log("-----------------------------------------------------------------------------------");

for (const route of routes) {
  try {
    const reportPath = `./lh-${route.name.replace(/\//g, "-") || "root"}.json`;
    execSync(
      `npx lighthouse "${route.url}" --output=json --output-path="${reportPath}" --chrome-flags="--headless --no-sandbox" --only-categories=performance,accessibility,best-practices,seo --quiet`,
      { stdio: "ignore" }
    );
    const data = JSON.parse(fs.readFileSync(reportPath, "utf-8"));
    const perf = Math.round((data.categories.performance?.score || 0) * 100);
    const a11y = Math.round((data.categories.accessibility?.score || 0) * 100);
    const bp = Math.round((data.categories["best-practices"]?.score || 0) * 100);
    const seo = Math.round((data.categories.seo?.score || 0) * 100);

    console.log(
      `| ${route.name.padEnd(20)} | ${String(perf).padStart(11)} | ${String(a11y).padStart(13)} | ${String(bp).padStart(14)} | ${String(seo).padStart(9)} |`
    );
    if (fs.existsSync(reportPath)) fs.unlinkSync(reportPath);
  } catch (err) {
    console.error(`Error auditing ${route.name}:`, err.message);
  }
}
console.log("-----------------------------------------------------------------------------------");

