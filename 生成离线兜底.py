# -*- coding: utf-8 -*-
"""改完 json/ 后重建 js/bundle-data.js 与 js/bundle-tpls.js（供 file:// 离线打开）"""
import io,json,os
R=os.path.dirname(os.path.abspath(__file__))
J=lambda o: json.dumps(o,ensure_ascii=False,separators=(',',':'))
q=json.load(io.open(R+'/json/quotes.json',encoding='utf-8'))
l=json.load(io.open(R+'/json/love.json',encoding='utf-8'))
fidx=json.load(io.open(R+'/json/festival/_index.json',encoding='utf-8'))
flib={m['name']:json.load(io.open(R+'/json/festival/'+m['file'],encoding='utf-8')) for m in fidx}
idx=json.load(io.open(R+'/json/templates/_index.json',encoding='utf-8'))
t=[json.load(io.open(R+'/json/templates/'+m['file'],encoding='utf-8')) for m in idx]
io.open(R+'/js/bundle-data.js','w',encoding='utf-8').write('window.__LIB_BUNDLE__={quotes:'+J(q)+',love:'+J(l)+'};')
io.open(R+'/js/bundle-tpls.js','w',encoding='utf-8').write('window.__TPLS_BUNDLE__='+J(t)+';')
io.open(R+'/js/bundle-fest.js','w',encoding='utf-8').write(
 'window.__FEST_BUNDLE__='+J(flib)+';window.__FEST_INDEX__='+J(fidx)+';')
print('已重建离线兜底：%d 个模板、%d 条名言、%d 条表白语、%d 个节日语录库'%(len(t),len(q['items']),len(l['items']),len(flib)))
