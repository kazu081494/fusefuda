// 三合勝負：自動で並べて最後まで進める。エラーと流れを確認し、画面を撮る
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});
const errs=[];p.on('pageerror',e=>errs.push(String(e.stack||e)));
await p.goto('file://'+require('path').join(__dirname,'..','..','index.html'));
const res=await p.evaluate(()=>{
  const realRender=render;render=()=>{};settings.timer=0;settings.sangou=true;
  const out={games:[],w:{p:0,c:0,d:0}};
  const autoPlan=()=>{let guard=0;while(G.sgPlan.length<sgNeed()&&guard++<40){const P=G.p;const cand=P.hand.filter(x=>!G.sgPlan.some(q=>q.x===x));
      const burn=Math.random()<0.25;const ok=cand.filter(x=>!sgCanAdd(x,burn));const x=ok.length?rnd(ok):null;
      if(!x){const bok=cand.filter(x=>!sgCanAdd(x,true));if(bok.length)G.sgPlan.push({x:rnd(bok),burn:true});else break}
      else G.sgPlan.push({x,burn,ougi:!P.ougiUsed&&!G.sgPlan.some(q=>q.ougi)&&Math.random()<0.3})}};
  for(let g=0;g<60;g++){
    startGame(rnd(Object.keys(KATA)),rnd(Object.keys(OUGI)));clearTimers();
    const info={deck:G.p.deck.length+G.p.hand.length,steps:[]};
    for(let k=0;k<60&&!G.over;k++){clearTimers();
      if(G.phase==='arrange'){info.steps.push(`R${G.sgRound}${G.sgLock?'re'+G.sgLock:''}h${G.p.hand.length}`);autoPlan();if(G.sgPlan.length<sgNeed()){info.stuck=true;break}sgGo()}
      else if(G.phase==='result'){G.pick=[];startTurn()}
      else {info.odd=G.phase;break}
    }
    clearTimers();
    info.over=G.over&&G.over.reason;info.turn=G.turn;info.rows=G.sgRows.map(r=>r.length);
    const w=G.over&&G.over.winner;out.w[w||'d']++;
    if(g<4||info.stuck||info.odd)out.games.push(info);
  }
  render=realRender;return out});
console.log(JSON.stringify(res,null,0));
// 画面：並べる
await p.evaluate(()=>{settings.sangou=true;startGame('gou','issen');clearTimers();G.sgRoundAt=0;render()});
await p.evaluate(()=>{const P=G.p;const x=P.hand.find(x=>!sgCanAdd(x,false));G.sgPlan.push({x,burn:false,ougi:true});const y=P.hand.find(i=>i!==x);G.sgPlan.push({x:y,burn:true});render()});
await p.screenshot({path:require('os').tmpdir()+'/sg1.png'});
await p.evaluate(()=>{while(G.sgPlan.length<sgNeed()){const c=G.p.hand.filter(x=>!G.sgPlan.some(q=>q.x===x));const x=c.find(x=>!sgCanAdd(x,false));if(x)G.sgPlan.push({x,burn:false});else G.sgPlan.push({x:c[0],burn:true})}sgGo();clearTimers()});
await p.waitForTimeout(450);await p.screenshot({path:require('os').tmpdir()+'/sg2.png'});
await p.waitForTimeout(1200);await p.screenshot({path:require('os').tmpdir()+'/sg3.png'});
console.log('errs',errs.slice(0,5));await b.close()})();
