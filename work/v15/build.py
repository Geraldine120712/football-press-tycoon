from pathlib import Path
base=Path('work/v15/base.js').read_text().split('function tone(i)')[0]
base=base.replace('下午见了律师','上午见了律师').replace('三点进入酒店','九点进入酒店')
base=base.replace("football-press-v3","football-press-v6").replace('state.version!==3','state.version!==6')
base=base.replace('||!state.tones','||!state.angles||!Array.isArray(state.editions)||!Array.isArray(state.fixtures)')
base=base.replace('state.world.length!==21','state.world.length!==42').replace('football-press-v6','football-press-v15')
# New fresh() is hoisted from engine; the old definition is harmless but removed for clarity.
a=base.index('function fresh()');b=base.index('let state;',a);base=base[:a]+base[b:]
old=Path('outputs/football-press/dist/index.html').read_text().split('<script>')[0]
# source template is frozen once so repeated builds stay idempotent
p=Path('work/v15/template.html')
if not p.exists():p.write_text(old)
html=p.read_text().replace('VOL. 003','VOL. 015')
a=html.index('<details><summary>操作说明</summary>');b=html.index('</details>',a)+len('</details>')
html=html[:a]+'''<details><summary>操作说明</summary><p>每天两次采访安排，三条来稿。上午可打限时电话或派人查材料，外出回报午后送达；也可留次数追问午后材料。每条都有自己的报道角度；选好角度、改标题，再决定是否排入本期。</p><p>错过上午的联络窗口就不能补约。午后公布新材料和对家进展，再决定报道范围。18:30 付印才获得读者并结算收支。旧报纸会保存，更正排在下一期。</p><p>本周至少达到 900 位读者、信誉 50、不欠款。音乐和环境音默认开启，首次点击页面后播放，可分别关闭。</p></details>'''+html[b:]
html=html.replace('<div class="interviewbar">','<div class="interviewbar">')
html=html.replace('<span>全编辑部共用 · 次日恢复</span>','<button id="phase">查看午后进展 →</button>')
html=html.replace('<div id="stats"', '<div class="soundbar"><button id="sfx" aria-pressed="false">环境与音效：关</button><button id="music" aria-pressed="false">轻音乐：关</button><label>音量 <input id="volume" type="range" min="0" max="70" value="25" aria-label="声音音量"></label><span id="soundstatus" aria-live="polite"></span></div><div id="stats"')
html=html.replace('<section id="papers"','<section class="collection"><b>报纸合订本</b><div id="editions"></div></section><section id="papers"')
html=html.replace('<div class="bottom">','<div class="fillerchoice"><label for="filler">版面角落</label><select id="filler"><option value="lost">失物招领</option><option value="puzzle">足球小测</option><option value="weather">球场天气</option></select></div><div class="bottom">')
html+='''<dialog id="editionDialog" aria-label="本期报纸"><div class="editiontoolbar"><button id="closeedition">返回编辑部</button><button id="saveedition">保存这张报纸</button><button id="printedition">打印 / 存为 PDF</button><button id="dialogmute">静音</button></div><article id="editionpaper" class="paper"></article></dialog>'''
html=html.replace('<div class="layout">','<div class="weekbar"><label for="weekselect">本次七天</label><select id="weekselect"><option value="0">第一周 · 北城会面</option><option value="1">第二周 · 南城来函</option></select><span id="weekhint"></span></div><div class="layout">').replace('<option value="weather">球场天气</option>','<option value="weather">球场天气</option><option value="odd">场外短讯</option>')
html=html.replace('<aside><div class="eyebrow">THE NEWSROOM','<aside class="newsroom-sidebar" tabindex="0" aria-label="编辑部与资料室，可独立滚动"><div class="eyebrow">THE NEWSROOM')
html=html.replace('<div class="cat"></div>','<div class="shelf"></div><div class="files"></div><div class="chair"></div><div class="phonebook" title="垫在椅子上的厚电话簿"></div><div class="cat"></div><div class="tail"></div><div class="telephone"></div><div class="deskpaper"></div><div class="lamp"></div>')
html=html.replace('猫主编坐在电脑旁，咖啡冒着热气','猫主编坐在垫有厚电话簿的椅子上，桌上有电话和稿纸，咖啡冒着热气')
html=html.replace('<section id="papers"','<section id="clubs" class="clubs" aria-label="球队档案"></section><section id="papers"')
html=html.replace('<div class="fillerchoice">','<div class="interviewbar interviewbar-bottom"><b id="callsBottom"></b><button id="phaseBottom">结束上午，等记者回报 →</button></div><div class="fillerchoice">')
start=html.index('<div class="office"');end=html.index('<p class="caption" id="officeCaption">',start)
html=html[:start]+'<button id="openRoom" class="room-preview-button" aria-label="打开完整编辑部画面"><span id="roomPreview" class="room-view"></span><span class="room-open-label">查看编辑部 ↗</span></button>'+html[end:]
html=html.replace('<aside class="newsroom-sidebar" tabindex="0" aria-label="编辑部与资料室，可独立滚动">','<aside class="newsroom-sidebar" tabindex="0" aria-label="编辑部与资料室，可独立滚动"><div id="sidebarStatus" class="sidebar-status" aria-label="当前经营数据"></div>')
html+='<dialog id="roomDialog" aria-label="编辑部完整画面"><div class="room-toolbar"><b id="roomTime"></b><button id="roomMotion" aria-pressed="true">动画：开</button><button id="closeRoom">返回稿件</button></div><div id="roomFull" class="room-view"></div><p id="roomCaption"></p></dialog>'
html=html.replace('选好角度、改标题，再决定是否排入本期。','给记者一句具体指示，再决定是否排入本期；标题在付印后揭晓。')
html=html.replace('<section id="papers"', '<section id="business" class="collection"></section><section id="papers"')
html+='<style>'+Path('work/v15/room.css').read_text()+'</style>'
html+='<style>'  +Path('work/v15/ui.css').read_text()+'</style><style id="paperstyle">'+Path('work/v15/paper.css').read_text()+'</style>'
js=Path('work/v15/data.js').read_text()+Path('work/v15/options.js').read_text()+Path('work/v15/new-week.js').read_text()+Path('work/v15/flavour.js').read_text()+Path('work/v15/clubs.js').read_text()+base+Path('work/v15/room.js').read_text()+Path('work/v15/audio.js').read_text()+Path('work/v15/engine.js').read_text().split("$('clubs').innerHTML=")[0]+Path('work/v15/editorial.js').read_text()+Path('work/v15/experiment.js').read_text()+Path('work/v15/fixes.js').read_text()+Path('work/v15/week-one.js').read_text()+Path('work/v15/week-runtime.js').read_text()+"$('clubs').innerHTML="+Path('work/v15/engine.js').read_text().split("$('clubs').innerHTML=",1)[1]
import base64
image_uri='data:image/png;base64,'+base64.b64encode(Path('work/v15/assets/newsroom.png').read_bytes()).decode()
# Localized coarse displacement moves only the cat, leaving furniture and room still.
map_svg='<svg xmlns="http://www.w3.org/2000/svg" width="1448" height="1086" viewBox="0 0 1448 1086"><path fill="rgb(128,128,0)" d="M0 0h1448v1086H0z"/><path fill="rgb(128,220,0)" d="M232 378h12v11h29v-11h13v42l-10 17v44h-44v-25h-22v-20l9-25v-27h13z"/><path fill="rgb(220,128,0)" d="M198 446h14v16h-14zM284 445h17v16h-17z"/></svg>'
map_uri='data:image/svg+xml;base64,'+base64.b64encode(map_svg.encode()).decode()
tail_svg=map_svg[:map_svg.index('<path fill="rgb(128,220,0)"')]+ '<path fill="rgb(230,128,0)" d="M222 536h19v49h-19z"/></svg>'
tail_uri='data:image/svg+xml;base64,'+base64.b64encode(tail_svg.encode()).decode()
empty_uri='data:image/png;base64,'+base64.b64encode(Path('work/v15/assets/empty-chair.png').read_bytes()).decode()
js=js.replace('__EMPTY_ROOM__',empty_uri).replace('__ROOM_IMAGE__',image_uri).replace('__CAT_MAP__',map_uri).replace('__TAIL_MAP__',tail_uri)
Path('work/v15/combined.js').write_text(js)
Path('outputs/football-press/dist/index.html').write_text(html+'<script>\n'+js+'\n</script></html>')
