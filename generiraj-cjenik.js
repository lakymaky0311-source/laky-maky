#!/usr/bin/env node
'use strict';

/*
 * Generator dnevnog cjenika (XML + CSV) za Laky & Maky.
 * Cijene čita izravno iz DEFAULT_PRODUCTS u app.js, pa cijene održavaš na jednom mjestu.
 *
 * Pokretanje:  node generiraj-cjenik.js [putanja/do/app.js]
 * Izlaz:       mapa cjenik/  (datirane datoteke, latest.xml, latest.csv, index.html)
 */

const fs = require('fs');
const path = require('path');

/* ------------------ POSTAVKE (provjeri!) ------------------ */
const CONFIG = {
    // Dijelovi naziva datoteke (točka VI. Odluke). Provjerite s knjigovođom/Ministarstvom
    // koje oznake koristiti za web prodaju.
    oblikObjekta: 'WEB',
    adresaObjekta: 'BANJSCINA344B',
    oznakaObjekta: '001',

    marka: 'Laky & Maky',
    jedinicaMjere: 'kom',
    referentniDatum: '10.9.2026.',   // datum sidrene cijene
    arhivaDana: 30,
    izlaznaMapa: 'cjenik',
    vremenskaZona: 'Europe/Zagreb'
};
/* ---------------------------------------------------------- */

const appPath = process.argv[2] || 'app.js';
const outDir = CONFIG.izlaznaMapa;

function loadProducts() {
    const src = fs.readFileSync(appPath, 'utf8');
    const match = src.match(/const DEFAULT_PRODUCTS = (\[[\s\S]*?\n\]);/);
    if (!match) throw new Error('U ' + appPath + ' nisam našao popis DEFAULT_PRODUCTS.');
    return new Function('return ' + match[1])();
}

function zagrebParts(date) {
    const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: CONFIG.vremenskaZona,
        year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', hour12: false
    }).formatToParts(date).reduce((acc, p) => { acc[p.type] = p.value; return acc; }, {});
    return {
        datum: parts.year + parts.month + parts.day,
        vrijeme: parts.hour + parts.minute,
        iso: `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}`
    };
}

const xmlEscape = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;'
})[c]);

const price = (n) => Number(n).toFixed(2);

function toRows(products) {
    return products.map((p) => {
        const broj = String(p.id).replace(/\D/g, '').padStart(3, '0');
        return {
            naziv: p.name,
            sifra: p.sku || `LM-${broj}`,
            marka: CONFIG.marka,
            jedinica_mjere: CONFIG.jedinicaMjere,
            cijena_za_jedinicu_mjere: price(p.price),
            maloprodajna_cijena: price(p.price),
            posebni_oblik_prodaje: p.special ? 'da' : 'ne',
            naziv_posebnog_oblika_prodaje: p.special || '',
            sidrena_cijena: price(p.anchorPrice ?? p.price),
            barkod: p.barcode || '',
            dostupnost: p.available === false ? 'nedostupno' : 'dostupno'
        };
    });
}

function buildXml(rows, isoTime) {
    const items = rows.map((r) => {
        const fields = Object.entries(r)
            .map(([k, v]) => `      <${k}>${xmlEscape(v)}</${k}>`).join('\n');
        return `    <proizvod>\n${fields}\n    </proizvod>`;
    }).join('\n');

    return `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="cjenik.xsl"?>
<cjenik>
  <objekt>
    <oblik>${xmlEscape(CONFIG.oblikObjekta)}</oblik>
    <adresa>${xmlEscape(CONFIG.adresaObjekta)}</adresa>
    <oznaka>${xmlEscape(CONFIG.oznakaObjekta)}</oznaka>
  </objekt>
  <vrijeme_objave>${isoTime}</vrijeme_objave>
  <referentni_datum_sidrene_cijene>${xmlEscape(CONFIG.referentniDatum)}</referentni_datum_sidrene_cijene>
  <proizvodi>
${items}
  </proizvodi>
</cjenik>
`;
}

