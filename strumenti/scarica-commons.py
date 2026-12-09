#!/usr/bin/env python3
"""Parnassum: scarica da Wikimedia Commons le incisioni libere per Rhythm (Kimiko Ishizaka, CC0), con le licenze.
Uso: python3 scarica-commons.py   → cartella ~/parnassum-audio/commons/<categoria>/"""
import json, os, time, urllib.parse, urllib.request
UA = "ParnassumBot/0.1 (dev@parnassum.org) educational"
API = "https://commons.wikimedia.org/w/api.php"
CATS = ["Category:Open_Goldberg_Variations", "Category:Audio_files_of_Open_Well-Tempered_Clavier,_Book_1"]
BASE = os.path.expanduser("~/parnassum-audio/commons")
def api(**p):
    p["format"] = "json"; u = API + "?" + urllib.parse.urlencode(p)
    for i in range(10):
        try: return json.load(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": UA}), timeout=60))
        except Exception as e: print("attendo", e); time.sleep(15 * (i + 1))
    raise SystemExit("Commons non risponde")
for cat in CATS:
    dest = os.path.join(BASE, cat.split(":", 1)[1]); os.makedirs(dest, exist_ok=True)
    titles, cont = [], {}
    while True:
        d = api(action="query", list="categorymembers", cmtitle=cat, cmlimit=500, cmtype="file", **cont)
        titles += [m["title"] for m in d["query"]["categorymembers"]]
        if "continue" not in d: break
        cont = {"cmcontinue": d["continue"]["cmcontinue"]}
    titles = [t for t in titles if t.lower().endswith((".mp3", ".ogg", ".oga", ".flac", ".pdf"))]
    meta = {}
    for i in range(0, len(titles), 40):
        d = api(action="query", prop="imageinfo", iiprop="url|size|extmetadata", titles="|".join(titles[i:i + 40]))
        for p in d["query"]["pages"].values():
            ii = (p.get("imageinfo") or [{}])[0]; md = ii.get("extmetadata", {}); g = lambda k: (md.get(k) or {}).get("value", "")
            meta[p["title"]] = {"url": ii.get("url"), "size": ii.get("size"), "license": g("LicenseShortName"), "artist": g("Artist"), "credit": g("Credit")}
    json.dump(meta, open(os.path.join(dest, "_licenze.json"), "w"), ensure_ascii=False, indent=1)
    for t, m in meta.items():
        f = os.path.join(dest, t.split(":", 1)[1].replace("/", "_"))
        if not m["url"] or (os.path.exists(f) and os.path.getsize(f) == m["size"]): continue
        for i in range(10):
            try:
                with urllib.request.urlopen(urllib.request.Request(m["url"], headers={"User-Agent": UA}), timeout=600) as r, open(f + ".part", "wb") as o:
                    while (b := r.read(1 << 20)): o.write(b)
                os.rename(f + ".part", f); print("ok", os.path.basename(f)); time.sleep(3); break
            except Exception as e: print("attendo", e); time.sleep(30 * (i + 1))
print("FINE:", BASE)
