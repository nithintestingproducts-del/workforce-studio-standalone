(function(){
"use strict";
var I = {
  home:'<path d="M3 9.5L10 4l7 5.5V16a1 1 0 01-1 1h-3.5v-4.5h-5V17H4a1 1 0 01-1-1z"/>',
  inbox:'<path d="M3 11l2-6h10l2 6v4a1 1 0 01-1 1H4a1 1 0 01-1-1z"/><path d="M3 11h4l1 2h4l1-2h4"/>',
  digits:'<rect x="3" y="5" width="14" height="10" rx="4"/><circle cx="8" cy="10" r=".6" fill="currentColor"/><circle cx="12" cy="10" r=".6" fill="currentColor"/>',
  auto:'<path d="M11 3L5 11h4l-1 6 6-8h-4z"/>',
  skills:'<path d="M10 3l1.8 4.2L16 9l-4.2 1.8L10 15l-1.8-4.2L4 9l4.2-1.8z"/>',
  activity:'<path d="M2.5 10h3l2-5 3 10 2-5h5"/>',
  monitor:'<path d="M3 15V9m4 6V5m4 10v-7m4 7V7"/>',
  plug:'<path d="M7 3v4M13 3v4M5 7h10v2a5 5 0 01-10 0zM10 14v3"/>',
  gear:'<circle cx="10" cy="10" r="2.5"/><path d="M10 2.5v2M10 15.5v2M2.5 10h2M15.5 10h2M4.7 4.7l1.4 1.4M13.9 13.9l1.4 1.4M4.7 15.3l1.4-1.4M13.9 6.1l1.4-1.4"/>',
  search:'<circle cx="9" cy="9" r="5"/><path d="M13 13l4 4"/>',
  plus:'<path d="M10 4v12M4 10h12"/>',
  bell:'<path d="M5 14V9a5 5 0 0110 0v5l1.5 2h-13zM8.5 18h3"/>',
  menu:'<rect x="3" y="4" width="14" height="12" rx="2"/><path d="M8 4v12"/>',
  arrow:'<path d="M4 10h11M11 6l4 4-4 4"/>',
  grid:'<rect x="3" y="3" width="6" height="6" rx="1.5"/><rect x="11" y="3" width="6" height="6" rx="1.5"/><rect x="3" y="11" width="6" height="6" rx="1.5"/><rect x="11" y="11" width="6" height="6" rx="1.5"/>'
};
function ic(n,s){s=s||18;return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+I[n]+'</svg>';}

var COL={blue:"#1f7bff",purple:"#9a5ce6",orange:"#f5a30a",pink:"#ff6fb5"};
var SH={
  concierge:['blue','<path d="M20 4c9 0 16 6 16 15s-7 15-16 15H8l2.5-6C6.5 25 4 22 4 19 4 10 11 4 20 4z"/>'],
  ticket:['blue','<path fill-rule="evenodd" d="M9 8h22a5 5 0 015 5v2.2a4.8 4.8 0 000 9.6V27a5 5 0 01-5 5H9a5 5 0 01-5-5v-2.2a4.8 4.8 0 000-9.6V13a5 5 0 015-5z"/>'],
  software:['purple','<rect x="4" y="4" width="32" height="32" rx="11"/>'],
  hardware:['purple','<path d="M9 5h22a5 5 0 015 5v18h-3.5v6h-6v-6h-11v6h-6v-6H4V10a5 5 0 015-5z"/>'],
  curator:['orange','<path d="M4 9.5q8-4.5 16 0 8-4.5 16 0V32q-8-4.5-16 0-8-4.5-16 0z"/>'],
  copilot:['blue','<circle cx="20" cy="20" r="16"/>'],
  architect:['purple','<path d="M5 35V20a15 15 0 0130 0v15z"/>'],
  insights:['pink','<path d="M20 4c2 0 3.200 1 4.200 3l10.600 21.500c1.400 3-.6 6.500-4 6.500H9.200c-3.400 0-5.400-3.500-4-6.500L15.800 7C16.800 5 18 4 20 4z"/>']
};
function av(k,s){s=s||40;var d=SH[k];var y=(k==="insights")?24:(k==="curator"?19:20);
 return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 40 40" aria-hidden="true"><g fill="'+COL[d[0]]+'">'+d[1]+'</g><rect x="13.500" y="'+(y-3.500)+'" width="4.200" height="7" rx="2.100" fill="#fff"/><rect x="22.300" y="'+(y-3.500)+'" width="4.200" height="7" rx="2.100" fill="#fff"/></svg>';}

var DIGITS=[
 {s:"workplace-concierge",k:"concierge",n:"Workplace Concierge",d:"Greets employees, answers what it can and routes the rest to the right Digit.",front:true},
 {s:"ticket-resolver",k:"ticket",n:"Ticket Resolver",d:"Fixes VPN, password, MFA and access issues so employees aren't left waiting."},
 {s:"software-handler",k:"software",n:"Software Handler",d:"Fulfils software and licence requests from ask to approval."},
 {s:"hardware-handler",k:"hardware",n:"Hardware Handler",d:"Fulfils laptop and device requests end to end."},
 {s:"knowledge-curator",k:"curator",n:"Knowledge Curator",d:"Keeps your knowledge base accurate by drafting and refreshing articles."},
 {s:"service-copilot",k:"copilot",n:"Service Copilot",d:"Helps your agents inside their tickets with suggested replies and next steps."},
 {s:"automation-architect",k:"architect",n:"Automation Architect",d:"Spots repeat work and recommends automations worth building."},
 {s:"insights-finder",k:"insights",n:"Insights Finder",d:"Finds patterns in your tickets and shows what to fix first."}
];
function dig(s){for(var i=0;i<DIGITS.length;i++)if(DIGITS[i].s===s)return DIGITS[i];}

var PAGES={
 inbox:{t:"Inbox",sub:"Approvals and handoffs your Digits need you for.",ico:"inbox"},
 automations:{t:"Automations",sub:"Tell your Digits what to do when something happens.",ico:"auto",
   e:["No automations yet","Pick a trigger, such as a ticket event, a schedule or a webhook. Then describe the outcome you want in plain words.","Connect a helpdesk to unlock triggers","#/integrations"]},
 skills:{t:"Skills",sub:"Teach your Digits a job once and reuse it everywhere.",ico:"skills",
   e:["No skills yet","A skill is a repeatable job, like checking a laptop warranty or summarising a week of tickets. Your Digits can share them.","Meet your Digits","#/digits"]},
 activity:{t:"Activity",sub:"Follow every conversation, action and handoff as it happens.",ico:"activity",
   e:["Nothing to follow yet","Once a Digit goes live, each thing it does shows up here, with who asked and what happened.","Start with Workplace Concierge","#/digits/workplace-concierge"]},
 monitor:{t:"Monitor",sub:"See how your Digits are performing.",ico:"monitor",
   e:["Performance fills in after your first live week","You'll see what your Digits resolved, how well it went and where people had to step in.","Connect your helpdesk","#/integrations"]},
 integrations:{t:"Integrations",sub:"Connect the places where people ask for help and where your work lives.",ico:"plug",
   e:["Nothing connected yet","Start with your helpdesk so your Digits can read and resolve tickets. Then add Slack or Teams so employees can reach them.",null,null]},
 settings:{t:"Settings",sub:"Your workspace, your team and what they can do.",ico:"gear",
   e:["Workspace settings land here","Members, roles, billing and usage will live on this page.",null,null]}
};

function $(i){return document.getElementById(i);}
function toast(m){var t=document.createElement("div");t.className="toast";t.textContent=m;$("toasts").appendChild(t);setTimeout(function(){t.remove();},2600);}
function soon(){toast("Prototype: this flow arrives in a later step.");}

function navItem(href,icon,label,extra,active){
 return '<a class="item'+(active?' active':'')+'" href="'+href+'"'+(active?' aria-current="page"':'')+'><span class="ic">'+ic(icon)+'</span>'+label+(extra||'')+'</a>';
}
function route(){var h=location.hash.replace(/^#\/?/,"");return h.split("/").filter(Boolean);}

function renderNav(r){
 var p=r[0]||"home";
 var logo='<svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="9" fill="#2a5bd7"/><path d="M16 6l2.400 6.600L25 15l-6.600 2.400L16 24l-2.400-6.600L7 15l6.600-2.400z" fill="#fff"/></svg>';
 var conc=(p==="digits"&&r[1]==="workplace-concierge");
 var all=(p==="digits"&&!conc);
 $("nav").innerHTML=
  '<a class="brand" href="#/home">'+logo+'<b>Workforce Studio</b></a>'+
  '<nav class="nav-scroll">'+
   navItem("#/home","home","Home","",p==="home")+
   navItem("#/inbox","inbox","Inbox",'<span class="badge" aria-label="3 items need attention">3</span>',p==="inbox")+
   '<div class="sub">Digits</div>'+
   '<a class="item digit'+(conc?' active':'')+'" href="#/digits/workplace-concierge">'+'<span class="ic">'+av("concierge",18)+'</span><span class="two">Workplace Concierge<small>Front door</small></span></a>'+
   '<a class="item more'+(all?' active':'')+'" href="#/digits"><span class="ic">'+ic("grid")+'</span>View all Digits</a>'+
   '<div class="sep"></div>'+
   navItem("#/automations","auto","Automations","",p==="automations")+
   navItem("#/skills","skills","Skills","",p==="skills")+
   '<div class="sep"></div>'+
   navItem("#/activity","activity","Activity","",p==="activity")+
   navItem("#/monitor","monitor","Monitor","",p==="monitor")+
   navItem("#/integrations","plug","Integrations","",p==="integrations")+
  '</nav>'+
  '<div class="nav-foot">'+
   navItem("#/settings","gear","Settings","",p==="settings")+
   '<div class="meter"><div class="meter-top"><span>Monthly usage</span></div><div class="bar" role="img" aria-label="Sample usage"><i></i></div></div>'+
   '<div class="user"><span class="avatar">NK</span><div><b>Nithin Kumar</b><span>Admin</span></div></div>'+
  '</div>';
}

function header(title,sub,left,cls){return '<div class="ph">'+(left||'')+'<div><h1 class="'+(cls||'')+'">'+title+'</h1><p>'+sub+'</p></div></div>';}

function empty(art,e){
 var acts=e[2]?'<a class="btn primary" href="'+e[3]+'">'+e[2]+ic("arrow",16)+'</a>':'<button class="btn primary" data-soon>Get started</button>';
 return '<section class="empty"><div class="ill">'+art+'</div><div><h2>'+e[0]+'</h2><p>'+e[1]+'</p><div class="acts">'+acts+'</div></div></section>';
}
function illo(name){
 return '<svg class="ill" viewBox="0 0 112 112" fill="none" stroke="#2a5bd7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="14" y="22" width="84" height="68" rx="14" fill="#fff" stroke="#c5d3f5"/><circle cx="56" cy="56" r="22" fill="#eaf0fd" stroke="#c5d3f5"/><g transform="translate(40 40) scale(1.6)" stroke="#2a5bd7">'+I[name]+'</g></svg>';
}

var VIEWS={
 home:function(){
  var steps=[
   {k:"ticket",t:"Connect your helpdesk so your Digits can start resolving tickets",p:"Once connected, Ticket Resolver can read incoming requests and fix the routine ones.",h:"#/integrations",a:"Connect helpdesk"},
   {k:"concierge",t:"Connect Slack or Teams so employees can reach your Digits",p:"People ask where they already work, and Workplace Concierge answers there.",h:"#/integrations",a:"Choose where to meet employees"},
   {k:"curator",t:"Point Knowledge Curator at your articles so answers stay accurate",p:"Your Digits answer from your own content, and flag what is out of date.",h:"#/digits/knowledge-curator",a:"Set up Knowledge Curator"},
   {k:"insights",t:"Review what your Digits handled this week",p:"See what was resolved, what needed a person and what to fix first.",h:"#/monitor",a:"Open Monitor"}
  ];
  var html='<div class="wrap">'+header("Good afternoon, Nithin","Four steps to get your Digits working for your employees.",'', 'hello')+'<div class="steps">';
  for(var i=0;i<steps.length;i++){var s=steps[i];
   html+='<a class="step" href="'+s.h+'"><div class="art">'+av(s.k,44)+'</div><h3>'+s.t+'</h3><p>'+s.p+'</p><span class="go">'+s.a+ic("arrow",16)+'</span></a>';}
  html+='</div><div class="sect">Your Digits <span>8</span></div><div class="crew">';
  for(var j=0;j<DIGITS.length;j++){html+='<a href="#/digits/'+DIGITS[j].s+'">'+av(DIGITS[j].k,26)+DIGITS[j].n+'</a>';}
  return html+'</div></div>';
 },
 digits:function(){
  var h='<div class="wrap">'+header("Digits","Eight workers, each with a job. Workplace Concierge is the front door.")+'<div class="list">';
  DIGITS.forEach(function(d){
   h+='<a class="row" href="#/digits/'+d.s+'">'+av(d.k,40)+'<div><b>'+d.n+'</b><p>'+d.d+'</p></div>'+(d.front?'<span class="status front">Front door</span>':'<span class="status">Not set up</span>')+'</a>';});
  return h+'</div></div>';
 },
 digit:function(s){
  var d=dig(s); if(!d) return VIEWS.nf();
  var art='<div class="ill">'+av(d.k,112)+'</div>';
  return '<div class="wrap">'+header(d.n,d.d,av(d.k,56))+'<section class="empty"><div class="ill">'+av(d.k,96)+'</div><div><h2>'+d.n+' isn\'t live yet</h2><p>Set it up and tell it what to take on first. You can change its jobs any time.</p><div class="acts"><button class="btn primary" data-soon>Set up '+d.n+'</button></div></div></section></div>';
 },
 inbox:function(){
  var rows=[["software","Software Handler","Approve a design-tool licence request","Waiting for approval"],["concierge","Workplace Concierge","An employee asked to speak to a person","Handoff"],["curator","Knowledge Curator","Review a drafted article before it publishes","Review"]];
  var h='<div class="wrap">'+header("Inbox",PAGES.inbox.sub)+'<p class="note">Sample items, to show how approvals and handoffs will look.</p><div class="list">';
  rows.forEach(function(r){h+='<div class="row inb">'+av(r[0],40)+'<div><b>'+r[2]+'</b><p>'+r[1]+'</p></div><span class="status">'+r[3]+'</span></div>';});
  return h+'</div></div>';
 },
 page:function(k){var p=PAGES[k];return '<div class="wrap">'+header(p.t,p.sub)+empty(illo(p.ico),p.e)+'</div>';},
 nf:function(){return '<div class="wrap">'+header("Page not found","That page doesn't exist.")+'<a class="btn primary" href="#/home">Back to Home</a></div>';}
};
function render(){
 var r=route(); if(!r.length){location.replace("#/home");return;}
 var p=r[0],v,crumb;
 if(p==="home"){v=VIEWS.home();crumb="Home";}
 else if(p==="digits"){ if(r[1]){v=VIEWS.digit(r[1]);var d=dig(r[1]);crumb='<span>Digits / </span>'+(d?d.n:"Not found");} else {v=VIEWS.digits();crumb="All Digits";}}
 else if(p==="inbox"){v=VIEWS.inbox();crumb="Inbox";}
 else if(PAGES[p]){v=VIEWS.page(p);crumb=PAGES[p].t;}
 else {v=VIEWS.nf();crumb="Not found";}
 $("crumb").innerHTML=crumb; $("page").innerHTML=v; $("page").scrollTop=0;
 document.title=(PAGES[p]?PAGES[p].t:(p==="digits"?"Digits":"Home"))+" · Workforce Studio";
 renderNav(r);
 Array.prototype.forEach.call(document.querySelectorAll("[data-soon]"),function(b){b.addEventListener("click",soon);});
}

/* chrome */
$("collapse").innerHTML=ic("menu"); $("searchIc").innerHTML=ic("search",16); $("plusIc").innerHTML=ic("plus",16); $("bell").innerHTML=ic("bell");
$("collapse").addEventListener("click",function(){$("app").classList.toggle("collapsed");});
var cm=$("createMenu");
cm.innerHTML='<button data-go="#/automations">New automation<small>Run a job when something happens</small></button><button data-go="#/skills">New skill<small>Teach your Digits a repeatable job</small></button><button data-go="#/integrations">New integration<small>Connect a helpdesk or chat tool</small></button>';
$("createBtn").addEventListener("click",function(e){e.stopPropagation();cm.hidden=!cm.hidden;});
cm.addEventListener("click",function(e){var b=e.target.closest("[data-go]");if(b){location.hash=b.getAttribute("data-go");cm.hidden=true;}});
document.addEventListener("click",function(){cm.hidden=true;$("results").hidden=true;});

var IDX=[["Home","#/home"],["Inbox","#/inbox"],["All Digits","#/digits"],["Automations","#/automations"],["Skills","#/skills"],["Activity","#/activity"],["Monitor","#/monitor"],["Integrations","#/integrations"],["Settings","#/settings"]].concat(DIGITS.map(function(d){return [d.n,"#/digits/"+d.s,d.k];}));
var q=$("q"),res=$("results");
q.addEventListener("input",function(){
 var v=q.value.trim().toLowerCase(); if(!v){res.hidden=true;return;}
 var m=IDX.filter(function(x){return x[0].toLowerCase().indexOf(v)>-1;}).slice(0,6);
 res.innerHTML=m.length?m.map(function(x,i){return '<a href="'+x[1]+'" class="'+(i?'':'on')+'">'+(x[2]?av(x[2],22):'')+x[0]+'<small>'+(x[2]?'Digit':'Page')+'</small></a>';}).join(''):'<div style="padding:10px;color:#7a8d9c">No matches</div>';
 res.hidden=false;
});
q.addEventListener("keydown",function(e){if(e.key==="Enter"){var a=res.querySelector("a.on");if(a){location.hash=a.getAttribute("href");q.value="";res.hidden=true;q.blur();}}if(e.key==="Escape"){res.hidden=true;q.blur();}});
res.addEventListener("click",function(){q.value="";res.hidden=true;});
$("search").addEventListener("click",function(e){e.stopPropagation();});
document.addEventListener("keydown",function(e){if(e.key==="/"&&document.activeElement.tagName!=="INPUT"){e.preventDefault();q.focus();}});
window.addEventListener("hashchange",render);
render();
})();
