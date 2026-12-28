// Lee los archivos del sistema y escribe panel/datos.js. Uso: node panel/actualizar.mjs
import { readFileSync, writeFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const hay = p => existsSync(join(raiz, p));
const leer = p => hay(p) ? readFileSync(join(raiz, p), "utf8").replace(/^\uFEFF/, "").replace(/\r/g, "") : "";
const dato = (t, k) => (t.match(new RegExp(`\\*\\*${k}:\\*\\*[ \\t]*(.*)`)) || [])[1]?.trim() || "";
const lista = t => t.split(/,|;| y /).map(x => x.trim().replace(/\.$/, "")).filter(Boolean);
const titulo = (t, p) => (t.match(/^# (.+)/m) || [])[1]?.trim() || p.split("/").pop().replace(/\.\w+$/, "").replace(/-/g, " ").replace(/^./, c => c.toUpperCase());
const carpetas = d => hay(d) ? readdirSync(join(raiz, d)).filter(n => n[0] !== "_" && n[0] !== "." && statSync(join(raiz, d, n)).isDirectory()).sort() : [];
const archivos = d => hay(d) ? readdirSync(join(raiz, d)).filter(n => n[0] !== "_").sort().flatMap(n => {
  const p = `${d}/${n}`; return statSync(join(raiz, p)).isDirectory() ? archivos(p) : /\.(md|csv)$/.test(n) ? [p] : [];
}) : [];
const doc = p => { const texto = leer(p); return { ruta: p, titulo: titulo(p.endsWith(".md") ? texto : "", p), texto }; };
const filas = t => t.split("\n").filter(l => l.startsWith("|")).slice(2).map(l => l.replace(/^\||\|\s*$/g, "").split("|").map(c => c.trim()));

const indice = Object.fromEntries(filas(leer("memoria-del-negocio/INDICE.md")).map(f => [f[0].replace(/`/g, ""), { que: f[1], fecha: f[2], por: f[3] }]));
const memoria = archivos("memoria-del-negocio").filter(p => !p.endsWith("INDICE.md")).map(p => {
  const r = p.slice("memoria-del-negocio/".length), i = indice[r] || indice[r.split("/")[0] + "/"] || {};
  return { ...doc(p), que: indice[r] ? i.que : "", fecha: i.fecha || "", por: i.por || "" };
});
const construido = filas(leer("construido/CATALOGO.md")).map(([nombre, que, autor, area, estado, pedir]) => ({ nombre, que, autor, area, estado, pedir: (pedir || "").replace(/^"|"$/g, "") }));
const personas = carpetas("personas").filter(d => hay(`personas/${d}/PERSONA.md`)).map(d => {
  const t = leer(`personas/${d}/PERSONA.md`), estado = leer(`personas/${d}/estado.md`), gh = dato(t, "GitHub").replace(/^@/, "");
  const foto = ["jpg", "png", "webp"].map(e => `personas/${d}/foto.${e}`).find(hay);
  return { id: d, nombre: titulo(t, d), puesto: dato(t, "Puesto"), area: dato(t, "Área"), ficha: t, estado, herramientas: lista(dato(t, "Herramientas que usa")),
    foto: foto ? "../" + foto : /^[\w-]+$/.test(gh) ? `https://github.com/${gh}.png?size=160` : "",
    tareas: estado.split(/^## Terminado/m)[0].split("\n").filter(l => /^- ./.test(l)).map(l => l.slice(2)),
    documentos: archivos(`personas/${d}/borradores`).map(doc) };
});
const areas = carpetas("areas").map(d => {
  const t = leer(`areas/${d}/AREA.md`);
  return { id: d, nombre: titulo(t, d), que: dato(t, "Qué hace"), responsable: dato(t, "Responsable"), herramientas: lista(dato(t, "Herramientas")),
    procesos: archivos(`areas/${d}/procesos`).map(doc), documentos: archivos(`areas/${d}/documentos`).map(doc) };
});
for (const n of new Set([...personas, ...construido].map(x => x.area).filter(Boolean))) // un área que alguien nombró y todavía no tiene carpeta
  if (!areas.some(a => a.nombre === n)) areas.push({ id: "sin-ficha-" + areas.length, nombre: n, que: "", responsable: "", herramientas: [], procesos: [], documentos: [] });
const yo = (leer("YO.md").match(/persona:\s*(\S+)/) || [])[1] || "", empresa = dato(leer("memoria-del-negocio/empresa.md"), "Nombre") || "Tu empresa";
writeFileSync(join(raiz, "panel/datos.js"), "window.DATOS = " + JSON.stringify({ empresa, yo, areas, personas, memoria, construido }).replace(/</g, "\\u003c") + ";\n");
console.log(`Panel actualizado: ${areas.length} áreas, ${personas.length} personas, ${memoria.length} documentos en la memoria, ${construido.length} piezas construidas.`);
