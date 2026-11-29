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

function buildIndex(now) {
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
</head>
<body style="font-family:sans-serif;max-width:760px;margin:40px auto;padding:0 20px;line-height:1.7">
<h1>Cjenik proizvoda</h1>
<p>Laky &amp; Maky, vl. Luka Mihalić. Cjenik se ažurira svaki dan do 8:00 sati. Zadnja objava: ${now.iso.replace('T', ' ')}.</p>
<p>Sidrena cijena je cijena koja je vrijedila ${CONFIG.referentniDatum}</p>
<h2>Trenutni cjenik</h2>
<ul>
    <li><a href="latest.xml">latest.xml</a></li>
    <li><a href="latest.csv">latest.csv</a></li>
</ul>
<h2>Arhiva (zadnjih ${CONFIG.arhivaDana} dana)</h2>
<ul>
${list}
</ul>
<p><a href="../index.html">Natrag na stranicu</a></p>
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
    fs.writeFileSync(path.join(outDir, 'index.html'), buildIndex(now));

    console.log(`Gotovo: ${rows.length} proizvoda -> ${outDir}/${base}.xml / .csv`);
}

main();
