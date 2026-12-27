/* ==================== 公共片段（注入到生成页） ==================== */
var BASE_CSS =
'*{margin:0;padding:0;box-sizing:border-box;-webkit-tap-highlight-color:transparent}'+
'html,body{width:100%;height:100%;overflow:hidden;font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif}'+
'body{-webkit-user-select:none;user-select:none}'+
'#__cfg{display:none}'+
'.music-btn{position:fixed;right:14px;top:14px;width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,.16);display:none;align-items:center;justify-content:center;font-size:15px;z-index:99;border:1px solid rgba(255,255,255,.28);color:#fff;cursor:pointer}'+
'.music-btn.on{animation:spin 4s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}'+
'.v4-note{position:fixed;left:0;right:0;bottom:14px;z-index:97;text-align:center;font-size:11px;'+
'color:rgba(255,255,255,.72);text-shadow:0 1px 6px rgba(0,0,0,.7);pointer-events:none;letter-spacing:1px}'+
'.cd-lines{height:150px!important}.cust-lines{height:104px!important}'+
'.tpl-badge{display:inline-block;margin-left:8px;padding:2px 8px;border-radius:20px;font-size:11px;'+
'background:linear-gradient(135deg,#ff7aa2,#ff4d6d);color:#fff;letter-spacing:.5px}';

var QUOTE_CSS =
'.quote-note{position:fixed;left:50%;bottom:48px;transform:translateX(-50%);z-index:98;max-width:86%;'+
'padding:7px 14px;border-radius:14px;background:rgba(22,18,30,.42);backdrop-filter:blur(6px);'+
'color:rgba(255,255,255,.92);font-size:11.5px;line-height:1.6;text-align:center;pointer-events:none;box-shadow:0 4px 18px rgba(0,0,0,.18)}'+
'.quote-note span{display:block;margin-top:2px;font-size:10px;opacity:.72}'+
'@media (min-width:820px){.quote-note{bottom:26px;font-size:12px}}';

var CFG_DIV = '<div id="__cfg" hidden data-to="{{to}}" data-from="{{from}}" data-msg="{{msg}}" data-color="{{color}}" data-music="{{music}}" data-mode="{{musicMode}}" data-seq="{{seq}}" data-bgm="{{bgm}}" data-quote="{{quote}}" data-qauthor="{{qauthor}}"></div>';
var MUSIC_HTML = '<div class="music-btn" id="music">🎵</div>';
var PHOTO_CSS =
'.ph-img{display:block;width:100%;height:100%;object-fit:cover;border-radius:inherit}'+
'.ph-empty{display:flex;align-items:center;justify-content:center;width:100%;height:100%;font-size:30px;'+
'background:linear-gradient(135deg,rgba(255,255,255,.16),rgba(255,255,255,.05));border-radius:inherit;color:rgba(255,255,255,.55)}'+
'.photo-chip{position:fixed;right:14px;bottom:14px;width:82px;height:82px;z-index:97;border-radius:14px;padding:3px;'+
'background:rgba(255,255,255,.2);border:1px solid rgba(255,255,255,.4);backdrop-filter:blur(6px);'+
'box-shadow:0 6px 22px rgba(0,0,0,.24);transform:rotate(4deg);cursor:zoom-in;overflow:hidden}'+
'.photo-chip img{width:100%;height:100%;object-fit:cover;border-radius:11px;display:block}'+
'.photo-chip.zoom{position:fixed;inset:0;width:100%;height:100%;border-radius:0;padding:16px;transform:none;'+
'background:rgba(0,0,0,.86);z-index:200;display:flex;align-items:center;justify-content:center;cursor:zoom-out}'+
'.photo-chip.zoom img{width:auto;height:auto;max-width:94%;max-height:88%;object-fit:contain;border-radius:10px}'+
'@media(max-width:480px){.photo-chip{width:66px;height:66px}}';

var OFM_CSS =
'.ofm{position:fixed;left:14px;bottom:14px;z-index:99;width:186px;border-radius:16px;padding:9px 11px 10px;'+
'background:rgba(22,17,34,.62);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);'+
'border:1px solid rgba(255,255,255,.2);box-shadow:0 8px 26px rgba(0,0,0,.3);color:#fff}'+
'.ofm .h{display:flex;align-items:center;gap:5px;font-size:9.5px;opacity:.65;letter-spacing:1px}'+
'.ofm .h .x{margin-left:auto;cursor:pointer;font-size:13px;opacity:.9}'+
'.ofm .n{font-size:11.5px;margin:6px 0 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
'.ofm .r{display:flex;align-items:center;gap:8px}'+
'.ofm .pb{width:26px;height:26px;border-radius:50%;flex:0 0 auto;background:rgba(255,255,255,.18);'+
'display:flex;align-items:center;justify-content:center;font-size:12px;cursor:pointer}'+
'.ofm .pr{flex:1;height:3px;border-radius:3px;background:rgba(255,255,255,.2);overflow:hidden;cursor:pointer}'+
'.ofm .pr i{display:block;height:100%;width:0;background:#ff8fb4;border-radius:3px}'+
'.ofm .tm{display:flex;justify-content:space-between;font-size:9px;opacity:.55;margin-top:5px}'+
'.ofm .vv{display:flex;align-items:center;gap:6px;font-size:9.5px;opacity:.7;margin-top:6px}'+
'.ofm .vv input{flex:1;height:3px;accent-color:#ff8fb4}'+
'.ofm.mini{width:38px;height:38px;border-radius:50%;padding:0;display:flex;align-items:center;justify-content:center;cursor:pointer}'+
'.ofm.mini .h,.ofm.mini .n,.ofm.mini .r,.ofm.mini .tm,.ofm.mini .vv{display:none}'+
'.ofm.mini::after{content:"🎵";font-size:17px}'+
'@media(max-width:480px){.ofm{width:160px}}';

var MUSIC_JS =
"(function(){"+
"var C=CFG,mode=C.mode||(C.music==='on'?'disc':'mute');"+
"var src=C.bgm||'';"+
"if(mode==='mute'||src==='__none__')return;"+
"var a=document.getElementById('bgm'),file=!!(a&&a.getAttribute('src')),p;"+
"if(file){"+
"a.volume=0.6;"+
"p={name:(C.bgm||'背景音乐').replace(/\\.[^.]+$/,''),"+
"play:function(){var q=a.play();if(q&&q.catch)q.catch(function(){})},"+
"pause:function(){a.pause()},on:function(){return !a.paused},"+
"pos:function(){return a.currentTime||0},dur:function(){return isFinite(a.duration)?a.duration:0},"+
"seek:function(t){try{a.currentTime=t}catch(e){}},vol:function(v){a.volume=v}};"+
"}else if(src===''){"+
"var A=window.AudioContext||window.webkitAudioContext,ac=null,timer=null,i=0,on=false;"+
"var notes=[523,587,659,698,784,698,659,587,523,587,659,784,880,784,659,587];"+
"function tick(){try{if(!ac)ac=new A();var o=ac.createOscillator(),g=ac.createGain();"+
"o.type='sine';o.frequency.value=notes[i%notes.length];"+
"g.gain.setValueAtTime(0,ac.currentTime);g.gain.linearRampToValueAtTime(0.15,ac.currentTime+0.06);"+
"g.gain.exponentialRampToValueAtTime(0.001,ac.currentTime+0.95);"+
"o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+1);i++}catch(e){}}"+
"p={name:'内置旋律 · 致你',"+
"play:function(){if(on)return;on=true;if(!A)return;try{tick();timer=setInterval(tick,480)}catch(e){}},"+
"pause:function(){on=false;if(timer){clearInterval(timer);timer=null}},"+
"on:function(){return on},pos:function(){return 0},dur:function(){return 0},seek:function(){},vol:function(){}};"+
"}else{return;}"+
"function fmt(t){t=Math.max(0,Math.floor(t||0));return ('0'+Math.floor(t/60)).slice(-2)+':'+('0'+(t%60)).slice(-2)}"+
"var ui={upd:function(){}};"+
"if(mode==='disc'){"+
"var b=document.getElementById('music');if(b){"+
"b.style.display='flex';b.onclick=function(){p.on()?p.pause():p.play();ui.upd()};"+
"ui.upd=function(){b.classList.toggle('on',p.on())};}"+
"}else if(mode==='float'){"+
"var d=document.createElement('div');d.className='ofm';"+
"d.innerHTML='<div class=\"h\">♫ MUSIC<span class=\"x\">×</span></div>'+"+
"'<div class=\"n\"></div>'+"+
"'<div class=\"r\"><div class=\"pb\">▶</div><div class=\"pr\"><i></i></div></div>'+"+
"'<div class=\"tm\"><span>0:00</span><span>0:00</span></div>'+"+
"'<div class=\"vv\">音量<input type=\"range\" min=\"0\" max=\"1\" step=\"0.05\" value=\"0.6\"></div>';"+
"document.body.appendChild(d);"+
"d.querySelector('.n').textContent=p.name;"+
"var pb=d.querySelector('.pb'),pr=d.querySelector('.pr'),bar=pr.querySelector('i'),"+
"t0=d.querySelector('.tm span'),t1=d.querySelector('.tm span:last-child'),vv=d.querySelector('.vv input');"+
"pb.onclick=function(){p.on()?p.pause():p.play();ui.upd()};"+
"pr.onclick=function(e){var r=pr.getBoundingClientRect(),du=p.dur();if(du)p.seek((e.clientX-r.left)/r.width*du)};"+
"vv.oninput=function(){p.vol(parseFloat(vv.value))};"+
"d.querySelector('.x').onclick=function(){d.classList.add('mini');d.onclick=function h(){d.classList.remove('mini');d.onclick=null}};"+
"ui.upd=function(){pb.textContent=p.on()?'❚❚':'▶';"+
"var du=p.dur(),po=p.pos();bar.style.width=(du?Math.min(100,po/du*100):0)+'%';"+
"t0.textContent=fmt(po);t1.textContent=fmt(du)};"+
"setInterval(ui.upd,300);"+
"}"+
"p.play();ui.upd();"+
"['click','touchstart'].forEach(function(ev){addEventListener(ev,function h(){"+
"if(!p.on()){p.play();ui.upd()}removeEventListener(ev,h)},{once:true})});"+
"})();";

var HEART_FN =
"function hx(t){return 16*Math.pow(Math.sin(t),3)}"+
"function hy(t){return -(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))}";

/* ==================== 模板库 ==================== */
/* TPLS 由 core.js 定义，模板由 loader.js 提前装入 */
/* ===== 1-8 ===== */








/* ===== 9-16 ===== */


























/* ==================== 状态 ==================== */
var COLORS = ['#ff4d6d','#ff7a45','#ffb703','#43aa8b','#4cc9f0','#7b61ff','#c026d3','#ff85a1','#00d4a0','#111111'];
var SAMPLES = [
  '第一次见你的时候，我就知道，我的好运来了。',
  '我想和你一起，把所有的普通日子都过成纪念日。',
  '世界很大，但我只想和你一起慢慢变老。',
  '你是我所有犹豫里，唯一的毫不犹豫。',
  '如果思念有声音，那你大概早就震耳欲聋了。',
  '我想请你，参与我往后余生的每一个明天。',
  '喜欢你，是从第一眼开始，到每一天都更甚。',
  '遇见你之后，我终于相信了一见钟情。',
  '在所有物是人非的景色里，我最喜欢你。',
  '你是晚夏遗留在深海的鲸，是我的整个夏天。',
  '我想变成你窗外的风，每天都能路过你。',
  '余生很长，我只想和你一起浪费时间。'
];
var state = { tpl:'heart', to:'宝宝', from:'夜影', msg:SAMPLES[0], color:'#ff4d6d', music:'on', bgm:'', quote:'', qauthor:'', quoteOn:'on', loveLevel:'short', walllines:'', wallpalette:'bright', wallinit:30, wallinterval:400, giftitle:'神秘礼物', giftintro:'这里有一份礼物，确定要打开吗？', gifttag:'提示', giftlines:'', giftpalette:'all', giftanim:'all', giftspeed:100, giftmax:420, ptext:'生日快乐', phue:'rainbow', pfid:3, prate:15, cakequestion:'', cakeanswer:'', caketitle:'', cakewishes:'', cakemsg:'', caketyped:'on', cakecursor:'cursor_heart', cdsec:6, cdlines:'其实我一直都\n想对你说\nI LOVE YOU\n你\n能给我\n一个\n机会\n呵护你\n爱护你', cdend:'rectangle', cddelay:3500 };
var current = null;
var filterCat = 'all';

function esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); }
function getTpl(id){ for(var i=0;i<TPLS.length;i++) if(TPLS[i].id===id) return TPLS[i]; return TPLS[0]; }
function toast(msg,ms){ var t=document.getElementById('toast'); t.textContent=msg; t.classList.add('show'); clearTimeout(t._t); t._t=setTimeout(function(){t.classList.remove('show')},ms||1900); }
function buildHTML(cfg){
  var tpl=getTpl(cfg.tpl), html=tpl.html;
  if(tpl.custom){
    var c2={}; for(var ck in cfg) c2[ck]=cfg[ck]; cfg=c2;
    if(tpl.custom==='countdown') cfg.seq=countdownSeq(cfg);
  }
  var hasSlot=html.indexOf('{{PHOTO_SLOT}}')>=0;
  var photoSrc=(tpl.photo && cfg.photo)?'photo/'+esc(cfg.photo):'';
  var slot=photoSrc?('<img class="ph-img" src="'+photoSrc+'" alt="我们的照片">'):'<div class="ph-empty">💗</div>';
  var audio=(cfg.bgm && cfg.bgm!=='__none__')?('<audio id="bgm" loop preload="auto" src="yy/'+esc(cfg.bgm)+'"></audio>'):'';
  html=html.split('{{PHOTO_SLOT}}').join(slot)
          .split('{{BASE_CSS}}').join(BASE_CSS+QUOTE_CSS+PHOTO_CSS+OFM_CSS)
          .split('{{MUSIC_HTML}}').join(MUSIC_HTML+audio)
          .split('{{MUSIC_JS}}').join(MUSIC_JS)
          .split('{{CFG_DIV}}').join(CFG_DIV);
  if(tpl.custom) html=html.replace('id="__cfg" hidden','id="__cfg" hidden '+customAttrs(cfg,tpl.custom),1);
  html=html.replace(/\{\{(\w+)\}\}/g,function(m,k){ return cfg[k]!=null?esc(cfg[k]):''; });
  if(tpl.group!=='festival' && cfg.quoteOn==='on' && cfg.quote){
    html=html.replace('</body>','<div class="quote-note">「'+esc(cfg.quote)+'」'+(cfg.qauthor?'<span>—— '+esc(cfg.qauthor)+'</span>':'')+'</div></body>');
  }
  if(photoSrc && !hasSlot){
    html=html.replace('</body>','<div class="photo-chip" id="photoChip"><img src="'+photoSrc+'" alt="我们的照片"></div>'+
      '<scr'+'ipt>document.getElementById("photoChip").onclick=function(){this.classList.toggle("zoom")}</scr'+'ipt></body>');
  }
  return html;
}

