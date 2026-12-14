const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:1});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+__dirname+'/../index.html?debug');await p.waitForTimeout(800);
await p.screenshot({path:'s1.png'});
const r=await p.evaluate(async()=>{const P=window.POOL,out={};
 const mk=(n,x,y)=>P.newBall(n,x,y);
 // 1 stun full hit
 let bs=[mk(0,0,-0.3),mk(1,0,0)];P.strike(bs[0],Math.PI/2,0.6,0,-0.15);P.simulate(bs);out.stunFull={cueY:bs[0].y.toFixed(3),objY:bs[1].y.toFixed(3)};
 // 2 cut ~30deg stun: measure directions right after contact
 bs=[mk(0,0,-0.3),mk(1,Math.sin(Math.PI/6)*2*P.R*0.999,0)];P.strike(bs[0],Math.PI/2,0.5,0,-0.12);
 const ev=P.newEv();let c=0;for(let k=0;k<3000;k++){P.step(bs,ev);if(ev.first!=null){if(++c>3)break}}
 const a0=Math.atan2(bs[0].vy,bs[0].vx),a1=Math.atan2(bs[1].vy,bs[1].vx);out.cutSep=((a0-a1)*180/Math.PI).toFixed(1);out.objAngle=(90-a1*180/Math.PI).toFixed(2);
 // 3 rolling full hit follows
 bs=[mk(0,0,-1.0),mk(1,0,0)];P.strike(bs[0],Math.PI/2,0.3,0,0.2);P.simulate(bs);out.rollFollow={cueY:bs[0].y.toFixed(3),objY:bs[1].y.toFixed(3)};
 // 4 draw
 bs=[mk(0,0,-0.4),mk(1,0,0)];P.strike(bs[0],Math.PI/2,0.5,0,-0.5);P.simulate(bs);out.draw={cueY:bs[0].y.toFixed(3)};
 // 5 lag: center ball p to travel
 bs=[mk(0,0,-1.0)];P.strike(bs[0],Math.PI/2,0.45,0,0);const e5=P.simulate(bs);out.lag={y:bs[0].y.toFixed(2),v0:P.vOf(.45).toFixed(2)};
 // 6 break
 const G=P.Gm;const t0=performance.now();const bb=G.balls.map(x=>({...x}));P.strike(bb[0],Math.atan2(P.L/4-bb[0].y,-bb[0].x),1,0,0);const eb=P.simulate(bb);out.break={pots:eb.pot,ms:(performance.now()-t0).toFixed(0)};
 // 7 throw: slow 45deg cut, measure object ball angle vs geometric
 bs=[mk(0,0,-0.3),mk(1,Math.sin(Math.PI/4)*2*P.R,0)];P.strike(bs[0],Math.PI/2,0.15,0,-0.0);
 const e7=P.newEv();c=0;for(let k=0;k<20000;k++){P.step(bs,e7);if(e7.first!=null){if(++c>3)break}}
 out.throw45=(45-(90-Math.atan2(bs[1].vy,bs[1].vx)*180/Math.PI)).toFixed(2);
 return out});
console.log(JSON.stringify(r,null,1));console.log('errors',errs);await b.close()})();
