/* ---------- icons ---------- */
var IC={
 watch:'<svg viewBox="0 0 16 16"><path d="M5 3.2v9.6L12.6 8z" fill="currentColor"/></svg>',
 read:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="2" width="10" height="12" rx="1.5"/><path d="M5.5 6h5M5.5 8.5h5M5.5 11h3"/></svg>',
 trail:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M1.5 13.5 6 6l2.5 3.5L10.5 7l4 6.5z"/></svg>',
 build:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 4 2 8l3.5 4M10.5 4 14 8l-3.5 4"/></svg>',
 super:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M8 1.8 13 3.8v4c0 3-2.2 5.2-5 6.4-2.8-1.2-5-3.4-5-6.4v-4z"/><path d="m5.8 8 1.6 1.6 2.9-3.1"/></svg>',
 exam:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M3.5 14.5V2M3.5 2.5h8.5l-2 3 2 3H3.5"/></svg>',
 quiz:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8" cy="8" r="6"/><path d="M6.3 6.2a1.8 1.8 0 1 1 2.5 1.6c-.5.3-.8.6-.8 1.2v.4" stroke-linecap="round"/><circle cx="8" cy="11.4" r=".6" fill="currentColor"/></svg>',
 do:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="6"/><path d="m5.6 8.2 1.7 1.7 3.2-3.5"/></svg>'
};
IC.doc=IC.read;IC.cert=IC.exam;
var TYPE_LABEL={watch:"Watch",read:"Read",trail:"Trailhead",build:"Build",super:"Superbadge",exam:"Exam",quiz:"Quiz",do:"Do",doc:"Docs",cert:"Certification"};
var CHECK='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m3.5 8.3 2.9 2.9 6-6.4"/></svg>';

/* ---------- helpers ---------- */
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function d(str){var p=str.split("-");return new Date(+p[0],+p[1]-1,+p[2]);}
var MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
function fmt(str){var x=d(str);return MON[x.getMonth()]+" "+x.getDate();}
function range(wk){var a=d(wk.s),b=d(wk.e);return a.getMonth()===b.getMonth()?MON[a.getMonth()]+" "+a.getDate()+"–"+b.getDate():fmt(wk.s)+" – "+fmt(wk.e);}
function today(){var t=new Date();return new Date(t.getFullYear(),t.getMonth(),t.getDate());}
function daysUntil(str){return Math.round((d(str)-today())/86400000);}
function weekDone(wk){return !!state.done["wkdone-"+wk.n]||wk.items.every(function(it){return state.done[it.id];});}
function currentWeek(){var i;for(i=0;i<WEEKS.length;i++){if(!WEEKS[i].optional&&!weekDone(WEEKS[i]))return i;}for(i=0;i<WEEKS.length;i++){if(!weekDone(WEEKS[i]))return i;}return WEEKS.length-1;}
var CORE_WEEKS=WEEKS.filter(function(w){return !w.optional;}),LAST_CORE=CORE_WEEKS[CORE_WEEKS.length-1].n,TODAY_I=0;
function $(id){return document.getElementById(id);}
function isInternal(u){return u&&u.charAt(0)==="#";}
function linkAttrs(u){return isInternal(u)?' href="'+esc(u)+'"':' href="'+esc(u)+'" target="_blank" rel="noopener"';}
function sec(ts){var p=String(ts).split(":").map(Number),s=0;p.forEach(function(x){s=s*60+x;});return s;}
function fmtDur(s){var m=Math.round(s/60);if(m<60)return m+"m";var h=Math.floor(m/60),r=m%60;return h+"h"+(r?" "+r+"m":"");}
function pad(n){return n<10?"0"+n:""+n;}
var CH_BY={};CH.forEach(function(c){CH_BY[c.n]=c;});

/* ---------- state + persistence ---------- */
var KEY="sf-mastery-roadmap.v1";
/* Week video tasks <-> masterclass chapter ticks. A week task such as
   "Admin Masterclass · 1:40:47 → 5:31:55" owns the chapters that start in that range. */
var VLINK={},VCH_TASK={};
WEEKS.forEach(function(wk){wk.items.forEach(function(it){
  var m=/^(Admin|Developer) Masterclass · ([0-9:]+) → ([0-9:]+|end)$/.exec(it.label||"");if(!m)return;
  var v=m[1]==="Admin"?"a":"d",a=sec(m[2]),b=m[3]==="end"?VIDS[v].end:sec(m[3]),ids=[];
  VCH[v].forEach(function(r,i){var s=sec(r[0]);if(s>=a&&s<b){var id="v"+v+"-"+pad(i+1);ids.push(id);VCH_TASK[id]=it.id;}});
  if(ids.length)VLINK[it.id]=ids;
});});
function linkVideos(done){Object.keys(VLINK).forEach(function(t){var ids=VLINK[t];
  if(done[t])ids.forEach(function(id){done[id]=true;});
  else if(ids.every(function(id){return done[id];}))done[t]=true;});return done;}
function normState(o){o=o&&typeof o==="object"?o:{};var g=+o.goal;return {done:linkVideos(o.done&&typeof o.done==="object"?o.done:{}),quiz:o.quiz&&typeof o.quiz==="object"?o.quiz:{},days:o.days&&typeof o.days==="object"?o.days:{},goal:g>=1&&g<=7?g:4};}
var state=normState();
try{var raw=localStorage.getItem(KEY);if(raw)state=normState(JSON.parse(raw));}catch(e){}
var dbRef=null,writing=false,again=false,timer=null,dirty=false;
function saveLocal(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}}
function setSync(s){var el=$("sync");if(!el)return;el.setAttribute("data-s",s);el.querySelector("span").textContent=
  s==="synced"?"Saved to your account":s==="saving"?"Saving…":s==="waiting"?"Can't reach your account yet; saved in this browser":"Saved in this browser";}
function persist(){saveLocal();if(!dbRef)return;dirty=true;clearTimeout(timer);setSync("saving");timer=setTimeout(flush,800);}
function flush(){
  if(!dbRef)return;
  if(writing){again=true;return;}
  writing=true;dirty=false;
  dbRef.set({done:state.done,quiz:state.quiz,days:state.days,goal:state.goal,updatedAt:new Date().toISOString()}).then(function(){setSync("synced");},function(err){
    setSync("local");if(err&&(err.code==="invalid_argument"||err.code==="revoked"||err.code==="not_granted"))dbRef=null;
  }).then(function(){writing=false;if(again){again=false;flush();}});
}
function clone(o){return JSON.parse(JSON.stringify(o||{}));}
function sameState(a,b){return JSON.stringify([a.done,a.quiz,a.days,a.goal])===JSON.stringify([b.done,b.quiz,b.days,b.goal]);}
function connectDb(){
  var c=window.claude; if(!c||typeof c.use!=="function"){setSync("local");return;}
  c.use("db").then(function(db){
    if(!db){setSync("local");return;}
    var ref;try{ref=db.doc("progress/main");}catch(e){setSync("local");return;}
    var confirmed=false;
    var t=setTimeout(function(){if(!confirmed)setSync("waiting");},10000);
    ref.onSnapshot(function(snap){
      var remote=snap.exists?snap.data():null;
      if(!confirmed){
        if(snap.metadata&&snap.metadata.fromCache){return;}
        confirmed=true;clearTimeout(t);dbRef=ref;
        if(remote){
          var r=normState(clone(remote)),merged=mergeState(r,state);
          state=merged;saveLocal();refresh();
          if(!sameState(merged,r))flush();else setSync("synced");
        }else{
          if(Object.keys(state.done).length||Object.keys(state.quiz).length||Object.keys(state.days).length)flush();else setSync("synced");
        }
        return;
      }
      if(snap.metadata&&snap.metadata.hasPendingWrites)return;
      if(remote&&!writing&&!dirty){state=normState(clone(remote));saveLocal();refresh();setSync("synced");}
    },function(){clearTimeout(t);dbRef=null;setSync("local");});
  },function(){setSync("local");});
}

