{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),at=h=>'@'+esc(h),clean=s=>s.trim().replace(/^@/,'').toLowerCase();
const ME='rowan_demo',FULL=5,LIMIT=7,d=s=>s.split(' ').map(x=>x+'_demo');
const fresh=()=>({q:'wren_demo',see:null,
 bad:['EM2V7K'],joined:{},
 // the record belongs to the person: every circle they've been in, when, and how it ended. Past ones clear after a year
 log:{kindly_demo:[['Garden gang','GG5T2L','Aug 2026','Sep 2026','out'],['Night owls','NW8D4F','Sep 2026','Oct 2026','out'],['Easy Money Club','EM2V7K','Oct 2026','Nov 2026','lost',3],['Trivia team','TV3H9B','Nov 2026','Nov 2026','out']],
  bright_demo:[['Easy Money Club','EM2V7K','Oct 2026','Nov 2026','lost',3]],source_demo:[['Easy Money Club','EM2V7K','Oct 2026','Nov 2026','lost',3]],
  iris_demo:[['Easy Money Club','EM2V7K','Sep 2026','Oct 2026','out']],piper_demo:[['Night owls','NW8D4F','Jan 2026','May 2026','out']],wren_demo:[['Trail crew','TC6J3N','Feb 2025','Mar 2026','left']]},ci:{block:{by:'hazel_demo',in:['hazel_demo']}},cur:'hike',sel:null,err:'',idle:d('luna tobin'),
 c:{hike:{id:'HK7M2Q',on:'Mar 2025',was:['Cosmic Pebbles'],lost:[],b:'week',n:'Sunday hikers',m:d('ida wren rowan odette silas'),hid:d('silas')},
  block:{id:'NB4T9W',on:'Aug 2025',was:[],lost:[d('rowan hazel finn luna'),d('rowan hazel finn luna')],b:'met',n:'Neighbors',m:d('rowan hazel finn luna'),hid:[]},
  clay:{id:'PC8R3J',on:'Jun 2024',was:[],lost:[],b:'years',n:'Pottery class',m:d('wren theo iris gus pearl'),hid:[]},
  book:{id:'BC2X6F',on:'Jan 2025',was:['Mellow Foxes'],lost:[],b:'video',n:'Book club',m:d('wren lana mabel cooper marlow'),hid:[]},
  choir:{id:'CH5V8D',on:'Oct 2025',was:[],lost:[],b:'chat',n:'Choir',m:d('odette willow jasper nell'),hid:[]},
  work:{id:'WK9G4P',on:'Feb 2025',was:[],lost:[],b:'met',n:'Old coworkers',m:d('quinn tobin june'),hid:[]},
  truth:{id:'TT3N7Y',on:'Dec 2026',was:['Crypto Winners','Quick Cash Crew'],lost:[],b:'met',n:'Truth tellers',m:d('kindly open bright truthy source'),hid:[]},
  safe:{id:'SH6L5K',on:'Dec 2026',was:[],lost:[],b:'met',n:'Safe helpers',m:d('helper daily open hands goodie'),hid:[]},
  fans:{id:'CF4N8C',on:'Nov 2026',was:[],lost:[],b:'posts',n:'Clear skies crew',m:d('clearskies poppy felix dottie rafa'),hid:[]}},
 // circle, trusts circle, yes votes, voters, 1 while it has to be voted on again
 t:[['hike','clay',4,5,1],['book','work',4,5],['truth','safe',5,5],['safe','truth',5,5]],
 v:[{c:'hike',k:'keep',to:'clay',y:3,why:'@pearl_demo joined'},{c:'choir',k:'remove',h:'jasper_demo',y:1},{c:'hike',k:'join',h:'piper_demo',y:4},{c:'hike',k:'trust',to:'work',y:3}]});
let S=fresh();

/* the requirement is private to the circle. Everyone else sees only the bond it maps to. Strong and good each include online options, so a bond never reveals that people have met */
const BAR={week:{b:3,t:'hang out most weeks',y:'Yes, we hang out most weeks'},call:{b:3,t:'talk live on video most weeks',y:'Yes, we talk live most weeks'},years:{b:3,t:'have been close for years',y:"Yes, we've been close for years"},met:{b:2,t:'have met in person',y:"Yes, we've met in person"},video:{b:2,t:'have talked on live video',y:"Yes, we've talked on live video"},phone:{b:1,t:'have talked on the phone',y:"Yes, we've talked on the phone"},chat:{b:1,t:'message each other regularly',y:'Yes, we message regularly'},posts:{b:1,t:'know each other on Threads',y:'Yes, I know them on Threads'}},BK=Object.keys(BAR),BOND=['','light','good','strong'],bond=i=>BAR[S.c[i].b].b;
// every circle starts with a made-up name
const G1='Sleepy Brave Wobbly Sunny Curious Jolly Cosmic Fuzzy Lucky Quirky Mellow Sparkly Dizzy Cheerful Snazzy Gentle'.split(' '),G2='Otters Pickles Comets Teapots Llamas Muffins Pandas Kites Walruses Noodles Badgers Pebbles Penguins Waffles Foxes Turnips'.split(' ');
const gen=()=>{let n;do n=G1[Math.random()*16|0]+' '+G2[Math.random()*16|0];while(Object.values(S.c).some(c=>c.n===n));return n};
// the ID is made once, never changes and is never reused. The name can change by vote, but old names stay on record
const newId=()=>{let x;do x=Array.from({length:6},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.random()*32|0]).join('');while((S.used||[]).includes(x)||Object.values(S.c).some(c=>c.id===x));return x};
// dates are stored but never shown. People see rough ages: 0 is under three months, 1 is under a year, 2 is longer
const ago=x=>{const a=new Date('1 '+x),b=new Date();return(b.getFullYear()-a.getFullYear())*12+b.getMonth()-a.getMonth()},age=x=>ago(x)<3?0:ago(x)<12?1:2;
const record=i=>{const c=S.c[i];return `ID ${c.id}. ${['New circle','Less than a year old','Over a year old'][age(c.on)]}.${c.was.length?` Used to be called ${esc(c.was.join(', then '))}.`:''}`};
/* rules */
// one circle leaving is ordinary. Two or more goes on record for the people in it
const MARK=2,month=()=>new Date().toLocaleDateString('en-US',{month:'short',year:'numeric'}),num=(n,w)=>`${n} ${w}${n===1?'':'s'}`;
const lostLine=c=>c.lost.length?` ${num(c.lost.length,'circle')} voted to stop trusting it.`:'';
// if the circle that voted someone out later loses trust itself, the removal stops counting against them
const badC=x=>S.bad.includes(x.id)||Object.values(S.c).some(c=>c.id===x.id&&c.lost.length>=MARK);
const when=x=>new Date('1 '+x),joined=(i,h)=>S.joined[i+h]||S.c[i].on,done=(h,i,how,n)=>(S.log[h]??=[]).push([S.c[i].n,S.c[i].id,joined(i,h),month(),how,n]);

