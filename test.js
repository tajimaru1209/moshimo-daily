const a=require('assert');const src=require('fs').readFileSync(__dirname+'/index.html','utf8').match(/<script id="engine">([\s\S]*?)<\/script>/)[1];const box={exports:{}};new Function('module',src)(box);const M=box.exports.Moshimo;
const S={ずっと株:()=>0,ずっと現金:()=>2,
 新聞を読む:(y)=>y.tail&&!y.kind?(M.AFTER.high.includes(y.news)&&y.streak>=2?2:M.AFTER.grind.includes(y.news)?1:0):y.omen&&M.BAD.includes(y.omen)?2:0,
 完全に予知:(y)=>y.r>0?0:2};
const N=2000,res={},rk={};for(const k in S){res[k]=[];rk[k]=[]}
let badTrue=0,badAll=0,beat=0;
for(let d=1;d<=N;d++){
 const ys=M.future(d);a.deepStrictEqual(ys,M.future(d));a.equal(ys.length,15);
 let st=0;ys.forEach(y=>{y.streak=M.AFTER.high.includes(y.news)?++st:(st=0,0);});
 // high の2回目 = 上げ相場の3年目
 ys.forEach(y=>{if(y.omen&&M.BAD.includes(y.omen)){badAll++;if(y.r<0)badTrue++}});
 const c=M.crowd(ys,d);
 for(const k in S){const f=M.play(ys,ys.map(S[k]))[15];res[k].push(f);rk[k].push(M.rank(f,c));}
 if(res.新聞を読む.at(-1)>res.ずっと株.at(-1))beat++;
 a.equal(M.rank(res.完全に予知.at(-1),c),1);
 ys.forEach(y=>a(y.r>=-.6&&y.r<1&&y.news.length===2));
}
const med=x=>[...x].sort((p,q)=>p-q)[x.length/2|0];
for(const k in S)console.log(k,'中央値',Math.round(med(res[k])),'万円 / 順位の中央値',med(rk[k]));
console.log('悪い前触れの的中率',(badTrue/badAll).toFixed(2),'/ 新聞を読む人がずっと株に勝つ日',(beat/N).toFixed(2));
a(med(res.新聞を読む)>med(res.ずっと株));
// 日付の境目は日本時間の0時
a.equal(M.dayNo(Date.UTC(2026,11,19,15)),1);a.equal(M.dayNo(Date.UTC(2026,11,20,14,59)),1);a.equal(M.dayNo(Date.UTC(2026,11,20,15)),2);
a.deepEqual([M.mark(.1,0),M.mark(.1,2),M.mark(-.1,0),M.mark(-.1,2),M.mark(.1,1)],[0,2,2,0,1]);
console.log('ok');