/* ==================== 弹窗 ==================== */
var dlgCb=null;
function confirmBox(text,sub,okText,cb){
  document.getElementById('dlgText').innerHTML=text+(sub?'<small>'+sub+'</small>':'');
  var y=document.getElementById('dlgYes'); y.textContent=okText||'确定';
  document.getElementById('dialog').classList.add('show');
  document.getElementById('mask').classList.add('show');
  dlgCb=cb;
}
function closeDlg(){ document.getElementById('dialog').classList.remove('show'); if(!document.getElementById('codePanel').classList.contains('show')&&!document.getElementById('musicSheet').classList.contains('show')) document.getElementById('mask').classList.remove('show'); dlgCb=null; }
document.getElementById('dlgNo').onclick=closeDlg;
document.getElementById('dlgYes').onclick=function(){ var c=dlgCb; closeDlg(); if(c)c(); };

/* ==================== IndexedDB ==================== */
var DB='yeying_db';
function idbOpen(){ return new Promise(function(res,rej){
  var r=indexedDB.open(DB,4);
  r.onupgradeneeded=function(){ var db=r.result; if(!db.objectStoreNames.contains('kv')) db.createObjectStore('kv'); if(!db.objectStoreNames.contains('music')) db.createObjectStore('music'); if(!db.objectStoreNames.contains('wallpaper')) db.createObjectStore('wallpaper'); if(!db.objectStoreNames.contains('photos')) db.createObjectStore('photos'); };
  r.onsuccess=function(){res(r.result)}; r.onerror=function(){rej(r.error)};
});}
function idbGet(store,key){ return idbOpen().then(function(db){return new Promise(function(res,rej){
  var q=db.transaction(store,'readonly').objectStore(store).get(key); q.onsuccess=function(){res(q.result)}; q.onerror=function(){rej(q.error)};
})});}
function idbPut(store,key,val){ return idbOpen().then(function(db){return new Promise(function(res,rej){
  var q=db.transaction(store,'readwrite').objectStore(store).put(val,key); q.onsuccess=function(){res()}; q.onerror=function(){rej(q.error)};
})});}
function idbDel(store,key){ return idbOpen().then(function(db){return new Promise(function(res){
  var q=db.transaction(store,'readwrite').objectStore(store).delete(key); q.onsuccess=function(){res()}; q.onerror=function(){res()};
})});}

/* ==================== 作品存储 ==================== */
var KEY='yeying_works_v1';
function loadWorks(){ try{ return JSON.parse(localStorage.getItem(KEY))||[] }catch(e){ return [] } }
function saveWorks(list){ try{ localStorage.setItem(KEY,JSON.stringify(list)) }catch(e){ toast('存储不足，旧作品可能被清理') } }

/* ==================== 音乐库 ==================== */
var MKEY='yeying_music_v1';
function loadMusics(){ try{ return JSON.parse(localStorage.getItem(MKEY))||[] }catch(e){ return [] } }
function saveMusics(l){ localStorage.setItem(MKEY,JSON.stringify(l)); }
var yyHandle=null;
var memMusic={};
async function putMusic(name,buf){
  try{ await idbPut('music',name,buf); }catch(e){ memMusic[name]=buf; }
}
async function getMusicBytes(name){
  if(memMusic[name]) return new Uint8Array(memMusic[name]);
  try{
    var v=await idbGet('music',name);
    if(!v) return null;
    if(v instanceof ArrayBuffer) return new Uint8Array(v);
    if(v && v.arrayBuffer) return new Uint8Array(await v.arrayBuffer());
    return null;
  }catch(e){ return memMusic[name]?new Uint8Array(memMusic[name]):null; }
}
function fmtSize(n){ n=n||0; return n>1048576?(n/1048576).toFixed(1)+'MB':Math.round(n/1024)+'KB'; }
function renderMusics(){
  var list=loadMusics(), box=document.getElementById('musicList');
  document.getElementById('msNum').textContent=list.length;
  document.getElementById('yyName').textContent = yyHandle? yyHandle.name : '未绑定';
  if(!list.length){ box.innerHTML='<div class="mempty">还没有音乐，上传一首吧 🎵</div>'; renderBgmChips(); return; }
  box.innerHTML='';
  list.forEach(function(m){
    var d=document.createElement('div'); d.className='mi';
    d.innerHTML='<div class="ic">🎵</div><div class="nm"><div class="a">'+esc(m.name)+'</div><div class="b">'+fmtSize(m.size)+'</div></div><div class="x">删除</div>';
    d.querySelector('.x').onclick=function(){ delMusic(m.name); };
    box.appendChild(d);
  });
  renderBgmChips();
}
function delMusic(name){
  confirmBox('从音乐库删除这首歌？','不会删除你电脑里 yy 文件夹的原文件','删除',function(){
    var l=loadMusics().filter(function(x){return x.name!==name}); saveMusics(l);
    delete memMusic[name]; idbDel('music',name);
    if(yyHandle){ yyHandle.removeEntry(name).catch(function(){}); }
    if(state.bgm===name) state.bgm='';
    renderMusics(); toast('已删除');
  });
}
async function ensureYY(){
  if(yyHandle) return yyHandle;
  try{ var h=await idbGet('kv','yy_dir'); if(h){ yyHandle=h; return h } }catch(e){}
  return null;
}
async function bindYY(){
  if(!fsaOK()){ toast('离线打开（file://）时无法直接写入 yy 文件夹，上传的音乐会随网页一起打包下载 🎵',3200); return; }
  try{
    var h=await window.showDirectoryPicker({id:'yeying_yy',mode:'readwrite'});
    var target=h;
    if(h.name!=='yy'){ try{ target=await h.getDirectoryHandle('yy',{create:true}); }catch(e){ target=h; } }
    yyHandle=target;
    await idbPut('kv','yy_dir',target);
    toast('已绑定文件夹：'+target.name);
    renderMusics(); await syncYY();
  }catch(e){ }
}
async function syncYY(){
  await ensureYY();
  if(!yyHandle){ toast('先绑定 yy 文件夹'); return; }
  var list=loadMusics(), n=0;
  for(var i=0;i<list.length;i++){
    try{
      var b=await getMusicBytes(list[i].name); if(!b) continue;
      var f=await yyHandle.getFileHandle(list[i].name,{create:true});
      var w=await f.createWritable(); await w.write(new Blob([b])); await w.close(); n++;
    }catch(e){}
  }
  toast(n?('已写入 '+n+' 首歌到 '+yyHandle.name):'没有需要写入的音乐');
}
document.getElementById('btnBindYY').onclick=bindYY;
document.getElementById('btnSyncYY').onclick=syncYY;
document.getElementById('btnUpload').onclick=function(){ document.getElementById('fileMusic').click(); };
document.getElementById('fileMusic').addEventListener('change',async function(e){
  var files=Array.prototype.slice.call(e.target.files||[]);
  if(!files.length) return;
  var list=loadMusics();
  for(var i=0;i<files.length;i++){
    var f=files[i], name=f.name;
    var k=1, base=name.replace(/\.[^.]+$/,''), ext=(name.match(/\.[^.]+$/)||[''])[0];
    while(list.some(function(x){return x.name===name})) name=base+'('+(++k)+')'+ext;
    var buf=await f.arrayBuffer();
    await putMusic(name,buf);
    list.push({name:name,size:buf.byteLength,time:Date.now()});
  }
  saveMusics(list); e.target.value='';
  renderMusics(); toast('已添加 '+files.length+' 首音乐');
  await ensureYY(); if(yyHandle) syncYY();
});
function renderBgmChips(){
  var box=document.getElementById('bgmChips'); if(!box) return;
  var list=loadMusics(), h='';
  h+='<div class="mchip'+(state.bgm==='__none__'?' on':'')+'" data-v="__none__">🔇 静音</div>';
  h+='<div class="mchip'+(state.bgm===''?' on':'')+'" data-v="">🎼 内置旋律</div>';
  list.forEach(function(m){
    h+='<div class="mchip'+(state.bgm===m.name?' on':'')+'" data-v="'+esc(m.name)+'">🎵 '+esc(m.name)+'</div>';
  });
  (typeof BUILTIN_MUSIC!=='undefined'?BUILTIN_MUSIC:[]).forEach(function(nm){
    if(list.some(function(m){return m.name===nm})) return;
    h+='<div class="mchip'+(state.bgm===nm?' on':'')+'" data-v="'+esc(nm)+'">🎧 '+esc(nm.replace(/\.[^.]+$/,''))+'</div>';
  });
  h+='<div class="mchip manage" data-v="__manage__">＋ 管理音乐</div>';
  box.innerHTML=h;
  Array.prototype.forEach.call(box.querySelectorAll('.mchip'),function(el){
    el.onclick=function(){
      var v=el.getAttribute('data-v');
      if(v==='__manage__'){ openMusicSheet(); return; }
      state.bgm=v; renderBgmChips(); renderMini();
    };
  });
}
function openMusicSheet(){
  document.getElementById('musicSheet').classList.add('show');
  document.getElementById('mask').classList.add('show');
  renderMusics();
}
function closeMusicSheet(){
  document.getElementById('musicSheet').classList.remove('show');
  if(!document.getElementById('dialog').classList.contains('show')&&!document.getElementById('codePanel').classList.contains('show')) document.getElementById('mask').classList.remove('show');
}
document.getElementById('msClose').onclick=closeMusicSheet;
document.getElementById('btnMusicLib').onclick=openMusicSheet;
document.getElementById('mask').onclick=function(){
  closeMusicSheet(); closeDlg(); document.getElementById('codePanel').classList.remove('show'); this.classList.remove('show');
};

/* ==================== ZIP（store 模式，零依赖） ==================== */
var CRCT=(function(){var t=new Int32Array(256);for(var n=0;n<256;n++){var c=n;for(var k=0;k<8;k++)c=c&1?(0xEDB88320^(c>>>1)):(c>>>1);t[n]=c}return t})();
function crc32(u8){var c=-1;for(var i=0;i<u8.length;i++)c=CRCT[(c^u8[i])&0xFF]^(c>>>8);return (c^-1)>>>0}
function strBytes(s){return new TextEncoder().encode(s)}
function zipStore(files){
  var chunks=[],central=[],off=0,now=new Date();
  var dt=((now.getHours()<<11)|(now.getMinutes()<<5)|(now.getSeconds()>>1))&0xFFFF;
  var dd=(((now.getFullYear()-1980)<<9)|((now.getMonth()+1)<<5)|now.getDate())&0xFFFF;
  files.forEach(function(f){
    var name=strBytes(f.name),data=f.data,crc=crc32(data);
    var lh=new Uint8Array(30+name.length),dv=new DataView(lh.buffer);
    dv.setUint32(0,0x04034b50,true);dv.setUint16(4,20,true);dv.setUint16(6,0x0800,true);dv.setUint16(8,0,true);
    dv.setUint16(10,dt,true);dv.setUint16(12,dd,true);dv.setUint32(14,crc,true);
    dv.setUint32(18,data.length,true);dv.setUint32(22,data.length,true);
    dv.setUint16(26,name.length,true);dv.setUint16(28,0,true);lh.set(name,30);
    chunks.push(lh,data);
    var ch=new Uint8Array(46+name.length),cv=new DataView(ch.buffer);
    cv.setUint32(0,0x02014b50,true);cv.setUint16(4,20,true);cv.setUint16(6,20,true);
    cv.setUint16(8,0x0800,true);cv.setUint16(10,0,true);cv.setUint16(12,dt,true);cv.setUint16(14,dd,true);
    cv.setUint32(16,crc,true);cv.setUint32(20,data.length,true);cv.setUint32(24,data.length,true);
    cv.setUint16(28,name.length,true);cv.setUint16(30,0,true);cv.setUint16(32,0,true);
    cv.setUint16(34,0,true);cv.setUint16(36,0,true);cv.setUint32(38,0,true);cv.setUint32(42,off,true);
    ch.set(name,46);central.push(ch);
    off+=lh.length+data.length;
  });
  var cs=central.reduce(function(a,b){return a+b.length},0);
  var end=new Uint8Array(22),ev=new DataView(end.buffer);
  ev.setUint32(0,0x06054b50,true);ev.setUint16(4,0,true);ev.setUint16(6,0,true);
  ev.setUint16(8,files.length,true);ev.setUint16(10,files.length,true);
  ev.setUint32(12,cs,true);ev.setUint32(16,off,true);ev.setUint16(20,0,true);
  return new Blob(chunks.concat(central,[end]),{type:'application/zip'});
}

/* ==================== 路由 ==================== */
var stack=['home'];
function go(page){
  var pages=['home','edit','result','works'];
  for(var i=0;i<pages.length;i++){
    var el=document.getElementById('page-'+pages[i]),idx=pages.indexOf(page);
    if(pages[i]===page){ el.classList.add('active'); el.classList.remove('slide-left'); }
    else if(i<idx){ el.classList.add('active','slide-left'); }
    else { el.classList.remove('active','slide-left'); }
  }
  var nav=document.getElementById('navbar'),sb=document.getElementById('statusbar'),tab=document.getElementById('tabbar');
  var back=document.getElementById('navBack'),sc=document.querySelector('.screen');
  var setBack=function(v){ back.style.display=v?'flex':'none' };
  if(page==='home'){ document.getElementById('navTitle').textContent='夜影表白代码生成站'; setBack(false); sb.classList.remove('dark'); nav.classList.remove('transparent','abs'); sc.classList.remove('dark'); tab.style.display='flex'; markTab('home'); }
  else if(page==='works'){ document.getElementById('navTitle').textContent='我的制作'; setBack(false); sb.classList.remove('dark'); nav.classList.remove('transparent','abs'); sc.classList.remove('dark'); tab.style.display='flex'; markTab('works'); }
  else if(page==='edit'){ document.getElementById('navTitle').textContent='填写心意'; setBack(true); sb.classList.remove('dark'); nav.classList.remove('transparent','abs'); sc.classList.remove('dark'); tab.style.display='none'; }
  else if(page==='result'){ document.getElementById('navTitle').textContent='生成完成'; setBack(true); sb.classList.add('dark'); nav.classList.add('transparent','abs'); sc.classList.add('dark'); tab.style.display='none'; }
  var p=stack[stack.length-1]; if(p!==page) stack.push(page);
  syncNav();
}
function syncNav(){
  var nl=document.getElementById('navLeft'), nr=document.getElementById('navRight');
  if(!nl||!nr) return;
  nl.style.minWidth = nr.offsetWidth+'px';
}
function markTab(t){ var tabs=document.querySelectorAll('.tab'); for(var i=0;i<tabs.length;i++) tabs[i].classList.toggle('on',tabs[i].dataset.tab===t);
  var hn=document.querySelectorAll('#headNav a'); for(var j=0;j<hn.length;j++) hn[j].classList.toggle('on',hn[j].dataset.tab===t); }