// only the past year counts
const year=h=>(S.log[h]||[]).filter(x=>ago(x[3])<12),li=(k,t)=>`<li class="${k}"><span>${t}</span></li>`;
// the public sees how long someone has been in circles and any pattern. A circle deciding on them (inside) also sees each past circle and why it ended
const person=(h,inside)=>{const y=year(h),now=ids().filter(i=>S.c[i].m.includes(h)),bad=x=>badC({id:x[1]}),out=y.filter(x=>x[4]==='out'&&!bad(x)),wrong=y.filter(x=>x[4]==='out'&&bad(x)),lost=y.filter(x=>x[4]==='lost');
 const first=[...(S.log[h]||[]).map(x=>x[2]),...now.map(i=>joined(i,h))].sort((a,b)=>when(a)-when(b))[0];if(!first||(!inside&&!now.length&&out.length<2&&!wrong.length&&!lost.length))return'';
 const l=[li(age(first)?'on':'',['First joined a circle recently','First joined a circle within the past year','First joined a circle over a year ago'][age(first)])];
 if(inside)[...y].reverse().forEach(x=>l.push(li(x[4]==='lost'||(x[4]==='out'&&!bad(x))?'bad':'',`<b>${esc(x[0])}:</b> `+(x[4]==='lost'?`lost the trust of ${num(x[5],'circle')}`:x[4]==='left'?'no longer in it':bad(x)?"voted out, but the circle later lost trust. Doesn't count against them":'voted out'))));
 else{if(out.length>1)l.push(li('bad',`<b>Voted out of ${num(out.length,'circle')}</b>`));if(lost.length)l.push(li('bad',`<b>Was in ${lost.length===1?'a circle':num(lost.length,'circle')} that lost trust</b>`));if(wrong.length)l.push(li('',`Voted out of ${wrong.length===1?'a circle':num(wrong.length,'circle')} that later lost trust. Doesn't count against them`))}
 return `<div class="${inside?'':'card '}hist"><h3>${inside?'Their past year':at(h)}</h3><ul>${l.join('')}</ul>${inside?'<p class="s" style="margin-top:8px">Only your circle sees this much.</p>':''}</div>`};
const idle=i=>(S.c[i]?.m||[]).filter(h=>S.idle.includes(h)),voters=v=>S.c[v.c].m.filter(h=>!S.idle.includes(h)&&!((v.k==='remove'||v.k==='idle')&&h===v.h));
const need=v=>{const n=voters(v).length,y=v.k==='join'||v.k==='gone'?n:v.k==='trust'||v.k==='keep'?Math.ceil(n*2/3):Math.floor(n/2)+1;return S.c[v.c].m.length>2?Math.max(2,y):y};
// a flag stays until more than half vote to remove, or three quarters vote to clear it
const clearNeed=v=>{const n=Math.ceil(voters(v).length*3/4);return S.c[v.c].m.length>2?Math.max(2,n):n};
const open=i=>S.v.filter(v=>v.c===i&&v.k==='remove');
// three quarters have to be active. Missing a check-in makes someone inactive
const enough=n=>Math.ceil(n*3/4),low=i=>S.c[i].m.length-idle(i).length<enough(S.c[i].m.length);
// 3 solid, 2 small or quiet, 1 shaky, 0 paused
const trust=i=>{const o=open(i),q=idle(i).length,n=S.c[i].m.length;return o.length>1||o[0]?.y>1||(q&&n-q<2)?0:o.length||q*2>=n?1:low(i)||n<FULL?2:3};
const label=i=>S.c[i].m.length<3?'Just starting':['Links paused','Shaky',low(i)?'Quiet':'Small','Active'][trust(i)];
// circles with more than half the same people (of the smaller one) can't vote to trust each other
const same=(i,j)=>{const x=S.c[i].m,y=S.c[j].m;return x.filter(h=>y.includes(h)).length*2>Math.min(x.length,y.length)};
const big=i=>S.c[i].m.length>2,ids=()=>Object.keys(S.c).filter(big),inC=h=>Object.values(S.c).filter(c=>c.m.includes(h)).length;

