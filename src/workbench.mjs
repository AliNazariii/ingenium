import {esc,fmt,defaults,sources} from './html.mjs';
export const initial = (model,p) => ({t:0,...model.init?.(p)});
export function advance(model,state,p,dt) {
  const count=Math.max(1,Math.ceil(dt*120)), h=dt/count;
  for(let i=0;i<count;i++){model.tick?.(p,state,h);state.t+=h;}
}
function comparison(metrics){
  return metrics.map(([label,value,unit])=>'<span>'+esc(label)+' <b>'+esc(fmt(value))+' '+esc(unit)+'</b></span>').join('');
}
export function mountLab(root,{entry,model,lesson,draw,related}){
  let p=defaults(model), state=initial(model,p), playing=false, speed=1, raf=0, trial=null, previous=0;
  let activeExperiment=null;
  root.innerHTML='<header class="lab-title"><a href="#collection">Collection</a> / '+esc(entry.category)+'<h1>'+esc(entry.name)+'</h1><p>'+esc(lesson.intro)+'</p></header>'+
   '<div class="bench"><section class="instrument"><div class="instrument-head"><span class="overline">Working model</span><span id="sim-time"></span></div><svg id="stage" viewBox="0 0 540 260" role="img" aria-label="'+esc(entry.name)+' working diagram"></svg>'+
   '<div class="transport"><button id="play">▶ Play</button><button id="step">Step</button><button id="reset">Reset</button><label>Speed <select id="speed"><option value="1">1×</option><option value=".25">¼×</option><option value=".5">½×</option></select></label></div><div class="metrics" id="metrics"></div></section>'+
   '<aside class="control-panel"><h2>Controls</h2><label class="preset">Preset <select id="preset"><option value="">Custom</option>'+model.presets.map(([n],i)=>'<option value="'+i+'">'+esc(n)+'</option>').join('')+'</select></label><div id="knobs"></div></aside></div>'+
   '<div class="explain"><div><h2>What is happening?</h2><p id="cause"></p><h2>Guided experiments</h2><div id="experiments"></div></div><aside><h2>Inside the model</h2><p class="equation">'+esc(lesson.equation)+'</p><p>'+esc(lesson.science)+'</p><h3>Assumptions & limits</h3><p>'+esc(model.limits)+'</p></aside></div>'+
   '<section class="fieldnotes"><h2>Exhibit notes</h2><h3>Historical context</h3><p>'+esc(entry.history)+'</p><p>'+esc(entry.variants||'')+'</p><h3>Follow the mechanism</h3><ol>'+entry.sequence.map(v=>'<li>'+esc(v)+'</li>').join('')+'</ol><h3>Related inventions</h3><div class="chips">'+related+'</div><h3>Sources</h3>'+sources([...new Map([...entry.sources,...lesson.sources].map(s=>[s.url,s])).values()])+'</section>';
  const $=s=>root.querySelector(s), knobs=$('#knobs'), stage=$('#stage'), metrics=$('#metrics'), cause=$('#cause'),timer=$('#sim-time');
  function controls() {
    knobs.innerHTML=model.controls.map(([key,label,min,max,step,value,unit,show])=>{
      if(show&&!show(p))return '';
      const id='knob-'+key;
      if(Array.isArray(unit))return '<label class="control" for="'+id+'">'+esc(label)+'<select id="'+id+'" data-key="'+key+'">'+unit.map((n,i)=>'<option value="'+i+'" '+(i===p[key]?'selected':'')+'>'+esc(n)+'</option>').join('')+'</select></label>';
      if(unit==='text')return '<label class="control" for="'+id+'">'+esc(label)+'<input id="'+id+'" type="text" maxlength="24" data-key="'+key+'" value="'+esc(p[key])+'"></label>';
      return '<label class="control" for="'+id+'"><span>'+esc(label)+' <output>'+esc(fmt(p[key]))+' '+esc(unit)+'</output></span><input id="'+id+'" data-key="'+key+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+p[key]+'"></label>';
    }).join('');
  }
  function frame() {
    const m=model.read(p,state);
    stage.innerHTML='<title>'+esc(entry.name)+'</title>'+draw(p,state,m);
    metrics.innerHTML=m.metrics.map(([label,value,unit])=>'<div><small>'+esc(label)+'</small><strong>'+esc(fmt(value))+' <i>'+esc(unit)+'</i></strong></div>').join('');
    cause.textContent=m.cause;timer.textContent=state.t.toFixed(2)+' s';
    return m;
  }
  function loop(now){
    if(!playing)return;
    const dt=(now-previous)/1000;
    if(dt>=1/30){advance(model,state,p,Math.min(dt,.1)*speed);previous=now;frame();}
    raf=requestAnimationFrame(loop);
  }
  function pause(){playing=false;cancelAnimationFrame(raf);$('#play').textContent='▶ Play';}
  function restart(){state=initial(model,p);frame();}
  function apply(values){pause();p={...defaults(model),...values};controls();restart();}
  function experiments(){
    $('#experiments').innerHTML=lesson.experiments.map((item,i)=>'<article class="experiment"><h3>'+esc(item.question)+'</h3>'+(activeExperiment!==i?'<button data-begin="'+i+'">Start experiment</button>':'<label>'+esc(item.prediction)+'<textarea rows="2" placeholder="Write your prediction"></textarea></label><p>'+esc(item.action)+'</p><button data-run="'+i+'">Run comparison</button><div class="observation" aria-live="polite"></div>')+'</article>').join('');
  }
  knobs.addEventListener('input',e=>{
    const key=e.target.dataset.key;if(!key)return;
    p[key]=e.target.type==='text'?e.target.value:Number(e.target.value);
    $('#preset').value='';
    const c=model.controls.find(x=>x[0]===key), out=e.target.parentElement.querySelector('output');
    if(out)out.textContent=fmt(p[key])+' '+c[6];
    if(e.target.tagName==='SELECT')controls();
    if(model.live?.includes(key)){frame();}else{restart();}
  });
  $('#play').onclick=()=>{if(playing)pause();else{playing=true;previous=performance.now();$('#play').textContent='Ⅱ Pause';raf=requestAnimationFrame(loop);}};
  $('#step').onclick=()=>{pause();advance(model,state,p,1/30);frame();};
  $('#speed').onchange=e=>speed=Number(e.target.value);
  $('#reset').onclick=()=>{apply({});$('#preset').value='';speed=1;$('#speed').value='1';activeExperiment=null;experiments();};
  $('#preset').onchange=e=>{if(e.target.value!=='')apply(model.presets[Number(e.target.value)][1]);};
  $('#experiments').onclick=e=>{
    if(e.target.dataset.begin!==undefined){activeExperiment=Number(e.target.dataset.begin);trial=model.trials[activeExperiment];apply(trial[0]);$('#preset').value='';experiments();$('#experiments textarea')?.focus();}
    if(e.target.dataset.run!==undefined){
      const box=e.target.closest('article'), field=box.querySelector('textarea');
      if(!field.value.trim()){field.setCustomValidity('Enter a prediction first.');field.reportValidity();field.oninput=()=>field.setCustomValidity('');return;}
      const lessonTrial=lesson.experiments[activeExperiment], elapsed=trial[2]??1;
      const base={...defaults(model),...trial[0]}, changed={...base,...trial[1]};
      const baseline=initial(model,base);advance(model,baseline,base,elapsed);
      apply(changed);advance(model,state,p,elapsed);const result=frame();
      box.querySelector('.observation').innerHTML='<h4>Observation at '+fmt(elapsed)+' s</h4><div class="compare"><b>Baseline</b>'+comparison(model.read(base,baseline).metrics)+'<b>Changed</b>'+comparison(result.metrics)+'</div><p>'+esc(lessonTrial.observe)+'</p><p>'+esc(lessonTrial.why)+'</p>';
    }
  };
  if(model.static){root.querySelector('.transport').innerHTML='<button id="static-reset">Reset</button><span>Static optical or circuit solution</span>';root.querySelector('#static-reset').onclick=()=>{apply({});$('#preset').value='';activeExperiment=null;experiments();};timer.hidden=true;}
  controls();experiments();frame();return pause;
}
