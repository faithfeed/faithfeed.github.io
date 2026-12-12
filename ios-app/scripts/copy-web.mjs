// Copies the live Faith Feed site (the folder above) into www/ so the app ships the same files.
import { cpSync, rmSync, mkdirSync } from "node:fs";
const files = ["index.html", "bible.json", "chapters.json", "explain.json", "privacy.html",
  "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "art"];
rmSync("www", { recursive: true, force: true });
mkdirSync("www");
for (const f of files) cpSync("../" + f, "www/" + f, { recursive: true });
console.log("Copied web app into www/");