/* faces: drawn from the handle, so each one is always the same */
const hash=s=>{let x=7;for(const c of s)x=(x*31+c.charCodeAt(0))>>>0;return x},COL=['#ff7a5c','#3ecfb2','#8f7bff','#ff8fc0','#4db4ff','#b7dc4a','#ff9f2e','#e86bdb'],I='stroke="#1c1a14" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"';
const TOP=[c=>`<path d="M-9-24q1-12 9-9q8-5 9 9z" fill="#1c1a14" ${I}/>`,()=>`<path d="M-21-15q3-21 21-21t21 21z" fill="#fff" ${I}/><path d="M14-15h17" fill="none" ${I}/>`,()=>`<path d="M0-26L-13-35v15zM0-26L13-35v15z" fill="#ff4f6d" ${I}/><circle cy="-27" r="4" fill="#fff" ${I}/>`,c=>`<circle cx="-18" cy="-21" r="9" fill="${c}" ${I}/><circle cx="18" cy="-21" r="9" fill="${c}" ${I}/>`,()=>`<path d="M0-26v-9" fill="none" ${I}/><circle cy="-38" r="5" fill="#ffd43b" ${I}/>`,()=>`<path d="M-22-13q-3-12 8-12q2-11 14-8q12-3 14 8q11 0 8 12q-10-8-22-8t-22 8z" fill="#7a4a21" ${I}/>`,()=>`<path d="M-17-20l-3-14l12 6zM17-20l3-14l-12 6z" fill="#fff" ${I}/>`,()=>`<path d="M-15-20q15-26 30 0z" fill="#2347e8" ${I}/><circle cy="-36" r="4.5" fill="#fff" ${I}/>`];
const face=(h,o={})=>{if(o.hid)return `<circle r="25" fill="#fff" ${I} stroke-dasharray="5 6"/><text y="9" text-anchor="middle" font-size="26" font-weight="800">?</text>`;
 if(o.plus)return `<circle r="25" fill="#fff" ${I} stroke-dasharray="5 6"/><path d="M-9 0h18M0-9v18" fill="none" ${I} stroke-width="4"/>`;
 const x=hash(h),c=COL[x%8],g=(x>>>6)%4===0&&!o.zz,m=(x>>>9)%3;
 return `${TOP[(x>>>3)%8](c)}<circle r="25" fill="${o.zz?'#d6d1c2':c}" ${I}/>`+(o.zz?`<path d="M-13-1q4 4 8 0M5-1q4 4 8 0M-4 11h8" fill="none" ${I}/><text x="17" y="-20" font-size="20" font-weight="800">z</text><text x="29" y="-32" font-size="15" font-weight="800">z</text>`:
 `<circle cx="-9" cy="-3" r="3.4" fill="#1c1a14"/><circle cx="9" cy="-3" r="3.4" fill="#1c1a14"/>${g?`<circle cx="-9" cy="-3" r="7.5" fill="none" ${I}/><circle cx="9" cy="-3" r="7.5" fill="none" ${I}/><path d="M-1.5-3h3" ${I}/>`:''}`+
 (o.sad?`<path d="M-7 13q7-8 14 0" fill="none" ${I}/>`:m===0?`<path d="M-9 6q9 12 18 0z" fill="#fff" ${I}/>`:m===1?`<path d="M-8 7q8 9 16 0" fill="none" ${I}/>`:`<path d="M-6 8q7 5 13-2" fill="none" ${I}/>`))+
 (o.ok?`<circle cx="17" cy="16" r="11" fill="#34c26b" ${I}/><path d="M12 16l4 4l7-8" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`:'')+(o.flag?`<path d="M17 24v-24l15 6l-15 7" fill="#ff4f6d" ${I}/>`:'')};
const mini=(h,o)=>`<svg viewBox="-34 -44 68 72" aria-hidden="true">${face(h,o)}</svg>`;

/* rings */
const TINT=['#dff1ff','#ffe2ec','#e4f8d8','#ebe3ff','#ffe9cf','#d8f7f0'],R=112,tint=i=>TINT[Object.keys(S.c).indexOf(i)%6];
const lines=n=>{const o=[''];for(const w of n.split(' ')){if((o.at(-1)+' '+w).trim().length>12&&o.at(-1))o.push('');o[o.length-1]=(o.at(-1)+' '+w).trim()}return o.map(x=>x.length>14?x.slice(0,13)+'…':x).slice(0,3)};
const disc=(i,x,y,o={})=>{const t=o.off?0:trust(i),l=lines(S.c[i].n),st=o.off?'Not linked':label(i);return `<g transform="translate(${x} ${y})"><g class="${t<2&&!o.off?'wob':''}"><circle r="${o.r||R}" fill="${o.off?'#ece7d8':tint(i)}" stroke="${t?'#1c1a14':'#8d8778'}" stroke-width="${t===3?5:3}" ${t<2?'stroke-dasharray="10 11" stroke-linecap="round"':''}/></g><g transform="translate(0 ${o.dy||0})"><text text-anchor="middle" font-size="19" font-weight="800">${l.map((s,k)=>`<tspan x="0" y="${k*21-l.length*10-(o.off?0:5)}">${esc(s)}</tspan>`).join('')}</text><g transform="translate(0 ${l.length*11+(o.off?8:21)})"><rect x="-${st.length*4+12}" y="-14" width="${st.length*8+24}" height="24" rx="12" fill="#fff" stroke="#1c1a14" stroke-width="2"/><text y="3" text-anchor="middle" font-size="14" font-weight="700" style="fill:#1c1a14">${st}</text></g>${o.off?'':`<g transform="translate(0 ${l.length*11-9})">${[0,1,2].map(k=>`<path transform="translate(${-42+k*15} 0)" d="M0 5C-9-1-5-8 0-4C5-8 9-1 0 5z" fill="${k<bond(i)?'#ff4f6d':'#fff'}" stroke="#1c1a14" stroke-width="1.6"/>`).join('')}<text x="4" y="4" font-size="14" font-weight="700">${BOND[bond(i)]}</text></g>`}</g></g>`};
const dot=(h,x,y,k,o={})=>`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" ${o.act?`data-p="${esc(o.act)}" role="button" tabindex="0" aria-label="${esc(o.aria||'@'+h)}"`:''}><g class="pop" style="animation-delay:${k*45}ms"><g class="f">${o.ring?`<circle r="33" fill="${o.ring}" stroke="#1c1a14" stroke-width="2.5"/>`:''}${face(h,o)}</g></g><g text-anchor="middle" paint-order="stroke" stroke="#fff" stroke-width="5" stroke-linejoin="round"><text y="${o.ring?50:43}" font-size="14" font-weight="${o.ring?800:500}">${o.hid?'hidden':o.plus?'add':at(h)}</text>${o.note?`<text y="66" font-size="13" font-weight="700">${o.note}</text>`:''}</g></g>`;
const rad=x=>x*Math.PI/180;

