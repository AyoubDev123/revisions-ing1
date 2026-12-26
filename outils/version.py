#!/usr/bin/env python3
"""Met à jour sw.js : la liste des fichiers à garder hors ligne et le numéro de version.
À lancer depuis la racine du dépôt après chaque modification :  python3 outils/version.py"""
import hashlib, json, pathlib, re
R = pathlib.Path(__file__).resolve().parent.parent
IGNORE = {'sw.js', 'README.md', '.nojekyll', 'LICENCES.md'}
fs = sorted(p.relative_to(R).as_posix() for p in R.rglob('*')
            if p.is_file() and not p.relative_to(R).parts[0].startswith('.') and p.relative_to(R).parts[0] != 'outils' and p.name not in IGNORE)
h = hashlib.sha256()
for f in fs:
    h.update(f.encode()); h.update((R / f).read_bytes())
s = (R / 'sw.js').read_text(encoding='utf-8')
s = re.sub(r"const VERSION = '[^']*';", "const VERSION = '%s';" % h.hexdigest()[:10], s)
s = re.sub(r'const FICHIERS = .*?;\n', lambda m: 'const FICHIERS = ' + json.dumps(['./'] + fs, ensure_ascii=False) + ';\n', s, flags=re.S)
(R / 'sw.js').write_text(s, encoding='utf-8')
print('version', h.hexdigest()[:10], '-', len(fs), 'fichiers')
