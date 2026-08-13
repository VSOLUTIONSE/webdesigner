import fitz, os
pdf='attached_assets/0b91a256-f12d-4ee2-b9c4-7e8ee466c42c_1786636029189.pdf'
out='.agents/outputs/reference-portfolio'
os.makedirs(out, exist_ok=True)
doc=fitz.open(pdf)
print('pages', doc.page_count)
print('metadata', doc.metadata)
for i,page in enumerate(doc):
    print('page', i+1, 'rect', page.rect, 'images', len(page.get_images(full=True)))
    pix=page.get_pixmap(matrix=fitz.Matrix(2,2), alpha=False)
    path=f'{out}/page-{i+1}.png'
    pix.save(path)
    print(path)
