import fs from "node:fs";
import { toInput } from "./sg-lib.mjs";
const { b, place } = JSON.parse(fs.readFileSync("/home/user/work/biz.json","utf8"));
b.slug = process.env.SLUG;
const dir = `public/events/${b.slug}/gallery`;
const files = fs.readdirSync(dir).filter(f => /^d?\d+\.webp$/.test(f)).sort((a,b)=> (a.startsWith("d")-b.startsWith("d")) || a.localeCompare(b)).map(f => `${dir}/${f}`);
fs.writeFileSync("events/active.json", JSON.stringify(toInput(b, place, files, process.env.URL), null, 2));
console.log("wrote active.json with", files.length, "gallery files");