// the person sits in the middle and every circle they're in passes through them
function bloom(list,h){const n=list.length,wide=$('scene').clientWidth>=700,r=n>2?R+22:R,stack=n>2&&!wide;
 const dir=n===1?[90]:n===2?(wide?[180,0]:[-90,90]):[-90,30,150],C=list.map((_,k)=>stack?[0,k*(2*R+120)]:[r*Math.cos(rad(dir[k])),r*Math.sin(rad(dir[k]))]);
 let D='',F='',k=0;const xs=[],ys=[],put=(x,y,s)=>{xs.push(x);ys.push(y);F+=s};
 const me=(x,y)=>put(x,y,dot(h,x,y,k++,{ring:'#7fa0ff',note:n>1&&!stack?`in all ${n}`.replace('all 2','both'):''}));
 list.forEach((i,c)=>{const [cx,cy]=C[c],g=stack?-90:dir[c]+180,rr=stack?R:r,m=S.c[i].m.filter(x=>x!==h),q=m.length,gap=Math.min(360/(q+(h?1:0)),n>2&&!stack&&q>1?180/(q-1):360);
  D+=disc(i,cx,cy,{r:rr,dy:stack||n===1||(n===2&&!wide&&c===1)?20:0});if(stack)me(cx,cy-R);
  m.forEach((x,j)=>{const t=rad(h?g+180+(j-(q-1)/2)*gap:-90+360*j/q),px=cx+rr*Math.cos(t),py=cy+rr*Math.sin(t),hd=S.c[i].hid.includes(x);put(px,py,dot(x,px,py,k++,hd?{hid:1}:{act:x,aria:`See @${x}`}))})});
 if(h&&!stack)me(0,0);
 const x0=Math.min(...xs)-58,x1=Math.max(...xs)+58,y0=Math.min(...ys)-48,y1=Math.max(...ys)+74;
 return `<svg viewBox="${x0} ${y0} ${x1-x0} ${y1-y0}" style="max-width:${x1-x0}px">${D}${F}</svg>`}
const tries=[['wren_demo','3 circles'],['odette_demo','One is shaky'],['quinn_demo','Trusted by others'],['kindly_demo','All strangers'],['iris_demo','Wrongly voted out']];
// an invented story that shows the pattern. None of these are real accounts
const STORY=[['captain_demo','The mentor everyone loves','@captain_demo gives kind advice, and lots of people look up to him.','He has plenty of fans, but nobody here says they know him. That doesn\'t make him fake. It just means his popularity is all you have to go on.'],
 ['clearskies_demo','The hero who exposes him','@clearskies_demo says people sent her private messages that make the captain look bad. She can\'t show them, but she\'s thanked for speaking up, and now everyone trusts her.','A couple of fans have talked to her on the phone. The rest only know her posts, and nobody has ever seen her face. So the most they can honestly claim is a light bond, in a circle that\'s brand new. Being brave in public isn\'t the same as being known.'],
 ['marigold_demo','The emergency','@marigold_demo raises money for her dog\'s surgery, then disappears. @clearskies_demo promises to find out what happened.','Nobody here knows her either. That was worth seeing before anyone sent money.'],
 ['wren_demo','Someone people really know','@wren_demo never exposed anyone or went viral.','She\'s in three circles that are over a year old, with people who\'ve met her or talked on live video. You might even know one of them. This site can\'t tell you who runs an account, or whether two accounts are the same person. It can show you when nobody knows them.']];
