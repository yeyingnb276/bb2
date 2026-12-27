/* 资源加载器：在线按文件加载，离线用 bundle 兜底 */
(function(){
  function inject(src){
    return new Promise(function(res,rej){
      var s=document.createElement('script'); s.src=src; s.onload=res;
      s.onerror=function(){ rej(new Error('加载失败: '+src)) };
      document.head.appendChild(s);
    });
  }
  function getJSON(url){ return fetch(url,{cache:'no-cache'}).then(function(r){ if(!r.ok) throw new Error(url); return r.json() }) }
  var offline=location.protocol==='file:';
  window.FEST_LIB={}; window.FEST_INDEX=[];
  function templates(){
    if(offline) return inject('js/bundle-tpls.js').then(function(){ TPLS.push.apply(TPLS,window.__TPLS_BUNDLE__||[]) });
    return getJSON('json/templates/_index.json').then(function(idx){
      return Promise.all(idx.map(function(m){ return getJSON('json/templates/'+m.file).catch(function(){ return null }) }))
        .then(function(list){ list.forEach(function(t){ if(t) TPLS.push(t) }) });
    });
  }
  function festivals(){
    if(offline) return inject('js/bundle-fest.js').then(function(){
      FEST_LIB=window.__FEST_BUNDLE__||{}; FEST_INDEX=window.__FEST_INDEX__||[];
    });
    return getJSON('json/festival/_index.json').then(function(idx){
      FEST_INDEX=idx;
      return Promise.all(idx.map(function(m){ return getJSON('json/festival/'+m.file).catch(function(){ return null }) }))
        .then(function(list){ list.forEach(function(d,i){ if(d) FEST_LIB[idx[i].name]=d }) });
    });
  }
  var chain=offline?inject('js/bundle-data.js'):Promise.resolve();
  chain.then(function(){ return Promise.all([templates(),festivals()]) })
    .then(function(){ return inject('js/app.js') })
    .then(function(){ initV3() })
    .catch(function(e){ console.error(e); try{ initV3() }catch(x){} });
})();