function back(){
  stack.pop(); var p=stack[stack.length-1]||'home';
  go(p);
  if(p==='works') renderWorks();
  if(p==='home') updateCount();
  if(p==='edit') renderMini();
}

/* ==================== 首页 ==================== */
var CATS=['all','热门','浪漫','唯美','走心','炫技','清新','夜色','节日'];
var LEAGUE=TPLS.filter(function(t){return t.group!=='festival'});
var festFilter='all';
function renderCats(){
  var box=document.getElementById('cats'); box.innerHTML='';
  CATS.forEach(function(c){
    var n = 0;
    if(c==='all') n=LEAGUE.length;
    else if(c==='节日') n=TPLS.filter(function(t){return t.group==='festival'}).length;
    else n=TPLS.filter(function(t){return t.tag===c&&t.group!=='festival'}).length;
    if(c!=='all'&&!n) return;
    var d=document.createElement('div'); d.className='cat'+(filterCat===c?' on':''); d.textContent=(c==='all'?'全部':c)+(c==='all'?' ('+n+')':'');
    d.onclick=function(){ filterCat=c; renderCats(); renderFestBar(); renderGrid(); };
    box.appendChild(d);
  });
}
function renderFestBar(){
  var bar=document.getElementById('festBar'); if(!bar) return;
  if(filterCat!=='节日'){ bar.classList.remove('show'); bar.innerHTML=''; return }
  var m=[{k:'all',n:'全部节日'}].concat((FEST_INDEX||[]).map(function(f){return {k:f.name,n:f.emoji+' '+f.name}}));
  bar.innerHTML=m.map(function(o){return '<div class="fest-chip'+(festFilter===o.k?' on':'')+'" data-f="'+esc(o.k)+'">'+esc(o.n)+'</div>'}).join('');
  bar.classList.add('show');
  Array.prototype.forEach.call(bar.querySelectorAll('.fest-chip'),function(el){
    el.onclick=function(){ festFilter=el.getAttribute('data-f'); renderFestBar(); renderGrid() };
  });
}
function renderGrid(){
  var g=document.getElementById('tplGrid'); g.innerHTML='';
  var list;
  if(filterCat==='节日') list=TPLS.filter(function(t){return t.group==='festival'&&(festFilter==='all'||t.festival===festFilter)});
  else if(filterCat==='all') list=LEAGUE.slice();
  else list=TPLS.filter(function(t){return t.tag===filterCat&&t.group!=='festival'});
  list.forEach(function(t){
    var d=document.createElement('div'); d.className='card';
    d.innerHTML='<div class="thumb" style="background:'+t.bg+'"><div class="tag">'+t.tag+'</div><div class="em">'+t.emoji+'</div><div class="no">'+String(TPLS.indexOf(t)+1).padStart(2,'0')+'</div></div>'+
      '<div class="info"><div class="n">'+t.name+'<em>使用</em></div><div class="d">'+t.desc+'</div></div>';
    d.onclick=function(){ selectTpl(t.id); };
    g.appendChild(d);
  });
  var total=filterCat==='节日'?TPLS.filter(function(t){return t.group==='festival'}).length:LEAGUE.length;
  document.getElementById('tplCount').textContent='共 '+total+' 个模板'+(filterCat==='all'?'':' · 当前 '+list.length+' 个');
}
function updateCount(){ document.getElementById('mkCount').textContent=loadWorks().length; }
function selectTpl(id){
  var t=getTpl(id);
  state.tpl=id;
  if(t.group==='festival'){
    var its=festItems(t.festival), owned=its.some(function(i){return i.text===state.festQuote});
    if(!owned&&its.length){ var it=its[Math.floor(Math.random()*its.length)]; state.msg=it.text; state.festQuote=it.text; }
  }  document.getElementById('editTplName').textContent=getTpl(id).emoji+' '+getTpl(id).name;
  syncForm(); go('edit'); setTimeout(renderMini,320);
}

/* ==================== 编辑页 ==================== */
function syncForm(){
  document.getElementById('f-to').value=state.to;
  document.getElementById('f-from').value=state.from;
  document.getElementById('f-msg').value=state.msg;
  renderColors(); renderBgmChips();
  if(typeof MODES!=='undefined'){ renderModeChips(); renderPhotoCard(); }
  if(typeof syncTplUI==='function') syncTplUI();
  document.getElementById('musicSw').classList.toggle('on',state.musicMode!=='mute');
  fitMini(); syncExtra();
}
function renderColors(){
  var c=document.getElementById('colorPick'); c.innerHTML='';
  COLORS.forEach(function(col){
    var b=document.createElement('i'); b.style.background=col; b.className=state.color===col?'on':'';
    b.onclick=function(){ state.color=col; renderColors(); syncExtra(); renderMini(); };
    c.appendChild(b);
  });
}
function fitMini(){
  var box=document.querySelector('.screen-mini'); if(!box) return;
  var s=Math.min(box.clientWidth/375,box.clientHeight/520);
  box.style.setProperty('--s',s.toFixed(3));
}
var miniTimer=null;
function renderMini(){ clearTimeout(miniTimer); miniTimer=setTimeout(function(){
  makePreviewHTML(state).then(function(x){ document.getElementById('miniPreview').srcdoc=x });
},200); }

/* ==================== 生成 ==================== */
function fileNameOf(w){ var t=getTpl(w.tpl);
  return t.group==='festival'?(t.festival+'·致'+w.to+'.html'):'致'+w.to+'的表白页.html'; }
function hasBgm(w){ return w.bgm && w.bgm!=='__none__'; }
function generate(){
  if(!state.to.trim()){ toast('先写上 TA 的名字吧～'); return; }
  var html=buildHTML(state);
  current={ id:'w'+Date.now(), tpl:state.tpl, to:state.to, from:state.from, msg:state.msg, color:state.color, music:state.music, musicMode:state.musicMode||'disc', bgm:state.bgm, photo:state.photo||'', quote:state.quote||'', qauthor:state.qauthor||'', quoteOn:state.quoteOn||'off', loveLevel:state.loveLevel||'short', html:html, time:Date.now() };
  CUSTOM_KEYS.forEach(function(k){ current[k]=state[k] });
  var list=loadWorks(); list.unshift(current); if(list.length>60) list=list.slice(0,60); saveWorks(list);
  updateCount();
  makePreviewHTML(state).then(function(x){ document.getElementById('fullPreview').srcdoc=x });
  document.getElementById('codeArea').value=html;
  document.getElementById('dlText').textContent = (hasBgm(current)||current.photo)?'打包ZIP':'下载网页';
  go('result'); toast('生成成功 ❤ 可保存到 scdwy');
}
function openWork(w){
  current=w;
  state={ tpl:w.tpl,to:w.to,from:w.from,msg:w.msg,color:w.color,music:w.music||'on',musicMode:w.musicMode||'disc',bgm:w.bgm||'',photo:w.photo||'',quote:w.quote||'',qauthor:w.qauthor||'',quoteOn:w.quoteOn||'off',loveLevel:w.loveLevel||'short' };
  CUSTOM_KEYS.forEach(function(k){ state[k]=w[k] });
  lastMode=state.musicMode==='mute'?'disc':state.musicMode;
  if(!current.id) current.id='w'+current.time;
  var rebuilt=buildHTML(state);
  current.html=rebuilt;
  var l=loadWorks(); for(var i=0;i<l.length;i++) if(l[i]&&l[i].id===current.id) l[i]=current;
  saveWorks(l);
  makePreviewHTML(state).then(function(x){ document.getElementById('fullPreview').srcdoc=x });
  document.getElementById('codeArea').value=current.html;
  document.getElementById('dlText').textContent = (hasBgm(current)||current.photo)?'打包ZIP':'下载网页';
  if(typeof renderModeChips==='function'){ renderModeChips(); renderPhotoCard(); }
  go('result');
}

/* ==================== 我的制作（删除） ==================== */
var pickMode=false,picked={};
function renderWorks(){
  var list=loadWorks(),box=document.getElementById('worksList');
  document.getElementById('workCnt').textContent='共 '+list.length+' 份作品';
  document.getElementById('selbar').classList.toggle('on',pickMode);
  box.className=pickMode?'wgrid pickmode':'wgrid';
  if(!list.length){ box.innerHTML='<div class="empty"><div class="e">📭</div>还没有作品<br>去「模板」里做一个吧</div>'; return; }
  box.innerHTML='';
  list.forEach(function(w,i){
    var t=getTpl(w.tpl),d=document.createElement('div'),key=w.id||i;
    d.className='witem'+(picked[key]?' pick':'');
    var date=new Date(w.time),ds=(date.getMonth()+1)+'月'+date.getDate()+'日 '+('0'+date.getHours()).slice(-2)+':'+('0'+date.getMinutes()).slice(-2);
    d.innerHTML='<div class="top" style="background:'+t.bg+'"><div class="chk">'+(picked[key]?'✓':'')+'</div>'+
      '<span style="filter:drop-shadow(0 4px 8px rgba(0,0,0,.25))">'+t.emoji+'</span><div class="badge">'+t.name+'</div></div>'+
      (w.saved?'<div class="saved">已存 scdwy</div>':'')+
      '<div class="bot"><div class="txt"><div class="t1">致 '+esc(w.to)+(hasBgm(w)?' 🎵':'')+'</div><div class="t2">'+ds+' · '+esc((w.msg||'').slice(0,22))+'</div></div>'+
      '<div class="del">删除</div></div>';
    d.querySelector('.top').onclick=function(){ if(pickMode){picked[key]=!picked[key];renderWorks()} else openWork(w) };
    d.querySelector('.txt').onclick=function(){ if(pickMode){picked[key]=!picked[key];renderWorks()} else openWork(w) };
    d.querySelector('.del').onclick=function(e){ e.stopPropagation(); delOne(i); };
    box.appendChild(d);
  });
  document.getElementById('selNum').textContent=Object.keys(picked).filter(function(k){return picked[k]}).length;
}
function delOne(i){
  var list=loadWorks(),w=list[i]; if(!w) return;
  confirmBox('确定删除这份作品吗？','致「'+esc(w.to)+'」· '+getTpl(w.tpl).name+'<br>删除后无法恢复','删除',function(){
    list=loadWorks(); var t=list[i]; list.splice(i,1); saveWorks(list);
    if(t) removeFromScdwy(fileNameOf(t));
    renderWorks(); updateCount(); toast('已删除');
  });
}
function delMany(ks){
  confirmBox('确定删除选中的 '+ks.length+' 份作品吗？','同时会尝试移除 scdwy 中已保存的文件','删除',function(){
    var list=loadWorks(),names=[];
    ks.forEach(function(k){ var w=list[k]; if(w){ names.push(fileNameOf(w)); list[k]=null } });
    saveWorks(list.filter(function(x){return x}));
    names.forEach(removeFromScdwy);
    picked={}; pickMode=false; document.getElementById('btnPick').textContent='批量管理';
    renderWorks(); updateCount(); toast('已删除 '+ks.length+' 份');
  });
}
document.getElementById('btnPick').onclick=function(){ pickMode=!pickMode; picked={}; this.textContent=pickMode?'完成管理':'批量管理'; renderWorks(); };
document.getElementById('selAll').onclick=function(){ loadWorks().forEach(function(w,i){ picked[w.id||i]=true }); renderWorks(); };
document.getElementById('selCancel').onclick=function(){ picked={}; pickMode=false; document.getElementById('btnPick').textContent='批量管理'; renderWorks(); };
document.getElementById('selDel').onclick=function(){
  var l=loadWorks(),ks=[]; l.forEach(function(w,i){ if(picked[w.id||i]) ks.push(i) });
  if(!ks.length){ toast('还没有选择作品'); return; } delMany(ks);
};
document.getElementById('btnExport').onclick=async function(){
  var list=loadWorks();
  if(!list.length){ toast('还没有作品'); return; }
  var files=[],used={},mus={};
  for(var i=0;i<list.length;i++){
    var w=list[i],n=fileNameOf(w),k=1,bn=n.replace(/\.html$/,'');
    while(used[n]) n=bn+'('+(++k)+').html';
    used[n]=1;
    files.push({name:'scdwy/'+n,data:strBytes(w.html)});
    var ex=await extraFilesFor(w,'scdwy/');
    ex.forEach(function(f){
      var key=f.name;
      if(mus[key]) return; mus[key]=1; files.push(f);
    });
  }
  saveBlob(zipStore(files),'scdwy作品包.zip');
  toast('已打包 '+list.length+' 份作品，解压即得 scdwy 文件夹 📦',2600);
};
document.getElementById('btnClear').onclick=function(){
  var l=loadWorks(); if(!l.length){ toast('还没有作品'); return; }
  confirmBox('确定清空全部 '+l.length+' 份作品吗？','此操作不可恢复','清空',function(){
    l.forEach(function(w){ removeFromScdwy(fileNameOf(w)) });
    saveWorks([]); picked={}; pickMode=false; document.getElementById('btnPick').textContent='批量管理';
    renderWorks(); updateCount(); toast('已清空');
  });
};

/* ==================== 保存到 scdwy ==================== */
var scdwyHandle=null;
function fsaOK(){ return !!(window.isSecureContext && window.showDirectoryPicker && location.protocol!=='file:'); }
function offlineHint(){ toast('离线打开时浏览器不允许直接写文件夹，已改为下载。把文件放进网页旁的 scdwy 文件夹即可 💾',3200); }
async function ensureScdwy(){
  if(scdwyHandle) return scdwyHandle;
  try{ var h=await idbGet('kv','scdwy'); if(h){ scdwyHandle=h; return h } }catch(e){}
  return null;
}
async function pickScdwy(){
  if(!fsaOK()){ return null; }
  try{
    var h=await window.showDirectoryPicker({id:'yeying_scdwy',mode:'readwrite'});
    var t=h; if(h.name!=='scdwy'){ try{ t=await h.getDirectoryHandle('scdwy',{create:true}) }catch(e){ t=h } }
    scdwyHandle=t; await idbPut('kv','scdwy',t); return t;
  }catch(e){ return null; }
}
async function writeFile(dir,name,blob){
  var f=await dir.getFileHandle(name,{create:true});
  var w=await f.createWritable(); await w.write(blob); await w.close();
}
async function removeFromScdwy(name){
  if(!scdwyHandle && !(await ensureScdwy())) return;
  try{ await scdwyHandle.removeEntry(name) }catch(e){}
}
async function doSave(){
  if(!current){ toast('还没有生成内容'); return; }
  var name=fileNameOf(current);
  if(!fsaOK()){ doDownload(); setTimeout(offlineHint,400); return; }
  if(!scdwyHandle && !(await ensureScdwy())){
    var ok=confirm('将保存「'+name+'」。\n请选择网页同目录下的 scdwy 文件夹（只需选一次，之后自动存入）。\n\n点「取消」改为普通下载。');
    if(ok){ var h=await pickScdwy(); if(!h) return; } else { doDownload(); return; }
  }
  try{
    await writeFile(scdwyHandle,name,new Blob([current.html],{type:'text/html;charset=utf-8'}));
    if(hasBgm(current)){
      try{
        var b=await getBgmBytes(current.bgm);
        if(b){ var sub=await scdwyHandle.getDirectoryHandle('yy',{create:true}); await writeFile(sub,current.bgm,new Blob([b])); }
      }catch(e){}
    }
    if(current.photo){
      try{
        var pb=await getPhotoBytes(current.photo);
        if(pb){ var psub=await scdwyHandle.getDirectoryHandle('photo',{create:true}); await writeFile(psub,current.photo,new Blob([pb])); }
      }catch(e){}
    }
    current.saved=1;
    var l=loadWorks(); for(var i=0;i<l.length;i++) if(l[i].id===current.id){ l[i].saved=1; break } saveWorks(l);
    toast('已保存到 '+scdwyHandle.name+' / '+name+(hasBgm(current)?'（含音乐）':'')+' 💾',2400);
  }catch(e){ toast('保存失败，改用下载'); doDownload(); }
}