const story=()=>{const n=S.story,x=STORY[n];$('try').hidden=!!x;$('story').innerHTML=x?`<div class="card"><p class="s">Made-up story, ${n+1} of ${STORY.length}</p><h3>${x[1]}</h3><p>${x[2]}</p><p style="margin-top:8px"><strong>What a lookup shows:</strong> ${x[3]}</p><div class="row">${n+1<STORY.length?`<button class="p" data-story="${n+1}">Next</button>`:'<button class="p" data-story="0">Start over</button>'}${n?`<button data-story="${n-1}">Back</button>`:''}<button data-story="end">Close</button></div></div>`:'<button class="p" data-story="0">See how a scam plays out</button>'};
const health=i=>open(i).length?`${esc(S.c[i].n)} is working out a concern about a member.`:low(i)?`${idle(i).length} of ${S.c[i].m.length} people in ${esc(S.c[i].n)} ${idle(i).length>1?"haven't":"hasn't"} been active lately.`:'';
function look(){story();const h=S.q,c=S.see,list=c?[c]:ids().filter(i=>S.c[i].m.includes(h));$('fb').innerHTML=mini(h);
 $('try').innerHTML=tries.map(([x,t])=>`<button data-t="${x}" aria-pressed="${!c&&x===h}">${mini(x)}${t}</button>`).join('');
 const note=list.map(health).filter(Boolean).join(' ');
 $('say').innerHTML=c?`<h2>${esc(S.c[c].n)}</h2><p>Know anyone here? Tap a face to see their circles.</p>${note?`<p>${note}</p>`:''}<button data-t="${esc(h)}">Back to ${at(h)}</button>`
  :list.length?`<h2>${at(h)} is in ${list.length} circle${list.length>1?'s':''}. Know anyone?</h2><p>Tap a face to see their circles too.</p>${note?`<p>${note}</p>`:''}`
  :`<h2>${at(h)} isn't in any circles</h2><p>That's common and doesn't mean they're fake. It just means this site can't tell you who knows them.</p>`;
 $('scene').innerHTML=list.length?bloom(list,c?null:h):'';
 $('by').innerHTML=(c?'':person(h))+list.map(i=>{const old=S.c[i].m.filter(x=>year(x).some(y=>y[4]==='lost')).length;const by=S.t.filter(t=>t[1]===i&&ids().includes(t[0])&&S.c[t[0]].m.length>=FULL&&trust(t[0])&&!same(t[0],i));return `<div class="card"><h3>${esc(S.c[i].n)}</h3><p class="s">${record(i)}${lostLine(S.c[i])}</p>${old>1?`<p style="margin-top:8px"><strong>${old} of the ${S.c[i].m.length} people here were in a circle that lost trust.</strong></p>`:''}${!by.length?'':`<p style="margin-top:10px"><strong>${by.length} circle${by.length>1?'s':''} trust${by.length>1?'':'s'} it</strong></p><div class="sat">${by.map(t=>`<button data-see="${t[0]}">${tiny(t[0])}${esc(S.c[t[0]].n)}<small>${t[4]?'voting on it again':`${t[2]} of ${t[3]} voted yes`}</small></button>`).join('')}</div>`}</div>`}).join('')}

/* my circles */
const tiny=i=>{const m=S.c[i].m;return `<svg viewBox="-50 -50 100 100" aria-hidden="true"><circle r="33" fill="${tint(i)}" stroke="#1c1a14" stroke-width="3" ${trust(i)<2?'stroke-dasharray="6 7"':''}/>${m.map((h,k)=>{const q=rad(360*k/m.length-90);return `<circle cx="${33*Math.cos(q)}" cy="${33*Math.sin(q)}" r="11" fill="${S.idle.includes(h)?'#d6d1c2':COL[hash(h)%8]}" stroke="#1c1a14" stroke-width="2.5"/>`}).join('')}</svg>`};
const ASK={join:v=>`Let ${at(v.h)} in?`,remove:v=>`Remove ${at(v.h)}?`,idle:v=>`Remove ${at(v.h)} for being inactive?`,trust:v=>`Trust ${esc(S.c[v.to].n)}?`,keep:v=>`Still trust ${esc(S.c[v.to].n)}?`,drop:v=>`Stop trusting ${esc(S.c[v.to].n)}?`,name:v=>`Rename the circle to "${esc(v.to)}"?`,gone:v=>`Delete ${esc(S.c[v.c].n)} for good?`},RULE={join:'Every active member has to say yes.',remove:'It takes more than half of the others.',idle:'It takes more than half. They can be invited back.',trust:'It takes two thirds.',drop:'It takes more than half. Anyone can see that a circle stopped trusting them.',name:'Everyone votes. It takes more than half.',gone:''};
const rule=v=>v.k==='keep'?`${esc(v.why)}, so your circle has 7 days to vote again. Without two thirds, the link ends.`:v.k==='join'?`Say yes only if it's true: people here ${BAR[S.c[v.c].b].t}. Every active member has to agree.`:v.k==='trust'?`It has a ${BOND[bond(v.to)]} bond. It takes two thirds.`:v.k==='gone'?`Every active member has to agree.${S.c[v.c].lost.length>=MARK?` This won't clear its record. ${num(S.c[v.c].lost.length,'circle')} stopped trusting it, and that stays with the people who were in it for a year.`:' Its ID is never used again.'}`:RULE[v.k];
const seats=(n,y,who)=>`<div class="seat" role="img" aria-label="${y} of ${n} votes">${Array.from({length:n},(_,x)=>x<y?mini(who[x]||ME):`<svg viewBox="-34 -44 68 72"><circle r="25" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="5 6"/></svg>`).join('')}</div>`;
const flagCard=(v,k)=>{const vs=voters(v),all=[ME,...vs.filter(h=>h!==ME)],u=v.u||0,left=vs.length-v.y-u;
 return `<div class="card"><h3>${at(v.h)} is flagged</h3><p class="s">Your circle stays ${trust(v.c)?'shaky':'paused'} until you settle it. They don't get a vote.</p>
 <h3 style="margin-top:14px">Remove them</h3><p class="s">More than half: ${need(v)} of ${vs.length}. It goes on their record.</p>${seats(need(v),v.y,all)}
 <h3 style="margin-top:14px">Clear the flag</h3><p class="s">Three quarters: ${clearNeed(v)} of ${vs.length}</p>${seats(clearNeed(v),u,[...all].reverse())}
 ${left?'':'<p style="margin-top:10px"><strong>Everyone has voted and neither side has enough. Someone has to change their mind.</strong></p>'}
 <div class="row"><button class="p" data-rem="${k}">Pretend ${left?'one more votes':'someone switches to'} remove</button><button data-clr="${k}">Pretend ${left?'one more votes':'someone switches to'} clear</button></div></div>`};
