// 新ルール（気）の確認：固定の出し方のボットと CPU を戦わせ、勝率と奥義の回数を見る
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file://'+require('path').join(__dirname,'..','..','index.html'));
const res=await p.evaluate(()=>{
  render=()=>{};playRevealSounds=()=>{};settings.timer=0;
  const pickT=t=>{const P=G.p,ok=P.hand.filter(i=>!blockReason(P,i)&&def(i).type===t);return ok.length?[rnd(ok),null]:[null,P.hand[0]||null]};
  const policies={atk:()=>pickT('A'),def:()=>pickT('D'),trap:()=>pickT('T'),
    random:()=>{const P=G.p,ok=P.hand.filter(i=>!blockReason(P,i));const r=Math.random();if(r<.15&&P.hand.length)return [null,rnd(P.hand)];if(!ok.length)return [null,P.hand[0]||null];return [rnd(ok),null]}};
  const out={};
  for(const nr of [false,true]){settings.newRules=nr;
  for(const [name,pol] of Object.entries(policies)){
    let w=0,n=200,pu=0,cu=0,turns=0;
    for(let g=0;g<n;g++){
      const og=rnd(nr?NR_OUGI:Object.keys(OUGI));
      const pk={atk:'soku',def:'mamori',trap:'wana',random:rnd(['soku','mamori','hono','wana','bakuto','yumi','kin'])}[name],pr=PRESETS.find(x=>x.key===pk);for(const k in deck)delete deck[k];Object.assign(deck,pr.cards);startGame(pr.kata,og);clearTimers();
      for(let k=0;k<40&&!G.over;k++){clearTimers();
        if(ougiReady(G.p)&&!G.p.ougiUsed&&Math.random()<0.5){useOugi();pu++}
        const c0=G.c.ougiNow;cpuMaybeBefore();
        const [pl,bu]=pol();if(bu)commit(null,bu);else commit(pl);clearTimers();
        if(G.c.ougiNow&&!c0)cu++;
        if(!G.over)startTurn();clearTimers()}
      if(G.over&&G.over.winner==='p')w++;turns+=G.turn;
    }
    out[(nr?'新':'旧')+name]=`勝率${Math.round(w/n*100)}% 平均${(turns/n).toFixed(1)}手 奥義 自${(pu/n).toFixed(1)} 相${(cu/n).toFixed(1)}`;
  }}
  return out});
console.log(JSON.stringify(res,null,1));console.log('errors',errs.slice(0,5));await b.close()})();
