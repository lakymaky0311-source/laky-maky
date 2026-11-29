<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
<xsl:output method="html" encoding="UTF-8" indent="yes"/>
<xsl:template match="/cjenik">
<html lang="hr">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<title>Cjenik | Laky &amp; Maky</title>
<style>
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
</style>
</head>
<body>
<div class="wrap">
  <p class="eyebrow">Laky &amp; Maky</p>
  <h1>Cjenik proizvoda</h1>
  <p>Cjenik se ažurira svaki dan do 8:00 sati.</p>
  <div class="meta">
    <span>Objavljeno: <b><xsl:value-of select="translate(vrijeme_objave,'T',' ')"/></b></span>
    <span>Sidrena cijena na dan: <b><xsl:value-of select="referentni_datum_sidrene_cijene"/></b></span>
    <span>Broj proizvoda: <b><xsl:value-of select="count(proizvodi/proizvod)"/></b></span>
  </div>
  <div class="tablewrap"><table>
    <thead><tr><th>Šifra</th><th>Proizvod</th><th>Marka</th><th>Jed.</th><th class="num">Cijena</th><th class="num">Sidrena cijena</th><th>Dostupnost</th></tr></thead>
    <tbody>
      <xsl:for-each select="proizvodi/proizvod">
        <tr>
          <td><xsl:value-of select="sifra"/></td>
          <td><xsl:value-of select="naziv"/></td>
          <td><xsl:value-of select="marka"/></td>
          <td><xsl:value-of select="jedinica_mjere"/></td>
          <td class="num"><xsl:value-of select="translate(maloprodajna_cijena,'.',',')"/> €</td>
          <td class="num"><xsl:value-of select="translate(sidrena_cijena,'.',',')"/> €</td>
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
