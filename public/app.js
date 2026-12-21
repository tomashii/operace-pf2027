const icons={"home": "<path d=\"m3 10 9-7 9 7v10H3z\"/><path d=\"M9 20v-7h6v7\"/>", "story": "<path d=\"M12 5v15M3 4c4-1 6 0 9 2 3-2 5-3 9-2v15c-4-1-6 0-9 2-3-2-5-3-9-2z\"/>", "fortune": "<circle cx=\"12\" cy=\"10\" r=\"7\"/><path d=\"M7 19h10l2 3H5zM8 10a4 4 0 0 1 4-4\"/>", "stars": "<path d=\"m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3z\"/>", "game": "<path d=\"m13 3-3 6 5 4 3 7M10 9l-5 5 4 3-4 4M15 13l5-2\"/><circle cx=\"16\" cy=\"4\" r=\"2\"/>", "play": "<path d=\"m9 5 10 7-10 7z\"/>", "pause": "<path d=\"M8 5v14M16 5v14\"/>", "stop": "<rect x=\"6\" y=\"6\" width=\"12\" height=\"12\" rx=\"1\"/>", "prev": "<path d=\"m15 5-7 7 7 7\"/>", "next": "<path d=\"m9 5 7 7-7 7\"/>"};
function icon(name){return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[name]||icons.stars}</svg>`}

const verses=[["V <strong>KARATu</strong> se před svátky zas tlačítka stěhují,", "kolegové místo dárků nové menu studují.", "„Kam se schovalo Uložit?“ Každý chvíli tápe,", "ani <strong>Majkl</strong> napoprvé novou změnu nechápe."], ["<strong>Iris</strong> hledá nápovědu, <strong>Katka</strong> zkouší zadání,", "<strong>Technik</strong> už si rovná brýle, pouští se do pátrání.", "Pak se ozve: „Tady dole! Schovali ho pod seznam!“", "Všichni kliknou, oddechnou si: „Příště už to najdu sám.“"], ["„Kde mám kartu k pojištění?“ Někdo hledá v přihrádce,", "„V <strong>eRku</strong> přece, v telefonu!“ zazní rada zakrátce.", "Kdyby cestou přišla škoda, pomoc máme po ruce,", "teď už vzhůru za rodinou, konečně jsou Vánoce."], ["Venku štípe <strong>Mráz</strong> a zebe, <strong>Černá</strong> noc už kryje kraj,", "doma čeká teplá deka, něco k snědku, horký čaj.", "Vrabec, který <strong>Hnízdil</strong> v budce, načepýřil peří,", "sypem zrní do krmítka, než si dáme večeři."], ["Na stole už čeká <strong>Kuba</strong>, každý by si kousek dal,", "vedle voní <strong>Beránek</strong> — kdo tu špatnou formu vzal?", "<strong>Kyselý</strong> je salát? Trochu. „Přidej ještě smetanu!“", "„Hlavně už nic neujídej, nebo nic nedostanu!“"], ["Jeden <strong>Fousek</strong> zpod ubrusu prozrazuje její skrýš,", "<strong>Ryba</strong> voní na podnose, <strong>Micka</strong> už je zase blíž.", "<strong>Hodná</strong> ruka v pravou chvíli podstrčí jí mističku,", "kapr zůstal pro rodinu, něco zbylo pro kočičku."], ["Malý <strong>Klouček</strong> ještě venku sněhuláka staví,", "mrkev místo nosu dát, ho ze všeho nejvíc baví.", "Jenže <strong>Kopačka</strong> mu sklouzne, už se válí v závěji,", "vstává celý od sněhu, ostatní se zasmějí."], ["<strong>Zelený</strong> strom v koutě září, ozdoby se třpytí,", "<strong>Slámová</strong> je hvězda, která na vrcholku svítí.", "Další dárek <strong>Přibyl</strong> pod něj, mašle se mu leskne,", "<strong>Dvouletá</strong> k němu běží, radostí si tleskne."], ["Z rádia už místo koled zase hraje <strong>Pop</strong>,", "někdo zpívá, někdo tančí, až se třese strop.", "Babička se směje z křesla: „Ztište aspoň maličko,", "nebo tím svým poskakováním shodíte nám jmelíčko!“"], ["<strong>Veselá</strong> je celá parta, nikdo nikam nespěchá,", "telefon dnes leží stranou, každý si ho rád nechá.", "<strong>Svoboda</strong> je nemít budík, nemuset hned ráno vstát,", "otočit se na druhý bok, ještě chvíli klidně spát."], ["<strong>Srdečná</strong> jsou všechna přání, co si dneska posíláme,", "největší je stejně radost, že tu jeden druhého máme.", "<strong>Pokorná</strong> je naše prosba: ať jsme zdraví celý rok,", "ať nás štěstí doprovází na každičký další krok."], ["V <strong>RESPECTu</strong> jsme celý rok klientům po boku,", "pomáháme s riziky na každém jejich kroku.", "Do nového roku přejme zdraví, štěstí, splněná přání,", "ať je víc těch hezkých chvil a míň škod k vyřizování."]];const titles=["KARAT stěhuje tlačítka", "Iris, Katka a Technik", "eRko na cestu domů", "Mráz, noc a Hnízdil", "Štědrovečerní večeře", "Micka a kapr", "Sněhulák a Kopačka", "Stromeček a dárky", "Vánoční diskotéka", "Veselá a Svoboda", "Srdečná přání", "PF 2027"];const chapters=["Poslední den v kanceláři", "Poslední den v kanceláři", "Poslední den v kanceláři", "Cesta domů a vánoční stůl", "Cesta domů a vánoční stůl", "Cesta domů a vánoční stůl", "Cesta domů a vánoční stůl", "Cesta domů a vánoční stůl", "Cesta domů a vánoční stůl", "Pohoda a přání", "Pohoda a přání", "Pohoda a přání"];
const $=id=>document.getElementById(id);let sceneIndex=0;let activeView='home';let voice=false;let stars=[];let gameRunning=false;let lastFrame=0;let score=0;let obstacleX=95;let jumpStart=0;let best=0;let gameId=0;
function toast(msg){const el=$('toast');el.textContent=msg;el.hidden=false;clearTimeout(window._toastTimer);window._toastTimer=setTimeout(()=>el.hidden=true,2800)}
function nav(view){document.body.classList.remove('constellation-printing');if(!['home','story','fortune','game'].includes(view))view='home';activeView=view;document.querySelectorAll('.view').forEach(x=>x.classList.toggle('active',x.id==='view-'+view));document.querySelectorAll('[data-nav]').forEach(x=>{if((x.classList.contains('nav-link')||x.classList.contains('dock-item'))){if(x.dataset.nav===view)x.setAttribute('aria-current','page');else x.removeAttribute('aria-current')}});try{history.replaceState(null,'','#'+view)}catch(e){}window.scrollTo({top:0,behavior:'instant'});if(view!=='story')stopVoice();if(view!=='game'&&run.state==='running')pauseGame();}
document.querySelectorAll('[data-nav]').forEach(el=>el.addEventListener('click',()=>nav(el.dataset.nav)));
let storyEpoch=0, storyWanted=false, storyLoadTimer=0;
const storyAudio=$('scene-audio');
function playerUI(){
 $('narrate').innerHTML=icon(voice?'pause':'play');$('narrate').setAttribute('aria-label',voice?'Pozastavit pohádku':'Přehrát pohádku');
 $('narrate').setAttribute('aria-pressed',String(voice));$('narrate').title=voice?'Pozastavit pohádku':'Přehrát pohádku';
 $('story-state').textContent=voice?'Přehrává se':storyAudio.currentTime>0?'Pozastaveno':'Připraveno';
}
function stopVoice(){storyEpoch++;storyWanted=false;clearTimeout(storyLoadTimer);storyAudio.pause();voice=false;playerUI()}
function renderStory(){
 stopVoice();storyAudio.removeAttribute('src');storyAudio.load();
 $('scene-title').textContent=titles[sceneIndex];$('scene-group').textContent=chapters[sceneIndex];$('scene-count').textContent=String(sceneIndex+1).padStart(2,'0')+' / 12';$('counter').textContent=(sceneIndex+1)+' z 12';$('chapter').textContent='Sloka '+(sceneIndex+1);
 $('verse').innerHTML=verses[sceneIndex].map(l=>'<span class="verse-line">'+l+'</span>').join('');$('prev').disabled=sceneIndex===0;$('next').disabled=sceneIndex===11;
 document.querySelectorAll('.thumb').forEach((b,i)=>b.setAttribute('aria-current',String(i===sceneIndex)));playerUI();
}
function nextStory(){if(!storyWanted)return;if(sceneIndex<verses.length-1){sceneIndex++;renderStory();playStory()}else{stopVoice();$('story-state').textContent='Konec pohádky. Krásné Vánoce!'}}
function missingAudio(epoch){if(epoch!==storyEpoch||!storyWanted)return;stopVoice();storyAudio.removeAttribute('src');storyAudio.load();$('story-state').textContent='Nahrávku se nepodařilo načíst. Zkus přehrání znovu.'}
async function playStory(){
 const epoch=++storyEpoch;storyWanted=true;voice=true;playerUI();
 if(!storyAudio.getAttribute('src'))storyAudio.src='assets/narace_'+String(sceneIndex+1).padStart(2,'0')+'.mp3';
 storyAudio.onended=nextStory;storyAudio.onerror=()=>missingAudio(epoch);
 clearTimeout(storyLoadTimer);storyLoadTimer=setTimeout(()=>missingAudio(epoch),15000);
 try{await storyAudio.play();if(epoch!==storyEpoch)return;clearTimeout(storyLoadTimer)}catch(e){if(epoch!==storyEpoch)return;if(e.name==='NotAllowedError'){stopVoice();$('story-state').textContent='Pro pokračování klepni na Přehrát.'}else if(e.name!=='AbortError')missingAudio(epoch)}
}
function changeStory(i){const resume=storyWanted;sceneIndex=Math.max(0,Math.min(11,i));renderStory();if(resume)playStory()}
$('prev').onclick=()=>changeStory(sceneIndex-1);$('next').onclick=()=>changeStory(sceneIndex+1);
$('narrate').onclick=()=>voice?stopVoice():playStory();$('story-stop').onclick=()=>{sceneIndex=0;renderStory()};
$('thumbs').innerHTML=titles.map((t,i)=>'<button class="thumb stanza-choice" aria-label="Sloka '+(i+1)+': '+t+'" data-scene="'+i+'"><span>'+String(i+1).padStart(2,'0')+'</span><span>'+t+'</span></button>').join('');
$('thumbs').onclick=e=>{const b=e.target.closest('[data-scene]');if(b)changeStory(Number(b.dataset.scene))};
$('scene-audio').addEventListener('waiting',()=>{if(storyWanted){clearTimeout(storyLoadTimer);const epoch=storyEpoch;storyLoadTimer=setTimeout(()=>missingAudio(epoch),15000)}});
$('scene-audio').addEventListener('playing',()=>clearTimeout(storyLoadTimer));
document.addEventListener('keydown',e=>{if(/INPUT|TEXTAREA|SELECT|BUTTON/.test(document.activeElement.tagName))return;if(activeView==='story'){if(e.key==='ArrowLeft')$('prev').click();if(e.key==='ArrowRight')$('next').click();if(e.code==='Space'){e.preventDefault();$('narrate').click()}}if(activeView==='game'&&(e.code==='Space'||e.code==='ArrowUp')){e.preventDefault();jump()}});

const fortuneData={work:['KARAT ti v roce 2027 konečně nechá tlačítko Uložit tam, kde ho čekáš.','Iris s Katkou ti ušetří tolik klikání, že si stihneš vychutnat kávu ještě teplou.','Nejlepší pracovní nápad přijde ve chvíli, kdy zrovna nebudeš mít otevřený e-mail.','Tvůj kalendář bude mít víc volných oken než vánočně vyzdobená kancelář.'],luck:['V roce 2027 se ti splní malé přání, které jsi zatím nikomu neprozradil/a.','Čeká tě tolik příjemných náhod, že začneš podezírat vesmír ze spolupráce.','Tvůj nejšťastnější den přijde úplně nenápadně, zato s pořádnou dávkou smíchu.','Najdeš něco důležitého — možná klíče, možná čas na sebe.'],christmas:['Cukroví letos záhadně zmizí. Hlavním podezřelým budeš ty.','Vánoční klid začne přesně ve chvíli, kdy vypneš pracovní notifikace.','Pod stromečkem najdeš víc radosti než mašlí.','Někdo ti dá ten nejhezčí dárek: svůj čas.'],fun:['Rok 2027 má pro tebe připravený plot twist. Naštěstí ten vtipný.','V důležité chvíli se objeví správný člověk a řekne: „Tady je to Uložit.“','Osud hlásí: aktualizace úspěšná, dobrá nálada nainstalována.','Vesmír ti posílá emoji 🎄 a vzkaz: „Neboj, to nejhezčí teprve přijde.“']};
let oracleHaptics=true;
function oracleFeedback(pattern=12){
 const orb=$('tell-fortune');orb.classList.remove('touch-feedback');void orb.offsetWidth;orb.classList.add('touch-feedback');
 if(oracleHaptics&&typeof navigator.vibrate==='function'){try{navigator.vibrate(pattern)}catch{}}
}
$('oracle-haptics').onclick=()=>{oracleHaptics=!oracleHaptics;$('oracle-haptics').setAttribute('aria-pressed',String(oracleHaptics));$('oracle-haptics').textContent='Haptická odezva · '+(oracleHaptics?'zapnutá':'vypnutá');if(oracleHaptics)oracleFeedback()};
if(typeof navigator.vibrate!=='function'){$('oracle-haptics').hidden=true;$('oracle-feedback-note').textContent='Koule reaguje světlem a pohybem. Vibrace tento prohlížeč nepodporuje.'}
else $('oracle-feedback-note').textContent='Jemné vibrace při dotyku a odhalení věštby. Podle nastavení telefonu.';
let fortuneTopic='work',fortuneLast=-1,fortuneBusy=false,fortuneHistory=[];
document.querySelectorAll('#oracle-topics [data-topic]').forEach(b=>b.addEventListener('click',()=>{fortuneTopic=b.dataset.topic;oracleFeedback(8);document.querySelectorAll('#oracle-topics [data-topic]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));}));
function castFortune(){if(fortuneBusy)return;fortuneBusy=true;oracleFeedback([12,45,18]);const orb=$('tell-fortune');orb.classList.remove('casting');void orb.offsetWidth;orb.classList.add('casting');$('fortune-result').textContent='Hvězdy přemýšlejí…';const sparks=$('oracle-sparks');sparks.replaceChildren();for(let i=0;i<18;i++){let p=document.createElement('i'),a=i*Math.PI*2/18;p.style.setProperty('--x',(Math.cos(a)*(125+i%3*22))+'px');p.style.setProperty('--y',(Math.sin(a)*(115+i%3*23))+'px');sparks.appendChild(p)}window.setTimeout(()=>{const arr=fortuneData[fortuneTopic];let next=Math.floor(Math.random()*arr.length);if(next===fortuneLast)next=(next+1)%arr.length;fortuneLast=next;const name=$('oracle-name').value.trim();const prediction=(name?name+', ':'')+arr[next];$('fortune-result').textContent=prediction;fortuneHistory.unshift(prediction);fortuneHistory=fortuneHistory.slice(0,3);$('fortune-history').replaceChildren(...fortuneHistory.map(v=>{let p=document.createElement('p');p.textContent='✧ '+v;return p}));orb.classList.remove('casting');oracleFeedback([16,40,24]);fortuneBusy=false},820)}
$('tell-fortune').addEventListener('click',()=>{if(orbGestureCast){orbGestureCast=false;return}castFortune()});$('fortune-again').addEventListener('click',castFortune);
let orbStart=null,orbHold=0,orbGestureCast=false;
const fortuneOrb=$('tell-fortune');
fortuneOrb.addEventListener('pointerdown',e=>{
 orbStart={x:e.clientX,y:e.clientY};orbGestureCast=false;oracleFeedback(8);fortuneOrb.classList.add('is-touching');
 clearTimeout(orbHold);orbHold=setTimeout(()=>{if(orbStart){orbGestureCast=true;castFortune()}},480);
});
fortuneOrb.addEventListener('pointermove',e=>{if(!orbStart)return;const dx=e.clientX-orbStart.x,dy=e.clientY-orbStart.y;fortuneOrb.style.setProperty('--touch-x',Math.max(-7,Math.min(7,dx/8))+'px');fortuneOrb.style.setProperty('--touch-y',Math.max(-7,Math.min(7,dy/8))+'px');if(Math.hypot(dx,dy)>28)clearTimeout(orbHold)});
function releaseOrb(e){clearTimeout(orbHold);if(e.type==='pointerup'&&orbStart&&!orbGestureCast&&Math.hypot(e.clientX-orbStart.x,e.clientY-orbStart.y)>32){orbGestureCast=true;castFortune()}orbStart=null;fortuneOrb.classList.remove('is-touching');fortuneOrb.style.setProperty('--touch-x','0px');fortuneOrb.style.setProperty('--touch-y','0px')}
fortuneOrb.addEventListener('pointerup',releaseOrb);fortuneOrb.addEventListener('pointercancel',releaseOrb);fortuneOrb.addEventListener('pointerleave',releaseOrb);
$('copy-fortune').onclick=async()=>{const t=$('fortune-result').textContent;if(!fortuneHistory.length){toast('Nejdřív požádej kouli o předpověď');return}try{await navigator.clipboard.writeText(t);toast('Předpověď zkopírována')}catch{const ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();toast('Předpověď připravena ke sdílení')}};
// Responsive canvas runner, fixed virtual world independent of screen size.
const board=$('game-board'),canvas=$('runner-canvas'),ctx=canvas.getContext('2d');const WORLD_W=960,WORLD_H=420;let run={state:'idle',distance:0,score:0,saved:0,best:0,last:0,vy:0,py:0,obstacles:[],buttons:[],spawn:0,bonusSpawn:0,flakes:[]};try{run.best=Number(localStorage.getItem('pf2027_karat_best')||0)||0}catch(e){}$('best').textContent=run.best;
for(let i=0;i<48;i++)run.flakes.push({x:(i*139)%960,y:(i*83)%420,r:1+i%3,speed:12+i%5*8});
function updateCanvasSize(){const rect=canvas.getBoundingClientRect();const dpr=Math.min(2,window.devicePixelRatio||1);canvas.width=Math.max(2,Math.round(rect.width*dpr));canvas.height=Math.max(2,Math.round(rect.height*dpr));ctx.setTransform(canvas.width/WORLD_W,0,0,canvas.height/WORLD_H,0,0);paintGame()}
const ro=new ResizeObserver(updateCanvasSize);ro.observe(canvas);
function roundRect(x,y,w,h,r,color){ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()}
function paintGame(){ctx.clearRect(0,0,960,420);let sky=ctx.createLinearGradient(0,0,0,420);sky.addColorStop(0,'#0a203b');sky.addColorStop(1,'#1b5278');ctx.fillStyle=sky;ctx.fillRect(0,0,960,420);ctx.fillStyle='#fff3c4';ctx.beginPath();ctx.arc(826,72,35,0,Math.PI*2);ctx.fill();// Distant skyline and main street share fixed, continuous ground planes.
for(let i=0;i<18;i++){const x=((i*90-run.distance*.08)%1620+1620)%1620-90,h=55+(i*37)%100;roundRect(x,326-h,78,h,2,'#102c48')}
for(let i=0;i<16;i++){const x=((i*100-run.distance*.24)%1600+1600)%1600-100,h=90+(i*31)%100;roundRect(x,354-h,90,h,3,i%2?'#234762':'#2c526e');roundRect(x-2,354-h,94,6,2,'#dfedf3');for(let wy=354-h+18;wy<340;wy+=26){for(let wx=x+13;wx<x+80;wx+=23){roundRect(wx,wy,10,13,1,'#efce8d')}}ctx.strokeStyle='#e9c46c';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,354-h+8);ctx.quadraticCurveTo(x+45,354-h+24,x+90,354-h+8);ctx.stroke()}
for(let i=0;i<6;i++){const x=((i*260-run.distance*.55)%1560+1560)%1560-90;roundRect(x,239,5,115,2,'#101f36');roundRect(x-10,230,25,21,4,'#f8df9e');ctx.fillStyle='#f8df9e18';ctx.beginPath();ctx.arc(x+2,241,35,0,Math.PI*2);ctx.fill()}
for(let f of run.flakes){let x=f.x-(run.distance*.04)%960;if(x<0)x+=960;ctx.fillStyle='#ffffff99';ctx.beginPath();ctx.arc(x,f.y,f.r,0,Math.PI*2);ctx.fill()}ctx.fillStyle='#e8f0f4';ctx.fillRect(0,354,960,66);ctx.fillStyle='#9bc1d2';ctx.fillRect(0,353,960,6);ctx.fillStyle='#294d68';ctx.fillRect(0,390,960,30);for(let i=0;i<20;i++){let x=i*60-run.distance%60;ctx.fillStyle='#a1bdd0';ctx.fillRect(x,379,26,3)}// protagonist
const x=190,feet=354-run.py;ctx.save();ctx.translate(x,feet);let bob=run.py>0?0:-Math.abs(Math.sin(run.distance*.04))*2;ctx.translate(0,bob);ctx.fillStyle='#172c4c';ctx.beginPath();const stride=run.py>0?0:Math.sin(run.distance*.05)*10;ctx.ellipse(-14+stride,-7,15,7,0,0,Math.PI*2);ctx.ellipse(15-stride,-7,15,7,0,0,Math.PI*2);ctx.fill();roundRect(-27,-69,55,60,15,'#326ca3');ctx.fillStyle='#d4e7ff';ctx.font='bold 18px sans-serif';ctx.textAlign='center';ctx.fillText('R',0,-33);ctx.fillStyle='#f5c99d';ctx.beginPath();ctx.arc(0,-88,26,0,Math.PI*2);ctx.fill();ctx.fillStyle='#142b42';ctx.fillRect(-25,-103,50,10);ctx.fillStyle='#bb3d52';ctx.beginPath();ctx.moveTo(-30,-105);ctx.quadraticCurveTo(-13,-158,16,-141);ctx.quadraticCurveTo(35,-133,25,-105);ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(-30,-109,57,9);ctx.beginPath();ctx.arc(21,-135,9,0,Math.PI*2);ctx.fill();ctx.restore();
for(const o of run.obstacles){let ox=o.x,y=354;roundRect(ox,y-78,78,70,10,'#273d5a');roundRect(ox+6,y-72,66,47,5,'#d3e9fc');roundRect(ox+12,y-66,54,35,5,'#1b5081');ctx.fillStyle='#e8f5ff';ctx.textAlign='center';ctx.font='bold 17px sans-serif';ctx.fillText('KARAT',ox+39,y-45);roundRect(ox+34,y-8,10,9,2,'#71839a');const stride=Math.sin(run.distance*.042+ox*.025)*12;ctx.strokeStyle='#e2b96a';ctx.lineWidth=6;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(ox+25,y-8);ctx.lineTo(ox+20+stride,y+2);ctx.moveTo(ox+55,y-8);ctx.lineTo(ox+58-stride,y+2);ctx.stroke();ctx.fillStyle='#fff';ctx.font='20px sans-serif';ctx.fillText('⌁',ox+39,y-81)}
for(const b of run.buttons){roundRect(b.x,b.y,103,48,11,'#2483dc');ctx.strokeStyle='#b6dcff';ctx.lineWidth=3;ctx.strokeRect(b.x+4,b.y+4,95,40);ctx.fillStyle='#fff';ctx.font='bold 21px sans-serif';ctx.textAlign='center';ctx.fillText('Uložit',b.x+52,b.y+31)}
}
function gameStatus(txt){$('game-status').textContent=txt}
function showOverlay(title,desc,button){$('game-overlay').hidden=false;$('game-overlay-title').textContent=title;$('game-overlay-desc').textContent=desc;$('start-game').textContent=button}
let runPreparing=false;
async function beginGame(){if(runPreparing)return;runPreparing=true;$('start-game').disabled=true;cancelAnimationFrame(gameId);run.state='preparing';try{await window.onRunStart?.('runner')}finally{runPreparing=false;$('start-game').disabled=false}if(activeView!=='game'){run.state='idle';return}run={...run,state:'running',distance:0,score:0,saved:0,last:0,vy:0,py:0,obstacles:[],buttons:[],spawn:.5,bonusSpawn:1.7};$('game-overlay').hidden=true;$('pause-game').disabled=false;$('pause-game').textContent='Pauza';$('score').textContent=0;$('saved').textContent=0;gameStatus('Přeskoč KARAT. Sbírej Uložit!');gameId=requestAnimationFrame(gameLoop)}
function jump(){if(run.state==='idle'||run.state==='over'){beginGame();return}if(run.state==='paused'){resumeGame();return}if(run.state==='running'&&run.py<=1){run.vy=690;gameStatus('Skok!')}}
function pauseGame(){if(run.state==='running'){cancelAnimationFrame(gameId);run.state='paused';$('pause-game').textContent='Pokračovat';gameStatus('Pauza');showOverlay('Pauza','Hra počká, až budeš připravený.','Začít znovu')}else if(run.state==='paused')resumeGame()}
function resumeGame(){if(run.state!=='paused')return;run.state='running';run.last=0;$('game-overlay').hidden=true;$('pause-game').textContent='Pauza';gameStatus('Přeskoč KARAT. Sbírej Uložit!');gameId=requestAnimationFrame(gameLoop)}
function finishGame(){run.score=Math.floor(run.distance/30)+run.saved*25;$('score').textContent=run.score;window.onRunEnd?.('runner',run.score,{distance:run.distance,saved:run.saved});run.state='over';$('pause-game').disabled=true;showOverlay('KARAT tě doběhl!','Skóre: '+run.score+' · Uloženo: '+run.saved,'↻ Hrát znovu');gameStatus('Konec hry — zkus to ještě jednou.');if(run.score>run.best){run.best=run.score;$('best').textContent=run.best;try{localStorage.setItem('pf2027_karat_best',String(run.best))}catch(e){}}}
function gameLoop(now){if(run.state!=='running')return;if(!run.last)run.last=now;const dt=Math.min(.04,(now-run.last)/1000);run.last=now;const speed=Math.min(580,250+run.distance*.015);run.distance+=speed*dt;run.vy-=1800*dt;run.py=Math.max(0,run.py+run.vy*dt);if(!run.py)run.vy=0;run.spawn-=dt;if(run.spawn<=0){run.obstacles.push({x:1020});run.spawn=1.5+Math.random()*.75-Math.min(.4,run.distance/12000)}run.bonusSpawn-=dt;if(run.bonusSpawn<=0){run.buttons.push({x:1040,y:185+Math.random()*25});run.bonusSpawn=1.8+Math.random()*1.3}for(let o of run.obstacles)o.x-=speed*dt;for(let b of run.buttons)b.x-=speed*dt;run.obstacles=run.obstacles.filter(o=>o.x>-110);run.buttons=run.buttons.filter(b=>b.x>-120);const playerBox={x:166,y:354-run.py-110,w:49,h:105};for(const o of run.obstacles){if(playerBox.x+playerBox.w-10>o.x+9&&playerBox.x+12<o.x+68&&playerBox.y+playerBox.h-12>354-78&&playerBox.y+14<354-5){paintGame();finishGame();return}}for(let i=run.buttons.length-1;i>=0;i--){let b=run.buttons[i];if(playerBox.x+playerBox.w>b.x&&playerBox.x<b.x+103&&playerBox.y+playerBox.h>b.y&&playerBox.y<b.y+48){run.buttons.splice(i,1);run.saved++;run.score+=25;gameStatus('Uloženo! +25 ✦')}}run.score=Math.floor(run.distance/30)+run.saved*25;$('score').textContent=run.score;$('saved').textContent=run.saved;paintGame();gameId=requestAnimationFrame(gameLoop)}
$('start-game').onclick=beginGame;$('jump-game').onclick=jump;$('pause-game').onclick=pauseGame;board.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;e.preventDefault();jump()});document.addEventListener('visibilitychange',()=>{if(document.hidden&&run.state==='running')pauseGame()});
renderStory();nav(location.hash.slice(1)||'home');window.addEventListener('hashchange',()=>nav(location.hash.slice(1)||'home'));

const snowToggle=document.getElementById('snow-toggle');snowToggle.addEventListener('click',()=>{const paused=document.body.classList.toggle('no-snow');snowToggle.setAttribute('aria-pressed',String(!paused));snowToggle.querySelector('span').textContent=paused?'Nesněží':'Sněží'});
(function(){
  const audio=document.getElementById('scene-audio');
  const volume=document.getElementById('volume');
  if(audio&&volume){audio.volume=Number(volume.value||0.85); volume.addEventListener('input',()=>audio.volume=Number(volume.value||0.85));}

})();

/* Interaktivní vánoční stromek — lokální aktivita bez dalších závislostí */
(function(){
 const stage=document.getElementById('xmas-experience');if(!stage)return;
 const lights=[...stage.querySelectorAll('[data-xmas-light]')],message=document.getElementById('xmas-message'),count=document.getElementById('xmas-count');
 const wishes=['Ať máš v novém roce víc radosti než otevřených e-mailů.','Přejeme ti Vánoce bez jediného urgentního úkolu.','Ať je rok 2027 plný příjemných překvapení!'];
 let active=new Set(),opened=new Set();
 function update(){count.textContent=active.size+' / 5 světýlek';stage.classList.toggle('celebrate',active.size===lights.length);if(active.size===lights.length && !opened.size){message.textContent='✨ Stromeček září! Teď otevři jeden ze tří dárků.';}}
 lights.forEach((button,i)=>button.addEventListener('click',()=>{if(active.has(i)){active.delete(i);button.setAttribute('aria-pressed','false')}else{active.add(i);button.setAttribute('aria-pressed','true');message.textContent='Rozsvíceno! Ještě '+(lights.length-active.size)+' světýlek.';}update()}));
 document.getElementById('xmas-lights')?.addEventListener('click',()=>{lights.forEach((b,i)=>{active.add(i);b.setAttribute('aria-pressed','true')});update()});
 stage.querySelectorAll('[data-xmas-gift]').forEach((button,i)=>button.addEventListener('click',()=>{if(active.size<lights.length){message.textContent='Nejdřív rozsvíť všech pět ozdob. 🎄';return;}opened.add(i);button.style.filter='brightness(1.35)';message.textContent='🎁 '+wishes[i];}));
 document.getElementById('xmas-reset')?.addEventListener('click',()=>{active.clear();opened.clear();lights.forEach(b=>b.setAttribute('aria-pressed','false'));stage.querySelectorAll('[data-xmas-gift]').forEach(b=>b.style.filter='');message.textContent='Rozsviť všech pět ozdob. Potom otevři dárek! 🎁';update();});
 update();
})();

// Uniform icons and navigation labels.
document.querySelectorAll('.dock-item').forEach(b=>{b.querySelector('span').innerHTML=icon(b.dataset.nav)});
for(const [id,name] of [['prev','prev'],['next','next'],['story-stop','stop']])$(id).innerHTML=icon(name);
document.querySelectorAll('.activity-card').forEach(b=>{b.querySelector('.activity-symbol').innerHTML=icon(b.dataset.nav)});
// Shared leaderboard: only a confirmed API response is reported as saved.
const onlinePanel=document.querySelector('.leaderboard-panel');
let runnerSession=null,finishedResult=null,recentScoreId=null;
const boardNote=message=>onlinePanel.querySelector('.leaderboard-note').textContent=message;
const saveButton=onlinePanel.querySelector('button');
onlinePanel.querySelector('h2').textContent='TOP 10 · Vánoční běh';
onlinePanel.querySelector('.mini-copy').textContent='Nejlepší výsledek každé přezdívky. Při shodě rozhoduje dřívější zápis.';
onlinePanel.querySelector('input').setAttribute('aria-label','Přezdívka hráče');
saveButton.disabled=true;saveButton.onclick=saveOnlineResult;
async function scoreApi(path,options={}){
 let response;try{response=await fetch('/api/'+path,{...options,credentials:'same-origin',headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(12000)})}catch{throw Error('Připojení k žebříčku není dostupné. Zkus to za chvíli.')}
 let data;try{data=await response.json()}catch{throw Error('Serverové API není nasazené. Nahraj celý nový balíček, včetně složky api.')}
 if(!response.ok)throw Error(data.error||'Výsledek teď nelze uložit.');return data;
}
async function refreshOnlineBoard(showStatus=true){
 try{
  const data=await scoreApi('leaderboard');if(!Array.isArray(data.rows))throw Error('Neplatná odpověď žebříčku.');
  const tbody=onlinePanel.querySelector('tbody');tbody.replaceChildren();
  if(!data.rows.length){const cell=tbody.insertRow().insertCell();cell.colSpan=4;cell.textContent='Zatím žádný výsledek. Buď první!'}
  data.rows.forEach((r,i)=>{const tr=tbody.insertRow();if(r.id===recentScoreId)tr.classList.add('my-result');[i+1,r.nickname,r.score,new Date(r.created_at).toLocaleDateString('cs-CZ')].forEach(value=>tr.insertCell().textContent=value)});
  if(showStatus)boardNote('Společný žebříček · výsledky uložené v databázi Supabase');return true;
 }catch(e){if(showStatus)boardNote(e.message);return false}
}
window.onRunStart=async()=>{
 runnerSession=null;finishedResult=null;saveButton.disabled=true;boardNote('Připravuji herní pokus…');
 try{runnerSession=await scoreApi('session',{method:'POST',body:'{}'});boardNote('Po dohrání můžeš výsledek uložit do společného žebříčku.')}
 catch(e){boardNote(e.message+' Hrát můžeš, tento pokus se ale neuloží.');}
};
window.onRunEnd=(game,score,metadata)=>{
 if(game!=='runner')return;
 if(!runnerSession){saveButton.disabled=true;return}
 finishedResult={score,metadata,token:runnerSession.token};saveButton.disabled=false;boardNote('Hotovo: '+score+' bodů. Vyplň přezdívku a klikni na Uložit skóre.');
};
async function saveOnlineResult(){
 const result=finishedResult;if(!result)return;
 const nickname=onlinePanel.querySelector('input').value.trim();
 if(!/^[\p{L}\p{N} ._-]{2,32}$/u.test(nickname)){boardNote('Přezdívka musí mít 2–32 písmen, číslic, mezer, teček nebo pomlček.');onlinePanel.querySelector('input').focus();return}
 saveButton.disabled=true;boardNote('Ukládám výsledek…');
 try{const data=await scoreApi('score',{method:'POST',body:JSON.stringify({...result,nickname})});recentScoreId=data.id;if(finishedResult===result)finishedResult=null;const refreshed=await refreshOnlineBoard(false);boardNote(refreshed?'Výsledek byl uložen do databáze.':'Výsledek byl uložen. Žebříček se teď nepodařilo obnovit; načti stránku znovu.')}
 catch(e){boardNote(e.message);if(finishedResult===result)saveButton.disabled=false}
}
refreshOnlineBoard();


const narrationCues={"1": [0.0, 3.12, 6.65, 10.12], "2": [0.0, 3.88, 7.99, 11.67], "3": [0.0, 4.16, 8.29, 11.625], "4": [0.0, 4.68, 8.95, 12.815], "5": [0.0, 3.63, 7.27, 11.365], "6": [0.0, 3.65, 7.6, 11.015], "7": [0.0, 3.06, 6.89, 10.565], "8": [0.0, 3.73, 7.42, 11.166], "9": [0.0, 3.22, 7.12, 11.32], "10": [0.0, 3.84, 7.76, 11.76], "11": [0.0, 4.02, 8.18, 12.29], "12": [0.0, 3.15, 6.34, 10.94]};
function highlightReading(){const cues=narrationCues[String(sceneIndex+1)];let current=0;for(let i=0;i<cues.length;i++)if(storyAudio.currentTime>=cues[i])current=i;document.querySelectorAll('#verse .verse-line').forEach((el,i)=>el.classList.toggle('is-reading',voice&&i===current))}
storyAudio.addEventListener('timeupdate',highlightReading);storyAudio.addEventListener('pause',()=>{document.querySelectorAll('#verse .verse-line').forEach(el=>el.classList.remove('is-reading'))});

