/* 资源加载器：按文件加载；任一资源缺失时自动降级到离线 bundle，保证主逻辑一定启动 */
(function(){
  function inject(src){
    return new Promise(function(res){
      var s=document.createElement('script'); s.src=src; s.onload=res;
      s.onerror=function(){ console.warn('脚本加载失败: '+src); res() };
      document.head.appendChild(s);
    });
  }
  function getJSON(url){ return fetch(url,{cache:'no-cache'}).then(function(r){ if(!r.ok) throw new Error(url); return r.json() }) }
  var offline=location.protocol==='file:';
  window.FEST_LIB={}; window.FEST_INDEX=[];

  /* 清单先试 manifest.json；兼容旧版的 _index.json（GitHub Pages 的 Jekyll 不发布 _ 开头文件） */
  function manifest(dir){
    if(offline) return Promise.reject(new Error('offline'));
    return getJSON('json/'+dir+'/manifest.json').catch(function(){
      return getJSON('json/'+dir+'/_index.json');
    });
  }
  function templates(){
    if(offline) return inject('js/bundle-tpls.js').then(fillTpls);
    return manifest('templates').then(function(idx){
      return Promise.all(idx.map(function(m){ return getJSON('json/templates/'+m.file).catch(function(){ return null }) }))
        .then(function(list){
          var got=list.filter(Boolean);
          got.forEach(function(t){ TPLS.push(t) });
          if(got.length<idx.length){
            console.warn('模板文件有 '+(idx.length-got.length)+' 个未加载，用 bundle 补齐');
            return inject('js/bundle-tpls.js').then(function(){ fillTpls(idx) });
          }
        });
    }).catch(function(e){
      console.warn('模板清单不可用，改用 bundle：',e.message);
      return inject('js/bundle-tpls.js').then(fillTpls);
    });
  }
  function fillTpls(idx){
    var b=window.__TPLS_BUNDLE__||[],have={};
    TPLS.forEach(function(t){ have[t.id]=1 });
    b.forEach(function(t){ if(!have[t.id]){ TPLS.push(t); have[t.id]=1 } });
    if(idx&&idx.length){ var order={}; idx.forEach(function(m,i){ order[m.id]=i });
      TPLS.sort(function(a,c){ return (order[a.id]==null?999:order[a.id])-(order[c.id]==null?999:order[c.id]) }); }
  }
  function festivals(){
    if(offline) return inject('js/bundle-fest.js').then(fillFest);
    return manifest('festival').then(function(idx){
      FEST_INDEX=idx;
      return Promise.all(idx.map(function(m){ return getJSON('json/festival/'+m.file).catch(function(){ return null }) }))
        .then(function(list){ list.forEach(function(d,i){ if(d) FEST_LIB[idx[i].name]=d });
          if(Object.keys(FEST_LIB).length<idx.length){ console.warn('节日语录库有缺失，尝试用 bundle 补齐'); return inject('js/bundle-fest.js').then(fillFest) }
        });
    }).catch(function(e){
      console.warn('节日清单不可用，改用 bundle：',e.message);
      return inject('js/bundle-fest.js').then(fillFest);
    });
  }
  function fillFest(){
    var b=window.__FEST_BUNDLE__||{},bi=window.__FEST_INDEX__||[];
    if(!FEST_INDEX.length) FEST_INDEX=bi;
    for(var k in b) if(!FEST_LIB[k]) FEST_LIB[k]=b[k];
  }

  var chain=offline?inject('js/bundle-data.js'):Promise.resolve();
  /* 两个分支各自兜底，任何一个失败都不阻断 app.js */
  chain.then(function(){ return Promise.all([templates(),festivals()]) })
    .then(function(){ return inject('js/app.js') })
    .then(function(){
      if(typeof initV3==='function') initV3();
      else document.getElementById('tplCount').textContent='主逻辑加载失败，请检查 js/app.js';
    })
    .catch(function(e){
      console.error(e);
      try{ if(typeof initV3==='function') initV3() }catch(x){}
    });
})();