/* ==================== 下载 / 复制 ==================== */
function saveBlob(blob,name){
  var a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=name;
  document.body.appendChild(a); a.click();
  setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); },800);
}
async function doDownload(){
  if(!current) return;
  var name=fileNameOf(current);
  if(hasBgm(current)){
    var b=null; try{ b=await getBgmBytes(current.bgm) }catch(e){}
    if(b && b.length){
      var fs=[{name:name,data:strBytes(current.html)},{name:'yy/'+current.bgm,data:b}];
      if(current.photo){ var pb=await getPhotoBytes(current.photo); if(pb) fs.push({name:'photo/'+current.photo,data:pb}); }
      saveBlob(zipStore(fs),name.replace(/\.html$/,'')+'.zip');
      toast('已打包 ZIP（含音乐'+(current.photo?' + 照片':'')+'），解压后打开 html 即可播放 🎵',2600);
      return;
    }
    toast('找不到音乐文件，改为只下载网页');
  }
  saveBlob(new Blob([current.html],{type:'text/html;charset=utf-8'}),name);
  toast('已下载，去微信发给她吧 💌');
}
function copyText(txt,ok){
  if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(txt).then(function(){toast(ok)},fb) } else fb();
  function fb(){
    var ta=document.createElement('textarea'); ta.value=txt; ta.style.position='fixed'; ta.style.opacity='0';
    document.body.appendChild(ta); ta.select();
    try{ document.execCommand('copy'); toast(ok) }catch(e){ toast('复制失败，请手动选择') }
    ta.remove();
  }
}
function copyLink(){
  var d={tpl:state.tpl,to:state.to,from:state.from,msg:state.msg,color:state.color,music:state.music,musicMode:state.musicMode,bgm:state.bgm,photo:state.photo,quote:state.quote,qauthor:state.qauthor,quoteOn:state.quoteOn,loveLevel:state.loveLevel};
  CUSTOM_KEYS.forEach(function(k){ d[k]=state[k] });
  copyText(location.href.split('#')[0]+'#c='+btoa(unescape(encodeURIComponent(JSON.stringify(d)))),'配方链接已复制，打开可还原');
}

/* ==================== 事件 ==================== */
document.getElementById('navBack').onclick=back;
document.getElementById('capsule').onclick=function(){ toast('夜影表白代码生成站 · 与光同晨，亦染星辰'); };
document.getElementById('avatar').onclick=function(){ toast('夜影 · 与光同晨，亦染星辰 🌙'); };
Array.prototype.forEach.call(document.querySelectorAll('.tab'),function(t){
  t.onclick=function(){ go(t.dataset.tab); stack=[t.dataset.tab]; if(t.dataset.tab==='works') renderWorks(); if(t.dataset.tab==='home') updateCount(); };
});
Array.prototype.forEach.call(document.querySelectorAll('#headNav a'),function(t){
  t.onclick=function(){
    if(t.dataset.tab==='music'){ openMusicSheet(); return; }
    if(t.dataset.tab==='theme'){ openThemeSheet(); return; }
    go(t.dataset.tab); stack=[t.dataset.tab];
    if(t.dataset.tab==='works') renderWorks();
    if(t.dataset.tab==='home') updateCount();
  };
});
document.getElementById('btnBackEdit').onclick=back;
document.getElementById('btnGenerate').onclick=generate;
document.getElementById('actSave').onclick=doSave;
document.getElementById('actCode').onclick=function(){ document.getElementById('codePanel').classList.add('show'); document.getElementById('mask').classList.add('show'); };
document.getElementById('cpClose').onclick=function(){ document.getElementById('codePanel').classList.remove('show'); document.getElementById('mask').classList.remove('show'); };
document.getElementById('actCopy').onclick=function(){ copyText(current?current.html:'','代码已复制，可粘贴到任意编辑器'); };
document.getElementById('actDown').onclick=doDownload;
document.getElementById('actLink').onclick=copyLink;
document.getElementById('actAgain').onclick=function(){ document.getElementById('editTplName').textContent=getTpl(state.tpl).emoji+' '+getTpl(state.tpl).name; syncForm(); go('edit'); stack.pop(); renderMini(); };
document.getElementById('musicSw').onclick=function(){ setMusicMode(state.musicMode==='mute'?(lastMode||'disc'):'mute'); };
document.getElementById('btnDice').onclick=loveRandom;
['f-to','f-from','f-msg'].forEach(function(id){
  var el=document.getElementById(id);
  el.addEventListener('input',function(){ state[id.replace('f-','')]=el.value; updateMsgCount(); renderMini(); });
});
window.addEventListener('resize',function(){fitMini();syncNav()});

/* ==================== 初始化 ==================== */
function clock(){ var d=new Date(); document.getElementById('clock').textContent=d.getHours()+':'+('0'+d.getMinutes()).slice(-2); }
clock(); setInterval(clock,20000);
document.getElementById('tplNum').textContent=TPLS.length;
renderCats(); renderGrid(); updateCount(); renderMusics(); syncForm(); syncNav(); setTimeout(syncNav,300);
ensureYY().then(function(h){ if(h){ yyHandle=h; renderMusics(); } });
ensureScdwy().then(function(h){ if(h){ scdwyHandle=h; setTimeout(function(){toast('已记住 scdwy 文件夹，可直接保存 💾')},700) } });
if(location.hash.indexOf('#c=')===0){
  try{
    var d=JSON.parse(decodeURIComponent(escape(atob(location.hash.slice(3)))));
    for(var k in d) if(state.hasOwnProperty(k)) state[k]=d[k];
    document.getElementById('editTplName').textContent=getTpl(state.tpl).emoji+' '+getTpl(state.tpl).name;
    syncForm(); go('edit'); setTimeout(renderMini,300); toast('已载入分享的配方 🌙');
  }catch(e){}
}
/* ==================== 名言库 / 表白语库（json/*.json） ==================== */
var QDATA={items:[],cats:[]}, LDATA={items:[],levels:[]};
var PAGE=40;
var qs={cat:'all',kw:'',list:[],shown:0};
var ls={lv:'short',kw:'',list:[],shown:0};

function inlineJSON(id){ try{ return JSON.parse(document.getElementById(id).textContent||'{}') }catch(e){ return null } }
function fetchLib(url,id){
  if(location.protocol==='file:' && window.__LIB_BUNDLE__)
    return Promise.resolve(id==='qData'?window.__LIB_BUNDLE__.quotes:window.__LIB_BUNDLE__.love);
  var p = (typeof fetch==='function')
    ? fetch(url,{cache:'no-cache'}).then(function(r){ if(!r.ok) throw new Error('http'); return r.json() })
    : Promise.reject(new Error('no fetch'));
  return p.catch(function(){ return inlineJSON(id) });
}
function lvName(k){ var L=LDATA.levels||[]; for(var i=0;i<L.length;i++) if(L[i].key===k) return L[i].name; return k; }
function catName(k){ var C=QDATA.cats||[]; for(var i=0;i<C.length;i++) if(C[i].key===k) return C[i].name; return '句子'; }

/* ---------- 抽屉开关 ---------- */
function hideMaskIfIdle(){
  var ids=['dialog','codePanel','musicSheet','quoteSheet','loveSheet','themeSheet','festSheet'],open=false;
  for(var i=0;i<ids.length;i++){ var e=document.getElementById(ids[i]); if(e&&e.classList.contains('show')) open=true; }
  if(!open) document.getElementById('mask').classList.remove('show');
}
function closeQuoteSheet(mask){ var e=document.getElementById('quoteSheet'); e.classList.remove('show'); if(mask) hideMaskIfIdle(); }
function closeFestSheet(mask){ var e=document.getElementById('festSheet'); if(e) e.classList.remove('show'); if(mask) hideMaskIfIdle(); }
function festKey(){ var t=getTpl(state.tpl); return t.festival||'' }
function festItems(k){ var d=(typeof FEST_LIB!=='undefined'?FEST_LIB:{})[k]; return (d&&d.items)||[] }
function festName(){ return festKey()||'节日' }
function renderFestCard(){
  var box=document.getElementById('festNow'),lb=document.getElementById('festCardLabel');
  if(lb) lb.textContent=festName()+'语录 · 仅制作时选取';
  if(box) box.textContent=state.festQuote?('「'+state.festQuote+'」'):'还没挑语录，点「挑一句节日祝福」选一句';
}
function fillFest(text){
  state.msg=text; state.festQuote=text;
  var el=document.getElementById('f-msg'); if(el) el.value=text;
  updateMsgCount(); renderFestCard(); renderMini();
}
function renderFestList(){
  var box=document.getElementById('festList'); if(!box) return;
  var k=festKey(),its=festItems(k);
  document.getElementById('festTitle').textContent='🎊 '+festName()+' · 语录库';
  box.innerHTML=its.length?its.map(function(it,i){
    return '<div class="li" data-i="'+i+'"><div class="li-t">'+esc(it.text)+'</div>'+
      '<div class="li-b"><span class="li-tag">'+esc(festName())+'</span><span class="grow"></span><span class="li-use solid">填入文案</span></div></div>';
  }).join(''):'<div class="mempty">这个节日的语录库还没有内容</div>';
  document.getElementById('festFoot').textContent='共 '+its.length+' 条 '+festName()+'语录 · 仅在本页制作时选取';
  Array.prototype.forEach.call(box.querySelectorAll('.li'),function(el){
    el.onclick=function(){ fillFest(its[+el.getAttribute('data-i')].text); closeFestSheet(true); toast('已填入节日祝福 🎊') };
  });
}
function openFestSheet(){
  var k=festKey(); if(!k){ toast('先选一个节日模板'); return }
  closeMusicSheet(); closeQuoteSheet(); closeLoveSheet(); closeThemeSheet();
  renderFestList();
  document.getElementById('festSheet').classList.add('show');
  document.getElementById('mask').classList.add('show');
}
function festRandom(){
  var its=festItems(festKey()); if(!its.length){ toast('这个节日的语录库还没有内容'); return }
  fillFest(its[Math.floor(Math.random()*its.length)].text); toast('换了一条 '+festName()+'语录 🎊');
}
function closeLoveSheet(mask){ var e=document.getElementById('loveSheet'); e.classList.remove('show'); if(mask) hideMaskIfIdle(); }
function openQuoteSheet(){
  closeMusicSheet(); closeLoveSheet(); closeFestSheet(); filterQ();
  document.getElementById('quoteSheet').classList.add('show');
  document.getElementById('mask').classList.add('show');
}
function openLoveSheet(){
  closeMusicSheet(); closeQuoteSheet(); closeFestSheet(); setLevel(state.loveLevel||'short');
  document.getElementById('loveSheet').classList.add('show');
  document.getElementById('mask').classList.add('show');
}

/* ---------- 名言库列表 ---------- */
function renderQCats(){
  var box=document.getElementById('qCats'); if(!box) return;
  var h='<div class="lcat'+(qs.cat==='all'?' on':'')+'" data-k="all">全部 '+QDATA.items.length+'</div>';
  (QDATA.cats||[]).forEach(function(c){
    var n=QDATA.items.filter(function(i){return i.cat===c.key}).length;
    h+='<div class="lcat'+(qs.cat===c.key?' on':'')+'" data-k="'+c.key+'">'+esc(c.name)+' '+n+'</div>';
  });
  box.innerHTML=h;
  Array.prototype.forEach.call(box.querySelectorAll('.lcat'),function(el){
    el.onclick=function(){ qs.cat=el.getAttribute('data-k'); renderQCats(); filterQ(); };
  });
}
function filterQ(){
  var box=document.getElementById('qList'); if(!box) return;
  qs.list=QDATA.items.filter(function(i){
    return (qs.cat==='all'||i.cat===qs.cat) && (!qs.kw || (i.text+' '+(i.author||'')).indexOf(qs.kw)>=0);
  });
  qs.shown=0; box.innerHTML=''; box.scrollTop=0; moreQ();
}
function moreQ(){
  var box=document.getElementById('qList'); if(!box) return;
  var end=Math.min(qs.shown+PAGE,qs.list.length),h='';
  for(var i=qs.shown;i<end;i++){
    var it=qs.list[i];
    h+='<div class="li" data-i="'+i+'"><div class="li-t">'+esc(it.text)+'</div>'+
       '<div class="li-b"><span class="li-tag">'+esc(catName(it.cat))+'</span><span>'+esc(it.author||'佚名')+'</span><span class="li-use">用这句</span></div></div>';
  }
  box.insertAdjacentHTML('beforeend',h);
  qs.shown=end;
  document.getElementById('qFoot').textContent = qs.list.length ? ('显示 '+qs.shown+' / '+qs.list.length+' 条 · 下滑加载更多') : '没有找到相关名言，换个词试试';
  Array.prototype.forEach.call(box.querySelectorAll('.li'),function(el){
    if(el._b) return; el._b=1;
    el.onclick=function(){ useQuote(qs.list[+el.getAttribute('data-i')]); };
  });
}
function useQuote(it){
  if(!it) return;
  state.quote=it.text; state.qauthor=it.author||'佚名'; state.quoteOn='on';
  var sw=document.getElementById('quoteSw'); if(sw) sw.classList.add('on');
  renderQuoteBox(); renderMini(); closeQuoteSheet(true); toast('已选用这句名言 ✨');
}
function quoteRandom(){
  var pool=qs.list.length?qs.list:QDATA.items; if(!pool.length) return;
  var it=pool[Math.floor(Math.random()*pool.length)];
  state.quote=it.text; state.qauthor=it.author||'佚名'; state.quoteOn='on';
  var sw=document.getElementById('quoteSw'); if(sw) sw.classList.add('on');
  renderQuoteBox(); renderMini();
}