const checkCard=i=>{const q=S.ci[i],m=S.c[i].m,n=enough(m.length),got=q.in.filter(h=>m.includes(h)).length,me=q.in.includes(ME);
 return `<div class="card"><h3>${q.by===ME?'You':at(q.by)} asked everyone to check in</h3><p class="s">${got>=n?`That's enough to stay active. ${m.length-got?'The rest have until the week is up.':''}`:`${n} of ${m.length} have to check in within a week, or the circle goes quiet.`}</p>
 <div class="seat" role="img" aria-label="${got} of ${m.length} checked in">${m.map(h=>q.in.includes(h)?mini(h,{ok:1}):mini(h,{zz:1})).join('')}</div>
 <div class="row">${me?'<button class="p" data-in="next">Pretend someone checks in</button>':'<button class="p" data-in="me">I\'m here!</button>'}<button data-in="end">Pretend the week is up</button></div></div>`};
function mine(){const my=Object.keys(S.c).filter(i=>S.c[i].m.includes(ME)),i=S.cur,c=S.c[i]||{m:[]},m=c.m,s=S.sel,fl=open(i).map(v=>v.h),act=m.length-idle(i).length;
 $('tabs').innerHTML=my.map(j=>`<button data-cir="${j}" aria-pressed="${j===i&&s!=='new'}">${tiny(j)}${esc(S.c[j].n)}<small>${BOND[bond(j)]} bond</small></button>`).join('')+(my.length<3?`<button data-sel="new" aria-pressed="${s==='new'}"><span class="big">+</span>New circle</button>`:'');
 const er=S.err?`<p style="margin-top:8px"><strong>${esc(S.err)}</strong></p>`:'';$('ring').hidden=s==='new';
 if(s==='new'){$('side').innerHTML=`<form class="card" data-f="new"><h3>You'll start as the ${esc(S.gen)}</h3><p class="s">Once there are 3 of you, you can vote on a new name.</p><div class="row"><button type="button" data-gen="1">Try another</button></div><h3 style="margin-top:18px">What does it take to be in it?</h3><p class="s">This has to be true between everyone in the circle. Only your circle sees it. Other people just see how strong the bond is. <strong>It can never be changed.</strong></p><div class="bars">${BK.map(k=>`<label><input type="radio" name="bar" value="${k}"${k==='met'?' checked':''}><span>We ${BAR[k].t}<small>${BOND[BAR[k].b]} bond</small></span></label>`).join('')}</div><div class="row"><button class="p">Start the circle</button></div>${er}</form>`;return}
 const seats=[...m,...(m.length<LIMIT?['+']:[])],C=R+64;
 $('ring').innerHTML=`<svg viewBox="0 0 ${2*C} ${2*C+16}" style="max-width:460px;margin:auto;width:100%">${disc(i,C,C)}${seats.map((h,k)=>{const q=rad(360*k/seats.length-90),x=C+R*Math.cos(q),y=C+R*Math.sin(q);return h==='+'?dot('',x,y,k,{plus:1,act:'+',aria:'Add someone'}):dot(h,x,y,k,{act:h,ok:S.ci[i]?.in.includes(h),zz:S.idle.includes(h),flag:fl.includes(h),sad:fl.includes(h),ring:h===s?'#7fa0ff':h===ME?'#fff':'',note:h===ME?'you':''})}).join('')}</svg>`;
 const tr=S.t.filter(t=>t[0]===i).map(t=>t[1]);let o='';
 if(s==='+')o=`<form class="card" data-f="add"><h3>Who do you want to add?</h3><p class="s">In this circle, people <strong>${BAR[c.b].t}</strong>. That has to be true for them and everyone here.</p><div class="row"><input id="nh" aria-label="Their handle" placeholder="@friend" autocapitalize="off" autocomplete="off" spellcheck="false"><button class="p">Ask the circle</button></div>${er}</form>`;
 else if(s==='name')o=`<form class="card" data-f="name"><h3>Pick a new name</h3><p class="s">Anyone can see it, so skip places, schools and workplaces. Everyone votes, and the old name stays on record.</p><div class="row"><input id="nh" aria-label="New circle name" placeholder="New name" maxlength="28"><button class="p">Start the vote</button></div>${er}</form>`;
 else if(s==='trust'){const opts=ids().filter(j=>j!==i&&!tr.includes(j)&&!S.v.some(v=>v.c===i&&v.k==='trust'&&v.to===j));o=`<div class="card"><h3>Which circle do you trust?</h3>${trust(i)<3?`<p class="s">Your circle needs ${FULL} or more people, three quarters of them active, and no flags first.</p>`:`<div class="sat">${opts.map(j=>`<button data-ask="trust" data-v="${j}">${tiny(j)}${esc(S.c[j].n)}<small>${BOND[bond(j)]} bond</small></button>`).join('')}</div>`}${er}</div>`}
 else if(s&&m.includes(s)){const z=S.idle.includes(s);o=`<div class="card"><div class="who">${mini(s,{zz:z,sad:fl.includes(s)})}<div><h3>${at(s)}</h3><p class="s">${s===ME?"That's you.":z?"Hasn't checked in or been active lately.":fl.includes(s)?'Flagged. The circle needs to settle it.':c.hid.includes(s)?'Hidden from people outside this circle.':'Active.'}</p></div></div>${s===ME||fl.includes(s)?'':`<div class="row">${z?`${S.v.some(v=>v.k==='idle'&&v.h===s)?'':`<button data-ask="idle" data-v="${esc(s)}">Vote to remove</button>`}<button data-wake="${esc(s)}">Pretend they come back</button>`:`<button data-ask="remove" data-v="${esc(s)}">Flag them</button>`}</div>${z?'':'<p class="s" style="margin-top:8px">Your circle turns shaky and stays that way until you vote to remove them or clear the flag.</p>'}`}</div>`}
 else o=`<div class="card"><h3>${m.length<3?`Add ${3-m.length} more to get going`:m.length<FULL?`${FULL-m.length} more to become active`:({3:'Your circle is active',2:'Someone has gone quiet',1:'Your circle is shaky',0:'Your links are paused'})[trust(i)]}</h3><p class="s">${trust(i)<2?'Finish the vote below to fix it.':'Tap a face to see more, or the + to add someone.'}</p></div>`;
 if(s!=='new'&&S.ci[i])o+=checkCard(i);
 let cfg='';if(!s&&!S.ci[i]&&m.length>2)cfg+=`<div class="card"><h3>Is everyone still here?</h3><p class="s">Anyone can ask the circle to check in. It takes three quarters to stay active.</p><div class="row"><button data-in="ask">Ask for a check-in</button></div></div>`;
 if(!s)cfg+=`<div class="card"><h3>We ${BAR[c.b].t}</h3><p class="s">That's your circle's requirement, and only the ${m.length} of you see it. Everyone else sees a ${BOND[bond(i)]} bond. It can't be changed. For a different one, delete this circle and start a new one.</p></div><div class="card"><h3>${esc(c.n)}</h3><p class="s">${record(i)}${lostLine(c)} Anyone can see this.</p>${m.length<3?'<p class="s">That name was made up for you. You can vote on a new one once there are 3 of you.</p>':'<div class="row"><button data-sel="name">Change the name</button></div>'}<div class="row"><button data-ask="gone" data-v="x">Delete the circle</button></div></div>`;
 o+=S.v.map((v,k)=>{if(v.c!==i||s==='new')return'';if(v.k==='remove')return flagCard(v,k);const n=need(v),vs=voters(v),yes=v.mine?[ME,...vs.filter(h=>h!==ME)]:vs.filter(h=>h!==ME);return `<div class="card"><h3>${ASK[v.k](v)}</h3><p class="s">${rule(v)}</p>${v.k==='join'?person(v.h,1):''}<div class="seat" role="img" aria-label="${v.y} of ${n} yes votes">${Array.from({length:n},(_,x)=>x<v.y?mini(yes[x]||ME):`<svg viewBox="-34 -44 68 72"><circle r="25" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="5 6"/></svg>`).join('')}</div><div class="row"><button class="p" data-yes="${k}">${v.mine||(v.k==='keep'&&v.y+1<n)?'Pretend one more says yes':v.k==='keep'?'Yes, still trust them':v.k==='join'?BAR[S.c[v.c].b].y:'Yes'}</button><button data-no="${k}">${v.k==='keep'?'Pretend the 7 days are up':v.mine?'Cancel':'No'}</button></div></div>`}).join('');
 if(s!=='new')o+=`<div><h3>Circles you trust</h3><div class="sat">${tr.map(j=>`<button data-ask="drop" data-v="${j}" title="Vote to stop trusting">${tiny(j)}${esc(S.c[j].n)}<small>${S.t.find(t=>t[0]===i&&t[1]===j)[4]?'needs a vote':BOND[bond(j)]+' bond'}</small></button>`).join('')}<button data-sel="trust"><span class="big">+</span>Trust a circle</button></div>${tr.length?`<p class="s" style="margin-top:8px">${m.length<FULL?`Paused until you have ${FULL} people.`:'Tap one to vote on ending it.'}</p>`:''}</div>`;
 $('side').innerHTML=o+cfg}

