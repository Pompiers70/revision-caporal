#!/usr/bin/env python3
"""Ajoute un ou plusieurs guides PDF à l'appli.
Usage : python3 outils/ajouter-guide.py fichier.pdf=Nom-Attendu.pdf [...]
Nom-Attendu.pdf est la fin de l'adresse du guide dans index.html (GTOS, GDOS, PSES), décodée,
où tout caractère hors lettres sans accent, chiffres, « _ », « . » et « - » devient « _ ».
Crée dans guides/ : le PDF, sa couverture (.pdf.jpg), son texte (.pdf.json), et met à jour index.json.
Demande poppler (pdftotext, pdftoppm) et, pour les pages sans texte ou au texte mal encodé, tesseract avec le français."""
import csv, glob, json, os, re, shutil, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
G = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'guides')
run = lambda *a: subprocess.run(a, capture_output=True, text=True)

# Un texte français normal compte environ un tiers de petits mots. Presque aucun : la police du PDF est mal encodée, le texte est illisible.
PETITS = set('de la le les des et en du un une est à pour dans que qui par sur au ou l d'.split())
# Tesseract note très mal les mots avec apostrophe (« l'incendie ») même quand il les lit bien : on les garde.
ELISION = re.compile(r"([ldnsjmct]|qu)['’][a-zà-ÿœ]{3,}[.,;:)]*$", re.I)
def illisible(x):
    m = re.sub("['’]", ' ', ' '.join(x).lower()).split()
    return len(m) > 500 and sum(t in PETITS for t in m) / len(m) < .1

def ocr(pdf, p):
    with tempfile.TemporaryDirectory() as d:
        run('pdftoppm', '-r', '170', '-gray', '-png', '-f', str(p), '-l', str(p), '-singlefile', pdf, d + '/p')
        subprocess.run(['tesseract', d + '/p.png', d + '/o', '-l', 'fra', '--psm', '3', 'tsv'], capture_output=True, env={**os.environ, 'OMP_THREAD_LIMIT': '1'})
        out, last, boxes, W, H = '', None, [], 1, 1
        if not os.path.exists(d + '/o.tsv'): return '', []
        for r in csv.DictReader(open(d + '/o.tsv', encoding='utf-8'), delimiter='\t', quoting=csv.QUOTE_NONE):
            if r['level'] == '1': W, H = int(r['width']), int(r['height'])
            if r['level'] != '5' or not r['text'].strip() or float(r['conf']) < 30 and not ELISION.match(r['text']): continue
            k = (r['block_num'], r['par_num'], r['line_num'])
            if out: out += ' ' if k == last else '\n'
            last, a = k, len(out); out += r['text']
            boxes.append([a, len(out)] + [round(int(r[x]) / t * 1000) for x, t in (('left', W), ('top', H), ('width', W), ('height', H))])
        return out, boxes

for arg in sys.argv[1:]:
    src, nom = arg.rsplit('=', 1); dst = os.path.join(G, nom)
    assert open(src, 'rb').read(5) == b'%PDF-', src + ' n’est pas un PDF'
    if os.path.abspath(src) != os.path.abspath(dst): shutil.copy(src, dst)
    run('pdftoppm', '-jpeg', '-jpegopt', 'quality=82', '-scale-to-x', '300', '-scale-to-y', '-1', '-f', '1', '-l', '1', '-singlefile', dst, dst)
    x = run('pdftotext', dst, '-').stdout.split('\f')[:-1]; b = [[] for _ in x]
    mal = illisible(x)
    vides = [i for i, t in enumerate(x) if mal or len(t.strip()) < 80]
    if mal or len(vides) > len(x) * .2:
        with ThreadPoolExecutor(3) as ex:
            for i, (t, bb) in zip(vides, ex.map(lambda i: ocr(dst, i + 1), vides)): x[i], b[i] = t, bb
    json.dump({'x': x, **({'b': b} if any(b) else {})}, open(dst + '.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print(nom, len(x), 'pages, lues automatiquement :', sum(map(bool, b)))
json.dump(sorted(os.path.basename(f) for f in glob.glob(G + '/*.pdf')), open(os.path.join(G, 'index.json'), 'w'))