/* ---------- code highlighter (comments, strings, keywords) ---------- */
function kwset(s){var o={};s.split(" ").forEach(function(w){if(w)o[w]=1;});return o;}
var KW_APEX=kwset("abstract after before break catch class continue delete do else enum extends false final finally for global if implements inherited insert instanceof interface merge new null on override private protected public return sharing static super testmethod this throw transient trigger true try undelete update upsert virtual void webservice while with without switch when");
var KW_SOQL=kwset("SELECT FROM WHERE AND OR NOT IN LIKE ORDER BY LIMIT OFFSET GROUP HAVING WITH USER_MODE SYSTEM_MODE SECURITY_ENFORCED ASC DESC NULLS FIRST LAST COUNT SUM AVG MIN MAX FIND RETURNING ALL FIELDS TYPEOF WHEN THEN END INCLUDES EXCLUDES TODAY NEXT_N_DAYS LAST_N_DAYS JOIN ON AS SEARCH");
var KW_JS=kwset("import export from default class extends const let var function return if else for of in new this async await try catch finally throw true false null undefined typeof");
var RX={
  apex:/(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|('(?:\\.|[^'\\\n])*')|(@[A-Za-z]\w*)|([A-Za-z_]\w*)/g,
  js:/(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|('(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*")|(@[A-Za-z]\w*)|([A-Za-z_$][\w$]*)/g,
  bash:/(#[^\n]*)|('[^'\n]*'|"(?:\\.|[^"\\\n])*")|(--?[A-Za-z][\w-]*)|([A-Za-z_][\w.-]*)/g,
  html:/(\{[^}\n]*\})|("[^"\n]*")|(<\/?[\w:-]+|\/?>)|([A-Za-z_][\w-]*)/g,
  json:/(\/\/[^\n]*)|("(?:\\.|[^"\\\n])*")|(\b(?:true|false|null)\b)|([A-Za-z_][\w]*)/g,
  http:/(#[^\n]*)|("(?:\\.|[^"\\\n])*")|(\b(?:GET|POST|PUT|PATCH|DELETE|HTTP\/1\.1|HTTP\/2)\b|^[A-Za-z-]+:(?= ))|([A-Za-z_][\w]*)/gm,
  sql:/(--[^\n]*)|('(?:[^'\n])*')|(@[A-Za-z]\w*)|([A-Za-z_]\w*)/g
};
function hl(code,lang){
  lang=lang||"apex";if(lang==="text")return esc(code);
  if(lang==="soql")lang="sql";if(lang==="xml")lang="html";
  var re=RX[lang]||RX.apex,out="",last=0,m;re.lastIndex=0;
  while((m=re.exec(code))){
    if(m[0]===""){re.lastIndex++;continue;}
    out+=esc(code.slice(last,m.index));last=re.lastIndex;
    if(m[1]!==undefined)out+='<span class="'+(lang==="html"?"s":"c")+'">'+esc(m[1])+'</span>';
    else if(m[2]!==undefined)out+='<span class="s">'+esc(m[2])+'</span>';
    else if(m[3]!==undefined)out+='<span class="k">'+esc(m[3])+'</span>';
    else{var w=m[4],k=false;
      if(lang==="apex")k=!!(KW_APEX[w.toLowerCase()]&&w===w.toLowerCase())||!!KW_SOQL[w];
      else if(lang==="js")k=!!KW_JS[w];
      else if(lang==="sql")k=!!KW_SOQL[w.toUpperCase()]&&w===w.toUpperCase();
      else if(lang==="bash")k=(w==="sf"||w==="git"||w==="npm"||w==="curl");
      out+=k?'<span class="k">'+esc(w)+'</span>':esc(w);}
  }
  return out+esc(code.slice(last));
}

/* ---------- diagram engine: boxes + elbow arrows, drawn as inline SVG ---------- */
function sidePt(n,s){var x=n[0],y=n[1],w=n[2],h=n[3];return s==="t"?[x+w/2,y]:s==="b"?[x+w/2,y+h]:s==="l"?[x,y+h/2]:[x+w,y+h/2];}
function autoSides(a,b){
  var dx=(b[0]+b[2]/2)-(a[0]+a[2]/2),dy=(b[1]+b[3]/2)-(a[1]+a[3]/2);
  var gx=dx>0?b[0]-(a[0]+a[2]):a[0]-(b[0]+b[2]),gy=dy>0?b[1]-(a[1]+a[3]):a[1]-(b[1]+b[3]);
  if(gx>=gy)return dx>0?["r","l"]:["l","r"];
  return dy>0?["b","t"]:["t","b"];
}
function routePts(a,b,s1,s2){
  var H=function(s){return s==="l"||s==="r";};
  if(H(s1)&&H(s2)&&s1!==s2){
    var x1=s1==="r"?a[0]+a[2]:a[0],x2=s2==="l"?b[0]:b[0]+b[2],top=Math.max(a[1],b[1]),bot=Math.min(a[1]+a[3],b[1]+b[3]);
    var y1=a[1]+a[3]/2,y2=b[1]+b[3]/2;
    if(Math.abs(y1-y2)<1)return [[x1,y1],[x2,y2]];
    if(bot-top>=14){var y=(top+bot)/2;return [[x1,y],[x2,y]];}
    var xm=(x1+x2)/2;return [[x1,y1],[xm,y1],[xm,y2],[x2,y2]];
  }
  if(!H(s1)&&!H(s2)&&s1!==s2){
    var ya=s1==="b"?a[1]+a[3]:a[1],yb=s2==="t"?b[1]:b[1]+b[3],lf=Math.max(a[0],b[0]),rt=Math.min(a[0]+a[2],b[0]+b[2]);
    var xa=a[0]+a[2]/2,xb=b[0]+b[2]/2;
    if(Math.abs(xa-xb)<1)return [[xa,ya],[xb,yb]];
    if(rt-lf>=14){var x=(lf+rt)/2;return [[x,ya],[x,yb]];}
    var ym=(ya+yb)/2;return [[xa,ya],[xa,ym],[xb,ym],[xb,yb]];
  }
  var p1=sidePt(a,s1),p2=sidePt(b,s2);
  if(H(s1)&&!H(s2))return [p1,[p2[0],p1[1]],p2];
  if(!H(s1)&&H(s2))return [p1,[p1[0],p2[1]],p2];
  if(H(s1)){var xo=s1==="r"?Math.max(p1[0],p2[0])+26:Math.min(p1[0],p2[0])-26;return [p1,[xo,p1[1]],[xo,p2[1]],p2];}
  var yo=s1==="b"?Math.max(p1[1],p2[1])+26:Math.min(p1[1],p2[1])-26;return [p1,[p1[0],yo],[p2[0],yo],p2];
}
function dg(sp,uid,cap){
  var o=[],N=sp.n||{},lab=[];
  var mk=function(k,cls){return '<marker id="'+uid+k+'" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" class="'+cls+'"/></marker>';};
  o.push('<svg viewBox="0 0 '+sp.w+' '+sp.h+'" role="img" aria-label="'+esc(String(cap).replace(/<[^>]+>/g,""))+'"'+(sp.w>620?' class="wide"':'')+'><defs>'+mk("n","dg-arrow")+mk("a","dg-arrow-acc")+mk("m","dg-arrow-m")+mk("g","dg-arrow-g")+mk("r","dg-arrow-r")+'</defs>');
  (sp.g||[]).forEach(function(g){
    o.push('<rect x="'+g[0]+'" y="'+g[1]+'" width="'+g[2]+'" height="'+g[3]+'" rx="12" class="'+(g[5]==="f"?"dg-grpf":"dg-grp")+'"/>');
    if(g[4])o.push('<text x="'+(g[0]+12)+'" y="'+(g[1]+18)+'" class="dg-grpt">'+esc(g[4])+'</text>');
  });
  (sp.e||[]).forEach(function(e){
    var a=N[e[0]],b=N[e[1]];if(!a||!b)return;
    var st=e[3]||"",sd=(e[4]&&e[5])?[e[4],e[5]]:autoSides(a,b),pts;
    if(e[6])pts=[sidePt(a,sd[0])].concat(e[6]).concat([sidePt(b,sd[1])]);else pts=routePts(a,b,sd[0],sd[1]);
    var cls=st.indexOf("a")>=0?"dg-accline":st.indexOf("d")>=0?"dg-dash":st.indexOf("r")>=0?"dg-badline":st.indexOf("g")>=0?"dg-goodline":"dg-line";
    var mkk=st.indexOf("a")>=0?"a":st.indexOf("d")>=0?"m":st.indexOf("r")>=0?"r":st.indexOf("g")>=0?"g":"n";
    var dpath="M"+pts.map(function(p){return Math.round(p[0])+" "+Math.round(p[1]);}).join(" L");
    o.push('<path d="'+dpath+'" class="'+cls+'"'+(st.indexOf("x")>=0?'':' marker-end="url(#'+uid+mkk+')"')+(st.indexOf("2")>=0?' marker-start="url(#'+uid+mkk+')"':'')+'/>');
    if(e[2]){var best=0,bi=0;for(var i=0;i<pts.length-1;i++){var L=Math.abs(pts[i+1][0]-pts[i][0])+Math.abs(pts[i+1][1]-pts[i][1]);if(L>best){best=L;bi=i;}}
      var mx=(pts[bi][0]+pts[bi+1][0])/2,my=(pts[bi][1]+pts[bi+1][1])/2;lab.push([mx,my,e[2]]);}
  });
  Object.keys(N).forEach(function(id){
    var n=N[id],x=n[0],y=n[1],w=n[2],h=n[3],t=n[4]||"",sub=n[5]||"",tone=n[6]||"";
    if(tone==="x")return;   /* invisible anchor (sequence diagrams) */
    var cls={"2":"dg-box-2",a:"dg-acc",b:"dg-band",g:"dg-good",r:"dg-bad",p:"dg-ph",q:"dg-box-2",k:"dg-ink"}[tone]||"dg-box";
    var tc={a:"dg-tacc",b:"dg-tband",g:"dg-tgood",r:"dg-tbad",p:"dg-tph",k:"dg-tink"}[tone]||"dg-tb";
    o.push('<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(tone==="q"?h/2:8)+'" class="'+cls+'"/>');
    var lines=sub?sub.split("|"):[],tot=(t?17:0)+lines.length*15,cy=y+h/2-tot/2;
    if(t){o.push('<text x="'+(x+w/2)+'" y="'+(cy+13)+'" text-anchor="middle" class="'+tc+'">'+esc(t)+'</text>');cy+=17;}
    lines.forEach(function(l){o.push('<text x="'+(x+w/2)+'" y="'+(cy+12)+'" text-anchor="middle" class="'+(tone==="k"?"dg-tsk":"dg-ts")+'">'+esc(l)+'</text>');cy+=15;});
  });
  lab.forEach(function(l){var tw=l[2].length*6.2+12;
    o.push('<rect x="'+(l[0]-tw/2).toFixed(1)+'" y="'+(l[1]-9)+'" width="'+tw.toFixed(1)+'" height="18" rx="4" class="dg-lbg"/><text x="'+l[0]+'" y="'+(l[1]+4)+'" text-anchor="middle" class="dg-tl">'+esc(l[2])+'</text>');});
  (sp.t||[]).forEach(function(t){o.push('<text x="'+t[0]+'" y="'+t[1]+'" text-anchor="'+(t[4]||"middle")+'" class="'+(t[3]||"dg-ts")+'">'+esc(t[2])+'</text>');});
  o.push('</svg>');
  return o.join("");
}
function figure(f,uid){return (f.p?'<p>'+f.p+'</p>':'')+'<figure class="dgm"><div class="dgwrap">'+dg(f.d,uid,f.cap)+'</div><figcaption>'+f.cap+'</figcaption></figure>';}

/* ---------- tasks ---------- */
function taskHTML(it,ctx){
  var cid="cb-"+ctx+"-"+it.id;
  var label=it.url?'<a'+linkAttrs(it.url)+'>'+esc(it.label)+'</a>':'<span class="l">'+esc(it.label)+'</span>';
  var mins=it.mins?(it.mins>=60?Math.floor(it.mins/60)+"h "+(it.mins%60?it.mins%60+"m":""):it.mins+"m"):"";
  return '<li class="task" data-task="'+it.id+'"><input type="checkbox" id="'+cid+'" data-id="'+it.id+'" aria-label="Mark done: '+esc(it.label)+'">'+
    '<label class="box" for="'+cid+'">'+CHECK+'</label>'+
    '<span class="type '+it.type+'">'+IC[it.type]+TYPE_LABEL[it.type]+'</span>'+
    '<div class="what">'+label+(it.sub?'<small>'+esc(it.sub)+'</small>':'')+'</div>'+
    '<span class="mins num">'+esc(mins.trim())+'</span></li>';
}
var ALL_IDS=[],OPT_IDS=[];WEEKS.forEach(function(wk){wk.items.forEach(function(it){(wk.optional?OPT_IDS:ALL_IDS).push(it.id);});});
function wkDoneHTML(wk,ctx){var id="wkdone-"+wk.n,cid="cb-"+ctx+"-"+id,nx=WEEKS[wk.n+1];
  return '<div class="task finish wkfin" data-task="'+id+'"><input type="checkbox" id="'+cid+'" data-id="'+id+'" aria-label="Mark Week '+wk.n+' finished"><label class="box" for="'+cid+'">'+CHECK+'</label><label class="fl" for="'+cid+'"><b>I\'m done with Week '+wk.n+'</b><small>You don\'t need every tick. Mark the week finished once you can explain its goal'+(nx?', and This week moves on to Week '+nx.n:'')+'.</small></label></div>';}

/* ---------- video chapters ---------- */
function vEnd(v,i){return i+1<VCH[v].length?sec(VCH[v][i+1][0]):VIDS[v].end;}
function vid(v,i){return "v"+v+"-"+pad(i+1);}
function vrowHTML(v,i,ctx){
  var r=VCH[v][i],id=vid(v,i),s=sec(r[0]),cid="cb-"+ctx+"-"+id;
  return '<li class="task vrow" data-task="'+id+'"><input type="checkbox" id="'+cid+'" data-id="'+id+'" aria-label="Mark watched: '+esc(r[1])+'">'+
    '<label class="box" for="'+cid+'">'+CHECK+'</label>'+
    '<a class="ts num" href="'+YT+VIDS[v].id+(s?"&t="+s+"s":"")+'" target="_blank" rel="noopener" title="Open at '+esc(r[0])+'">'+esc(r[0])+'</a>'+
    '<div class="what"><span class="l">'+esc(r[1])+'</span><small>'+r[2]+'</small></div>'+
    '<span class="mins num">'+fmtDur(vEnd(v,i)-s)+'</span></li>';
}
function xvHTML(w){
  var url=w[0]==="p"?"https://www.youtube.com/playlist?list="+w[1]:YT+w[1]+(w[5]?"&t="+w[5]+"s":"");
  return '<li class="xv">'+IC.watch+'<div><a href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(w[2])+'</a><small>'+esc(w[3]||"")+'</small></div><span class="mins num">'+(w[0]==="p"?"playlist":w[4]?fmtDur(w[4]*60):"")+'</span></li>';
}
function watchHTML(c){
  if(!c.watch||!c.watch.length)return "";
  var h='<div class="card stack watch" id="ch-'+c.n+'-watch"><div class="row" style="justify-content:space-between"><h3>Watch first</h3><a href="#videos" style="font-size:14px;font-weight:700">Full video guide →</a></div>',ext=[];
  c.watch.forEach(function(w){
    if(w[0]==="a"||w[0]==="d"){
      var V=VIDS[w[0]],a=sec(w[1]),b=w[2]==="end"?V.end:sec(w[2]),rows=[];
      VCH[w[0]].forEach(function(r,i){var s=sec(r[0]);if(s>=a&&s<b)rows.push(i);});
      h+='<div class="wblock"><div class="whead"><span class="pill">'+esc(V.short)+'</span><b class="num">'+esc(w[1])+' → '+esc(w[2]==="end"?V.len:w[2])+'</b><span class="muted num">'+fmtDur(b-a)+' · '+rows.length+' chapters · tick as you go</span></div><ul class="tasks">'+rows.map(function(i){return vrowHTML(w[0],i,"c"+c.n);}).join("")+'</ul></div>';
    }else ext.push(w);
  });
  if(ext.length)h+='<div class="stack" style="gap:6px"><span class="eyebrow">'+(c.watch.some(function(w){return w[0]==="a"||w[0]==="d";})?"Then these":"Not in your two masterclasses, so watch these")+'</span><ul class="xvl">'+ext.map(xvHTML).join("")+'</ul></div>';
  return h+'</div>';
}

/* ---------- chapters ---------- */
function wkLabel(c){return "Week "+c.week+(c.opt?" · optional":"");}
function secHead(k,label,title){return '<h2><span class="n">'+k+' · '+label+'</span>'+title+'</h2>';}
function mapTable(cols,rows){return '<div class="tablewrap"><table class="map"><thead><tr>'+cols.map(function(c){return '<th>'+esc(c)+'</th>';}).join("")+'</tr></thead><tbody>'+rows.map(function(r){return '<tr>'+r.map(function(x){return '<td>'+x+'</td>';}).join("")+'</tr>';}).join("")+'</tbody></table></div>';}
function tocHTML(c){
  var s=[["watch","Watch"],["analogy","Analogy"],["flow","Flowchart"],["gap","Gap check"],["example","Example"],["radar","Radar"],["interview","Interview"],["quiz","Quiz"]];
  return '<nav class="chips" aria-label="On this page">'+s.map(function(x){return '<a class="chip" href="#ch-'+c.n+'-'+x[0]+'">'+x[1]+'</a>';}).join("")+'</nav>';
}
function radarHTML(c,k){
  if(!c.radar)return "";
  return '<div class="lesson-sec" id="ch-'+c.n+'-radar">'+secHead(k,"MISSING-SKILL RADAR","Related things you may have missed")+'<div class="radar">'+c.radar.map(function(r){return '<div><b>'+r[0]+'</b><p>'+r[1]+'</p></div>';}).join("")+'</div></div>';
}
function resHTML(c){
  if(!c.res||!c.res.length)return "";
  return '<div class="card stack"><h3>Practice &amp; go deeper</h3><ul class="reslist">'+c.res.map(function(r){
    return '<li><span class="type '+r[0]+'">'+(IC[r[0]]||IC.read)+(TYPE_LABEL[r[0]]||"Read")+'</span><div><a'+linkAttrs(r[2])+'>'+esc(r[1])+'</a>'+(r[3]?'<small>'+esc(r[3])+'</small>':'')+'</div></li>';}).join("")+'</ul></div>';
}
function footHTML(c){
  var prev=CH_BY[c.n-1],next=CH_BY[c.n+1],cid="cb-f"+c.n;
  return '<div class="task finish" data-task="'+c.task+'"><input type="checkbox" id="'+cid+'" data-id="'+c.task+'" aria-label="Mark Chapter '+c.n+' finished">'+
    '<label class="box" for="'+cid+'">'+CHECK+'</label><label class="fl" for="'+cid+'"><b>I\'ve finished Chapter '+c.n+'</b><small>'+(c.opt?'Also ticks it in optional Week '+c.week+', outside your main progress':'Also ticks it in Week '+c.week+' of the roadmap')+'</small></label></div>'+
    '<nav class="chnav">'+(prev?'<a href="#ch-'+prev.n+'"><small>← Chapter '+prev.n+'</small><b>'+esc(prev.title)+'</b></a>':'<a href="#course"><small>← Course</small><b>All chapters</b></a>')+
    (next?'<a href="#ch-'+next.n+'" class="nx"><small>Chapter '+next.n+' →</small><b>'+esc(next.title)+'</b></a>':'<a href="#course" class="nx"><small>Finished →</small><b>Back to the course map</b></a>')+'</nav>';
}
function chapterHTML(c){
  var P=PARTS[c.part],g=c.gap,e=c.ex,h='';
  h+='<div class="stack"><div class="row"><span class="pill phase ph-'+c.ph+'">Chapter '+c.n+' · '+wkLabel(c)+'</span><span class="pill">Part '+c.part+' · '+esc(P.name)+'</span><span class="pill num">≈ '+c.mins+' min</span>'+(c.exams?'<span class="pill">'+esc(c.exams)+'</span>':'')+'</div><h1>'+esc(c.title)+'</h1><p class="muted lede">'+c.lede+'</p>'+tocHTML(c)+'</div>';
  h+=watchHTML(c);
  h+='<div class="lesson-sec" id="ch-'+c.n+'-analogy">'+secHead("1","THE EVERYDAY VERSION",c.an.h)+c.an.p.map(function(p){return '<p>'+p+'</p>';}).join("")+(c.an.map?mapTable(c.an.cols||["In everyday life","In Salesforce","Why it matters"],c.an.map):'')+'</div>';
  h+='<div class="lesson-sec" id="ch-'+c.n+'-flow">'+secHead("2","FLOWCHART",c.fl[0].h)+c.fl.map(function(f,i){return (i>0?'<h3>'+f.h+'</h3>':'')+figure(f,"d"+c.n+"x"+i);}).join("")+'</div>';
  h+='<div class="lesson-sec" id="ch-'+c.n+'-gap">'+secHead("3","2-YEAR DEVELOPER GAP CHECK",g.h)+'<p>'+g.p+'</p><div class="vs"><div class="bad"><span class="lab">✗ '+esc(g.badLab||"Anti-pattern")+'</span><pre class="code">'+hl(g.bad,g.lang)+'</pre></div><div class="good"><span class="lab">✓ '+esc(g.goodLab||"Best practice")+'</span><pre class="code">'+hl(g.good,g.glang||g.lang)+'</pre></div></div>'+(g.after?'<div class="note ph-'+c.ph+'"><b>Rule of thumb:</b> '+g.after+'</div>':'')+'</div>';
  h+='<div class="lesson-sec" id="ch-'+c.n+'-example">'+secHead("4","END-TO-END EXAMPLE",e.h)+'<p>'+e.p+'</p><ol class="steps">'+e.steps.map(function(s){return '<li><div><p><b>'+s[0]+'</b> '+(s[1]||"")+'</p>'+(s[2]?'<pre class="code">'+hl(s[2],s[3])+'</pre>':'')+'</div></li>';}).join("")+'</ol></div>';
  h+=radarHTML(c,"5");
  h+=iqHTML(c,"6");
  h+='<div class="lesson-sec" id="ch-'+c.n+'-quiz">'+secHead("7","MINI-QUIZ","Two scenario questions")+'<p class="muted">Pick an answer and lock it in before you see the explanation. Answers are saved. Prefer to talk it through? Explain your reasoning to an AI tutor such as Claude and ask it to grade you.</p><div class="quiz" data-quiz="'+c.n+'"></div></div>';
  h+=resHTML(c)+footHTML(c);
  return h;
}
function ensureChapter(n){
  if($("v-ch-"+n))return;
  var c=CH_BY[n];if(!c)return;
  var s=document.createElement("section");s.className="view ph-"+c.ph;s.setAttribute("data-view","ch-"+n);s.id="v-ch-"+n;s.hidden=true;
  s.innerHTML=c.html?c.html(c):chapterHTML(c);
  document.querySelector("main").appendChild(s);
  s.querySelectorAll("[data-quiz]").forEach(renderQuiz);
  if(c.init)c.init(s);
  refresh();
}
function fillStatic(){
  var c=CH_BY[1],root=$("v-ch-1");if(!c||!root)return;
  root.querySelectorAll("[data-slot]").forEach(function(el){var k=el.getAttribute("data-slot");
    el.outerHTML=k==="watch"?watchHTML(c):k==="radar"?radarHTML(c,"5"):k==="res"?resHTML(c):k==="foot"?footHTML(c):k==="toc"?tocHTML(c):k==="iq"?iqHTML(c,"6"):"";});
  root.querySelectorAll("[data-quiz]").forEach(renderQuiz);
}

/* ---------- course view ---------- */
function chCard(c){
  return '<a class="chcard ph-'+c.ph+'" href="#ch-'+c.n+'" data-chcard="'+c.n+'"><span class="no num">'+c.n+'</span><span class="cbody"><b>'+esc(c.title)+'</b><small>'+esc(c.blurb||"")+'</small>'+
    '<span class="meta num"><span>'+wkLabel(c)+'</span><span>≈ '+c.mins+' min</span>'+(c.exams?'<span>'+esc(c.exams)+'</span>':'')+'<span data-chq="'+c.n+'">quiz –</span></span></span><span class="tickmark" aria-hidden="true">'+CHECK+'</span></a>';
}
function buildCourse(){
  $("courseMap").innerHTML=figure({d:COURSE_MAP,cap:"The seven parts of the course in study order. Each exam sits right after the part it tests: Admin after Part A, Platform Developer after Chapter 17, Agentforce Specialist after Part E. Part G (MuleSoft) is optional and comes after the exams."},"cmap");
  $("courseParts").innerHTML=Object.keys(PARTS).map(function(k){var P=PARTS[k],list=CH.filter(function(c){return c.part===k;});
    return '<div class="part ph-'+P.ph+'"><div class="phase-head"><h2>Part '+k+' · '+esc(P.name)+'</h2><span class="pp num">'+esc(P.weeks)+'</span></div><p class="muted" style="max-width:68ch">'+P.about+'</p><div class="chlist">'+list.map(chCard).join("")+'</div></div>';}).join("");
}
function updateCourseStats(){
  var fin=0,ans=0,ok=0;
  CH.forEach(function(c){
    var done=!!state.done[c.task];if(done)fin++;
    var a=0,k=0;(c.quiz||[]).forEach(function(q){if(state.quiz[q.id]!==undefined){a++;if(state.quiz[q.id]===q.ans)k++;}});ans+=a;ok+=k;
    var card=document.querySelector('[data-chcard="'+c.n+'"]');if(card)card.classList.toggle("done",done);
    var qs=document.querySelector('[data-chq="'+c.n+'"]');if(qs)qs.textContent=a?"quiz "+k+"/"+(c.quiz||[]).length:"quiz –";
  });
  var el=$("courseStats");if(el)el.innerHTML='<div><b class="num">'+fin+' / '+CH.length+'</b><span>chapters finished</span></div><div><b class="num">'+ok+' / '+ans+'</b><span>quiz answers correct</span></div><div><b class="num">'+CH.reduce(function(s,c){return s+(c.quiz||[]).length;},0)+'</b><span>scenario questions in all</span></div>';
}

/* ---------- video guide view ---------- */
function buildVideos(){
  var h="";
  ["a","d"].forEach(function(v){
    var V=VIDS[v],groups=[];
    VCH[v].forEach(function(r,i){var g=groups[groups.length-1];if(!g||g.ch!==r[3]){g={ch:r[3],rows:[]};groups.push(g);}g.rows.push(i);});
    h+='<article class="card stack vcard ph-'+V.ph+'" id="vg-'+v+'"><div class="vhead"><div class="stack" style="gap:6px"><span class="pill phase num">'+esc(V.by)+' · '+V.len+' · '+VCH[v].length+' chapters</span><h2>'+esc(V.title)+'</h2><p class="muted" style="max-width:62ch">'+V.about+'</p></div><a class="btn" href="'+YT+V.id+'" target="_blank" rel="noopener">Open on YouTube ↗</a></div>'+
      '<div class="vprog"><div class="bar"><i data-vbar="'+v+'"></i></div><span class="num muted" data-vprog="'+v+'"></span></div>';
    groups.forEach(function(g){
      var c=CH_BY[g.ch],i0=g.rows[0],i1=g.rows[g.rows.length-1],a=sec(VCH[v][i0][0]),b=vEnd(v,i1);
      h+='<div class="wblock"><div class="whead"><a class="pill phase ph-'+c.ph+'" href="#ch-'+c.n+'">Chapter '+c.n+' · Week '+c.week+'</a><b>'+esc(c.title)+'</b><span class="muted num">'+VCH[v][i0][0]+' → '+(i1+1<VCH[v].length?VCH[v][i1+1][0]:V.len)+' · '+fmtDur(b-a)+'</span></div><ul class="tasks">'+g.rows.map(function(i){return vrowHTML(v,i,"g");}).join("")+'</ul></div>';
    });
    h+='</article>';
  });
  $("vidList").innerHTML=h;
  $("gapTable").innerHTML=mapTable(["Area","Covered by the two masterclasses","Not covered, so use these chapters"],GAPS);
  $("shelf").innerHTML=SHELF.map(function(s){var c=CH_BY[s[1]];
    return '<div class="card shelf ph-'+c.ph+'"><div class="row" style="justify-content:space-between;gap:8px"><b>'+esc(s[0])+'</b><a class="pill phase" href="#ch-'+c.n+'">Ch '+c.n+'</a></div><ul class="xvl">'+s[2].map(xvHTML).join("")+'</ul></div>';}).join("");
}
function updateVideoStats(){
  ["a","d"].forEach(function(v){
    var n=0,secs=0,tot=VCH[v].length;
    VCH[v].forEach(function(r,i){if(state.done[vid(v,i)]){n++;secs+=vEnd(v,i)-sec(r[0]);}});
    var p=document.querySelector('[data-vprog="'+v+'"]'),b=document.querySelector('[data-vbar="'+v+'"]');
    if(p)p.textContent=n+" of "+tot+" chapters watched · "+fmtDur(secs)+" of "+VIDS[v].len;
    if(b)b.style.width=(n/tot*100)+"%";
  });
}

/* ---------- route timeline ---------- */
function buildRoute(prefix){
  var cur=TODAY_I,r=$("route"+prefix),f=$("routeFlags"+prefix),l=$("routeLabels"+prefix),cols="repeat("+WEEKS.length+",minmax(0,1fr))";
  r.style.gridTemplateColumns=f.style.gridTemplateColumns=l.style.gridTemplateColumns=cols;
  r.parentNode.style.setProperty("--route-min",(WEEKS.length*30)+"px");
  requestAnimationFrame(function(){var w=r.parentNode,now=r.children[cur];if(now&&w.scrollWidth>w.clientWidth)w.scrollLeft=Math.max(0,now.offsetLeft-w.clientWidth/3);});
  r.innerHTML=WEEKS.map(function(wk,i){return '<a class="ph-'+wk.ph+(wk.optional?" opt":"")+(weekDone(wk)?" past":"")+(i===cur?" now":"")+'" href="#week-'+wk.n+'" title="Week '+wk.n+': '+esc(wk.title)+(wk.optional?' (optional)':'')+'" aria-label="Week '+wk.n+': '+esc(wk.title)+'">'+wk.n+'</a>';}).join("");
  f.innerHTML=WEEKS.map(function(wk){var ex=EXAMS.filter(function(e){return e.week===wk.n;})[0];return '<span>'+(ex?{admin:"ADM",pd:"PD",afs:"AFS"}[ex.key]+" ▲":"")+'</span>';}).join("");
  var spans=[],i=0;
  while(i<WEEKS.length){var ph=WEEKS[i].ph,j=i;while(j<WEEKS.length&&WEEKS[j].ph===ph)j++;spans.push('<span class="ph-'+ph+'" style="grid-column:span '+(j-i)+'" title="'+esc(PHASES[ph].name)+'">'+esc((j-i)>=6?PHASES[ph].name:PHASES[ph].short)+'</span>');i=j;}
  l.innerHTML=spans.join("");
}

/* ---------- render: today ---------- */
function buildToday(){
  TODAY_I=currentWeek();var wk=WEEKS[TODAY_I];
  $("tPhase").className="pill phase ph-"+wk.ph;
  $("tPhase").textContent=wk.optional?"Optional week "+wk.n+" · MuleSoft":"Week "+wk.n+" of "+LAST_CORE+" · "+PHASES[wk.ph].name;
  $("tTitle").textContent=wk.title;
  $("tGoal").textContent=wk.goal;
  $("tWeekCard").className="card stack ph-"+wk.ph;
  $("tOpenWeek").setAttribute("href","#week-"+wk.n);
  $("tPlain").querySelector("p").textContent=wk.plain;
  $("tTasks").innerHTML=wk.items.map(function(it){return taskHTML(it,"t");}).join("");
  $("tFinish").innerHTML=wkDoneHTML(wk,"t");
  $("tIq").querySelector("span").textContent=wk.iq;
  var chs=CH.filter(function(c){return c.week===wk.n;});
  $("tChapters").innerHTML=chs.length?chs.map(function(c){return '<a class="btn'+(c===chs[0]?'':' ghost')+'" href="#ch-'+c.n+'">Chapter '+c.n+': '+esc(c.short||c.title)+'</a>';}).join(""):'<span class="muted" style="font-size:14px">No new chapter this week: it\'s practice and exam time.</span>';
  buildRoute("");
}

function updateWeekState(){
  ["","2"].forEach(function(p){var r=$("route"+p);if(!r)return;Array.prototype.forEach.call(r.children,function(a,i){a.classList.toggle("past",weekDone(WEEKS[i]));a.classList.toggle("now",i===TODAY_I);});});
  WEEKS.forEach(function(w){var el=$("week-"+w.n);if(el){el.classList.toggle("finished",weekDone(w));el.classList.toggle("current",w.n===TODAY_I);}});
  var wk=WEEKS[TODAY_I],n=wk.items.filter(function(it){return state.done[it.id];}).length;
  $("tDates").textContent=n+" of "+wk.items.length+" done";
  $("tDays").textContent=CORE_WEEKS.filter(function(w){return !weekDone(w);}).length;
  $("milestones").innerHTML=EXAMS.map(function(e){var passed=!!state.done[e.item],near=TODAY_I>=e.week;
    return '<div class="ms ph-'+e.ph+'"><span class="d num">Week '+e.week+' · '+esc(e.after)+'</span><b>'+esc(e.name)+'</b><span class="muted" style="font-size:14px">'+(passed?"Passed. Well done.":near?"Up now: book it once two timed practice exams score "+e.pass+" or more.":"Book it when you get there and your practice scores reach "+e.pass+".")+'</span></div>';}).join("");
}

/* ---------- render: roadmap ---------- */
function buildRoadmap(){
  var cur=TODAY_I,html="",i=0;
  while(i<WEEKS.length){
    var ph=WEEKS[i].ph,group=[];
    while(i<WEEKS.length&&WEEKS[i].ph===ph){group.push(WEEKS[i]);i++;}
    var first=group[0],last=group[group.length-1];
    html+='<div class="stack ph-'+ph+'" data-phase="'+ph+'"><div class="phase-head"><h2>'+esc(PHASES[ph].name)+'</h2><span class="pp num" data-phaseprog="'+ph+'">'+(group.length>1?"Weeks "+first.n+"–"+last.n:"Week "+first.n)+(ph==="extra"?" · after the core plan, counted separately":"")+'</span></div><div>';
    group.forEach(function(wk){
      html+='<details class="week'+(wk.n===cur?" current":"")+'" id="week-'+wk.n+'"'+(wk.n===cur?" open":"")+'>'+
        '<summary><span class="wk num">W'+wk.n+'</span><span class="ttl"><b>'+esc(wk.title)+'</b><small class="num">'+wk.items.length+' tasks'+(wk.exam?" · exam week":"")+(wk.optional?" · optional":"")+'</small></span>'+
        '<span class="prog num"><span data-wkcount="'+wk.n+'">0/'+wk.items.length+'</span><span class="bar"><i data-wkbar="'+wk.n+'"></i></span></span></summary>'+
        '<div class="body"><p class="goal"><b>Goal:</b> '+esc(wk.goal)+'</p>'+
        '<div class="plain"><span class="tag">In plain words</span><p>'+esc(wk.plain)+'</p></div>'+
        (wk.note?'<div class="note"><b>Heads-up:</b> '+esc(wk.note)+'</div>':'')+
        '<ul class="tasks">'+wk.items.map(function(it){return taskHTML(it,"r");}).join("")+'</ul>'+
        '<div class="iq"><b>Interview Q</b><span>'+esc(wk.iq)+'</span></div>'+wkDoneHTML(wk,"r")+'</div></details>';
    });
    html+='</div></div>';
  }
  $("phases").innerHTML=html;
  buildRoute("2");
}

/* ---------- render: certs ---------- */
function buildCerts(){
  $("certList").innerHTML=CERTS.map(function(c){
    var max=Math.max.apply(null,c.weights.map(function(x){return x[1];}));
    return '<article class="card cert ph-'+c.ph+'"><div class="cert-head"><div class="stack" style="gap:6px"><span class="pill phase">Week '+c.week+' · book when you\'re ready</span><h2>'+esc(c.name)+'</h2></div></div>'+
      '<div class="facts">'+c.facts.map(function(f){return '<div><b class="num">'+esc(f[0])+'</b><span>'+esc(f[1])+'</span></div>';}).join("")+'</div>'+
      '<div class="plain"><span class="tag">What it tests</span><p>'+esc(c.plain)+'</p></div>'+
      '<div class="stack" style="gap:8px"><h3>Section weights</h3>'+c.weights.map(function(x){return '<div class="wbar"><span>'+esc(x[0])+'</span><span class="track"><i style="width:'+(x[1]/max*100).toFixed(1)+'%"></i></span><span class="pc num">'+x[1]+'%</span></div>';}).join("")+'</div>'+
      '<div class="stack" style="gap:8px"><h3>Prepare with</h3><ul class="links">'+c.links.map(function(l){return '<li><a'+linkAttrs(l[1])+'>'+esc(l[0])+'</a></li>';}).join("")+'</ul></div></article>';
  }).join("");
}

/* ---------- render: trailhead + library ---------- */
function ladder(list){return list.map(function(x){return '<li class="ph-'+x[4]+'"><span class="w num">'+esc(x[0])+'</span><span><a'+linkAttrs(x[2])+'>'+esc(x[1])+'</a>'+(x[3]?'<small>'+esc(x[3])+'</small>':'')+'</span><span></span></li>';}).join("");}
function links(list){return list.map(function(l){return '<li><a'+linkAttrs(l[1])+'>'+esc(l[0])+'</a></li>';}).join("");}
function buildRest(){
  $("trailLadder").innerHTML=ladder(TRAILS);
  $("sbLadder").innerHTML=ladder(SUPERBADGES);
  $("teachers").innerHTML=TEACHERS.map(function(t){return '<div class="card teacher"><b>'+esc(t[0])+'</b><p>'+esc(t[1])+'</p><div class="row" style="gap:14px;font-size:14px;font-weight:700">'+t[2].map(function(l){return '<a'+linkAttrs(l[1])+'>'+esc(l[0])+' ↗</a>';}).join("")+'</div></div>';}).join("");
  $("articles").innerHTML=links(ARTICLES);$("docs").innerHTML=links(DOCS);$("tools").innerHTML=links(TOOLS);$("code").innerHTML=links(CODE);$("papers").innerHTML=links(PAPERS);
}


/* ---------- interview questions (chapters + Interview prep page) ---------- */
function modOf(n){for(var i=0;i<MODULES.length;i++){if(MODULES[i].chapters.indexOf(n)>=0)return MODULES[i].key;}return "admin";}
function iqList(c){
  var base=(c.iq||[]).map(function(q,i){return {q:q[0],a:q[1],l:1,id:"iq-"+c.n+"-"+i,ch:c.n};});
  var extra=(IQX[c.n]||[]).map(function(q,i){return {q:q[0],a:q[1],l:q[2]||2,id:"iq-"+c.n+"-x"+i,ch:c.n};});
  return base.concat(extra);
}
function iqItem(it){
  return '<details class="qa" data-lvl="'+it.l+'" data-iq="'+it.id+'"><summary><span class="lvl l'+it.l+'">'+LEVELS[it.l]+'</span><span class="qt">'+it.q+'</span></summary>'+
    '<div class="ans"><p>'+it.a+'</p><label class="conf"><input type="checkbox" data-id="'+it.id+'"> I can answer this confidently</label></div></details>';
}
function iqHTML(c,k){
  var L=iqList(c);
  return '<div class="lesson-sec" id="ch-'+c.n+'-interview">'+secHead(k,"INTERVIEW CORNER",L.length+" questions you should be able to answer")+
    '<p class="muted">Answer out loud before you open each one. Every module\'s questions are also on the <a href="#interview-'+modOf(c.n)+'">Interview prep</a> page.</p><div>'+L.map(iqItem).join("")+'</div></div>';
}
var ivCurrent=null,ivLevel=0,ivHide=false;
function buildInterview(){
  $("ivTabs").innerHTML=MODULES.map(function(M){
    var n=M.chapters.reduce(function(s,c){return s+iqList(CH_BY[c]).length;},0);
    return '<a class="tab ph-'+M.ph+'" role="tab" href="#interview-'+M.key+'" data-mod="'+M.key+'">'+esc(M.name)+'<small class="num">'+n+'</small></a>';}).join("");
}
function showModule(key){
  var M=MODULES.filter(function(x){return x.key===key;})[0]||MODULES[0];ivCurrent=M.key;
  document.querySelectorAll("#ivTabs .tab").forEach(function(t){t.setAttribute("aria-selected",t.getAttribute("data-mod")===M.key?"true":"false");});
  var h='<div class="card stack ph-'+M.ph+' ivhead"><div class="row" style="justify-content:space-between"><h2>'+esc(M.name)+'</h2><span class="pill phase num" data-ivcount="'+M.key+'"></span></div><p class="muted">'+M.about+'</p>'+
    '<div class="row ivfilter"><span class="eyebrow">Show</span>'+[0,1,2,3].map(function(l){return '<button type="button" class="chipbtn" data-lvlf="'+l+'" aria-pressed="'+(l===ivLevel)+'">'+(l?LEVELS[l]:"All")+'</button>';}).join("")+
    '<label class="conf"><input type="checkbox" id="ivHide"'+(ivHide?" checked":"")+'> Hide ones I can answer</label></div></div>';
  M.chapters.forEach(function(n){var c=CH_BY[n];
    h+='<div class="stack ivgroup" style="gap:6px"><div class="row" style="justify-content:space-between"><h3>Chapter '+n+' · '+esc(c.short||c.title)+'</h3><a href="#ch-'+n+'" style="font-size:14px;font-weight:700">Open chapter →</a></div><div class="card ivlist">'+iqList(c).map(iqItem).join("")+'</div></div>';});
  if(MQUIZ[M.key])h+='<div class="lesson-sec" id="iv-quiz-'+M.key+'"><h2><span class="n">MODULE QUIZ</span>'+MQUIZ[M.key].length+' scenario questions · '+esc(M.name)+'</h2><p class="muted">Exam-style. Lock in each answer to see the explanation. <span class="num" data-mqscore="'+M.key+'"></span></p><div class="quiz" data-quiz="m-'+M.key+'"></div></div>';
  $("ivBody").innerHTML=h;
  $("ivBody").querySelectorAll("[data-quiz]").forEach(renderQuiz);
  $("ivBody").querySelectorAll("[data-lvlf]").forEach(function(b){b.addEventListener("click",function(){ivLevel=+b.getAttribute("data-lvlf");$("ivBody").querySelectorAll("[data-lvlf]").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false");});applyIvFilter();});});
  $("ivHide").addEventListener("change",function(e){ivHide=e.target.checked;applyIvFilter();});
  refresh();
}
function applyIvFilter(){
  document.querySelectorAll("#ivBody details.qa").forEach(function(d){
    var okL=!ivLevel||+d.getAttribute("data-lvl")===ivLevel,known=!!state.done[d.getAttribute("data-iq")];
    d.hidden=!(okL&&!(ivHide&&known));});
}
function updateInterview(){
  MODULES.forEach(function(M){
    var all=[];M.chapters.forEach(function(n){all=all.concat(iqList(CH_BY[n]));});
    var k=all.filter(function(it){return state.done[it.id];}).length;
    document.querySelectorAll('[data-ivcount="'+M.key+'"]').forEach(function(el){el.textContent=k+" / "+all.length+" confident";});
    var sc=document.querySelector('[data-mqscore="'+M.key+'"]');
    if(sc&&MQUIZ[M.key]){var a=0,ok=0;MQUIZ[M.key].forEach(function(q){if(state.quiz[q.id]!==undefined){a++;if(state.quiz[q.id]===q.ans)ok++;}});sc.textContent=a?"Score so far: "+ok+" / "+a+" correct.":"";}
  });
  if(ivHide)applyIvFilter();
}

/* ---------- projects ---------- */
var PR_BY={};PROJECTS.forEach(function(p){PR_BY[p.id]=p;});
var prFilter="all";
function prIds(p){return p.steps.map(function(s,i){return "prj-"+p.id+"-"+i;});}
function lvlBadge(l){return '<span class="lvlb b'+l+'"><i></i>'+PLEVELS[l]+'</span>';}
function buildProjects(){
  $("prPicks").innerHTML='<b>How to choose:</b> '+PICKS;
  $("prLevels").innerHTML=[1,2,3,4].map(function(l){return '<div>'+lvlBadge(l)+'<span class="muted">'+["","A weekend; follows the chapters closely.","Several evenings; combines topics and needs some research.","Real-world complexity; expect to debug and design.","Portfolio centrepiece; plan it like a work project."][l]+'</span></div>';}).join("");
  var mods=["all"].concat(Object.keys(PMODS));
  $("prFilter").innerHTML=mods.map(function(m){return '<button type="button" class="chipbtn" data-pmod="'+m+'" aria-pressed="'+(m===prFilter)+'">'+(m==="all"?"All projects":PMODS[m])+'</button>';}).join("");
  $("prList").innerHTML=PROJECTS.map(function(p){
    return '<a class="pcard" href="#project-'+p.id+'" data-pcard="'+p.id+'" data-pm="'+p.mod+'"><div class="row" style="justify-content:space-between;gap:8px">'+lvlBadge(p.lvl)+'<span class="pill num">'+p.hours+' h</span></div>'+
      '<span class="eyebrow">'+esc(PMODS[p.mod])+' · after '+esc(p.after.replace(/^After /,""))+'</span><b>'+esc(p.title)+'</b><small>'+esc(p.tag)+'</small>'+
      '<span class="chips">'+p.skills.slice(0,4).map(function(s){return '<span class="pill">'+esc(s)+'</span>';}).join("")+'</span>'+
      '<span class="pprog"><span class="bar"><i data-pbar="'+p.id+'"></i></span><span class="num muted" data-pprog="'+p.id+'"></span></span></a>';}).join("");
  $("prFilter").querySelectorAll("[data-pmod]").forEach(function(b){b.addEventListener("click",function(){prFilter=b.getAttribute("data-pmod");
    $("prFilter").querySelectorAll("[data-pmod]").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false");});
    document.querySelectorAll("#prList .pcard").forEach(function(c){c.hidden=!(prFilter==="all"||c.getAttribute("data-pm")===prFilter);});});});
}
function readme(p){
  return "# "+p.title+"\n\n"+p.tag+"\n\n## The business problem\n"+p.brief+"\n\n## What I built\n"+p.deliver.map(function(d){return "- "+d;}).join("\n")+
    "\n\n## Skills shown\n"+p.skills.join(" · ")+"\n\n## Architecture\n![Architecture](docs/architecture.png)\n\n## Demo\n![Demo](docs/demo.gif)\n\n"+
    "## Run it yourself\n    sf org login web --alias demo\n    sf project deploy start --target-org demo\n    sf org assign permset --name <YourPermissionSet> --target-org demo\n\n"+
    "## Design decisions and trade-offs\n- Why I chose ... over ...\n\n## What I'd do next\n"+p.stretch.map(function(x){return "- "+x;}).join("\n")+"\n";
}
function projectHTML(p){
  var i=PROJECTS.indexOf(p),prev=PROJECTS[i-1],next=PROJECTS[i+1];
  var h='<div class="stack"><a href="#projects" style="font-size:14px;font-weight:700">← All projects</a><div class="row">'+lvlBadge(p.lvl)+'<span class="pill">'+esc(PMODS[p.mod])+'</span><span class="pill num">≈ '+p.hours+' hours · outside the timeline</span><span class="pill">Start '+esc(p.after.charAt(0).toLowerCase()+p.after.slice(1))+'</span></div>'+
    '<h1>'+esc(p.title)+'</h1><p class="muted lede">'+esc(p.tag)+'</p></div>';
  h+='<div class="plain"><span class="tag">The brief</span><p>'+p.brief+'</p></div>';
  h+='<div class="grid2"><div class="card stack"><h3>Skills you\'ll show</h3><div class="chips">'+p.skills.map(function(s){return '<span class="pill">'+esc(s)+'</span>';}).join("")+'</div></div>'+
     '<div class="card stack"><h3>What you\'ll ship</h3><ul class="links">'+p.deliver.map(function(d){return '<li><span>'+d+'</span></li>';}).join("")+'</ul></div></div>';
  h+='<div class="lesson-sec"><h2><span class="n">BUILD IT · STEP BY STEP</span>'+p.steps.length+' milestones <span class="muted num" style="font-size:15px" data-pprog="'+p.id+'"></span></h2><ol class="psteps">'+p.steps.map(function(s,k){
    var id="prj-"+p.id+"-"+k;
    return '<li class="task pstep" data-task="'+id+'"><input type="checkbox" id="cb-p-'+id+'" data-id="'+id+'" aria-label="Mark milestone done: '+esc(s[0])+'"><label class="box" for="cb-p-'+id+'">'+CHECK+'</label>'+
      '<div class="what"><b><span class="num muted">'+(k+1)+'.</span> '+s[0]+'</b><p>'+s[1]+'</p>'+(s[3]?'<pre class="code">'+hl(s[3],s[4])+'</pre>':'')+(s[2]?'<details class="hint"><summary>Show hint</summary><p>'+s[2]+'</p></details>':'')+'</div></li>';}).join("")+'</ol></div>';
  h+='<div class="grid2"><div class="card stack"><h3>Done when</h3><ul class="checks">'+p.accept.map(function(a){return '<li>'+a+'</li>';}).join("")+'</ul></div>'+
     '<div class="card stack"><h3>Stretch goals</h3><ul class="links">'+p.stretch.map(function(a){return '<li><span>'+a+'</span></li>';}).join("")+'</ul></div></div>';
  h+='<div class="lesson-sec"><h2><span class="n">PUT IT ON GITHUB</span>README template</h2><p class="muted">Copy this into README.md and fill in the blanks. Recruiters read the first screen, so keep the problem and the demo at the top.</p><pre class="code">'+esc(readme(p))+'</pre></div>';
  h+='<div class="note ph-'+({admin:"admin",dev:"dev",int:"dev",ai:"ai",cap:"orient"}[p.mod])+'"><b>Say it in an interview:</b> “'+p.pitch+'”</div>';
  h+='<nav class="chnav">'+(prev?'<a href="#project-'+prev.id+'"><small>← Previous project</small><b>'+esc(prev.title)+'</b></a>':'<a href="#projects"><small>← Projects</small><b>All projects</b></a>')+
     (next?'<a href="#project-'+next.id+'" class="nx"><small>Next project →</small><b>'+esc(next.title)+'</b></a>':'<a href="#projects" class="nx"><small>Done →</small><b>All projects</b></a>')+'</nav>';
  return h;
}
function ensureProject(id){
  if($("v-project-"+id))return;
  var p=PR_BY[id],s=document.createElement("section");
  s.className="view";s.setAttribute("data-view","project-"+id);s.id="v-project-"+id;s.hidden=true;s.innerHTML=projectHTML(p);
  document.querySelector("main").appendChild(s);refresh();
}
function updateProjects(){
  var milestones=0,doneM=0,finished=0,hours=0,doneH=0;
  PROJECTS.forEach(function(p){
    var ids=prIds(p),n=ids.filter(function(id){return state.done[id];}).length;milestones+=ids.length;doneM+=n;hours+=p.hours;
    if(n===ids.length){finished++;doneH+=p.hours;}
    document.querySelectorAll('[data-pprog="'+p.id+'"]').forEach(function(el){el.textContent=n?n+" / "+ids.length+" milestones":"not started";});
    var b=document.querySelector('[data-pbar="'+p.id+'"]');if(b)b.style.width=(n/ids.length*100)+"%";
  });
  var el=$("prStats");if(el)el.innerHTML='<div><b class="num">'+finished+' / '+PROJECTS.length+'</b><span>projects finished</span></div><div><b class="num">'+doneM+' / '+milestones+'</b><span>milestones ticked</span></div><div><b class="num">'+doneH+' / '+hours+' h</b><span>optional hours (not in the timeline)</span></div>';
}

/* ---------- beyond the exams ---------- */
function buildExplore(){
  $("xList").innerHTML=EXPLORE.map(function(x){var c=CH_BY[x.ch];
    return '<article class="card xcard ph-'+x.ph+'" id="x-'+x.id+'"><div class="row" style="justify-content:space-between;gap:8px"><span class="pill phase">'+esc(x.cat)+'</span><span class="pill num">'+esc(x.hours)+'</span></div><h2>'+esc(x.name)+'</h2>'+
      '<p>'+x.what+'</p><div class="plain"><span class="tag">Why bother</span><p>'+x.why+'</p></div><p class="muted" style="font-size:14px"><b>Start here:</b> '+x.start+' Related: <a href="#ch-'+c.n+'">Chapter '+c.n+'</a>.</p>'+
      '<ul class="reslist">'+x.res.map(function(r){return '<li><span class="type '+r[0]+'">'+(IC[r[0]]||IC.read)+(TYPE_LABEL[r[0]]||"Read")+'</span><div><a'+linkAttrs(r[2])+'>'+esc(r[1])+'</a>'+(r[3]?'<small>'+esc(r[3])+'</small>':'')+'</div></li>';}).join("")+'</ul></article>';}).join("");
  $("xCerts").innerHTML=CERT_PATH[0].items.map(function(c,i){return '<li class="ph-dev"><span class="w num">Next '+(i+1)+'</span><span><a'+linkAttrs(c.url)+'>'+esc(c.name)+'</a><small>'+esc(c.when)+' · '+esc(c.why)+'</small></span><span></span></li>';}).join("");
}

/* ---------- career: job skills + certification roadmap ---------- */
function buildCareer(){
  var st={ok:["Covered","ok"],part:["Partly covered","part"],new:["Added now","new"]};
  $("jobSkills").innerHTML='<div class="row" style="justify-content:space-between"><h3>What employers ask for, and where you learn it</h3><span class="muted num" style="font-size:13px">from a sample of 50 Salesforce developer job ads · Dec 2026</span></div>'+
    '<p class="muted" style="font-size:14px">Share of job ads naming each skill, and where this plan covers it. Gaps found in this list were filled with Part G (MuleSoft), project x1 (Experience Cloud) and an Aura interview question.</p><div class="skills">'+
    JOB_SKILLS.map(function(r){var s=st[r[4]];return '<div class="skrow"><span class="num muted">'+r[0]+'</span><span class="skn"><b>'+esc(r[1])+'</b><span class="skst '+s[1]+'">'+s[0]+'</span></span><span class="track"><i style="width:'+r[2]+'%"></i></span><span class="num pc">'+r[2]+'%</span><span class="cov">'+r[3]+'</span></div>';}).join("")+'</div>';
  $("certs-next").innerHTML='<h2>After the core three: what to certify next</h2><p class="muted" style="max-width:68ch">Take them one at a time, each paired with a portfolio project, at whatever pace keeps the learning deep. The order below follows that job-ad sample: front-end depth first (LWC), then integration (MuleSoft), then seniority.</p>'+
    '<div class="cpaths">'+CERT_PATH.map(function(t){return '<div class="card stack ctrack ph-'+t.ph+'"><h3>'+esc(t.track)+'</h3><ol class="cpath">'+t.items.map(function(c){return '<li><a'+linkAttrs(c.url)+'>'+esc(c.name)+'</a> <span class="pill num">'+esc(c.when)+'</span><small>'+esc(c.why)+'</small></li>';}).join("")+'</ol>'+(t.note?'<div class="note ph-'+t.ph+'" style="font-size:14px">'+esc(t.note)+'</div>':'')+'</div>';}).join("")+'</div>';
}

/* ---------- quiz ---------- */
var LTR=["A","B","C","D"],QZ={},QSETS={};
CH.forEach(function(c){QSETS[String(c.n)]=c.quiz||[];(c.quiz||[]).forEach(function(q){q.ch=c.n;QZ[q.id]=q;});});
Object.keys(MQUIZ).forEach(function(k){QSETS["m-"+k]=MQUIZ[k];MQUIZ[k].forEach(function(q){QZ[q.id]=q;});});
function renderQuiz(box){
  var list=QSETS[box.getAttribute("data-quiz")];if(!list||box.getAttribute("data-built"))return;box.setAttribute("data-built","1");
  box.innerHTML=list.map(function(q,qi){
    return '<div class="card q" id="'+q.id+'"><span class="kind">Question '+(qi+1)+' · '+esc(q.kind)+'</span><p class="scen">'+esc(q.scen)+'</p><div class="opts" role="radiogroup">'+
      q.opts.map(function(o,oi){var id=q.id+"-"+oi;return '<label class="opt" data-oi="'+oi+'" for="'+id+'"><input type="radio" name="'+q.id+'" id="'+id+'" value="'+oi+'"><span class="ltr">'+LTR[oi]+'</span><span>'+esc(o)+'</span></label>';}).join("")+
      '</div><div class="row"><button class="btn" type="button" data-check="'+q.id+'" disabled>Lock in my answer</button></div><div class="why" hidden></div></div>';
  }).join("");
  list.forEach(function(q){
    var root=$(q.id),btn=root.querySelector("[data-check]");
    root.addEventListener("change",function(){if(!root.classList.contains("revealed"))btn.disabled=false;});
    btn.addEventListener("click",function(){var sel=root.querySelector("input:checked");if(!sel)return;state.quiz[q.id]=+sel.value;logStudy();persist();showQuiz(q);updateCourseStats();updateInterview();updateHome();});
    if(state.quiz[q.id]!==undefined)showQuiz(q);
  });
}
function showQuiz(q){
  var root=$(q.id);if(!root)return;
  var pick=state.quiz[q.id],why=root.querySelector(".why"),btn=root.querySelector("[data-check]");
  if(pick===undefined){root.classList.remove("revealed");why.hidden=true;root.querySelectorAll("input").forEach(function(i){i.disabled=false;i.checked=false;});root.querySelectorAll(".opt").forEach(function(o){o.classList.remove("right","wrong");});btn.parentNode.hidden=false;btn.disabled=true;return;}
  root.classList.add("revealed");
  root.querySelectorAll("input").forEach(function(i){i.checked=(+i.value===pick);i.disabled=true;});
  root.querySelectorAll(".opt").forEach(function(o){var oi=+o.getAttribute("data-oi");o.classList.toggle("right",oi===q.ans);o.classList.toggle("wrong",oi===pick&&pick!==q.ans);});
  btn.parentNode.hidden=true;
  var ok=pick===q.ans;
  why.innerHTML='<p class="verdict '+(ok?"ok":"nope")+'">'+(ok?"Correct.":"Not quite: you chose "+LTR[pick]+".")+'</p>'+q.why.map(function(p){return "<p>"+p+"</p>";}).join("")+'<div><button class="linkbtn" type="button" data-reset="'+q.id+'">Clear my answer and try again</button></div>';
  why.hidden=false;
  why.querySelector("[data-reset]").addEventListener("click",function(){delete state.quiz[q.id];persist();showQuiz(q);updateCourseStats();updateInterview();});
}

/* ---------- progress refresh ---------- */
function refresh(){
  document.querySelectorAll("input[data-id]").forEach(function(cb){var on=!!state.done[cb.getAttribute("data-id")];cb.checked=on;var t=cb.closest(".task");if(t)t.classList.toggle("done",on);});
  var doneCount=ALL_IDS.filter(function(id){return state.done[id];}).length,pct=ALL_IDS.length?Math.round(doneCount/ALL_IDS.length*100):0;
  $("railPct").textContent=pct+"%";$("topPct").textContent=pct+"%";$("railBar").style.width=pct+"%";$("railCount").textContent=doneCount+" of "+ALL_IDS.length+" core tasks"+(OPT_IDS.some(function(id){return state.done[id];})?" · MuleSoft "+OPT_IDS.filter(function(id){return state.done[id];}).length+"/"+OPT_IDS.length:"");
  updateWeekState();
  WEEKS.forEach(function(wk){var n=wk.items.filter(function(it){return state.done[it.id];}).length;
    var c=document.querySelector('[data-wkcount="'+wk.n+'"]'),b=document.querySelector('[data-wkbar="'+wk.n+'"]');
    if(c)c.textContent=n+"/"+wk.items.length;if(b)b.style.width=(n/wk.items.length*100)+"%";});
  Object.keys(QZ).forEach(function(id){var root=$(id);if(!root)return;var has=state.quiz[id]!==undefined;if(has!==root.classList.contains("revealed")||has)showQuiz(QZ[id]);});
  updateCourseStats();updateVideoStats();updateInterview();updateProjects();updateHome();
}
document.addEventListener("change",function(e){
  var cb=e.target;if(!cb.matches||!cb.matches("input[data-id]"))return;
  var id=cb.getAttribute("data-id");if(cb.checked){state.done[id]=true;logStudy();}else delete state.done[id];
  if(VLINK[id])VLINK[id].forEach(function(v){if(cb.checked)state.done[v]=true;else delete state.done[v];});
  else if(VCH_TASK[id]){var t=VCH_TASK[id];if(!cb.checked)delete state.done[t];else if(VLINK[t].every(function(v){return state.done[v];}))state.done[t]=true;}
  persist();refresh();
  if(id.indexOf("wkdone-")===0&&cb.checked&&cb.id.indexOf("cb-t-")===0){buildToday();refresh();window.scrollTo(0,0);}
});

/* ---------- study days, streaks, backup ---------- */
function dayKey(dt){dt=dt||new Date();return dt.getFullYear()+"-"+pad(dt.getMonth()+1)+"-"+pad(dt.getDate());}
function logStudy(){var k=dayKey();state.days[k]=(state.days[k]||0)+1;}
function addDays(dt,n){return new Date(dt.getFullYear(),dt.getMonth(),dt.getDate()+n);}
function monday(dt){return addDays(dt,-((dt.getDay()+6)%7));}
function weekCount(mon){var n=0;for(var i=0;i<7;i++){if(state.days[dayKey(addDays(mon,i))])n++;}return n;}
function streakInfo(){
  var now=new Date(),mon=monday(now),cur=weekCount(mon),s=0,w=cur>=state.goal?mon:addDays(mon,-7),g=0;
  while(g++<600&&weekCount(w)>=state.goal){s++;w=addDays(w,-7);}
  var keys=Object.keys(state.days).filter(function(k){return state.days[k];}).sort(),best=s,run=0;
  if(keys.length){var p=keys[0].split("-"),w2=monday(new Date(+p[0],+p[1]-1,+p[2])),g2=0;
    while(w2<=mon&&g2++<1200){if(weekCount(w2)>=state.goal){run++;if(run>best)best=run;}else if(w2<mon)run=0;w2=addDays(w2,7);}}
  return {cur:cur,streak:s,best:best,total:keys.length,today:!!state.days[dayKey(now)],mon:mon};
}
function plural(n,w){return n+" "+w+(n===1?"":"s");}
function mergeState(a,b){var o=normState(clone(a));b=normState(b);Object.assign(o.done,b.done);Object.assign(o.quiz,b.quiz);
  Object.keys(b.days).forEach(function(k){o.days[k]=Math.max(o.days[k]||0,+b.days[k]||0);});o.goal=b.goal;return o;}
var EMBED=false;try{EMBED=window.top!==window.self;}catch(e){EMBED=true;}
function backupData(){return {v:1,done:state.done,quiz:state.quiz,days:state.days,goal:state.goal};}
function backupCode(){return "SFR1."+btoa(unescape(encodeURIComponent(JSON.stringify(backupData()))));}
function parseBackup(txt){txt=String(txt||"").trim();if(!txt)return null;
  try{var j=txt.charAt(0)==="{"?txt:decodeURIComponent(escape(atob(txt.replace(/^SFR1\./,"").replace(/\s+/g,""))));
    var o=JSON.parse(j);if(!o||typeof o!=="object"||!o.done||typeof o.done!=="object")return null;return normState(o);}catch(e){return null;}}
function describe(s){return plural(Object.keys(s.done).filter(function(k){return s.done[k];}).length,"tick")+", "+plural(Object.keys(s.quiz).length,"quiz answer")+" and "+plural(Object.keys(s.days).length,"study day");}
function applyState(next){state=next;persist();buildToday();refresh();}
function buildBackup(){
  if(EMBED)$("bkDown").hidden=true;
  $("bkCopy").addEventListener("click",function(){var code=backupCode(),out=$("bkOut");
    function show(){out.hidden=false;out.value=code;out.focus();out.select();$("bkMsg").textContent="Select the code below and copy it.";}
    try{navigator.clipboard.writeText(code).then(function(){out.hidden=true;$("bkMsg").textContent="Copied. On the other device, open Restore and paste it.";},show);}catch(e){show();}});
  $("bkDown").addEventListener("click",function(){
    try{var b=new Blob([JSON.stringify(backupData(),null,1)],{type:"application/json"}),u=URL.createObjectURL(b),a=document.createElement("a");
      a.href=u;a.download="salesforce-roadmap-progress-"+dayKey()+".json";document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u);},1500);
      $("bkMsg").textContent="Backup file saved.";}catch(e){$("bkMsg").textContent="This browser blocked the download. Use Copy backup code instead.";}});
  function check(){var v=$("bkIn").value.trim(),b=parseBackup(v);$("bkMerge").disabled=$("bkReplace").disabled=!b;
    $("bkInfo").textContent=v?(b?"This backup has "+describe(b)+".":"That doesn't look like a backup from this site."):"";return b;}
  $("bkIn").addEventListener("input",check);
  $("bkFile").addEventListener("change",function(){var f=this.files&&this.files[0];if(!f)return;var rd=new FileReader();rd.onload=function(){$("bkIn").value=String(rd.result||"");check();};rd.readAsText(f);this.value="";});
  $("bkMerge").addEventListener("click",function(){var b=check();if(!b)return;applyState(mergeState(state,b));$("bkInfo").textContent="Merged. This device now has "+describe(state)+".";});
  $("bkReplace").addEventListener("click",function(){var b=check();if(!b)return;applyState(normState(b));$("bkInfo").textContent="Replaced. This device now has "+describe(state)+".";});
  var armed=null;
  $("bkReset").addEventListener("click",function(){var btn=this;
    if(!armed){btn.textContent="Click again to delete everything";$("bkResetMsg").textContent="";armed=setTimeout(function(){armed=null;btn.textContent="Delete my progress";},5000);return;}
    clearTimeout(armed);armed=null;btn.textContent="Delete my progress";applyState(normState());$("bkResetMsg").textContent="Progress deleted.";});
  check();
}

/* ---------- render: home ---------- */
var trailW=0,trailRO=null;
function drawTrail(force){
  var box=$("trail");if(!box)return;var W=Math.round(box.clientWidth);if(!W||(!force&&W===trailW))return;trailW=W;
  var n=WEEKS.length,narrow=W<480,cols=narrow?5:W<640?6:W<820?8:9,rows=Math.ceil(n/cols),rowH=narrow?84:96,R=narrow?13:15,mx=rowH/2+R+4,top=R+42,H=top+(rows-1)*rowH+R+38;
  var step=(W-2*mx)/(cols-1),P=[],i;
  for(i=0;i<n;i++){var r=Math.floor(i/cols),c=i%cols;P.push({x:Math.round(r%2?W-mx-c*step:mx+c*step),y:top+r*rowH,r:r});}
  function segD(a,b){return a.r===b.r?"M"+a.x+" "+a.y+"L"+b.x+" "+b.y:"M"+a.x+" "+a.y+"A"+(rowH/2)+" "+(rowH/2)+" 0 0 "+(a.r%2?0:1)+" "+b.x+" "+b.y;}
  var road="",lit="",marks="",stops="",cur=TODAY_I,ex={};
  EXAMS.forEach(function(e){ex[e.week]=e.key==="admin"?"ADMIN":e.key==="pd"?"PD":"AFS";});ex[LAST_CORE]="FINISH";
  for(i=1;i<n;i++){var d=segD(P[i-1],P[i]);road+='<path class="road'+(WEEKS[i].optional?' opt':'')+'" d="'+d+'"/>';
    if(weekDone(WEEKS[i-1]))lit+='<path class="seg ph-'+WEEKS[i-1].ph+'" d="'+d+'"/>';}
  for(i=0;i<n;i++){var w=WEEKS[i],p=P[i],done=weekDone(w);
    if(ex[w.n])marks+='<g class="flag ph-'+w.ph+'"><line x1="'+p.x+'" y1="'+(p.y-R-2)+'" x2="'+p.x+'" y2="'+(p.y-R-20)+'"/><path d="M'+p.x+' '+(p.y-R-20)+'h12l-3 4.5 3 4.5h-12z"/><text class="lbl" x="'+p.x+'" y="'+(p.y-R-25)+'">'+ex[w.n]+'</text></g>';
    stops+='<a href="#week-'+w.n+'" class="stop ph-'+w.ph+(done?' done':'')+(w.optional?' opt':'')+(i===cur?' now':'')+'" aria-label="Week '+w.n+': '+esc(w.title)+(done?', finished':'')+(i===cur?', you are here':'')+'"><title>Week '+w.n+': '+esc(w.title)+(w.optional?' (optional)':'')+'</title>'+
      (i===cur?'<circle class="pulse" cx="'+p.x+'" cy="'+p.y+'" r="'+(R+3)+'"/><circle class="ring" cx="'+p.x+'" cy="'+p.y+'" r="'+(R+5)+'"/>':'')+
      '<circle class="dot" cx="'+p.x+'" cy="'+p.y+'" r="'+R+'"/><text x="'+p.x+'" y="'+(p.y+1)+'">'+w.n+'</text></a>';}
  var y=P[cur];marks+='<g class="you"><rect x="'+(y.x-19)+'" y="'+(y.y+R+8)+'" width="38" height="17" rx="8.5"/><text x="'+y.x+'" y="'+(y.y+R+17)+'">YOU</text></g>';
  box.innerHTML='<svg viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" role="group" aria-label="Trail map of '+n+' weeks. You are on Week '+WEEKS[cur].n+'.">'+road+lit+marks+stops+'</svg>';
}
function buildHome(){
  $("hGoal").innerHTML=[2,3,4,5,6,7].map(function(n){return '<option value="'+n+'">'+n+'</option>';}).join("");
  $("hGoal").addEventListener("change",function(){state.goal=+this.value;persist();updateHome();});
  $("hToday").addEventListener("click",function(){var k=dayKey();if(!state.days[k]){state.days[k]=1;persist();updateHome();}});
  $("tLegend").innerHTML=Object.keys(PHASES).map(function(k){return '<span class="ph-'+k+'"><i></i>'+esc(PHASES[k].name)+'</span>';}).join("");
  if(window.ResizeObserver){trailRO=new ResizeObserver(function(){drawTrail(false);});trailRO.observe($("trail"));}
  buildBackup();
}
function updateHome(){
  var si=streakInfo(),wk=WEEKS[TODAY_I],core=ALL_IDS.filter(function(id){return state.done[id];}).length,pct=ALL_IDS.length?Math.round(core/ALL_IDS.length*100):0;
  var any=core||OPT_IDS.some(function(id){return state.done[id];})||si.total||Object.keys(state.done).length,allDone=WEEKS.every(weekDone);
  $("hTitle").textContent=allDone?"You've walked the whole trail":!any?"Learn Salesforce properly, one week at a time":wk.optional?"Core plan done. You're on optional Week "+wk.n:"Welcome back. You're on Week "+wk.n;
  $("hSub").textContent=!any?"Thirty-one self-paced weeks from your first org to Admin, Platform Developer and Agentforce Specialist, with 27 illustrated chapters, quizzes, interview prep and portfolio projects. No account needed: your progress stays in this browser.":"Week "+wk.n+": "+wk.title+". "+wk.goal;
  $("hGo").textContent=!any?"Start Week 0":"Continue Week "+wk.n;
  $("hPct").textContent=pct+"%";$("hStreak").textContent=si.streak;$("hDays").textContent=si.cur+"/"+state.goal;
  $("hGoal").value=String(state.goal);
  var tk=dayKey();
  $("hWeekDots").innerHTML=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(function(l,i){var dt=addDays(si.mon,i),k=dayKey(dt),on=!!state.days[k];
    return '<span class="'+(on?'on':'')+(k===tk?' today':'')+(k>tk?' fut':'')+'" title="'+l+' '+dt.getDate()+' '+MON[dt.getMonth()]+(on?': studied':'')+'"><i></i>'+l+'</span>';}).join("");
  var need=Math.max(0,state.goal-si.cur),msg;
  if(si.cur>=state.goal)msg="Weekly goal reached: your streak is "+plural(si.streak,"week")+". Extra days are a bonus, and rest is fine too.";
  else if(si.today)msg="Today counts. "+plural(need,"more study day")+" this week reaches your goal.";
  else if(si.streak>0)msg="Keep your "+si.streak+"-week streak going: "+plural(need,"more study day")+" by Sunday.";
  else msg="Tick any task today and it counts as a study day.";
  if(si.best>si.streak)msg+=" Your best so far: "+plural(si.best,"week")+".";
  $("hMsg").textContent=msg;
  var b=$("hToday");b.disabled=si.today;b.textContent=si.today?"Today counted":"I studied today";
  $("hWkN").textContent=wk.n;
  var next=wk.items.filter(function(it){return !state.done[it.id];}).slice(0,3);
  $("hNext").innerHTML=next.length?next.map(function(it){return taskHTML(it,"h");}).join(""):'<li class="muted" style="list-style:none;font-size:15px">Everything in this week is ticked. Mark it finished on <a href="#today">This week</a> to move on.</li>';
  drawTrail(true);
}
function buildFoot(){
  var s=(typeof SITE==="object"&&SITE)||{},bits=[],ok=function(u){return typeof u==="string"&&/^https:\/\//.test(u);};
  if(s.author)bits.push('Made by '+(ok(s.linkedin)?'<a href="'+esc(s.linkedin)+'" target="_blank" rel="noopener">'+esc(s.author)+'</a>':esc(s.author)));
  if(ok(s.repo))bits.push('<a href="'+esc(s.repo)+'" target="_blank" rel="noopener">Source on GitHub</a>: a star helps other learners find it');
  bits.push('<a href="https://www.prashantsinha.dev/privacy">Privacy</a>');
  $("siteFoot").innerHTML=(bits.length?'<p>'+bits.join(' · ')+'</p>':'')+'<p>An independent study guide, not affiliated with or endorsed by Salesforce, Inc. Salesforce, Trailhead, Agentforce, MuleSoft, Slack and Tableau are trademarks of Salesforce, Inc. Videos and articles belong to their creators.</p>';
}

/* ---------- menu: slide-in on small screens, collapsible sidebar on laptops ---------- */
function setNav(open){document.body.classList.toggle("nav-open",open);$("navOpen").setAttribute("aria-expanded",open?"true":"false");}
function buildMenu(){
  $("navOpen").addEventListener("click",function(){setNav(true);$("navClose").focus();});
  $("navClose").addEventListener("click",function(){setNav(false);$("navOpen").focus();});
  $("scrim").addEventListener("click",function(){setNav(false);});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&document.body.classList.contains("nav-open")){setNav(false);$("navOpen").focus();}});
  document.querySelectorAll("#rail a[href^='#']").forEach(function(a){a.addEventListener("click",function(){setNav(false);});});
  window.addEventListener("resize",function(){if(window.innerWidth>=1024&&document.body.classList.contains("nav-open"))setNav(false);});
  var tb=$("themeBtn");if(tb)tb.addEventListener("click",function(){var d=document.documentElement,n=d.getAttribute("data-theme")==="light"?"dark":"light";d.setAttribute("data-theme",n);try{localStorage.setItem("theme",n);}catch(e){}});
  var MK="sf-mastery-roadmap.railmin",b=$("railMin");
  try{if(localStorage.getItem(MK)==="1")document.body.classList.add("rail-min");}catch(e){}
  function sync(){var on=document.body.classList.contains("rail-min");b.setAttribute("aria-pressed",on?"true":"false");b.setAttribute("aria-label",on?"Expand menu":"Collapse menu");b.title=on?"Expand menu":"Collapse menu";}
  sync();
  b.addEventListener("click",function(){var on=document.body.classList.toggle("rail-min");try{localStorage.setItem(MK,on?"1":"0");}catch(e){}sync();});
}

/* ---------- routing ---------- */
var VIEWS=["home","today","roadmap","course","videos","interview","projects","explore","certs","trailhead","library"];
function route(){
  var h=(location.hash||"").replace(/^#/,""),view="home",target=null,nav=null;
  if(h==="lesson-1")h="ch-1";else if(h==="lesson-1-quiz")h="ch-1-quiz";
  var m=/^ch-(\d+)(?:-([a-z]+))?$/.exec(h);
  if(VIEWS.indexOf(h)>=0)view=h;
  else if(/^week-\d+$/.test(h)){view="roadmap";target=h;}
  else if(/^vg-[a-z]+$/.test(h)){view="videos";target=h;}
  else if(h==="certs-next"){view="certs";target=h;}
  else if(h==="backup"){view="home";target=h;}
  else if(m&&CH_BY[+m[1]]){ensureChapter(+m[1]);view="ch-"+m[1];nav="course";if(m[2])target=h;}
  else if(/^interview-[a-z]+$/.test(h)){view="interview";showModule(h.slice(10));}
  else if(/^project-[a-z0-9]+$/.test(h)&&PR_BY[h.slice(8)]){ensureProject(h.slice(8));view="project-"+h.slice(8);nav="projects";}
  if(view==="interview"&&!ivCurrent)showModule("admin");
  if((view==="home"||view==="today")&&currentWeek()!==TODAY_I){buildToday();refresh();}
  document.querySelectorAll("[data-view]").forEach(function(s){s.hidden=s.getAttribute("data-view")!==view;});
  var ft=$("siteFoot");if(ft&&ft.nextElementSibling)ft.parentNode.appendChild(ft);
  var navKey=nav||view;
  document.querySelectorAll("[data-nav]").forEach(function(a){if(a.getAttribute("data-nav")===navKey)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");});
  if(target){var el=$(target);if(el){if(el.tagName==="DETAILS")el.open=true;requestAnimationFrame(function(){el.scrollIntoView({block:"start"});window.scrollBy(0,-70);});}}
  else window.scrollTo(0,0);
}
window.addEventListener("hashchange",route);

/* ---------- boot ---------- */
buildMenu();buildToday();buildHome();buildFoot();buildRoadmap();buildCourse();buildVideos();buildInterview();buildProjects();buildExplore();buildCareer();buildCerts();buildRest();fillStatic();refresh();route();connectDb();
