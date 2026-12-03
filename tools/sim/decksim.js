// 見本のデッキごとに、でたらめ・攻撃寄りの出し方で CPU と200戦。新旧ルール
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file://'+require('path').join(__dirname,'..','..','index.html'));
const keys=process.argv[2]?process.argv[2].split(','):null;
const res=await p.evaluate(keys=>{
  render=()=>{};playRevealSounds=()=>{};settings.timer=0;settings.sangou=false;
  const pol=()=>{const P=G.p,ok=P.hand.filter(i=>!blockReason(P,i));const r=Math.random();if(r<.2&&P.hand.length)return [null,rnd(P.hand)];if(!ok.length)return [null,P.hand[0]||null];return [rnd(ok),null]};
  const out={};
  for(const nr of [false,true]){settings.newRules=nr;
  for(const pr of PRESETS.filter(x=>!x.hidden&&(!keys||keys.includes(x.key)))){let w=0,n=200;
    for(let g=0;g<n;g++){for(const k in deck)delete deck[k];Object.assign(deck,pr.cards);
      startGame(pr.kata,rnd(nr?NR_OUGI:Object.keys(OUGI)));clearTimers();
      for(let k=0;k<40&&!G.over;k++){clearTimers();if(ougiReady(G.p)&&!G.p.ougiUsed&&Math.random()<0.4)useOugi();cpuMaybeBefore();const [pl,bu]=pol();if(bu)commit(null,bu);else commit(pl);clearTimers();if(!G.over)startTurn();clearTimers()}
      if(G.over&&G.over.winner==='p')w++}
    out[(nr?'新 ':'旧 ')+pr.name]=Math.round(w/n*100)+'%'}}
  return out},keys);
console.log(JSON.stringify(res));console.log(errs.slice(0,3));await b.close()})();