function buildCsv(rows) {
    const header = Object.keys(rows[0]);
    const cell = (v) => {
        const s = String(v ?? '');
        return /[;"\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
    };
    const lines = [header.join(';'), ...rows.map((r) => header.map((h) => cell(r[h])).join(';'))];
    return '\uFEFF' + lines.join('\r\n') + '\r\n';
}

function cleanOld(todayStr) {
    const today = new Date(todayStr.slice(0, 4) + '-' + todayStr.slice(4, 6) + '-' + todayStr.slice(6, 8));
    for (const file of fs.readdirSync(outDir)) {
        const m = file.match(/_(\d{8})_\d{4}\.(xml|csv)$/);
        if (!m) continue;
        const d = new Date(m[1].slice(0, 4) + '-' + m[1].slice(4, 6) + '-' + m[1].slice(6, 8));
        const ageDays = (today - d) / 86400000;
        if (ageDays > CONFIG.arhivaDana) fs.unlinkSync(path.join(outDir, file));
    }
}

const STYLE = `
:root{--bg:#0b0b0a;--panel:#161614;--line:#2a2822;--gold:#d4a84b;--gold-light:#f0d58a;--text:#f3eee3;--muted:#a39d90}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--text);font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;line-height:1.6}
.wrap{max-width:1100px;margin:0 auto;padding:48px 20px 70px}
.eyebrow{color:var(--gold);font-size:12px;letter-spacing:4px;text-transform:uppercase;font-weight:700;margin:0}
h1{font-family:Georgia,'Times New Roman',serif;font-weight:500;font-size:clamp(32px,5vw,52px);margin:12px 0 10px;color:var(--gold-light)}
h2{font-family:Georgia,'Times New Roman',serif;font-weight:500;font-size:24px;margin:44px 0 14px;color:var(--gold-light)}
p{color:var(--muted);margin:6px 0}
a{color:var(--gold-light)}
.meta{display:flex;flex-wrap:wrap;gap:10px 28px;margin:18px 0 6px;font-size:14px;color:var(--muted)}
.meta b{color:var(--text);font-weight:600}
.btns{display:flex;flex-wrap:wrap;gap:12px;margin:22px 0 6px}
.btn{display:inline-block;padding:12px 20px;border:1px solid var(--gold);color:var(--gold-light);text-decoration:none;font-size:12px;letter-spacing:1.6px;text-transform:uppercase;font-weight:700}
.btn:hover{background:var(--gold);color:#111}
.tablewrap{overflow-x:auto;border:1px solid var(--line);background:var(--panel);margin-top:18px}
table{width:100%;border-collapse:collapse;font-size:14px;min-width:720px}
th{text-align:left;color:var(--gold);font-size:11px;letter-spacing:1.6px;text-transform:uppercase;padding:14px 16px;border-bottom:1px solid var(--gold);white-space:nowrap}
td{padding:13px 16px;border-bottom:1px solid var(--line);color:var(--text)}
tr:last-child td{border-bottom:0}
tbody tr:hover td{background:rgba(212,168,75,.06)}
.num{text-align:right;white-space:nowrap}
.ok{color:#8fd19e}.no{color:#e08a7a}
ul{padding-left:20px;color:var(--muted)}
li{margin:3px 0;font-size:14px}
.foot{margin-top:40px;font-size:13px}
`;

function eur(n) { return String(n).replace('.', ',') + ' \u20AC'; }

function productTable(rows) {
    const body = rows.map((r) => `        <tr>
          <td>${xmlEscape(r.sifra)}</td>
          <td>${xmlEscape(r.naziv)}</td>
          <td>${xmlEscape(r.marka)}</td>
          <td>${xmlEscape(r.jedinica_mjere)}</td>
          <td class="num">${eur(r.maloprodajna_cijena)}</td>
          <td class="num">${eur(r.sidrena_cijena)}</td>
          <td class="${r.dostupnost === 'dostupno' ? 'ok' : 'no'}">${xmlEscape(r.dostupnost)}</td>
        </tr>`).join('\n');
    return `<div class="tablewrap"><table>
      <thead><tr><th>\u0160ifra</th><th>Proizvod</th><th>Marka</th><th>Jed.</th><th class="num">Cijena</th><th class="num">Sidrena cijena (${CONFIG.referentniDatum})</th><th>Dostupnost</th></tr></thead>
      <tbody>
${body}
      </tbody>
    </table></div>`;
}

function buildXsl() {
    return `<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
<xsl:output method="html" encoding="UTF-8" indent="yes"/>
<xsl:template match="/cjenik">
<html lang="hr">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<title>Cjenik | Laky &amp; Maky</title>
<style>${STYLE}</style>
</head>
<body>
<div class="wrap">
  <p class="eyebrow">Laky &amp; Maky</p>
  <h1>Cjenik proizvoda</h1>
  <p>Cjenik se a\u017eurira svaki dan do 8:00 sati.</p>
  <div class="meta">
    <span>Objavljeno: <b><xsl:value-of select="translate(vrijeme_objave,'T',' ')"/></b></span>
    <span>Sidrena cijena na dan: <b><xsl:value-of select="referentni_datum_sidrene_cijene"/></b></span>
    <span>Broj proizvoda: <b><xsl:value-of select="count(proizvodi/proizvod)"/></b></span>
  </div>
  <div class="tablewrap"><table>
    <thead><tr><th>\u0160ifra</th><th>Proizvod</th><th>Marka</th><th>Jed.</th><th class="num">Cijena</th><th class="num">Sidrena cijena</th><th>Dostupnost</th></tr></thead>
    <tbody>
      <xsl:for-each select="proizvodi/proizvod">
        <tr>
          <td><xsl:value-of select="sifra"/></td>
          <td><xsl:value-of select="naziv"/></td>
          <td><xsl:value-of select="marka"/></td>
          <td><xsl:value-of select="jedinica_mjere"/></td>
          <td class="num"><xsl:value-of select="translate(maloprodajna_cijena,'.',',')"/> \u20AC</td>
          <td class="num"><xsl:value-of select="translate(sidrena_cijena,'.',',')"/> \u20AC</td>
          <td>
            <xsl:attribute name="class"><xsl:choose><xsl:when test="dostupnost='dostupno'">ok</xsl:when><xsl:otherwise>no</xsl:otherwise></xsl:choose></xsl:attribute>
            <xsl:value-of select="dostupnost"/>
          </td>
        </tr>
      </xsl:for-each>
    </tbody>
  </table></div>
  <p class="foot"><a href="index.html">Natrag na popis cjenika</a></p>
</div>
</body>
</html>
</xsl:template>
</xsl:stylesheet>
`;
}

function buildIndex(now, rows) {
    const files = fs.readdirSync(outDir)
        .filter((f) => /_(\d{8})_\d{4}\.(xml|csv)$/.test(f))
        .sort().reverse();
    const list = files.map((f) => `    <li><a href="${f}">${f}</a></li>`).join('\n');
    return `<!doctype html>
<html lang="hr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Cjenik | Laky & Maky</title>
<style>${STYLE}</style>
</head>
<body>
<div class="wrap">
  <p class="eyebrow">Laky &amp; Maky, vl. Luka Mihali\u0107</p>
  <h1>Cjenik proizvoda</h1>
  <p>Cjenik se a\u017eurira svaki dan do 8:00 sati.</p>
  <div class="meta">
    <span>Zadnja objava: <b>${now.iso.replace('T', ' ')}</b></span>
    <span>Sidrena cijena na dan: <b>${CONFIG.referentniDatum}</b></span>
    <span>Broj proizvoda: <b>${rows.length}</b></span>
  </div>
  <div class="btns">
    <a class="btn" href="latest.xml">Preuzmi XML</a>
    <a class="btn" href="latest.csv">Preuzmi CSV</a>
    <a class="btn" href="../index.html">Natrag na stranicu</a>
  </div>

  <h2>Trenutni cjenik</h2>
  ${productTable(rows)}

  <h2>Arhiva (zadnjih ${CONFIG.arhivaDana} dana)</h2>
  <ul>
${list}
  </ul>
</div>
</body>
</html>
`;
}

function main() {
    const products = loadProducts();
    const rows = toRows(products);
    const now = zagrebParts(new Date());

    fs.mkdirSync(outDir, { recursive: true });

    const sameDay = fs.readdirSync(outDir)
        .filter((f) => f.includes('_' + now.datum + '_') && f.endsWith('.xml')).length;
    const broj = String(sameDay + 1).padStart(4, '0');
    const base = [CONFIG.oblikObjekta, CONFIG.adresaObjekta, CONFIG.oznakaObjekta, broj, now.datum, now.vrijeme].join('_');

    const xml = buildXml(rows, now.iso);
    const csv = buildCsv(rows);

    fs.writeFileSync(path.join(outDir, base + '.xml'), xml);
    fs.writeFileSync(path.join(outDir, base + '.csv'), csv);
    fs.writeFileSync(path.join(outDir, 'latest.xml'), xml);
    fs.writeFileSync(path.join(outDir, 'latest.csv'), csv);

    cleanOld(now.datum);
    fs.writeFileSync(path.join(outDir, 'cjenik.xsl'), buildXsl());
    fs.writeFileSync(path.join(outDir, 'index.html'), buildIndex(now, rows));

    console.log(`Gotovo: ${rows.length} proizvoda -> ${outDir}/${base}.xml / .csv`);
}

main();