/* ---------- 表白语库列表 ---------- */
function renderLCats(){
  var box=document.getElementById('lCats'); if(!box) return;
  var h='';
  (LDATA.levels||[]).forEach(function(l){
    var n=LDATA.items.filter(function(i){return i.level===l.key}).length;
    h+='<div class="lcat'+(ls.lv===l.key?' on':'')+'" data-k="'+l.key+'">'+esc(l.name)+' '+n+'</div>';
  });
  box.innerHTML=h;
  Array.prototype.forEach.call(box.querySelectorAll('.lcat'),function(el){
    el.onclick=function(){ setLevel(el.getAttribute('data-k')); };
  });
}
function filterL(){
  var box=document.getElementById('lList'); if(!box) return;
  ls.list=LDATA.items.filter(function(i){ return i.level===ls.lv && (!ls.kw || i.text.indexOf(ls.kw)>=0) });
  ls.shown=0; box.innerHTML=''; box.scrollTop=0; moreL();
}
function moreL(){
  var box=document.getElementById('lList'); if(!box) return;
  var end=Math.min(ls.shown+PAGE,ls.list.length),h='';
  for(var i=ls.shown;i<end;i++){
    var it=ls.list[i];
    h+='<div class="li" data-i="'+i+'"><div class="li-t">'+esc(it.text)+'</div>'+
       '<div class="li-b"><span class="li-tag">'+esc(lvName(it.level))+' · '+it.text.length+'字</span><span class="grow"></span>'+
       '<span class="li-use" data-act="add">＋追加</span><span class="li-use solid" data-act="set">填入文案</span></div></div>';
  }
  box.insertAdjacentHTML('beforeend',h);
  ls.shown=end;
  document.getElementById('lFoot').textContent = ls.list.length ? ('显示 '+ls.shown+' / '+ls.list.length+' 条 · 下滑加载更多') : '没有找到相关表白语';
  Array.prototype.forEach.call(box.querySelectorAll('.li'),function(el){
    if(el._b) return; el._b=1;
    el.onclick=function(e){
      var t=e.target,act=(t&&t.getAttribute)?t.getAttribute('data-act'):'set';
      useLove(ls.list[+el.getAttribute('data-i')],act==='add');
    };
  });
}
function fillMsg(text,append){
  var el=document.getElementById('f-msg'); if(!el) return;
  var v=append ? (el.value.replace(/\s+$/,'') ? el.value.replace(/\s+$/,'')+'\n'+text : text) : text;
  el.value=v; state.msg=v; updateMsgCount(); renderMini();
}
function useLove(it,append){
  if(!it) return;
  fillMsg(it.text,append);
  if(append){ toast('已追加一句 💌'); }
  else { closeLoveSheet(true); toast('已填入文案 💌'); }
}
function setLevel(lv){
  state.loveLevel=lv; ls.lv=lv;
  var seg=document.getElementById('lvSeg');
  if(seg) Array.prototype.forEach.call(seg.querySelectorAll('span'),function(s){ s.classList.toggle('on',s.getAttribute('data-lv')===lv) });
  renderLCats(); filterL(); renderQuick();
}
function loveRandom(){
  var pool=LDATA.items.filter(function(i){return i.level===state.loveLevel});
  if(!pool.length) pool=SAMPLES.map(function(s){return {text:s}});
  fillMsg(pool[Math.floor(Math.random()*pool.length)].text,false);
  toast('换了一句 · '+lvName(state.loveLevel));
}
function renderQuick(){
  var box=document.getElementById('quickPicks'); if(!box) return;
  var pool=LDATA.items.filter(function(i){return i.level===state.loveLevel});
  if(!pool.length){ box.innerHTML=''; return }
  var picks=[],used={},n=Math.min(3,pool.length);
  for(var k=0;k<n;k++){ var j; do{ j=Math.floor(Math.random()*pool.length) }while(used[j]); used[j]=1; picks.push(pool[j]); }
  box.innerHTML='<div class="qk-t">试试这几句 · '+esc(lvName(state.loveLevel))+'档</div>'+
    picks.map(function(p,i){ return '<div class="qk" data-k="'+i+'">'+esc(p.text)+'</div>' }).join('');
  Array.prototype.forEach.call(box.querySelectorAll('.qk'),function(el){
    el.onclick=function(){ fillMsg(picks[+el.getAttribute('data-k')].text,false); toast('已填入文案 💌'); };
  });
}

/* ---------- 制作页联动 ---------- */
function renderQuoteBox(){
  var t=document.getElementById('qpText'),a=document.getElementById('qpAuthor');
  if(t) t.textContent=state.quote?('「'+state.quote+'」'):'还没有选名言，点「名言库」挑一句';
  if(a) a.textContent=state.qauthor?('—— '+state.qauthor):'';
  var qb=document.getElementById('quoteBox'); if(qb) qb.classList.toggle('off',state.quoteOn!=='on');
}
function updateMsgCount(){
  var e=document.getElementById('msgCount'); if(e) e.textContent=(state.msg||'').length+' 字';
}
function syncExtra(){
  var sw=document.getElementById('quoteSw'); if(sw) sw.classList.toggle('on',state.quoteOn==='on');
  var cn=document.getElementById('colorNow'); if(cn) cn.textContent=state.color;
  var seg=document.getElementById('lvSeg');
  if(seg) Array.prototype.forEach.call(seg.querySelectorAll('span'),function(s){ s.classList.toggle('on',s.getAttribute('data-lv')===state.loveLevel) });
  renderQuoteBox(); updateMsgCount();
}
function loadLibData(){
  return Promise.all([fetchLib('json/quotes.json','qData'),fetchLib('json/love.json','lData')]).then(function(r){
    QDATA=(r[0]&&r[0].items)?r[0]:QDATA;
    LDATA=(r[1]&&r[1].items)?r[1]:LDATA;
    document.getElementById('qNum').textContent=QDATA.items.length;
    document.getElementById('lNum').textContent=LDATA.items.length;
    document.getElementById('qTotal').textContent=QDATA.items.length;
    document.getElementById('lTotal').textContent=LDATA.items.length;
    document.getElementById('qFoot').textContent='共 '+QDATA.items.length+' 条名言 · 点击即可用在页面上';
    document.getElementById('lFoot').textContent='共 '+LDATA.items.length+' 条表白语 · 分短 / 中 / 长三档';
    renderQCats(); renderLCats(); setLevel(state.loveLevel||'short');
    if(!state.quote){
      var pool=QDATA.items.filter(function(i){return i.cat==='love'}),it=pool[Math.floor(Math.random()*pool.length)]||QDATA.items[0];
      if(it){ state.quote=it.text; state.qauthor=it.author||'佚名'; }
    }
    syncExtra(); renderMini();
  });
}

/* ---------- 事件绑定 ---------- */
document.getElementById('btnDice').onclick=loveRandom;
document.getElementById('btnLoveLib').onclick=openLoveSheet;
document.getElementById('btnLoveLibHome').onclick=openLoveSheet;
document.getElementById('btnQuoteLib').onclick=openQuoteSheet;
document.getElementById('btnQuoteLibHome').onclick=openQuoteSheet;
document.getElementById('btnQuoteRand').onclick=function(){ quoteRandom(); toast('换了一条名言 ✨'); };
document.getElementById('qClose').onclick=function(){ closeQuoteSheet(true) };
document.getElementById('lClose').onclick=function(){ closeLoveSheet(true) };
document.getElementById('festClose').onclick=function(){ closeFestSheet(true) };
document.getElementById('btnFestLib').onclick=openFestSheet;
document.getElementById('btnFestRand').onclick=festRandom;
document.getElementById('qRand').onclick=function(){ quoteRandom(); toast('随机一条 ✨') };
document.getElementById('lRand').onclick=function(){ loveRandom() };
Array.prototype.forEach.call(document.querySelectorAll('#lvSeg span'),function(s){
  s.onclick=function(){ setLevel(s.getAttribute('data-lv')); renderMini(); };
});
document.getElementById('quoteSw').onclick=function(){
  state.quoteOn=state.quoteOn==='on'?'off':'on';
  this.classList.toggle('on',state.quoteOn==='on');
  renderQuoteBox(); renderMini();
};
document.getElementById('qSearch').addEventListener('input',function(){ qs.kw=this.value.trim(); filterQ(); });
document.getElementById('lSearch').addEventListener('input',function(){ ls.kw=this.value.trim(); filterL(); });
['qList','lList'].forEach(function(id){
  document.getElementById(id).addEventListener('scroll',function(){
    if(this.scrollTop+this.clientHeight>this.scrollHeight-140){ if(id==='qList') moreQ(); else moreL(); }
  });
});
document.getElementById('mask').onclick=function(){
  closeMusicSheet(); closeQuoteSheet(); closeLoveSheet(); closeDlg();
  document.getElementById('codePanel').classList.remove('show');
  this.classList.remove('show');
};

loadLibData();


/* ==================== 站点主题 · 自定义壁纸 · 主页特效 ==================== */
var WALLS = [
  {name:'少女樱语', src:'bz/静态/少女樱语.jpg', kind:'static', dir:'静态'},
  {name:'少年星夜', src:'bz/静态/少年星夜.jpg', kind:'static', dir:'静态'},
  {name:'樱花坡道', src:'bz/静态/樱花坡道.jpg', kind:'static', dir:'静态'},
  {name:'星海镜湖', src:'bz/静态/星海镜湖.jpg', kind:'static', dir:'静态'},
  {name:'樱花飘落', src:'bz/动态/樱花飘落.webp', poster:'bz/静态/thumb_樱花飘落.jpg', kind:'anim', dir:'动态', ext:'动图'},
  {name:'星海流光', src:'bz/动态/星海流光.gif', poster:'bz/静态/thumb_星海流光.jpg', kind:'anim', dir:'动态', ext:'动图'},
  {name:'樱花微风', src:'bz/动态/樱花微风.mp4', alt:'bz/动态/樱花微风.webm', poster:'bz/静态/樱花坡道.jpg', kind:'video', dir:'动态', ext:'视频'},
  {name:'极光流动', src:'bz/动态/极光流动.mp4', alt:'bz/动态/极光流动.webm', poster:'bz/静态/星海镜湖.jpg', kind:'video', dir:'动态', ext:'视频'},
/* ==== 用户提供的内置壁纸 ==== */
  {name:'星夜紫发少女', src:'bz/动态/星夜紫发少女.webp', poster:'bz/静态/thumb_星夜紫发少女.jpg', kind:'anim', dir:'动态', ext:'动图'},
  {name:'碧水蓝裙', src:'bz/动态/碧水蓝裙.webp', poster:'bz/静态/thumb_碧水蓝裙.jpg', kind:'anim', dir:'动态', ext:'动图'},
  {name:'粉发白裙', src:'bz/动态/粉发白裙.webp', poster:'bz/静态/thumb_粉发白裙.jpg', kind:'anim', dir:'动态', ext:'动图'},
  {name:'绯发星海', src:'bz/动态/绯发星海.webp', poster:'bz/静态/thumb_绯发星海.jpg', kind:'anim', dir:'动态', ext:'动图'},
  {name:'樱雾坡道', src:'bz/静态/樱雾坡道.jpg', kind:'static', dir:'静态'},
  {name:'粉发侧颜', src:'bz/动态/粉发侧颜.webp', poster:'bz/静态/thumb_粉发侧颜.jpg', kind:'anim', dir:'动态', ext:'动图'},
  {name:'红月之下', src:'bz/动态/红月之下.webp', poster:'bz/静态/thumb_红月之下.jpg', kind:'anim', dir:'动态', ext:'动图'},
  {name:'蓝白茶会', src:'bz/动态/蓝白茶会.webp', poster:'bz/静态/thumb_蓝白茶会.jpg', kind:'anim', dir:'动态', ext:'动图'},
  {name:'蓝发冬夜', src:'bz/动态/蓝发冬夜.webp', poster:'bz/静态/thumb_蓝发冬夜.jpg', kind:'anim', dir:'动态', ext:'动图'},
  {name:'月下剪影', src:'bz/动态/月下剪影.gif', poster:'bz/静态/thumb_月下剪影.jpg', kind:'anim', dir:'动态', ext:'动图'},
  {name:'黑白花潮', src:'bz/动态/黑白花潮.webp', poster:'bz/静态/thumb_黑白花潮.jpg', kind:'anim', dir:'动态', ext:'动图'},
  {name:'和风少女', src:'bz/动态/和风少女.webp', poster:'bz/静态/thumb_和风少女.jpg', kind:'anim', dir:'动态', ext:'动图'},
  {name:'冰蓝精灵', src:'bz/动态/冰蓝精灵.webp', poster:'bz/静态/thumb_冰蓝精灵.jpg', kind:'anim', dir:'动态', ext:'动图'},
  {name:'紫眸少年', src:'bz/动态/紫眸少年.gif', poster:'bz/静态/thumb_紫眸少年.jpg', kind:'anim', dir:'动态', ext:'动图'},
  {name:'黄昏背影', src:'bz/静态/黄昏背影.jpg', kind:'static', dir:'静态'},
  {name:'白发紫梦', src:'bz/动态/白发紫梦.webp', poster:'bz/静态/thumb_白发紫梦.jpg', kind:'anim', dir:'动态', ext:'动图'},
];
var FX_LIST = [
  {k:'none',n:'关闭',e:'🚫'},{k:'snow',n:'飘雪',e:'❄️'},{k:'petal',n:'落花',e:'🌸'},
  {k:'meteor',n:'流星',e:'🌠'},{k:'aurora',n:'极光',e:'🌌'},{k:'firework',n:'烟花',e:'🎆'}
];
var UIKEY='yeying_ui_v1', WKEY='yeying_walls_v1';
var ui={theme:'classic',fx:'none',wall:null,darkText:false};
var memWall={}, wallUrls={}, wallTab='static', wallSeq=0, curWallEl=null;

function fillWallMeta(w){
  if(!w) return w;
  if(!w.local){
    var m=WALLS.filter(function(x){return x.name===w.name})[0];
    if(m){ w.alt=w.alt||m.alt||''; w.poster=w.poster||m.poster||''; w.src=w.src||m.src||''; w.kind=w.kind||m.kind; }
  } else if(!w.poster) w.poster='bz/静态/星海镜湖.jpg';
  return w;
}
function loadUI(){ try{ var d=JSON.parse(localStorage.getItem(UIKEY)); if(d){ for(var k in ui) if(d[k]!==undefined) ui[k]=d[k]; ui.wall=fillWallMeta(ui.wall) } }catch(e){} }
function saveUI(){ try{ localStorage.setItem(UIKEY,JSON.stringify(ui)) }catch(e){} }
function loadLocalWalls(){ try{ return JSON.parse(localStorage.getItem(WKEY))||[] }catch(e){ return [] } }
function saveLocalWalls(l){ try{ localStorage.setItem(WKEY,JSON.stringify(l)) }catch(e){ toast('本地存储不足，壁纸可能未保存') } }
function mimeOf(n){ var e=(n.match(/\.[^.]+$/)||[''])[0].toLowerCase();
  return {'.mp4':'video/mp4','.webm':'video/webm','.mov':'video/quicktime','.m4v':'video/mp4',
    '.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.webp':'image/webp','.gif':'image/gif','.apng':'image/apng'}[e]||'application/octet-stream'; }
