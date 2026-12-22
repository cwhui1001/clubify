import fs from "node:fs";

const results = JSON.parse(fs.readFileSync("coverage/visual.json"));
const catalog = JSON.parse(fs.readFileSync("app/catalog.json"));
const references = fs.existsSync("coverage/ref")
  ? Object.assign({}, ...fs.readdirSync("coverage/ref").map(name =>
      JSON.parse(fs.readFileSync("coverage/ref/" + name))))
  : {};
fs.mkdirSync("coverage/figma", {recursive: true});
const rows = catalog.filter(s=>results[s.id]).map(s=>{
  const file = s.id.replace(":","-") + ".png";
  const {diff} = results[s.id];
  if (references[s.id]) {
    fs.writeFileSync("coverage/figma/"+file, Buffer.from(references[s.id],"base64"));
  }
  const title = s.title.replaceAll("&","&amp;").replaceAll("<","&lt;");
  const preview = references[s.id] ? '<img loading="lazy" alt="Figma" src="figma/'+file+'">' : '<p>No visible reference available</p>';
  return '<article><h2>'+s.group+' · '+s.id+' · '+title+'</h2><p>'+(diff==null?"Capture only":diff+"% of pixels differ at 0.13 tolerance")+'</p><div>'+preview+'<img loading="lazy" alt="Browser" src="screens/'+file+'"></div></article>';
});
fs.writeFileSync("coverage/index.html", `<!doctype html><html lang="en"><meta charset="utf-8">
<title>Clubify · Visual review</title>
<style>
body{margin:0;background:#f8f9fc;color:#20243a;font:15px system-ui}
header{position:sticky;top:0;background:white;padding:16px 4%;border-bottom:1px solid #e5e7eb}
article{margin:32px 4%;padding-bottom:32px;border-bottom:1px solid #e5e7eb}
input{padding:9px;width:350px;border-radius:7px;border:1px solid #e5e7eb;float:right}
h1,h2{font-size:18px;margin:0}p{color:#545c70}
div,section{display:grid;grid-template-columns:1fr 1fr;gap:14px}img{width:100%;box-shadow:0 2px 10px #20243a0d}
section{font-weight:650;color:#6254d9;margin-top:14px}
</style>
<header><input type="search" placeholder="Filter by name, role or ID" aria-label="Filter screens">
<h1>Clubify · ${rows.length} screens</h1><section><span>Figma reference</span><span>Chrome capture</span></section></header>
${rows.join("\n")}
<script>document.querySelector("input").oninput=e=>document.querySelectorAll("article").forEach(x=>x.hidden=!x.textContent.toLowerCase().includes(e.target.value.toLowerCase()))</script></html>`);
console.log("Generated coverage/index.html",rows.length);
