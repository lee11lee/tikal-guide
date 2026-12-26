# Vor jedem Hochladen einer Änderung aufrufen: zählt die Version überall gemeinsam hoch.
import json, re, datetime, os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
d = json.load(open('dateien.json')); n = int(re.search(r'\d+$', d['name'])[0]) + 1
d['name'] = f'tikal-v{n}'; json.dump(d, open('dateien.json', 'w'), separators=(',', ':'))
s = open('sw.js').read(); open('sw.js', 'w').write(re.sub(r"tikal-v\d+'", f"tikal-v{n}'", s))
open('js/version.js', 'w').write(f"// Wird von tools/version.py gesetzt\nexport const VERSION = {n}, STAND = '{datetime.date.today():%d.%m.%Y}';\n")
print('Version', n)
