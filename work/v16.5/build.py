from pathlib import Path
import base64,re
root=Path('work/v16.5')
# Reuse only independent presentation modules and curated reference data, never legacy engines.
media=Path('work/v15/data.js').read_text().split('\n')[0]
flavour=Path('work/v15/flavour.js').read_text().split('const MAIL_BANK=')[0]
flavour=flavour[:flavour.index('function editionFiller')]
room=Path('work/v15/room.js').read_text()
old=Path('work/v15/combined.js').read_text()
# Previously built room contains the exact approved image and displacement maps.
room=old[old.index('let roomMotion'):old.index('const AUDIO=')] if 'let roomMotion' in old else room
assert '__ROOM_IMAGE__' not in room
room=room.replace('/ 7 天', '/ 3 天')
furn=Path('work/v15/fixes.js').read_text().split('function furnitureSVG(){',1)[1].split('\n',1)[0]
furn='function furnitureSVG(){'+furn
art={}
for name in ['football-ground','dugout','interview','meeting']:
 art[name]='data:image/png;base64,'+base64.b64encode(Path('work/desk-preview/assets/'+name+'.png').read_bytes()).decode()
import json
js='\n'.join([media,Path('work/v15/clubs.js').read_text(),flavour,root.joinpath('content.js').read_text(),root.joinpath('scarcity.js').read_text(),root.joinpath('model.js').read_text(),room,Path('work/v15/audio.js').read_text(),furn,'const ART='+json.dumps(art)+';',root.joinpath('desk-materials.js').read_text(),root.joinpath('ui-notes.js').read_text(),root.joinpath('app.js').read_text()])
css=Path('work/v15/paper.css').read_text()+'\n'+Path('work/v15/room.css').read_text()+'\n'+root.joinpath('ui.css').read_text()+'\n'+root.joinpath('game-desk.css').read_text().replace('__INTERFACE_FONT__',base64.b64encode(root.joinpath('assets/interface.woff').read_bytes()).decode())
for label,filename in [('INES','ines'),('EDITOR','editor')]:
 css=css.replace('__'+label+'_FONT__',base64.b64encode(root.joinpath('assets/'+filename+'.woff2').read_bytes()).decode())
root.joinpath('combined.js').write_text(js)
html=root.joinpath('template.html').read_text().replace('__CSS__',css).replace('__JS__',js)
licenses='\n'.join(root.joinpath('assets/'+f+'-OFL.txt').read_text() for f in ['ines','editor'])
html=html.replace('</head>', '<!-- Bundled hand fonts: '+licenses.replace('--','—')+' -->\n</head>')
Path('outputs/足球新闻大亨-v0.16.5-编辑桌.html').write_text(html)
print('Built',len(html),'characters')