const render=()=>{look();mine()},views=['check','circles'];
const route=()=>{const t=views.includes(location.hash.slice(1))?location.hash.slice(1):'check';views.forEach(v=>$('v-'+v).hidden=v!==t);document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+t?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));render()};
const set=(h,n)=>{S.story=n;S.q=h;S.see=null;$('qb').value='@'+h;look()};
// when who is in a circle changes, every circle that trusts it has to vote again
const changed=(i,why)=>S.t.filter(t=>t[1]===i).forEach(t=>{t[4]=1;S.v=S.v.filter(v=>!(v.k==='keep'&&v.c===t[0]&&v.to===i));S.v.unshift({c:t[0],k:'keep',to:i,y:0,why})});
const pass=k=>{const v=S.v.splice(k,1)[0],c=S.c[v.c];if(v.k==='join'){c.m.push(v.h);S.joined[v.c+v.h]=month();changed(v.c,`@${v.h} joined`)}else if(v.k==='remove'||v.k==='idle'){done(v.h,v.c,v.k==='remove'?'out':'left');c.m=c.m.filter(h=>h!==v.h);changed(v.c,`@${v.h} left`)}else if(v.k==='keep'){const t=S.t.find(t=>t[0]===v.c&&t[1]===v.to);if(t){t[2]=v.y;t[3]=c.m.length;t[4]=0}}else if(v.k==='gone'){(S.used??=[]).push(c.id);const lost=c.lost.length>=MARK,were=lost?[...new Set(c.lost.flat())]:[];if(lost)S.bad.push(c.id);
 // everyone in it when the trust went carries that, even if they left before it was deleted
 were.filter(h=>!c.m.includes(h)).forEach(h=>{const x=(S.log[h]||[]).findLast(x=>x[1]===c.id);if(x&&x[4]==='left'){x[4]='lost';x[5]=c.lost.length}});
 c.m.forEach(h=>done(h,v.c,were.includes(h)?'lost':'left',c.lost.length));delete S.c[v.c];delete S.ci[v.c];S.t=S.t.filter(t=>t[0]!==v.c&&t[1]!==v.c);S.v=S.v.filter(x=>x.c!==v.c&&x.to!==v.c);S.cur=Object.keys(S.c).find(j=>S.c[j].m.includes(ME));S.sel=S.cur?null:'new';if(!S.cur)S.gen=gen();return}else if(v.k==='name'){c.was.push(c.n);c.n=v.to}else if(v.k==='drop'){const x=S.c[v.to];x.lost.push(v.m||[...x.m]);S.t=S.t.filter(t=>!(t[0]===v.c&&t[1]===v.to));S.v=S.v.filter(x=>!(x.k==='keep'&&x.c===v.c&&x.to===v.to))}else S.t.push([v.c,v.to,v.y,c.m.length]);S.sel=null};
