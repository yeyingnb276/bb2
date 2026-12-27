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


/* 模板库：由 loader.js 在加载 app.js 之前填充 */
var TPLS = [];
