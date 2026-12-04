"""Regenerate embedded handwriting subsets after editing visible text. Requires fontTools + brotli."""
from pathlib import Path
from fontTools import subset
from fontTools.ttLib import TTFont
p=Path(__file__).parent
text=''.join(f.read_text() for f in p.glob('*.js') if f.name!='combined.js')+''.join(f.read_text() for f in p.glob('*.html'))
for basename,newname in [('ines','MondayDeskInes'),('editor','MondayDeskEditor')]:
 f=TTFont(p/'assets'/f'{basename}.ttf')
 opts=subset.Options();opts.flavor='woff2';opts.name_IDs=['*'];opts.name_legacy=True;opts.name_languages=['*']
 sub=subset.Subsetter(options=opts);sub.populate(text=text);sub.subset(f)
 # Use distinct family names for derivative subsets; preserve copyright and license records.
 for rec in f['name'].names:
  if rec.nameID in [1,2,3,4,6,16,17]:
   rec.string=('Regular' if rec.nameID in [2,17] else newname).encode(rec.getEncoding(),errors='replace')
 f.flavor='woff2';f.save(p/'assets'/f'{basename}.woff2')
 print(basename,(p/'assets'/f'{basename}.woff2').stat().st_size)
