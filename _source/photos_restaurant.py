# Les photos envoyees par le restaurant le 2026-12-07 (Drive), recadrees sur le plat.
# Usage : python -I _source/photos_restaurant.py <dossier source>
import os, sys, json
from PIL import Image, ImageOps
ICI = os.path.dirname(os.path.abspath(__file__)); DST = os.path.join(ICI, '..', 'photos')
# fichier (heure), nom, cadre en fractions (x0, y0, x1, y1)
L = [
    ('02-34', 'tacos-nikkei-terrasse-madeleine', (0, 0, 1, 1)),
    ('02-34', 'tacos-nikkei-saumon', (.00, .545, .40, .845)),
    ('02-34', 'tacos-nikkei-thon', (.205, .545, .605, .845)),
    ('02-34', 'tacos-nikkei-daurade', (.43, .545, .83, .845)),
    ('02-52', 'samba-tuna-peruano-thon', (0, .37, 1, 1)),
    ('03-26', 'samba-exotic-maracuja', (0, .37, 1, 1)),
    ('04-14', 'donburi-poulet-grille', (0, .36, 1, 1)),
    ('04-50', 'sushi-mix-saumon-thon-daurade', (0, .40, 1, 1)),
    ('05-49', 'nikkie-pink-saumon-snacke', (0, .40, 1, 1)),
    ('07-02', 'duo-box-plateau-sushi', (0, .36, 1, 1)),
    ('08-05', 'spicy-dragon-crevette-tempura', (0, .27, 1, 1)),
    ('08-39', 'salade-de-chou-japonais', (0, .46, .86, 1)),
    ('09-24', 'nikkie-truffe-daurade', (0, .46, 1, 1)),
]
pj = os.path.join(ICI, 'photos.json'); P = json.load(open(pj, encoding='utf-8'))
for f, nom, (a, b, c, d) in L:
    im = ImageOps.exif_transpose(Image.open(os.path.join(sys.argv[1], 'PHOTO-2026-12-07-19-' + f + '.jpg'))).convert('RGB')
    w, h = im.size; im = im.crop((round(a * w), round(b * h), round(c * w), round(d * h)))
    im.save(os.path.join(DST, nom + '-1600.webp'), 'WEBP', quality=78, method=6)
    p = im if im.width <= 800 else im.resize((800, round(im.height * 800 / im.width)), Image.LANCZOS)
    p.save(os.path.join(DST, nom + '-800.webp'), 'WEBP', quality=76, method=6)
    P[nom] = {'l': im.width, 'h': im.height}; print(nom, im.size, os.path.getsize(os.path.join(DST, nom + '-800.webp')) // 1024, 'Ko')
json.dump(P, open(pj, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
