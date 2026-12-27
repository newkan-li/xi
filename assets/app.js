const single=[
 {q:'中国特色社会主义进入新时代，我国社会主要矛盾已经转化为人民日益增长的美好生活需要和（ ）的发展之间的矛盾。',o:['不平衡不充分','不充分不平衡','不协调不平衡','不充分不协调'],a:0,e:'新时代我国社会主要矛盾是人民日益增长的美好生活需要和不平衡不充分的发展之间的矛盾。'},
 {q:'（ ）把习近平新时代中国特色社会主义思想确立为党必须长期坚持的指导思想。',o:['党的十八大','党的十九大','党的二十大','十九届六中全会'],a:1,e:'党的十九大把习近平新时代中国特色社会主义思想确立为党必须长期坚持的指导思想。'},
 {q:'全面建设社会主义现代化国家的首要任务是（ ）。',o:['高速增长','高质量发展','共同富裕','科技自立自强'],a:1,e:'全面建设社会主义现代化国家的首要任务是高质量发展。'},
 {q:'中国特色社会主义法治道路的鲜明特点，就是坚持依法治国和（ ）相结合。',o:['以德治国','以法治国','以规治国','以纪治国'],a:0,e:'坚持依法治国和以德治国相结合。'},
 {q:'改革开放是决定当代中国命运的（ ）。',o:['根本保证','关键一招','重要基础','基本前提'],a:1,e:'改革开放是决定当代中国命运的关键一招。'},
 {q:'与西方现代化相比，中国式现代化的显著标志是（ ）。',o:['人口规模巨大','全体人民共同富裕','物质文明和精神文明相协调','人与自然和谐共生'],a:1,e:'全体人民共同富裕的现代化是中国式现代化的显著标志。'},
 {q:'2013年习近平首次向全世界提出人类命运共同体理念是在（ ）。',o:['北京','莫斯科国际关系学院','达沃斯论坛','联合国大会'],a:1,e:'2013年习近平在莫斯科国际关系学院首次向全世界提出人类命运共同体理念。'},
 {q:'中国特色社会主义法治之魂是（ ）。',o:['人民当家作主','中国共产党的领导','依法治国','以德治国'],a:1,e:'中国共产党的领导是中国特色社会主义法治之魂。'}
];
const multi=[
 {q:'习近平新时代中国特色社会主义思想是（ ）的重大成果。',o:['马克思主义基本原理同中国具体实际相结合','马克思主义基本原理同中华优秀传统文化相结合','照搬照抄外国发展模式','脱离中国实际的经验总结'],a:[0,1],e:'“两个结合”：马克思主义基本原理同中国具体实际相结合、同中华优秀传统文化相结合。'},
 {q:'中国特色社会主义进入新时代意味着（ ）。',o:['中华民族迎来了从站起来、富起来到强起来的伟大飞跃','科学社会主义在21世纪的中国焕发出强大生机活力','中国已经建成社会主义现代化强国','中国已经实现全体人民共同富裕'],a:[0,1],e:'新时代意味着中华民族迎来从站起来、富起来到强起来的伟大飞跃，科学社会主义在21世纪的中国焕发强大生机活力。'},
 {q:'“第一”系列包括（ ）。',o:['科技是第一生产力','人才是第一资源','创新是第一动力','资本是第一要素'],a:[0,1,2],e:'科技是第一生产力、人才是第一资源、创新是第一动力。'},
 {q:'全球治理观包括（ ）。',o:['共商','共建','共享','独占'],a:[0,1,2],e:'全球治理观是共商、共建、共享。'}
];
const fills=[
 {q:'党的十八大以来，坚持把马克思主义基本原理同中国具体实际相结合、同____相结合，创立了____。',a:['中华优秀传统文化','习近平新时代中国特色社会主义思想'],ans:'中华优秀传统文化；习近平新时代中国特色社会主义思想'},
 {q:'党的二十大提出的“____”，是习近平新时代中国特色社会主义思想的世界观、方法论和贯穿其中的立场观点方法的重要体现。',a:['六个必须坚持'],ans:'六个必须坚持'},
 {q:'新时代我国社会主要矛盾是人民日益增长的美好生活需要和____的发展之间的矛盾。',a:['不平衡不充分'],ans:'不平衡不充分'},
 {q:'全面建设社会主义现代化国家的首要任务是____。',a:['高质量发展'],ans:'高质量发展'},
 {q:'党的建设要把党的____摆在首位。',a:['政治建设'],ans:'政治建设'}
];
const shorts=[
 {q:'简述习近平新时代中国特色社会主义思想创立的时代背景。',a:'①世界百年未有之大变局加速演进；②中华民族伟大复兴进入关键时期；③中国式现代化全面推进拓展；④科学社会主义在21世纪的中国焕发出新的蓬勃生机；⑤中国共产党自我革命开辟新的境界。'},
 {q:'简述“十个明确”“十四个坚持”“六个必须坚持”的定位。',a:'“十个明确”是思想的主要内容，构成体系的四梁八柱；“十四个坚持”是新时代坚持和发展中国特色社会主义的基本方略；“六个必须坚持”是党的二十大提出的世界观、方法论和贯穿其中的立场观点方法的重要体现。'},
 {q:'中国式现代化和高质量发展的核心要点是什么？',a:'中国式现代化是全体人民共同富裕的现代化，共同富裕是显著标志；全面建设社会主义现代化国家的首要任务是高质量发展；坚持创新、协调、绿色、开放、共享的新发展理念；科技是第一生产力、人才是第一资源、创新是第一动力。'},
 {q:'全面深化改革和中国特色社会主义法治道路的要点是什么？',a:'改革开放是决定当代中国命运的关键一招，全面深化改革是解决中国现实问题的根本途径；全面深化改革总目标是完善和发展中国特色社会主义制度、推进国家治理体系和治理能力现代化；法治道路坚持依法治国和以德治国相结合，党的领导是法治之魂。'},
 {q:'全面从严治党和党的政治建设有哪些高频表述？',a:'坚持党要管党、全面从严治党，关键在严；把党的政治建设摆在首位；党的政治建设首要任务是保证全党服从中央，坚持党中央权威和集中统一领导。'},
 {q:'生态文明和外交方面的高频表述有哪些？',a:'三条控制线：生态保护红线、永久基本农田、城镇开发边界；全球治理观：共商、共建、共享；2013年习近平在莫斯科国际关系学院首次向世界提出人类命运共同体理念。'}
];
const KEY='xi_final_review_v1';
let state={};try{state=JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}}
const $=s=>document.querySelector(s);
function renderSingle(){
 $('#single').innerHTML='<h3>（一）单选题</h3>'+single.map((x,i)=>`<div class="q"><div class="stem"><span class="tag">单选</span>${i+1}. ${x.q}</div>${x.o.map((o,j)=>`<button class="opt" data-t="s${i}" data-i="${j}" onclick="pick('s${i}',${i},${j})">${'ABCD'[j]}. ${o}</button>`).join('')}<div class="explain" id="e_s${i}">${x.e}</div></div>`).join('');
}
function renderMulti(){
 $('#multi').innerHTML='<h3>（二）多选题</h3>'+multi.map((x,i)=>`<div class="q"><div class="stem"><span class="tag">多选</span>${i+1}. ${x.q}</div>${x.o.map((o,j)=>`<button class="opt" data-t="m${i}" data-i="${j}" onclick="pickMulti('m${i}',${i},${j})">${'ABCD'[j]}. ${o}</button>`).join('')}<div><button class="act" onclick="checkMulti('m${i}',${i})">提交本题</button></div><div class="explain" id="e_m${i}">${x.e}</div></div>`).join('');
}
function applyState(){
 single.forEach((x,i)=>{const v=state['s'+i];if(v==null)return;const btns=document.querySelectorAll(`[data-t="s${i}"]`);btns.forEach((b,j)=>{if(j===x.a)b.classList.add('right');if(j===v&&j!==x.a)b.classList.add('wrong');});document.getElementById('e_s'+i).classList.add('show');});
 multi.forEach((x,i)=>{const v=state['m'+i];if(!v)return;const btns=document.querySelectorAll(`[data-t="m${i}"]`);btns.forEach((b,j)=>{if(x.a.includes(j))b.classList.add('right');else if(v.includes(j))b.classList.add('wrong');});document.getElementById('e_m'+i).classList.add('show');});
 updateScore();
}
function pick(t,i,j){state[t]=j;save();const x=single[i];document.querySelectorAll(`[data-t="${t}"]`).forEach((b,k)=>{b.classList.remove('right','wrong');if(k===x.a)b.classList.add('right');if(k===j&&j!==x.a)b.classList.add('wrong');});document.getElementById('e_'+t).classList.add('show');updateScore();}
function pickMulti(t,i,j){const cur=new Set(state[t]||[]);if(cur.has(j))cur.delete(j);else cur.add(j);state[t]=[...cur].sort();save();document.querySelectorAll(`[data-t="${t}"]`).forEach((b,k)=>{b.classList.remove('right','wrong');b.classList.toggle('sel',cur.has(k));});}
function checkMulti(t,i){const x=multi[i],cur=state[t]||[];const ok=cur.length===x.a.length&&x.a.every(v=>cur.includes(v));document.querySelectorAll(`[data-t="${t}"]`).forEach((b,k)=>{b.classList.remove('right','wrong');if(x.a.includes(k))b.classList.add('right');else if(cur.includes(k))b.classList.add('wrong');});document.getElementById('e_'+t).classList.add('show');state[t+'_ok']=ok?1:0;save();updateScore();}
function updateScore(){let done=0,ok=0;single.forEach((x,i)=>{if(state['s'+i]==null)return;done++;if(state['s'+i]===x.a)ok++;});multi.forEach((x,i)=>{if(!state['m'+i]||!state['m'+i].length)return;done++;const cur=state['m'+i];if(cur.length===x.a.length&&x.a.every(v=>cur.includes(v)))ok++;});const total=single.length+multi.length;document.getElementById('score').textContent=`选择题已做 ${done}/${total}，答对 ${ok} 题`;document.getElementById('bar').style.width=(done/total*100)+'%';}
function renderFills(){
 $('#fills').innerHTML=fills.map((x,i)=>{
  let n=0;
  const q=x.q.replace(/____/g,()=>{n++;return `<input class="blank" id="f_${i}_${n}" placeholder="填空${n}">`;});
  return `<div class="q"><div class="stem"><span class="tag">填空</span>${i+1}. ${q}</div><div><button class="act" onclick="checkFill(${i})">提交本题</button> <button class="act ghost" onclick="document.getElementById('ef_${i}').classList.add('show')">查看答案</button></div><div class="explain" id="ef_${i}">参考答案：${x.ans}</div></div>`;
 }).join('');
}
function norm(t){return String(t||'').replace(/\s+/g,'').replace(/[；;，,。.]/g,'');}
function checkFill(i){const x=fills[i];const ok=x.a.every((ans,k)=>norm(document.getElementById(`f_${i}_${k+1}`).value).includes(norm(ans))||norm(ans).includes(norm(document.getElementById(`f_${i}_${k+1}`).value)));document.getElementById('ef_'+i).classList.add('show');document.getElementById('ef_'+i).innerHTML=(ok?'✅ 正确。':'❌ 再核对一下。')+'参考答案：'+x.ans;}
function renderShorts(){
 $('#shorts').innerHTML=shorts.map((x,i)=>`<div class="q"><div class="stem"><span class="tag">简答</span>${i+1}. ${x.q}</div><details><summary>查看参考答案 / 踩分点</summary><div>${x.a}</div></details><label class="mark"><input type="checkbox" id="sk_${i}" onchange="state['short${i}']=this.checked?1:0;save()"> 已背会 / 能复述</label></div>`).join('');
}
function resetQuiz(){if(!confirm('清空本页做题记录？'))return;state={};try{localStorage.removeItem(KEY)}catch(e){}renderSingle();renderMulti();renderFills();renderShorts();applyState();}
renderSingle();renderMulti();renderFills();renderShorts();applyState();
shorts.forEach((x,i)=>{const c=document.getElementById('sk_'+i);if(c)c.checked=!!state['short'+i];});
