import { destinations, studio } from './destinations.js';
// Static street furniture shares geometry and materials by color.
export function dressTown(T, scene, buildings) {
  const batches = new Map(), dummy = new T.Object3D();
  function block(color,x,y,z,w,h,d) {
    if (!batches.has(color)) batches.set(color,[]);
    dummy.position.set(x,y,z); dummy.scale.set(w,h,d); dummy.updateMatrix();
    batches.get(color).push(dummy.matrix.clone());
  }
  function sign(label,x,y,z,width,height,reverse=false) {
    const canvas=document.createElement('canvas'); canvas.width=640; canvas.height=128;
    const g=canvas.getContext('2d');
    g.fillStyle='#24463f';g.fillRect(0,0,640,128);
    g.strokeStyle='#d8b47d';g.lineWidth=4;g.strokeRect(7,7,626,114);
    g.fillStyle='#fff0ce';g.font='bold 62px Georgia';g.textAlign='center';g.textBaseline='middle';
    g.fillText(label,320,67,590);
    const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;
    const board=new T.Mesh(new T.PlaneGeometry(width,height),new T.MeshBasicMaterial({map:texture}));
    board.position.set(x,y,z);if(reverse)board.rotation.y=Math.PI;
    scene.add(board);
  }
  const names=['FOUNDRY','UNION DEPOT','MERCANTILE','FEED & SEED','CITY LIBRARY','DATA WORKS','SADDLE SHOP','MAIN STREET'];
  buildings.forEach(({x,z,w,d},i)=>{
    const side=-Math.sign(z), front=z+side*d/2;
    block('#d2bca1',x,.09,z,w+1.1,.18,d+1.5);
    sign(destinations.find(p=>p.building===i)?.name || names[i],x,3.8,front+side*.14,w*.83,.94,side<0);
    for(const offset of [-.31,.31]){
      block('#395657',x+w*offset,1.35,front+side*.11,w*.24,1.8,.15);
      block('#ead1a3',x+w*offset,1.35,front+side*.21,.08,1.85,.07);
      block('#dec59c',x+w*offset,.46,front+side*.18,w*.26,.12,.22);
    }
    if(i === studio.building){
      block('#264c48',x,7.78,z,5,.98,.32);
      sign('IF   •   STUDIO',x,7.78,z+side*.18,4.8,.9,side<0);
      for(const offset of [-2,2]) block('#ad8556',x+offset,7.42,z,.13,.8,.13);
    }
    const awning=i%2?'#a6513e':'#447268';
    for(let k=0;k<9;k++)block(k%2?'#e7cda2':awning,x-w*.4+k*w*.1,2.64,front+side*.55,w*.101,.18,1.16);
  });
  for (const side of [-1,1]) for(const segment of [-1,1]) {
    block('#c5b9a2',side*6,.065,segment*29,1.9,.13,46);
    block('#c5b9a2',segment*29,.065,side*6,46,.13,1.9);
    for (let i=0;i<5;i++) {
      block('#ded5b9',-3.4+i*1.7,.075,segment*5.8,1,.025,.8);
      block('#ded5b9',segment*5.8,.076,-3.4+i*1.7,.8,.025,1);
    }
    for(let n=0;n<3;n++){
      const x=segment*(9+n*15), z=side*6.55;
      block('#42524d',x,2.05,z,.13,4.1,.13);
      block('#42524d',x,4.1,z-side*.38,.13,.13,.88);
      block('#f5d398',x,4,z-side*.78,.45,.16,.52);
    }
  }
  // Water tower and distant downtown form landmarks along the driving route.
  const tower=new T.Mesh(new T.CylinderGeometry(2.9,2.55,3.8,24),new T.MeshStandardMaterial({color:'#b4533e'}));
  tower.position.set(-32,11,-30);scene.add(tower);
  for(const x of [-34,-30]) for(const z of [-32,-28])block('#645d50',x,4.6,z,.22,9.2,.22);
  const roof=new T.Mesh(new T.ConeGeometry(3.1,1,24),new T.MeshStandardMaterial({color:'#775e4b'}));
  roof.position.set(-32,13.4,-30);scene.add(roof);
  sign('DEVWORLD',-32,11.2,-27.18,4,.94);
  for(let i=0;i<17;i++){
    const x=-69+i*8.5, h=9+(i*13%19),z=-62-(i*7%11);
    block(i%2?'#79969a':'#b4aaa2',x,h/2,z,6,h,6);
    for(let y=2;y<h;y+=2)block('#839fa4',x,y,z+3.02,5.5,.6,.1);
  }
  const cube=new T.BoxGeometry();
  for(const [color,matrices] of batches){
    const mesh=new T.InstancedMesh(cube,new T.MeshStandardMaterial({color}),matrices.length);
    matrices.forEach((matrix,index)=>mesh.setMatrixAt(index,matrix));
    mesh.castShadow=true;mesh.receiveShadow=true;scene.add(mesh);
  }
  const sky=document.createElement('canvas');sky.width=8;sky.height=256;
  const ctx=sky.getContext('2d'),gradient=ctx.createLinearGradient(0,0,0,256);
  gradient.addColorStop(0,'#548da4');gradient.addColorStop(.57,'#c2ddd6');gradient.addColorStop(.9,'#ffd4a4');gradient.addColorStop(1,'#f7d5b4');
  ctx.fillStyle=gradient;ctx.fillRect(0,0,8,256);
  const skymap=new T.CanvasTexture(sky);skymap.colorSpace=T.SRGBColorSpace;scene.background=skymap;
  scene.fog=new T.FogExp2('#e4cbb0',.0105);
}
