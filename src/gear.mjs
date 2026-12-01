import {gearTrain,angleAt,degrees} from './physics.mjs';
export const gearLab={
  controls:[
    ['train','Arrangement',0,2,1,0,['Pair','Add idler','Compound']],
    ['driver','Driver teeth',12,48,1,20,'teeth'],['output','Driven teeth',12,64,1,40,'teeth'],
    ['middle','Intermediate teeth',12,48,1,30,'teeth',p=>p.train>0],
    ['pinion','Coaxial pinion teeth',10,32,1,12,'teeth',p=>p.train===2],
    ['rpm','Driving speed',5,120,1,30,'rpm'],['torque','Input torque',0.1,3,0.1,1,'N·m']
  ],
  presets:[['Reduction',{driver:20,output:40}],['Speed increase',{driver:40,output:20}],['Compound',{train:2}]],
  read(p,s) {
    const m=gearTrain(p);
    return {...m,metrics:[['Output speed',Math.abs(m.output),'rpm'],['Output torque',m.torque,'N·m'],['Reduction ratio',m.ratio,':1']],
      cause:'The output rotates '+(m.output<0?'opposite to':'in the same direction as')+' the driver. Each external mesh reverses direction. For the same power, a slower shaft delivers proportionally more torque.'};
  },
  limits:'Rigid external gears share one tooth pitch. The model omits backlash, bearing friction, inertia and tooth deformation. Torque is the magnitude delivered at steady speed.',
  trials:[[{driver:20,output:20},{output:40}],[{train:0},{train:1}]]
};
export function wheel(x,y,r,teeth,angle,fill='#d8a968'){
  const outline=[];
  for(let n=0;n<teeth;n++) for(const [phase,size] of [[-.43,.94],[-.25,1.055],[.25,1.055],[.43,.94]]){
    const a=2*Math.PI*(n+phase)/teeth;
    outline.push([(r*size*Math.cos(a)).toFixed(2),(r*size*Math.sin(a)).toFixed(2)].join(','));
  }
  return '<g transform="translate('+x+' '+y+') rotate('+angle+')"><polygon points="'+outline.join(' ')+'" fill="'+fill+'" stroke="currentColor" stroke-width="1.5"/><circle r="'+r*.72+'" fill="#f3efdf" stroke="currentColor"/>'+[0,60,120].map(a=>'<path transform="rotate('+a+')" d="M-'+r*.72+' 0 H'+r*.72+'" stroke="'+fill+'" stroke-width="'+Math.max(3,r*.16)+'"/>').join('')+'<circle r="'+r*.18+'" fill="'+fill+'" stroke="currentColor"/><circle r="'+Math.max(2,r*.07)+'" fill="currentColor"/><circle cx="'+r*.84+'" r="2.8" fill="currentColor"/></g>';
}
export function gearDiagram(p,s,m){
  const n=p.train===0?[p.driver,p.output]:[p.driver,p.middle,p.output];
  const k=Math.min(3,440/(n.reduce((a,b)=>a+b)+(p.train===2?p.pinion-p.middle:0)/2)), r=n.map(t=>t*k/2);
  const positions=[0,r[0]+r[1]];
  if(p.train)positions.push(positions[1]+(p.train===2?p.pinion*k/2:r[1])+r[2]);
  const start=(540-positions.at(-1)-r.at(-1)+r[0])/2;
  const speeds=p.train?[p.rpm,m.intermediate,m.output]:[p.rpm,m.output];
  const phases=[0,180+(180/n[1])];
  if(p.train)phases.push(180+180/n[2]-phases[1]*(p.train===2?p.pinion:n[1])/n[2]);
  return '<path class="axis" d="M30 117 H510"/>'+n.map((t,i)=>{
    const x=start+positions[i],angle=degrees(angleAt(speeds[i],s.t))+phases[i];
    return wheel(x,117,r[i],t,angle,i===0?'#d89a64':'#93ad99')+
      (p.train===2&&i===1?wheel(x,117,p.pinion*k/2,p.pinion,angle,'#dfba79'):'')+
      '<text x="'+x+'" y="224" text-anchor="middle">'+(i===0?'Driver':i===n.length-1?'Output':p.train===2?'Shared shaft':'Idler')+' · '+t+'T</text>';
  }).join('');
}
