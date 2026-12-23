// Basic smoke checks for the LearnBridge public edition. Run: node tests/smoke.mjs
import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
let failed = 0;
const check = (name, ok) => { console.log((ok ? "PASS" : "FAIL") + " " + name); if (!ok) failed++; };

for (const f of ["index.html", "styles.css", "app.js", "README.md"]) {
  check("exists " + f, existsSync(join(root, f)));
}
const html = readFileSync(join(root, "index.html"), "utf8");
const js = readFileSync(join(root, "app.js"), "utf8");
const readme = readFileSync(join(root, "README.md"), "utf8");
const all = html + js + readme;

const langBlock = js.match(/const LANGUAGES = \[([\s\S]*?)\];/)[1];
const languages = [...langBlock.matchAll(/"([^"]+)"/g)].map(m => m[1]);
check("47 languages", languages.length === 47);
check("no duplicate languages", new Set(languages).size === languages.length);
for (const feature of ["Homework", "Listen", "Quiz", "Flashcards", "Exam", "Timetable", "timer", "Progress"]) {
  check("feature mentioned: " + feature, all.toLowerCase().includes(feature.toLowerCase()));
}
check("speechSynthesis used for Listen", js.includes("speechSynthesis"));
check("no microphone claim in app code", !/getUserMedia|SpeechRecognition|webkitSpeechRecognition/.test(js));

// Secret / private-material scan
const bannedWords = ["yaar" + "baz", "wi" + "sp", "nex" + "ora", "jel" + "rem"];
const secretPatterns = [
  new RegExp("s" + "k-[A-Za-z0-9]{16,}"),
  new RegExp("gh" + "p_[A-Za-z0-9]{16,}"),
  new RegExp("github" + "_pat_[A-Za-z0-9_]+"),
  new RegExp("AK" + "IA[0-9A-Z]{16}"),
  new RegExp("BEGIN (RSA |EC )?PRIVATE" + " KEY"),
  /(api[_-]?key|password|secret|token)\s*[:=]\s*["'][^"']{6,}["']/i,
  ...bannedWords.map(w => new RegExp(w, "i"))
];
for (const p of secretPatterns) check("clean of " + p, !p.test(all));

console.log(failed ? `\n${failed} check(s) FAILED` : "\nAll checks passed.");
process.exit(failed ? 1 : 0);
