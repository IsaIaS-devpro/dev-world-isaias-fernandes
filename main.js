import { projects as places, destinations, studio, destinationURL, translated, readLanguage, projectURL, saveLanguage } from './destinations.js';
import { createGuide } from './city-guide.js';
import { vehicles, buildVehicle, stepDrive } from './driving.js';
import { dressTown } from './streetscape.js';
const content={en:{projects:'Explore projects',eyebrow:'WELCOME TO DEVWORLD',title:'A little city<br>of <em>big ideas.</em>',description:'I’m Isaías, a full stack developer at Usiminas. I build software for industrial operations with Java, Angular and Oracle.',drive:'Take a drive',browse:'Browse projects',location:'INSPIRED BY TEXAS<br><strong>Built for everywhere.</strong>',controls:'or arrow keys to drive',status:'A CITY IN THE MAKING',directory:'THE CITY DIRECTORY',projectTitle:'Explore the projects.',projectIntro:'These neighborhoods are being built. Follow along as the city grows.'},pt:{projects:'Ver projetos',eyebrow:'BEM-VINDO AO DEVWORLD',title:'Uma pequena cidade<br>de <em>grandes ideias.</em>',description:'Sou Isaías, desenvolvedor full stack na Usiminas. Trabalho com Java, Angular e Oracle em sistemas que apoiam operações industriais.',drive:'Vamos dirigir',browse:'Conhecer projetos',location:'INSPIRADA NO TEXAS<br><strong>Feita para todo lugar.</strong>',controls:'ou setas para dirigir',status:'UMA CIDADE EM CONSTRUÇÃO',directory:'GUIA DA CIDADE',projectTitle:'Explore os projetos.',projectIntro:'Estes bairros estão em construção. Acompanhe a cidade crescer.'}};
Object.assign(content.en,{contact:'Contact',createdBy:'CREATED BY',meetMe:'About my work',aboutLabel:'THE PERSON BEHIND THE CITY',aboutText:'Welcome to my interactive portfolio. This city is where I share the projects I am building and the ideas behind them.',contactLabel:"LET'S CONNECT",phone:'Phone',linkedin:'View LinkedIn profile',personal:'Personal website',visitSite:'Visit website'});
Object.assign(content.pt,{contact:'Contato',createdBy:'CRIADO POR',meetMe:'Minha trajetória',aboutLabel:'A PESSOA POR TRÁS DA CIDADE',aboutText:'Bem-vindo ao meu portfólio interativo. Esta cidade é um espaço para compartilhar os projetos que estou construindo e as ideias por trás deles.',contactLabel:'VAMOS CONVERSAR',phone:'Telefone',linkedin:'Ver perfil no LinkedIn',personal:'Site pessoal',visitSite:'Visitar site'});
Object.assign(content.en,{garage:'YOUR GARAGE',exitDrive:'Back to welcome',chooseCar:'Choose your ride',pickup:'Pickup',classic:'Classic',sport:'Sport',driveHint:'WASD or arrow keys to drive · R to reset',resetCar:'Reset car'});
Object.assign(content.pt,{garage:'SUA GARAGEM',exitDrive:'Voltar ao início',chooseCar:'Escolha seu veículo',pickup:'Picape',classic:'Clássico',sport:'Esportivo',driveHint:'WASD ou setas para dirigir · R para reiniciar',resetCar:'Reposicionar carro'});
Object.assign(content.en,{ready:'Ready to drive',goKeys:'Press W or ↑ to start driving. Steer with A / D and use S to brake or reverse.',goTouch:'Hold ▲ to drive now. Steer with ◀ / ▶ and use ▼ to brake or reverse.'});
Object.assign(content.pt,{ready:'Tudo pronto para dirigir',goKeys:'Aperte W ou ↑ para sair dirigindo. Faça as curvas com A / D e use S para frear ou dar ré.',goTouch:'Segure ▲ para sair dirigindo. Vire com ◀ / ▶ e use ▼ para frear ou dar ré.'});
content.en.garageTab = 'Garage';
content.pt.garageTab = 'Garagem';
content.es={ projects:'Ver proyectos',eyebrow:'BIENVENIDO A DEVWORLD',title:'Una pequeña ciudad<br>de <em>grandes ideas.</em>',description:'Soy Isaías, desarrollador full stack en Usiminas. Trabajo con Java, Angular y Oracle en sistemas para operaciones industriales.',drive:'Salir a conducir',browse:'Explorar proyectos',location:'INSPIRADA EN TEXAS<br><strong>Para todo el mundo.</strong>',controls:'o flechas para conducir',status:'DEVWORLD',directory:'GUÍA DE LA CIUDAD',projectTitle:'Explora los proyectos.',projectIntro:'Elige un destino.', contact:'Contacto',createdBy:'CREADO POR',meetMe:'Conoce mi perfil',aboutLabel:'LA PERSONA DETRÁS DE LA CIUDAD',aboutText:'Esta ciudad reúne mis proyectos de software y las decisiones detrás de ellos.',contactLabel:'CONTACTO',phone:'Teléfono',linkedin:'Ver perfil en LinkedIn',garage:'TU GARAJE',exitDrive:'Volver al inicio',chooseCar:'Elige tu vehículo',pickup:'Camioneta',classic:'Clásico',sport:'Deportivo',resetCar:'Recolocar vehículo',ready:'Listo para conducir',goKeys:'Pulsa W o ↑ para avanzar. Gira con A / D y frena con S.',goTouch:'Mantén ▲ para avanzar. Gira con ◀ / ▶ y frena con ▼.',garageTab:'Garaje'};
Object.assign(content.en,{quality:'High detail',audio:'Engine sound',stops:'Destinations',simple:'Project directory without 3D',fallback:'Explore the project directory in 2D.'});
Object.assign(content.pt,{quality:'Alta qualidade',audio:'Som do motor',stops:'Destinos',simple:'Guia de projetos sem 3D',fallback:'Explore o guia de projetos em 2D.'});
Object.assign(content.es,{quality:'Alta calidad',audio:'Sonido del motor',stops:'Destinos',simple:'Guía de proyectos sin 3D',fallback:'Explora la guía de proyectos en 2D.'});
content.en.liveStop = 'Discover the Industrial Monitor';
content.pt.liveStop = 'Conheça o Industrial Monitor';
content.es.liveStop = 'Descubre Industrial Monitor';
let lang=readLanguage();
const dialog=document.querySelector('#project-dialog');
const language=document.querySelector('#language');
function render(){
  document.documentElement.lang=lang;
  language.value=lang;
  document.querySelector('#demo-stop').href=projectURL('industrial-monitor',lang);
  document.querySelector('#open-profile').href=destinationURL(studio.id,lang);
  document.querySelector('#map-key').innerHTML=destinations.map((p,i)=>'<a href="'+destinationURL(p.id,lang)+'">'+(p===studio?'★':i+1)+' · '+translated(p.place,lang)+'</a>').join('');

  document.querySelectorAll('[data-i18n]').forEach(el=>el.innerHTML=content[lang][el.dataset.i18n]);
  document.querySelectorAll('[data-directory]').forEach(link=>link.href=projectURL(null,lang));
  document.querySelector('#project-list').innerHTML=places.map((p,i)=>
    '<a class="project" href="'+projectURL(p.id,lang)+'"><small>'+String(i+1)+' · '+translated(p.place,lang)+'</small><h3>'+p.name+'</h3><p>'+translated(p.summary,lang)+'</p></a>').join('');
}
render();
const guide=createGuide(()=>lang);
const contactDialog=document.querySelector('#contact-dialog');for(const id of ['open-contact'])document.querySelector('#'+id).onclick=()=>contactDialog.showModal();document.querySelector('#close-contact').onclick=()=>contactDialog.close();
language.onchange=()=>{lang=language.value;saveLanguage(lang);const url=new URL(location.href);url.searchParams.set('lang',lang);history.replaceState(null,'',url);render()};for(const id of ['open-projects'])document.querySelector('#'+id).onclick=()=>dialog.showModal();document.querySelector('#close-dialog').onclick=()=>dialog.close();
let driving=false;let resetCar=()=>{};let selectVehicle=()=>{};const panel=document.querySelector('#drive-panel');
const garageTab = document.querySelector('#open-garage');
let foldOnMotion = true;
function showGarage(expanded) {
  panel.hidden = !expanded;
  garageTab.hidden = !driving || expanded;
  garageTab.setAttribute('aria-expanded',String(expanded));
}
garageTab.onclick = () => {
  showGarage(true);
  foldOnMotion = false;
  panel.querySelector('[aria-pressed="true"]').focus({preventScroll:true});
};
function setDriving(value){driving=value;document.body.classList.toggle('driving',value);foldOnMotion=true;showGarage(value);Object.keys(keys).forEach(k=>keys[k]=false)}
document.querySelector('#drive').onclick=()=>setDriving(true);document.querySelector('#exit-drive').onclick=()=>setDriving(false);document.querySelector('#reset-car').onclick=()=>resetCar();
document.querySelectorAll('[data-vehicle]').forEach(button=>button.onclick=()=>{selectVehicle(button.dataset.vehicle);
  const notice = document.querySelector('#ready-car');
  notice.dataset.i18n = button.dataset.vehicle;
  notice.textContent = content[lang][button.dataset.vehicle];
document.querySelectorAll('[data-vehicle]').forEach(item=>{const active=item===button;item.classList.toggle('active',active);item.setAttribute('aria-pressed',String(active))})});
const keys={};window.addEventListener('keydown',e=>{if(!driving||document.querySelector('dialog[open]'))return;const key=e.key.toLowerCase();if(['arrowup','arrowdown','arrowleft','arrowright','w','a','s','d'].includes(key)){keys[key]=true;e.preventDefault()}if(key==='r')resetCar()});window.addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);window.addEventListener('blur',()=>Object.keys(keys).forEach(k=>keys[k]=false));document.querySelectorAll('[data-key]').forEach(button=>{const key=button.dataset.key.toLowerCase();button.addEventListener('pointerdown',e=>{e.preventDefault();keys[key]=true;button.setPointerCapture(e.pointerId)});['pointerup','pointercancel','lostpointercapture'].forEach(event=>button.addEventListener(event,()=>keys[key]=false))});
async function start(){try{const THREE=await import('./three.module.min.js');const scene=new THREE.Scene();scene.background=new THREE.Color('#bdd4ce');scene.fog=new THREE.Fog('#bdd4ce',45,110);const camera=new THREE.PerspectiveCamera(38,innerWidth/innerHeight,.1,200);const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;document.querySelector('#scene').appendChild(renderer.domElement);scene.add(new THREE.HemisphereLight(0xffedcf,0x6a8075,2));const sun=new THREE.DirectionalLight(0xffedcc,2.2);sun.position.set(-18,35,20);sun.castShadow=true;sun.shadow.normalBias=.045;sun.shadow.camera.far=110;sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-35;sun.shadow.camera.right=35;sun.shadow.camera.top=35;sun.shadow.camera.bottom=-35;scene.add(sun);
const mat=c=>new THREE.MeshStandardMaterial({color:c,roughness:1});const colors={grass:mat('#9aa77a'),road:mat('#43494b'),stripe:mat('#e8d6aa'),trunk:mat('#765942'),leaf:mat('#738d69'),leaf2:mat('#8da278'),roof:mat('#765d51'),glass:mat('#759496'),wood:mat('#bd8d5e')};function box(w,h,d,m,x,y,z,parent=scene){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o}box(280,.2,280,colors.grass,0,-.15,0);box(10,.05,110,colors.road,0,0,0);box(110,.04,10,colors.road,0,.038,0);for(let i=-48;i<49;i+=6){if(Math.abs(i)<6)continue;box(.12,.02,2.5,colors.stripe,0,.05,i);box(2.5,.02,.12,colors.stripe,i,.06,0)}
const obstacles=[];function tree(x,z,s=1){box(.35,2*s,.35,colors.trunk,x,s,z);const crown=new THREE.Mesh(new THREE.IcosahedronGeometry(1.4*s,0),Math.random()>.5?colors.leaf:colors.leaf2);crown.position.set(x,2.7*s,z);crown.castShadow=true;scene.add(crown)}function building(x,z,w,d,h,color){obstacles.push({x,z,w,d});const wall=mat(color);box(w,h,d,wall,x,h/2,z);box(w+.35,.38,d+.35,colors.roof,x,h+.19,z);const front=z>0?z-d/2-.03:z+d/2+.03;for(let i=-1;i<=1;i++){box(w*.18,h*.25,.06,colors.glass,x+i*w*.27,h*.62,front)}box(w*.18,h*.38,.08,colors.wood,x,h*.19,front);box(w+.5,.13,1.2,colors.wood,x,h*.38,front+(z>0?-.4:.4))}building(13,-12,8,7,6,'#bf9377');building(25,-12,10,7,9,'#dfc5a0');building(-14,-12,9,7,5,'#d4b391');building(-26,-12,10,8,8,'#a99787');building(14,14,10,8,8,'#d4c4a9');building(28,14,12,9,12,'#aab8ad');building(-14,14,9,8,7,'#d2ad88');building(-28,14,11,9,5,'#c5906d');for(let i=-43;i<=43;i+=8){if(Math.abs(i)>7){tree(i,-22,.9);tree(i,24,1);tree(-39,i,.8);tree(39,i,.85)}}
dressTown(THREE, scene, obstacles);
const spawn = { x: 2, z: 3, speed: 0, angle: 0, steer: 0 };
const state = { ...spawn };
const models = Object.fromEntries(Object.keys(vehicles).map(type => {
  const model = buildVehicle(THREE,type);
  scene.add(model.root);
  return [type,model];
}));
let current;
selectVehicle = type => {
  current = type;
  for (const [name,model] of Object.entries(models)) model.root.visible = name === type;
};
selectVehicle(document.querySelector('[data-vehicle].active').dataset.vehicle);
resetCar = () => Object.assign(state,spawn);
const destination=destinations.find(p=>p.id===new URLSearchParams(location.search).get('visit'));
if(destination){state.x=destination.x;state.z=destination.z;state.angle=destination.z>0?Math.PI:0;setDriving(true);showGarage(false);}
const quality=document.querySelector('#quality');
quality.onchange=()=>{renderer.setPixelRatio(quality.checked?Math.min(devicePixelRatio,2):1);renderer.shadowMap.enabled=quality.checked;scene.traverse(obj=>{if(obj.material)obj.material.needsUpdate=true;});};
const sound=document.querySelector('#engine-sound');
let audioContext,oscillator,volume;
sound.onchange=async()=>{
  try {
    if(sound.checked && !audioContext){
      audioContext=new AudioContext();
      oscillator=audioContext.createOscillator();volume=audioContext.createGain();volume.gain.value=0;
      oscillator.type='triangle';oscillator.connect(volume);volume.connect(audioContext.destination);oscillator.start();
    }
    if(sound.checked)await audioContext.resume();
    else if(volume)volume.gain.value=0;
  }catch{sound.checked=false;}
};
const clock = new THREE.Clock();
const cameraTarget = new THREE.Vector3();
const look = new THREE.Vector3();
camera.position.set(25,22,30);
function animate() {
  const dt = Math.min(clock.getDelta(),.06);
  const active = driving && !document.querySelector('dialog[open]');
  const throttle = Number(Boolean(keys.w || keys.arrowup)) - Number(Boolean(keys.s || keys.arrowdown));
  const steer = Number(Boolean(keys.a || keys.arrowleft)) - Number(Boolean(keys.d || keys.arrowright));
  const previous = state.speed;
  if (active) stepDrive(state,{ throttle,steer },vehicles[current],obstacles,dt);
  else state.speed = 0;
  if (active && !panel.hidden) {
    if (!throttle) foldOnMotion = true;
    if (foldOnMotion && throttle && Math.abs(state.speed) > .15) {
      const moveFocus = panel.contains(document.activeElement);
      showGarage(false);
      if (moveFocus) garageTab.focus({preventScroll:true});
    }
  }
  guide(state,driving);
  if(volume){
    volume.gain.setTargetAtTime(sound.checked && active && !document.hidden ? .035 : 0,audioContext.currentTime,.06);
    oscillator.frequency.value=45+Math.abs(state.speed)*4;
  }
  const model = models[current];
  model.root.position.set(state.x,0,state.z);
  model.root.rotation.y = state.angle;
  const blend = 1-Math.exp(-8*dt);
  const pitch = THREE.MathUtils.clamp((state.speed-previous)/Math.max(dt,.001)*.003,-.045,.04);
  model.shell.rotation.x += (pitch-model.shell.rotation.x)*blend;
  model.shell.rotation.z += (state.steer*state.speed*.004-model.shell.rotation.z)*blend;
  for (const {pivot,wheel,front} of model.wheels) {
    if(front) pivot.rotation.y = state.steer*.43;
    wheel.rotation.x -= state.speed*dt/.38;
  }
  if (driving) {
    const backX = Math.sin(state.angle), backZ = Math.cos(state.angle);
    cameraTarget.set(state.x+backX*9+backZ*1.3,4.7,state.z+backZ*9-backX*1.3);
    // Lift the camera above roofs when the driver backs up beside a shop.
    for (const o of obstacles) if(Math.abs(cameraTarget.x-o.x)<o.w/2+1 && Math.abs(cameraTarget.z-o.z)<o.d/2+1) cameraTarget.y=15;
    look.set(state.x-backX*2,1.1,state.z-backZ*2);
  } else {
    cameraTarget.set(state.x+23,22,state.z+27);
    look.set(state.x,1,state.z);
  }
  camera.position.lerp(cameraTarget,1-Math.exp(-4*dt));
  camera.lookAt(look);
  renderer.render(scene,camera);
  requestAnimationFrame(animate);
}
animate();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)})}catch(error){console.error(error);setDriving(false);document.querySelector('#drive').hidden=true;document.querySelector('#load-error').hidden=false}}start();