const ask=(k,x)=>{const key=k==='trust'||k==='drop'||k==='name'?'to':'h',i=S.cur;S.err='';
 if(S.v.some(v=>v.c===i&&v.k===k&&v[key]===x)){S.err='There is already a vote on that.';return}
 if(k==='trust'&&same(i,x)){S.err=`More than half of the people are the same, so ${S.c[x].n} can't count as a separate circle.`;return}
 S.v.unshift({c:i,k,[key]:x,y:1,mine:1,...(k==='drop'?{m:[...S.c[x].m]}:{})});if(k!=='remove')S.sel=null;if(k==='gone'&&need(S.v[0])<2)pass(0)};
const tap=h=>{if(!$('v-check').hidden){set(h);return scrollTo({top:0,behavior:'smooth'})};S.err='';S.sel=S.sel===h?null:h;mine();if(h==='+')$('nh')?.focus()};
document.addEventListener('click',e=>{const g=e.target.closest('[data-p]');if(g)return tap(g.dataset.p);const b=e.target.closest('button');if(!b)return;const x=b.dataset;
 if(x.story){if(x.story==='end')set(S.q);else set(STORY[x.story][0],+x.story);$('story').querySelector('button').focus({preventScroll:true});return $('story').scrollIntoView({block:'nearest'})}
 if(x.t)return set(x.t);if(x.see){S.see=x.see;look();return $('say').scrollIntoView({block:'center'})}
 if(x.cir){S.cur=x.cir;S.sel=null;S.err=''}else if(x.sel){S.sel=x.sel;S.err='';if(x.sel==='new')S.gen=gen()}else if(x.gen)S.gen=gen()
 else if(x.ask)ask(x.ask,x.v);
 else if(x.yes!=null){const v=S.v[x.yes];v.y++;if(v.y>=need(v))pass(+x.yes)}
 else if(x.no!=null){const v=S.v.splice(+x.no,1)[0];if(v.k==='keep')S.t=S.t.filter(t=>!(t[0]===v.c&&t[1]===v.to));S.sel=null}
 else if(x.rem!=null){const v=S.v[x.rem];if(v.y+(v.u||0)>=voters(v).length)v.u--;v.y++;if(v.y>=need(v))pass(+x.rem)}
 else if(x.clr!=null){const v=S.v[x.clr];if(v.y+(v.u||0)>=voters(v).length)v.y--;v.u=(v.u||0)+1;if(v.u>=clearNeed(v)){S.v.splice(+x.clr,1);S.sel=null}}
 else if(x.in){const i=S.cur,m=S.c[i].m,here=h=>{S.ci[i].in.push(h);S.idle=S.idle.filter(z=>z!==h);S.v=S.v.filter(v=>!(v.k==='idle'&&v.h===h))};
  if(x.in==='ask')S.ci[i]={by:ME,in:[ME]};
  else if(x.in==='end'){m.forEach(h=>{if(!S.ci[i].in.includes(h)&&!S.idle.includes(h))S.idle.push(h)});S.v.forEach(v=>{if(v.c===i&&!v.mine&&v.k!=='remove')v.y=Math.min(v.y,need(v)-1)});delete S.ci[i]}
  else{const left=m.filter(h=>!S.ci[i].in.includes(h));here(x.in==='me'?ME:left.find(h=>!S.idle.includes(h))||left[0]);if(m.every(h=>S.ci[i].in.includes(h)))delete S.ci[i]}}
 else if(x.wake){S.idle=S.idle.filter(h=>h!==x.wake);S.v=S.v.filter(v=>!(v.k==='idle'&&v.h===x.wake));S.sel=null}
 else return;mine();$('nh')?.focus()});
document.addEventListener('keydown',e=>{const g=e.target.closest?.('[data-p]');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();tap(g.dataset.p)}});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target;S.err='';
 if(f.id==='find'){const h=clean($('qb').value);if(h)set(h);return}
 if(f.dataset.f==='new'){const id='n'+Date.now();S.c[id]={id:newId(),on:month(),was:[],lost:[],n:S.gen,b:f.elements.bar.value,m:[ME],hid:[]};S.cur=id;S.sel='+'}
 else if(f.dataset.f==='name'){const n=$('nh').value.trim().replace(/\s+/g,' ');if(!n)return;if(n===S.c[S.cur].n)S.err="That's already the name.";else ask('name',n)}
 else{const h=clean($('nh').value),m=S.c[S.cur].m;S.err=!/^[a-z0-9._]{1,30}$/.test(h)?'Enter a Threads handle.':m.includes(h)?`@${h} is already here.`:inC(h)>2?`@${h} is already in 3 circles.`:'';
  if(!S.err){if(m.length<2){m.push(h);S.sel=null}else ask('join',h)}}
 mine()});
addEventListener('hashchange',()=>{route();scrollTo(0,0)});
let wide=null;const ro=new ResizeObserver(()=>{const n=$('scene').clientWidth>=700;if($('scene').clientWidth&&n!==wide){wide=n;look()}});ro.observe($('scene'));
set(S.q);route();
}