function kindOf(name){
  var e=(name.match(/\.[^.]+$/)||[''])[0].toLowerCase();
  if(/\.(mp4|webm|mov|m4v)$/.test(e)) return 'video';
  if(/\.(gif|webp|apng)$/.test(e)) return 'anim';
  return 'static';
}
async function putWall(name,buf){ try{ await idbPut('wallpaper',name,buf) }catch(e){ memWall[name]=buf } }
async function getWallBlob(name){
  var b=null;
  if(memWall[name]) b=new Uint8Array(memWall[name]);
  else { try{ var v=await idbGet('wallpaper',name); if(v instanceof ArrayBuffer) b=new Uint8Array(v); else if(v&&v.arrayBuffer) b=new Uint8Array(await v.arrayBuffer()) }catch(e){} }
  return b ? new Blob([b],{type:mimeOf(name)}) : null;
}
async function wallSrc(w){
  if(!w) return '';
  if(!w.local) return w.src;
  if(wallUrls[w.name]) return wallUrls[w.name];
  var b=await getWallBlob(w.name);
  if(!b) return '';
  var u=URL.createObjectURL(b); wallUrls[w.name]=u; return u;
}

/* ---------- 双缓冲壁纸：切换不黑屏，视频 loop 无衔接 ---------- */
function fadeWall(el){
  var old=curWallEl;
  if(el){ el.classList.add('on'); }
  else if(old){ old.classList.remove('on'); }
  curWallEl=el;
  if(old&&old!==el){
    setTimeout(function(){
      if(curWallEl===old) return;
      old.classList.remove('on');
      if(old.tagName==='VIDEO'){ try{ old.pause() }catch(e){} }
    },620);
  }
}
function clearWall(){
  wallSeq++;
  fadeWall(null);
  Array.prototype.forEach.call(document.querySelectorAll('#wallLayer video'),function(v){ try{v.pause()}catch(e){} });
}
async function setImageWall(src,seq){
  var a=document.getElementById('wlImgA'),b=document.getElementById('wlImgB');
  var el=(curWallEl===a)?b:a;
  var loaded=true;
  await new Promise(function(res){
    var p=new Image(),done=false;
    var fin=function(){ if(done)return; done=true; if(seq!==wallSeq) return res(); if(loaded){ el.src=src; fadeWall(el) } res() };
    p.onload=fin; p.onerror=function(){ loaded=false; fin() }; p.src=src; setTimeout(fin,3500);
  });
  return loaded&&seq===wallSeq;
}
function canH264(){ try{ return !!document.createElement('video').canPlayType('video/mp4; codecs="avc1.42E01E"') }catch(e){ return false } }
function retryPlayOnTouch(el){
  if(el._retry) return; el._retry=1;
  ['click','touchstart'].forEach(function(ev){ addEventListener(ev,function h(){
    el.play().catch(function(){}); removeEventListener(ev,h);
  },{once:true}) });
}
async function setVideoWall(src,alt,seq){
  var a=document.getElementById('wlVidA'),b=document.getElementById('wlVidB');
  var el=(curWallEl===a)?b:a;
  var use=src;
  if(/\.mp4($|\?)/i.test(src)&&!canH264()){
    if(alt) use=alt; else toast('当前浏览器不支持 H.264，建议上传 webm 视频');
  }
  el.muted=true; el.loop=true; el.playsInline=true; el.setAttribute('playsinline',''); el.preload='auto';
  el.src=use;
  try{ el.currentTime=0 }catch(e){}
  var p=null;
  try{ p=el.play() }catch(e){}
  if(p&&p.catch) p.catch(function(){ retryPlayOnTouch(el) }); else retryPlayOnTouch(el);
  // 首帧就绪后再淡入，避免切换瞬间的黑屏
  await new Promise(function(res){
    if(el.readyState>=3) return res();
    var done=false,fin=function(){ if(done)return; done=true; res() };
    el.addEventListener('loadeddata',fin,{once:true});
    el.addEventListener('canplay',fin,{once:true});
    el.addEventListener('error',fin,{once:true});
    setTimeout(fin,6000);
  });
  if(seq!==wallSeq) return;
  fadeWall(el);
}
async function applyWall(w){
  var seq=++wallSeq;
  if(!w){ clearWall(); return true }
  var src=await wallSrc(w);
  if(seq!==wallSeq||!src) return false;
  try{
    if(w.kind==='video'){ await setVideoWall(src,w.alt,seq); return seq===wallSeq }
    return await setImageWall(src,seq);
  }catch(e){ return false }
}

/* ---------- 主页特效 canvas ---------- */
var fxRaf=0,fxParts=[],fxType='none',fxLast=0,fxW=0,fxH=0,fxDpr=1;
function sizeFX(){
  var c=document.getElementById('fxCanvas'); if(!c) return;
  var r=c.getBoundingClientRect(); fxDpr=Math.min(window.devicePixelRatio||1,2);
  fxW=r.width; fxH=r.height; c.width=Math.round(fxW*fxDpr); c.height=Math.round(fxH*fxDpr);
  c.getContext('2d').setTransform(fxDpr,0,0,fxDpr,0,0);
}
function stopFX(){ if(fxRaf) cancelAnimationFrame(fxRaf); fxRaf=0; fxType='none';
  var c=document.getElementById('fxCanvas'); if(c) c.getContext('2d').clearRect(0,0,fxW,fxH); }
function startFX(t){
  stopFX(); if(t==='none') return;
  fxType=t; fxParts=[]; sizeFX();
  var n=Math.max(26,Math.min(110,Math.round(fxW*fxH/11000)));
  for(var i=0;i<n;i++){
    fxParts.push({x:Math.random()*fxW,y:Math.random()*fxH,r:Math.random()*2.2+0.8,
      v:Math.random()*0.9+0.35,p:Math.random()*6.28,sp:Math.random()*0.02+0.006,
      a:Math.random()*6.28,c:Math.floor(Math.random()*5)});
  }
  fxLast=performance.now(); fxRaf=requestAnimationFrame(fxTick);
}
function fxPetal(ctx,x,y,r,ang,col,al){
  ctx.save(); ctx.translate(x,y); ctx.rotate(ang); ctx.globalAlpha=al; ctx.fillStyle=col;
  ctx.beginPath(); ctx.ellipse(0,0,r,r*0.58,0,0,6.283); ctx.fill(); ctx.restore(); ctx.globalAlpha=1;
}
function fxTick(ts){
  var ctx=document.getElementById('fxCanvas').getContext('2d');
  var dt=Math.min(48,ts-fxLast); fxLast=ts, k=dt/16.7;
  ctx.clearRect(0,0,fxW,fxH);
  var i,p;
  if(fxType==='snow'){
    ctx.fillStyle='rgba(255,255,255,.82)';
    for(i=0;i<fxParts.length;i++){ p=fxParts[i]; p.y+=p.v*k; p.p+=p.sp*k; p.x+=Math.sin(p.p)*0.35*k;
      if(p.y>fxH+8){p.y=-8;p.x=Math.random()*fxW} if(p.x>fxW+8)p.x=-8; if(p.x<-8)p.x=fxW+8;
      ctx.globalAlpha=.45+.5*(p.r/3); ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,6.283); ctx.fill(); }
    ctx.globalAlpha=1;
  } else if(fxType==='petal'){
    var cols=['#ffb7ce','#ffd0de','#ffe3ec','#ff9ec4','#fff0f4'];
    for(i=0;i<fxParts.length;i++){ p=fxParts[i]; p.y+=p.v*k*1.1; p.p+=p.sp*k; p.a+=0.02*k;
      p.x+=Math.sin(p.p)*0.7*k; if(p.y>fxH+12){p.y=-12;p.x=Math.random()*fxW}
      if(p.x>fxW+12)p.x=-12; if(p.x<-12)p.x=fxW+12;
      fxPetal(ctx,p.x,p.y,p.r*2.1,p.a,cols[p.c],.75); }
  } else if(fxType==='meteor'){
    for(i=0;i<fxParts.length;i++){ p=fxParts[i]; p.p+=p.sp*k*2;
      ctx.fillStyle='rgba(255,255,255,'+(.25+.55*Math.abs(Math.sin(p.p)))+')';
      ctx.beginPath(); ctx.arc(p.x,p.y,p.r*.55,0,6.283); ctx.fill(); }
    var ph=(ts%4200)/4200;
    for(var j=0;j<3;j++){
      var q=(ph+j/3)%1, sx=fxW*(.18+.62*q)+fxW*.12*j, sy=fxH*(.05+.34*q);
      var g=ctx.createLinearGradient(sx-90,sy-50,sx,sy);
      g.addColorStop(0,'rgba(190,225,255,0)'); g.addColorStop(1,'rgba(225,242,255,'+(.75*(1-Math.abs(q-.5)*1.2))+')');
      ctx.strokeStyle=g; ctx.lineWidth=1.8; ctx.beginPath(); ctx.moveTo(sx-90,sy-50); ctx.lineTo(sx,sy); ctx.stroke();
      ctx.fillStyle='rgba(255,255,255,.9)'; ctx.beginPath(); ctx.arc(sx,sy,1.8,0,6.283); ctx.fill();
    }
  } else if(fxType==='aurora'){
    ctx.save(); ctx.globalCompositeOperation='screen';
    var bands=[['rgba(94,234,212,',0.14],['rgba(129,140,248,',0.20],['rgba(244,114,182,',0.27]];
    for(var b=0;b<3;b++){
      var off=ts*0.00022*(b+1); ctx.beginPath(); ctx.moveTo(0,fxH*.16+b*22);
      for(var x=0;x<=fxW;x+=10){
        var y=fxH*(.10+b*0.05)+Math.sin(x/fxW*6.28+off*6.28+b)*26+Math.sin(x/fxW*12.56-off*6.28)*12;
        ctx.lineTo(x,y);
      }
      ctx.lineTo(fxW,0); ctx.lineTo(0,0); ctx.closePath();
      var g2=ctx.createLinearGradient(0,0,0,fxH*.45);
      g2.addColorStop(0,bands[b][0]+(0.26+0.08*Math.sin(off*6.28))+')');
      g2.addColorStop(1,bands[b][0]+'0)');
      ctx.fillStyle=g2; ctx.filter='blur(18px)'; ctx.fill();
    }
    ctx.restore(); ctx.filter='none';
  } else if(fxType==='firework'){
    var alive=false;
    for(i=fxParts.length-1;i>=0;i--){
      p=fxParts[i];
      if(p.life===undefined) continue;
      p.x+=p.vx*k; p.y+=p.vy*k; p.vy+=0.045*k; p.vx*=0.99; p.life-=0.012*k;
      if(p.life<=0){ fxParts.splice(i,1); continue }
      alive=true; ctx.globalAlpha=Math.max(p.life,0); ctx.fillStyle=p.col;
      ctx.beginPath(); ctx.arc(p.x,p.y,p.r*1.1,0,6.283); ctx.fill();
    }
    ctx.globalAlpha=1;
    if(ts-(fxTick._fw||0)>1500){
      fxTick._fw=ts;
      var bx=fxW*(.15+Math.random()*.7),by=fxH*(.12+Math.random()*.4);
      var pc=['#ff6b8b','#ffd166','#7bdff2','#c77dff','#a0f0a0','#ffffff'][Math.floor(Math.random()*6)];
      for(var m=0;m<46;m++){
        var ang=Math.PI*2*m/46,sp=Math.random()*3.4+1.4;
        fxParts.push({x:bx,y:by,vx:Math.cos(ang)*sp,vy:Math.sin(ang)*sp,r:Math.random()*1.6+1,life:1,col:pc});
      }
    }
  }
  fxRaf=requestAnimationFrame(fxTick);
}

/* ---------- 主题应用 ---------- */
function applyTheme(){
  var app=document.querySelector('.app'), wallDone;
  app.classList.remove('t-girl','t-boy','t-wall','dark-text','has-wall','has-fx');
  if(ui.theme==='girl'){ app.classList.add('t-girl','has-wall'); wallDone=applyWall({src:'bz/静态/少女樱语.jpg',kind:'static',name:'少女樱语'}); }
  else if(ui.theme==='boy'){ app.classList.add('t-boy','has-wall'); wallDone=applyWall({src:'bz/静态/少年星夜.jpg',kind:'static',name:'少年星夜'}); }
  else if(ui.theme==='wall'){
    app.classList.add('t-wall','has-wall'); if(ui.darkText) app.classList.add('dark-text');
    wallDone=applyWall(ui.wall||WALLS[0]);
  } else { clearWall(); wallDone=Promise.resolve(true) }
  if(ui.fx&&ui.fx!=='none'){ app.classList.add('has-fx'); startFX(ui.fx) } else stopFX();
  renderThemeSheet();
  return wallDone;
}
function setTheme(t){
  ui.theme=t; if(t==='classic') ui.fx='none';
  if(t==='wall'&&!ui.wall) ui.wall=WALLS[0];
  saveUI(); applyTheme();
  toast(t==='girl'?'少女风 · 毛玻璃 🌸':t==='boy'?'少年风 · 液态玻璃 🌌':t==='wall'?'自定义壁纸 · 液态玻璃 🖼️':'已恢复经典外观');
}
function setFX(k){ ui.fx=k; saveUI(); applyTheme();
  var f=FX_LIST.filter(function(x){return x.k===k})[0]; toast(f?(k==='none'?'已关闭主页特效':'主页特效：'+f.e+' '+f.n):''); }
async function chooseWall(w){
  var prev=ui.wall;
  ui.wall={name:w.name,src:w.src||'',alt:w.alt||'',poster:w.poster||'',kind:w.kind,local:!!w.local};
  ui.theme='wall'; saveUI();
  var ok=await applyTheme();
  if(ok){ toast('已应用壁纸：'+w.name+' 🖼️'); return }
  ui.wall=(prev&&prev.name!==w.name)?prev:WALLS[0]; saveUI(); await applyTheme();
  toast('「'+w.name+'」没能加载，文件可能已丢失，重新选一张试试',3200);
}

