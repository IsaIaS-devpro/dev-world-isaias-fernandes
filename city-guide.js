import {destinations,studio,destinationURL,translated} from './destinations.js';
export function createGuide(language) {
  const canvas=document.querySelector('#town-map');
  const context=canvas.getContext('2d');
  const link=document.querySelector('#near-project');
  const caption=document.querySelector('#map-caption');
  let previous='', lastTime=0;
  return function update(state,driving) {
    if(!driving){link.hidden=true;return;}
    const now=performance.now();
    if(now-lastTime<70)return;
    lastTime=now;
    const lang=language();
    const near=destinations.find(p=>Math.hypot(state.x-p.x,state.z-p.z)<7);
    const key=(near?.id || '')+lang;
    if(key!==previous || (near && link.hidden)){
      previous=key;
      link.hidden=!near;
      if(near){
        link.href=destinationURL(near.id,lang);
        link.textContent=near===studio ? translated(['Meet Isaías','Conheça o Isaías','Conoce a Isaías'],lang) : translated(['Explore project','Conhecer projeto','Ver proyecto'],lang)+' · '+near.name;
      }
    }
    caption.textContent=translated(['Town map','Mapa da cidade','Mapa de la ciudad'],lang);
    const ctx=context;
    ctx.setTransform(2,0,0,2,0,0);
    ctx.fillStyle='#263e39';ctx.fillRect(0,0,120,120);
    ctx.fillStyle='#77897b';ctx.fillRect(55,0,10,120);ctx.fillRect(0,55,120,10);
    ctx.font='bold 12px system-ui';ctx.textAlign='center';
    destinations.forEach((p,i)=>{
      const x=60+p.x,z=60+p.z+(p.z>0?10:-10);
      ctx.fillStyle=p===studio?'#afd9c9':'#fbdb9d';ctx.fillRect(x-7,z-7,14,14);
      ctx.fillStyle='#27423d';ctx.fillText(p===studio?'★':String(i+1),x,z+4);
    });
    ctx.save();ctx.translate(60+state.x,60+state.z);ctx.rotate(-state.angle);
    ctx.fillStyle='white';ctx.beginPath();ctx.moveTo(0,-5);ctx.lineTo(4,4);ctx.lineTo(-4,4);ctx.closePath();ctx.fill();ctx.restore();
  };
}
