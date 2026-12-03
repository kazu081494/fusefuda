// 三合勝負：速攻（剛）で、相手の侍ごとに200戦
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file://'+require('path').join(__dirname,'..','..','index.html'));
const res=await p.evaluate(([mine,tune])=>{
  render=()=>{};playRevealSounds=()=>{};settings.timer=0;settings.sangou=true;settings.newRules=false;
  if(tune)eval(tune);
  const autoPlan=()=>{let guard=0;while(G.sgPlan.length<sgNeed()&&guard++<40){const P=G.p;const cand=P.hand.filter(x=>!G.sgPlan.some(q=>q.x===x));
      const burn=Math.random()<0.25;let ok=cand.filter(x=>!sgCanAdd(x,burn)),b2=burn;if(!ok.length){b2=!burn;ok=cand.filter(x=>!sgCanAdd(x,b2))}
      if(!ok.length)break;G.sgPlan.push({x:rnd(ok),burn:b2,ougi:!P.ougiUsed&&!G.sgPlan.some(q=>q.ougi)&&Math.random()<0.3})}};
  const pr=PRESETS.find(x=>x.key===mine);const out={};
  const byKata={};for(const ch of CHARS){(byKata[ch.kata]=byKata[ch.kata]||[]).push(ch)}
  for(const [k,chs] of Object.entries(byKata)){let w=0,n=200;
    for(let g=0;g<n;g++){for(const q in deck)delete deck[q];Object.assign(deck,pr.cards);
      startGame(pr.kata,'issen',{char:rnd(chs)});clearTimers();
      for(let t=0;t<60&&!G.over;t++){clearTimers();if(G.phase==='arrange'){autoPlan();sgGo()}else if(G.phase==='result'){G.pick=[];startTurn()}else break}
      clearTimers();if(G.over&&G.over.winner==='p')w++}
    out['対'+KATA[k].name]=Math.round(w/n*100)+'%'}
  return out},[process.argv[2]||'soku',process.argv[3]||'']);
console.log(JSON.stringify(res));console.log(errs.slice(0,3));await b.close()})();