/* ---------- 主题抽屉 ---------- */
function wallCardPreview(){
  var w=ui.wall; if(!w) return 'bz/静态/星海镜湖.jpg';
  if(w.local) return wallUrls[w.name]||'bz/静态/星海镜湖.jpg';
  if(w.kind==='video') return w.poster||'bz/静态/星海镜湖.jpg';
  return w.src||'bz/静态/星海镜湖.jpg';
}
function thCard(t,img,name,desc,tag){
  return '<div class="th-card'+(ui.theme===t?' on':'')+'" data-t="'+t+'">'+
    '<div class="pv" style="background-image:url('+img+')"><span class="glass-tag">'+tag+'</span></div>'+
    '<div class="tt">'+name+'</div><div class="dd">'+desc+'</div></div>';
}
function renderThemeSheet(){
  var box=document.getElementById('thBody'); if(!box) return;
  var h='<div class="th-sec">三套站点主题 <small>只影响生成站外观，不改你做的表白页</small></div><div class="theme-cards">'+
    thCard('girl','bz/静态/少女樱语.jpg','🌸 少女风','樱粉配色 · 毛玻璃 · 内置二次元少女壁纸','毛玻璃')+
    thCard('boy','bz/静态/少年星夜.jpg','🌌 少年风','蓝青配色 · 液态玻璃 · 内置二次元少年壁纸','液态玻璃')+
    thCard('wall',wallCardPreview(),'🖼️ 自定义壁纸','静态 / 动态图片 / 视频 · 液态玻璃','自定义')+
    '</div>';
  h+='<div class="th-sec">主页特效 <small>叠在站点背景上的动效</small></div><div class="fx-grid">'+
    FX_LIST.map(function(f){return '<div class="fx-chip'+(ui.fx===f.k?' on':'')+'" data-fx="'+f.k+'"><b>'+f.e+'</b>'+f.n+'</div>'}).join('')+'</div>';
  h+='<div id="wallSec" style="'+(ui.theme==='wall'?'':'display:none')+'">';
  h+='<div class="th-sec">自定义壁纸 <small>内置：bz/静态/ 与 bz/动态/，或选电脑本地文件</small></div>';
  h+='<div class="wall-tabs">'+[['static','静态'],['anim','动态图片'],['video','视频壁纸']].map(function(x){
      return '<div class="wall-tab'+(wallTab===x[0]?' on':'')+'" data-wt="'+x[0]+'">'+x[1]+'</div>' }).join('')+'</div>';
  var list=WALLS.filter(function(w){return w.kind===wallTab}).map(function(w){ return {name:w.name,src:w.src,alt:w.alt,poster:w.poster,kind:w.kind,local:false,ext:w.ext||''} })
    .concat(loadLocalWalls().filter(function(w){return w.kind===wallTab}).map(function(w){ return {name:w.name,kind:w.kind,local:true,ext:'本地',poster:'bz/静态/星海镜湖.jpg'} }));
  h+='<div class="wall-grid" id="wallGrid">';
  if(!list.length) h+='<div class="mempty" style="grid-column:1/-1">这一类还没有壁纸，从电脑上传一张吧</div>';
  list.forEach(function(w,i){
    var on=ui.wall&&ui.wall.name===w.name&&!!ui.wall.local===!!w.local;
    var thumb=w.poster || (w.local ? (wallUrls[w.name]||'bz/静态/星海镜湖.jpg') : w.src);
    var media='<img class="im" src="'+thumb+'" alt="">';
    h+='<div class="wall-cell'+(on?' on':'')+(w.local?' local':'')+'" data-wi="'+i+'">'+media+
       '<div class="kd">'+esc(w.ext|| (w.kind==='static'?'静态':'动态'))+'</div>'+
       (w.local?'<div class="wx" data-del="'+esc(w.name)+'">×</div>':'')+
       '<div class="nm">'+esc(w.name)+'</div></div>';
  });
  h+='</div>';
  h+='<div class="wall-more"><div class="upl" id="btnWallUpload" style="flex:1;margin:10px 0 0">＋ 从电脑选择壁纸（图片 / 动图 / 视频）<small>自动归入对应分类，保存在本机</small></div>'+
     '<div class="dice" id="btnWallText" style="margin-left:0">'+(ui.darkText?'🌞 切浅色壁纸字':'🌙 切深色壁纸字')+'</div></div>';
  h+='<div class="wall-tip">视频壁纸静音循环播放，首尾帧对齐、切换用双缓冲淡入，无黑屏无衔接；动态图片支持 gif / 动图 webp。<br>往 <b>bz/静态/</b> 放图片、<b>bz/动态/</b> 放动图或视频后，在 WALLS 清单里补一条即可扩充内置库。</div>';
  h+='</div>';
  h+='<div class="th-foot"><div class="mini-btn" id="btnClassic">↩ 恢复经典外观</div><span style="flex:1"></span>'+
     '<span style="font-size:11px;color:#aaa">当前：'+(ui.theme==='classic'?'经典':ui.theme==='girl'?'少女风':ui.theme==='boy'?'少年风':'自定义壁纸')+
     ' · '+(FX_LIST.filter(function(f){return f.k===ui.fx})[0]||{n:'关闭'}).n+'</span></div>';
  box.innerHTML=h;

  Array.prototype.forEach.call(box.querySelectorAll('.th-card'),function(el){ el.onclick=function(){ setTheme(el.getAttribute('data-t')) } });
  Array.prototype.forEach.call(box.querySelectorAll('.fx-chip'),function(el){ el.onclick=function(){ setFX(el.getAttribute('data-fx')) } });
  Array.prototype.forEach.call(box.querySelectorAll('.wall-tab'),function(el){ el.onclick=function(){ wallTab=el.getAttribute('data-wt'); renderThemeSheet() } });
  Array.prototype.forEach.call(box.querySelectorAll('.wall-cell'),function(el){
    var w=list[+el.getAttribute('data-wi')];
    el.onclick=function(e){ if(e.target.getAttribute('data-del'))return; chooseWall(w) };
    var x=el.querySelector('.wx'); if(x) x.onclick=function(e){ e.stopPropagation(); delLocalWall(x.getAttribute('data-del')) };
  });
  document.getElementById('btnWallUpload').onclick=function(){ document.getElementById('fileWall').click() };
  document.getElementById('btnWallText').onclick=function(){ ui.darkText=!ui.darkText; saveUI(); applyTheme() };
  document.getElementById('btnClassic').onclick=function(){ setTheme('classic') };
}
function openThemeSheet(){
  closeMusicSheet(); closeQuoteSheet(); closeLoveSheet(); closeFestSheet();
  document.getElementById('themeSheet').classList.add('show');
  document.getElementById('mask').classList.add('show');
  renderThemeSheet();
}
function closeThemeSheet(){ var e=document.getElementById('themeSheet'); if(e) e.classList.remove('show'); hideMaskIfIdle(); }

/* ---------- 本地壁纸上传 / 删除 ---------- */
function delLocalWall(name){
  confirmBox('删除本地壁纸？','「'+esc(name)+'」会从本机存储移除','删除',function(){
    var l=loadLocalWalls().filter(function(x){return x.name!==name}); saveLocalWalls(l);
    delete memWall[name]; if(wallUrls[name]){ URL.revokeObjectURL(wallUrls[name]); delete wallUrls[name] }
    idbDel('wallpaper',name);
    if(ui.wall&&ui.wall.name===name) ui.wall=WALLS[0];
    saveUI(); applyTheme(); toast('已删除本地壁纸');
  });
}
document.getElementById('fileWall').addEventListener('change',async function(e){
  var files=Array.prototype.slice.call(e.target.files||[]); if(!files.length) return;
  var l=loadLocalWalls(),last=null;
  for(var i=0;i<files.length;i++){
    var f=files[i],name=f.name,k=1,base=name.replace(/\.[^.]+$/,''),ext=(name.match(/\.[^.]+$/)||[''])[0];
    while(l.some(function(x){return x.name===name})) name=base+'('+(++k)+')'+ext;
    var kind=kindOf(name),buf=await f.arrayBuffer();
    await putWall(name,buf);
    wallUrls[name]=URL.createObjectURL(new Blob([buf],{type:mimeOf(name)}));
    last={name:name,kind:kind,size:buf.byteLength,time:Date.now(),local:true};
    l.push(last);
  }
  saveLocalWalls(l); e.target.value='';
  if(last){ wallTab=last.kind; ui.theme='wall'; ui.wall={name:last.name,kind:last.kind,local:true}; saveUI(); applyTheme(); }
  toast('已添加 '+files.length+' 张本地壁纸 🖼️',2200);
});

/* ---------- 入口事件 ---------- */
document.getElementById('btnThemeHome').onclick=openThemeSheet;
document.getElementById('btnThemeMobile').onclick=openThemeSheet;
document.getElementById('thClose').onclick=closeThemeSheet;
document.getElementById('mask').onclick=function(){
  closeMusicSheet(); closeQuoteSheet(); closeLoveSheet(); closeThemeSheet(); closeDlg();
  document.getElementById('codePanel').classList.remove('show');
  this.classList.remove('show');
};
window.addEventListener('resize',function(){ if(fxType!=='none'){ sizeFX() } });
document.addEventListener('visibilitychange',function(){
  if(document.hidden&&fxRaf){ cancelAnimationFrame(fxRaf); fxRaf=0 }
  else if(!document.hidden&&fxType!=='none'&&!fxRaf){ fxLast=performance.now(); fxRaf=requestAnimationFrame(fxTick) }
});

Promise.all(loadLocalWalls().map(async function(w){
  if(wallUrls[w.name]) return;
  var b=await getWallBlob(w.name);
  if(b) wallUrls[w.name]=URL.createObjectURL(b);
})).then(function(){ if(document.getElementById('themeSheet').classList.contains('show')) renderThemeSheet() });
loadUI(); applyTheme().then(function(ok){
  if(!ok&&ui.theme==='wall'){ ui.wall=WALLS[0]; saveUI(); applyTheme();
    toast('上次用的壁纸文件已丢失，已切回内置壁纸，重新选一张即可 🖼️',3200) }
});


/* ===== v3 新增模板 33-42 ===== */












/* ==================== v3 · yy 内置音乐 / 悬浮音乐台 / 播放样式 / 照片 / 单文件 ==================== */
var BUILTIN_MUSIC = ['九万字.mp3','后来我们的爱.mp3','吹梦到西洲.mp3','夏花挽浪.mp3',
  '奈何那年风向北.mp3','恰逢那年你明媚.mp3','把回忆拼好给你.mp3','明月天涯.mp3',
  '落了白.mp3','银烛秋光.mp3','风恋歌.mp3'];
var PHKEY='yeying_photo_v1';
state.musicMode = state.musicMode || 'disc';
state.photo = state.photo || '';
state.photoData = state.photoData || '';
var lastMode='disc', photoUrls={}, bgmUrls={};

function mimeAudio(name){
  var e=(name.match(/\.[^.]+$/)||[''])[0].toLowerCase();
  return {'.mp3':'audio/mpeg','.m4a':'audio/mp4','.aac':'audio/aac','.wav':'audio/wav',
    '.flac':'audio/flac','.ogg':'audio/ogg','.opus':'audio/ogg','.webm':'audio/webm'}[e]||'audio/mpeg';
}
function mimePhoto(name){
  var e=(name.match(/\.[^.]+$/)||[''])[0].toLowerCase();
  return {'.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.gif':'image/gif','.webp':'image/webp'}[e]||'image/jpeg';
}
function bytesToB64(u8){
  var out='',CH=0x6000; /* 3 的倍数，分块 btoa 不会产生错位 padding */
  for(var i=0;i<u8.length;i+=CH){
    out+=btoa(String.fromCharCode.apply(null,u8.subarray(i,Math.min(i+CH,u8.length))));
  }
  return out;
}
function bytesToDataURI(u8,mime){ return 'data:'+mime+';base64,'+bytesToB64(u8); }
async function getBgmBytes(name){
  if(!name||name==='__none__') return null;
  var b=null; try{ b=await getMusicBytes(name) }catch(e){}
  if(b&&b.length) return b;
  if(/^https?:$/.test(location.protocol)){
    try{ var r=await fetch('yy/'+encodeURIComponent(name)); if(r.ok) return new Uint8Array(await r.arrayBuffer()) }catch(e){}
  }
  if(yyHandle){
    try{ var f=await yyHandle.getFileHandle(name); var file=await f.getFile(); return new Uint8Array(await file.arrayBuffer()) }catch(e){}
  }
  return null;
}
function bgmBlobUrl(name,b){
  if(bgmUrls[name]) return bgmUrls[name];
  var u=URL.createObjectURL(new Blob([b],{type:mimeAudio(name)})); bgmUrls[name]=u; return u;
}

/* ---------- 生成站左侧悬浮音乐台 ---------- */
var FM={list:[],idx:-1,urls:{},audio:null};
function fmItems(){
  return BUILTIN_MUSIC.map(function(n){ return {name:n,local:false} })
    .concat(loadMusics().map(function(m){ return {name:m.name,local:true} }));
}
async function fmSrc(it){
  if(!it.local) return 'yy/'+it.name;
  if(FM.urls[it.name]) return FM.urls[it.name];
  var b=await getMusicBytes(it.name); if(!b) return '';
  var u=URL.createObjectURL(new Blob([b],{type:mimeAudio(it.name)})); FM.urls[it.name]=u; return u;
}
function fmtT(t){ t=Math.max(0,Math.floor(t||0)); return ('0'+Math.floor(t/60)).slice(-2)+':'+('0'+(t%60)).slice(-2); }
function renderFmList(){
  var box=document.getElementById('fmList'); if(!box) return;
  FM.list=fmItems();
  var h='<div class="lb">yy 文件夹 · 内置 '+BUILTIN_MUSIC.length+' 首</div>';
  FM.list.forEach(function(it,i){
    h+='<div class="fm-li'+(FM.idx===i?' on':'')+'" data-i="'+i+'"><span class="ic">🎵</span>'+
       '<span class="nm">'+esc(it.name.replace(/\.[^.]+$/,''))+'</span><span class="kd">'+(it.local?'本地':'内置')+'</span></div>';
  });
  if(!FM.list.length) h+='<div class="lb">还没有音乐</div>';
  box.innerHTML=h;
  Array.prototype.forEach.call(box.querySelectorAll('.fm-li'),function(el){
    el.onclick=function(){ fmPlay(+el.getAttribute('data-i')) };
  });
}
async function fmPlay(i){
  FM.list=fmItems(); if(!FM.list.length){ toast('还没有音乐'); return }
  i=(i+FM.list.length)%FM.list.length; FM.idx=i;
  var it=FM.list[i], s=await fmSrc(it);
  if(!s){ toast('找不到音乐文件：'+it.name); return }
  var a=FM.audio||document.getElementById('fmAudio'); FM.audio=a;
  a.src=s; a.volume=parseFloat(document.getElementById('fmVol').value||'0.6');
  try{ await a.play() }catch(e){}
  document.getElementById('fmNow').textContent=it.name.replace(/\.[^.]+$/,'');
  document.getElementById('fmSub').textContent=(it.local?'本地上传':'yy 内置')+' · 制作页也能选它';
  document.getElementById('fmBubble').classList.add('playing');
  renderFmList(); fmUpdate();
}
function fmUpdate(){
  var a=FM.audio||document.getElementById('fmAudio');
  var d=isFinite(a.duration)?a.duration:0, p=a.currentTime||0;
  document.getElementById('fmFill').style.width=(d?Math.min(100,p/d*100):0)+'%';
  document.getElementById('fmT0').textContent=fmtT(p);
  document.getElementById('fmT1').textContent=fmtT(d);
  document.getElementById('fmPlay').textContent=a.paused?'▶':'❚❚';
  document.getElementById('fmBubble').classList.toggle('playing',!a.paused);
}
function initFmDock(){
  var a=document.getElementById('fmAudio'); FM.audio=a;
  a.addEventListener('timeupdate',fmUpdate);
  a.addEventListener('play',fmUpdate); a.addEventListener('pause',fmUpdate);
  a.addEventListener('ended',function(){ if(FM.idx>=0) fmPlay(FM.idx+1) });
  a.addEventListener('error',function(){ document.getElementById('fmSub').textContent='这首暂时播不了，换一首试试' });
  document.getElementById('fmBubble').onclick=function(){
    document.getElementById('fmDock').classList.toggle('open');
    if(document.getElementById('fmDock').classList.contains('open')) renderFmList();
  };
  document.getElementById('fmClose').onclick=function(){ document.getElementById('fmDock').classList.remove('open') };
  document.getElementById('fmPlay').onclick=function(){
    if(FM.idx<0){ fmPlay(0); return }
    if(a.paused){ a.play().catch(function(){}); } else a.pause();
    fmUpdate();
  };
  document.getElementById('fmPrev').onclick=function(){ fmPlay(FM.idx-1) };
  document.getElementById('fmNext').onclick=function(){ fmPlay(FM.idx+1) };
  document.getElementById('fmBar').onclick=function(e){
    var r=this.getBoundingClientRect(); if(isFinite(a.duration)) a.currentTime=(e.clientX-r.left)/r.width*a.duration;
  };
  document.getElementById('fmVol').oninput=function(){ a.volume=parseFloat(this.value) };
  renderFmList();
}

/* ---------- 播放样式（右上角转盘 / 悬浮窗 / 静音） ---------- */
var MODES=[{k:'disc',n:'🎵 右上角转盘'},{k:'float',n:'🪟 悬浮窗'},{k:'mute',n:'🔇 静音'}];
function renderModeChips(){
  var box=document.getElementById('modeChips'); if(!box) return;
  box.innerHTML=MODES.map(function(m){
    return '<div class="mode-chip'+(state.musicMode===m.k?' on':'')+'" data-k="'+m.k+'">'+m.n+'</div>' }).join('');
  Array.prototype.forEach.call(box.querySelectorAll('.mode-chip'),function(el){
    el.onclick=function(){ setMusicMode(el.getAttribute('data-k')) };
  });
  document.getElementById('musicSw').classList.toggle('on',state.musicMode!=='mute');
}
function setMusicMode(k){
  state.musicMode=k; if(k!=='mute') lastMode=k;
  renderModeChips(); renderMini();
  if(current && document.getElementById('page-result').classList.contains('active')){
    makePreviewHTML(state).then(function(x){ document.getElementById('fullPreview').srcdoc=x });
  }
  toast(k==='disc'?'右上角 🎵 转盘':k==='float'?'表白页左侧 🪟 悬浮窗':'已静音');
}

/* ---------- 照片（可选） ---------- */
function loadPhotoMeta(){ try{ return JSON.parse(localStorage.getItem(PHKEY))||null }catch(e){ return null } }
function savePhotoMeta(m){ try{ m?localStorage.setItem(PHKEY,JSON.stringify(m)):localStorage.removeItem(PHKEY) }catch(e){} }
async function getPhotoBytes(name){
  try{ var v=await idbGet('photos',name);
    if(v instanceof ArrayBuffer) return new Uint8Array(v);
    if(v&&v.arrayBuffer) return new Uint8Array(await v.arrayBuffer());
  }catch(e){}
  return null;
}
async function photoDataURI(name){
  if(photoUrls[name]) return photoUrls[name];
  var b=await getPhotoBytes(name); if(!b) return '';
  var u=bytesToDataURI(b,mimePhoto(name)); photoUrls[name]=u; return u;
}
function supportsPhoto(){ return !!getTpl(state.tpl).photo; }
function renderPhotoCard(){
  var box=document.getElementById('phBody'); if(!box) return;
  var ok=supportsPhoto(), meta=loadPhotoMeta(), has=!!(meta&&state.photo);
  var h='<div class="ph-prev">'+(has&&state.photoData?'<img src="'+state.photoData+'" alt="">':'🖼️')+'</div><div class="ph-info">';
  if(!ok){
    h+='<div class="t">当前模板不支持照片</div><div class="d">换「拍立得 / 胶片记忆 / 明信片 / 月亮相框 / 心动车票 / 漂流瓶 / 旋转相册」等模板即可添加</div>'+
       '<div class="ph-off">不影响生成，其他功能照常使用</div>';
  }else if(has){
    h+='<div class="t">'+esc(meta.name)+'</div><div class="d">'+fmtSize(meta.size)+' · 导出时和音乐一起带上，不加也不影响页面</div>'+
       '<div class="ph-acts"><div class="dice" id="phChange">＋ 换一张</div><div class="mini-btn danger" id="phDel">移除</div></div>';
  }else{
    h+='<div class="t">还没放照片</div><div class="d">可选。放了会以小相框/相片槽出现，不放版面完全不变</div>'+
       '<div class="ph-acts"><div class="dice" id="phPick">＋ 选择本地照片</div></div>';
  }
  h+='</div>'; box.innerHTML=h;
  var pick=document.getElementById('phPick')||document.getElementById('phChange');
  if(pick) pick.onclick=function(){ document.getElementById('filePhoto').click() };
  var del=document.getElementById('phDel');
  if(del) del.onclick=function(){
    var m=loadPhotoMeta(); if(m){ idbDel('photos',m.name); delete photoUrls[m.name] }
    savePhotoMeta(null); state.photo=''; state.photoData='';
    renderPhotoCard(); renderMini(); toast('已移除照片');
  };
}
async function compressPhoto(file){
  var img=null;
  try{ img=await createImageBitmap(file) }
  catch(e){ img=await new Promise(function(res,rej){ var im=new Image(); im.onload=function(){res(im)}; im.onerror=rej; im.src=URL.createObjectURL(file) }) }
  var w=img.width,h=img.height,M=1000,s=Math.min(1,M/Math.max(w,h));
  var c=document.createElement('canvas'); c.width=Math.round(w*s); c.height=Math.round(h*s);
  c.getContext('2d').drawImage(img,0,0,c.width,c.height);
  var url=c.toDataURL('image/jpeg',0.82);
  var bin=atob(url.split(',')[1]),u8=new Uint8Array(bin.length);
  for(var i=0;i<bin.length;i++) u8[i]=bin.charCodeAt(i);
  return {url:url,bytes:u8};
}
document.getElementById('filePhoto').addEventListener('change',async function(e){
  var f=(e.target.files||[])[0]; e.target.value=''; if(!f) return;
  try{
    var r=await compressPhoto(f);
    var name='photo_'+Date.now()+'.jpg';
    await idbPut('photos',name,r.bytes.buffer);
    var old=loadPhotoMeta(); if(old){ idbDel('photos',old.name); delete photoUrls[old.name] }
    savePhotoMeta({name:name,size:r.bytes.length,time:Date.now()});
    state.photo=name; state.photoData=r.url; photoUrls[name]=r.url;
    renderPhotoCard(); renderMini(); toast('照片已加上，导出时会和音乐一起打包 🖼️');
  }catch(err){ toast('这张图读不出来，换一张试试') }
});


/* ---------- 生成表白页时自选本地音乐 ---------- */
document.getElementById('btnLocalMusic').onclick=function(){ document.getElementById('fileLocalMusic').click() };
document.getElementById('fileLocalMusic').addEventListener('change',async function(e){
  var f=(e.target.files||[])[0]; e.target.value=''; if(!f) return;
  try{
    var list=loadMusics(),name=f.name,k=1,base=name.replace(/\.[^.]+$/,''),ext=(name.match(/\.[^.]+$/)||[''])[0];
    while(list.some(function(x){return x.name===name})) name=base+'('+(++k)+')'+ext;
    var buf=await f.arrayBuffer();
    await putMusic(name,buf);
    bgmUrls[name]=URL.createObjectURL(new Blob([buf],{type:mimeAudio(name)}));
    list.push({name:name,size:buf.byteLength,time:Date.now()});
    saveMusics(list);
    state.bgm=name;
    renderBgmChips(); renderMini(); renderFmList(); renderMusics();
    toast('本页已用本地音乐：'+name+' 🎵',2400);
    await ensureYY(); if(yyHandle) syncYY();
  }catch(err){ toast('这首音乐读不出来，换一个试试') }
});


/* ---------- 预览：把相对路径换成可播放的 data/blob URL ---------- */
async function makePreviewHTML(cfg){
  var html=buildHTML(cfg);
  if(cfg.photo){
    var u=cfg.photoData||await photoDataURI(cfg.photo);
    if(u) html=html.split('src="photo/'+esc(cfg.photo)+'"').join('src="'+u+'"');
  }
  if(cfg.bgm && cfg.bgm!=='__none__'){
    var b=await getMusicBytes(cfg.bgm); /* 本地上传的才需要 blob；内置直接走 yy/ 相对路径 */
    if(b&&b.length) html=html.split('src="yy/'+esc(cfg.bgm)+'"').join('src="'+bgmBlobUrl(cfg.bgm,b)+'"');
  }
  return html;
}

/* ---------- 单文件：音乐 + 照片全部编码进网页 ---------- */
async function doSingle(){
  if(!current) return;
  var html=current.html, name=fileNameOf(current), n=0;
  if(hasBgm(current)){
    var b=await getBgmBytes(current.bgm);
    if(b&&b.length){
      html=html.split('src="yy/'+esc(current.bgm)+'"')
               .join('src="'+bytesToDataURI(b,mimeAudio(current.bgm))+'"');
      n++;
    }else{
      toast('离线状态下 yy 内置音乐无法编码；可先「自选本地音乐」上传一次，或用 ZIP',3400);
      doDownload(); return;
    }
  }
  if(current.photo){
    var u=state.photoData||await photoDataURI(current.photo);
    if(u){ html=html.split('src="photo/'+esc(current.photo)+'"').join('src="'+u+'"'); n++ }
  }
  saveBlob(new Blob([html],{type:'text/html;charset=utf-8'}),name.replace(/\.html$/,'')+'_单文件.html');
  toast(n?('已生成单文件（内嵌 '+n+' 项素材），发给她直接打开就行 💌'):'已下载单文件网页 💌',2800);
}

/* ---------- 音乐/照片随作品一起落盘 ---------- */
async function extraFilesFor(w,prefix){
  var out=[];
  if(hasBgm(w)){
    var b=await getBgmBytes(w.bgm);
    if(b&&b.length) out.push({name:prefix+'yy/'+w.bgm,data:b});
  }
  if(w.photo){
    var p=await getPhotoBytes(w.photo);
    if(p&&p.length) out.push({name:prefix+'photo/'+w.photo,data:p});
  }
  return out;
}

/* ---------- v3 初始化 ---------- */
function initV3(){
  ['album','letter','signature','envelop'].forEach(function(id){ var t=getTpl(id); if(t) t.photo=true });
  document.getElementById('tplNum').textContent=TPLS.length;
  renderCats(); renderFestBar(); renderGrid(); updateCount(); renderMusics();
  renderModeChips(); renderPhotoCard(); initFmDock();
  document.getElementById('actSingle').onclick=doSingle;
  var meta=loadPhotoMeta();
  if(meta){
    state.photo=meta.name;
    photoDataURI(meta.name).then(function(u){ state.photoData=u; renderPhotoCard(); renderMini() }).catch(function(){});
  }
  syncForm();
}
/* ===== v4 新增模板 43-47（清理水印/跳转、多文件合并为单一 html） ===== */







/* ==================== v4 · 5 套专属制作页 ==================== */
var CUSTOM_KEYS=['festQuote','walllines','wallpalette','wallinit','wallinterval',
  'giftitle','giftintro','gifttag','giftlines','giftpalette','giftanim','giftspeed','giftmax',
  'ptext','phue','pfid','prate',
  'cakequestion','cakeanswer','caketitle','cakewishes','cakemsg','caketyped','cakecursor',
  'cdsec','cdlines','cdend','cddelay'];
var CUSTOM_NAME={wall:'便签墙制作',gift:'礼物弹窗制作',particle:'粒子拼字制作',cake:'蛋糕解锁制作',countdown:'烟花倒计时制作'};

function countdownSeq(cfg){
  var sec=Math.max(1,Math.min(30,parseInt(cfg.cdsec)||6));
  var lines=String(cfg.cdlines||'').split(/\r?\n/).map(function(s){return s.trim().replace(/[|#]/g,'')}).filter(Boolean).slice(0,40);
  if(!lines.length) lines=['其实我一直都','想对你说','I LOVE YOU','你','能给我','一个','机会','呵护你','爱护你'];
  var end=cfg.cdend==='circle'?'#circle 20':(cfg.cdend==='none'?'':'#rectangle');
  return '|#countdown '+sec+'||'+lines.join('|')+'|'+(end?end+'|':'');
}
function customAttrs(cfg){
  var out='';
  CUSTOM_KEYS.forEach(function(k){
    if(k==='cdsec'||k==='cdlines'||k==='cdend') return;
    if(cfg[k]!=null) out+=' data-'+k+'="'+esc(cfg[k])+'"';
  });
  return out;
}
function syncTplUI(){
  var tpl=getTpl(state.tpl), kind=tpl.custom||'', isFest=tpl.group==='festival';
  Array.prototype.forEach.call(document.querySelectorAll('.love-only'),function(el){ el.style.display=isFest?'none':'' });
  Array.prototype.forEach.call(document.querySelectorAll('.fest-card'),function(el){ el.style.display=isFest?'':'none' });
  if(isFest) renderFestCard();
  Array.prototype.forEach.call(document.querySelectorAll('.tpl-card'),function(el){
    el.style.display=(el.getAttribute('data-for')===kind)?'':'none';
  });
  Array.prototype.forEach.call(document.querySelectorAll('.std-card'),function(el){
    el.style.display=kind?'none':(el.classList.contains('love-only')&&isFest?'none':'');
  });
  document.getElementById('editTplName').textContent=kind?(tpl.emoji+' '+tpl.name+' · '+CUSTOM_NAME[kind]):(tpl.emoji+' '+tpl.name);
  if(!kind) return;
  Array.prototype.forEach.call(document.querySelectorAll('[data-cfg]'),function(el){
    if(el.classList.contains('cseg')) return;
    var k=el.getAttribute('data-cfg'); if(state[k]!=null) el.value=state[k];
  });
  Array.prototype.forEach.call(document.querySelectorAll('.cseg'),function(seg){
    var v=String(state[seg.getAttribute('data-cfg')]);
    Array.prototype.forEach.call(seg.querySelectorAll('span'),function(sp){
      sp.classList.toggle('on',sp.getAttribute('data-v')===v);
    });
  });
}
Array.prototype.forEach.call(document.querySelectorAll('[data-cfg]'),function(el){
  if(el.classList.contains('cseg')) return;
  el.addEventListener('input',function(){ state[el.getAttribute('data-cfg')]=el.value; renderMini(); });
});
Array.prototype.forEach.call(document.querySelectorAll('.cseg span'),function(sp){
  sp.onclick=function(){
    var seg=sp.parentNode; state[seg.getAttribute('data-cfg')]=sp.getAttribute('data-v');
    syncTplUI(); renderMini();
  };
});

