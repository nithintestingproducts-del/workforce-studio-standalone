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
  upload:'<path d="M10 13V4M6.500 7.500L10 4l3.500 3.500M4 14v1.500a1 1 0 001 1h10a1 1 0 001-1V14"/>',
  repeat:'<path d="M4 9V8a2 2 0 012-2h9M12 3l3 3-3 3M16 11v1a2 2 0 01-2 2H5M8 17l-3-3 3-3"/>',
  chat:'<path d="M4 5a1 1 0 011-1h10a1 1 0 011 1v7a1 1 0 01-1 1H9l-4 3.500V13a1 1 0 01-1-1z"/>',
  chevl:'<path d="M12 4l-6 6 6 6"/>',
  hist:'<path d="M10 5.500V10l3 2M3.500 10a6.500 6.500 0 106.500-6.500A6.500 6.500 0 005 6M3 3.500V6h2.500"/>',
  side:'<rect x="3" y="4" width="14" height="12" rx="2"/><path d="M12 4v12"/>',
  send:'<path d="M10 15V5M5.500 9.500L10 5l4.500 4.500"/>',
  spark:'<path d="M10 3l1.800 4.200L16 9l-4.200 1.800L10 15l-1.800-4.200L4 9l4.200-1.800z"/>',
  down:'<path d="M5 8l5 5 5-5"/>',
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
   '<button type="button" class="newchat" id="newchat">'+ic("chat",16)+'New chat</button>'+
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

/* ---------- Home: setup checklist (reuses Workforce Studio's wo-* components, see setup-tpl.js) ---------- */
var WT=window.WOTPL;
var BTNCLS=(WT.items[0].match(/<button type="button" class="([^"]*)" data-variant="primary"/)||[])[1]||"";
var WORDS={3:"three steps to go",2:"two steps to go",1:"one step to go",0:"all steps done"};
var MODE_DONE={setup:[1],live:[0,1,2]};
function progHtml(n){
 var c=(n/4*113.1).toFixed(1);
 return '<div class="wo-progress r2"><h2>Get Ticket Resolver ready: <em>'+WORDS[4-n]+'</em></h2><span class="wo-count" aria-label="'+n+' of 4 completed">'+n+' / 4 completed<svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18"></circle><circle cx="20" cy="20" r="18" class="is-bar" stroke-dasharray="'+c+' 113.1" transform="rotate(-90 20 20)"></circle></svg></span></div>';
}
function itemHtml(i,done){
 var h=WT.items[i];
 if(done&&i!==1){h=h.replace(/<span class="wo-n">\d<span class="ro-sr"><\/span><\/span>/,WT.doneN).replace("wo-item is-open","wo-item is-done is-open");}
 return h;
}
function setOpen(el,open){
 el.setAttribute("data-state",open?"open":"closed"); el.classList.toggle("is-open",open);
 var b=el.querySelector("button[aria-expanded]"); b.setAttribute("aria-expanded",open?"true":"false"); b.setAttribute("data-state",open?"open":"closed");
 var s=el.querySelector("section"); s.setAttribute("data-state",open?"open":"closed"); s.setAttribute("aria-hidden",open?"false":"true");
 if(open)s.removeAttribute("inert");else s.setAttribute("inert","");
 s.classList.toggle("fw-py-100",open); s.classList.toggle("fw-grid-rows-[1fr]",open); s.classList.toggle("fw-opacity-100",open);
 s.classList.toggle("fw-grid-rows-[0fr]",!open); s.classList.toggle("fw-opacity-0",!open);
 var p=el.querySelector(".wo-chev path"); if(p)p.setAttribute("d",open?"M4 10l4-4 4 4":"M4 6l4 4 4-4");
}
function checklist(mode){
 var done=MODE_DONE[mode],h='<div class="fw-flex fw-flex-col fw-gap-50 wo-acc r3">';
 for(var i=0;i<4;i++)h+=itemHtml(i,done.indexOf(i)>-1);
 return progHtml(done.length)+h+'</div>';
}
function wireChecklist(root,mode){
 var items=root.querySelectorAll(".wo-item"),done=MODE_DONE[mode];
 var first=0;for(var k=0;k<4;k++){if(done.indexOf(k)<0){first=k;break;}}
 Array.prototype.forEach.call(items,function(el,i){
  setOpen(el,i===first);
  el.querySelector("button[aria-expanded]").addEventListener("click",function(){var open=el.getAttribute("data-state")==="open";Array.prototype.forEach.call(items,function(o){setOpen(o,false);});setOpen(el,!open);});
  var cta=el.querySelector(".wo-acts button"); if(cta)cta.addEventListener("click",soon);
 });
}

/* ---------- Ask AI panel (the existing dsc-assistant, setup variant) ---------- */
var CH={
 fs:{label:"Connect Freshservice so I can resolve tickets",logo:"assets/freshservice.svg",
  reply:"Sure. Add your Freshservice domain and I will start reading tickets. I only act on the ones Ticket Resolver can fix, and nothing goes live until you say so.",
  card:{title:"Connect Freshservice",logo:"assets/freshservice.svg",fields:[{l:"Freshservice domain",p:"yourcompany.freshservice.com"}],cta:"Connect",ok:"Connected. I can read your Freshservice tickets now."},follow:["slack","kb"]},
 zd:{label:"Connect Zendesk",ic:"plug",
  reply:"Sure. Add your Zendesk address and I will start reading tickets. Nothing is changed until you go live.",
  card:{title:"Connect Zendesk",ic:"plug",fields:[{l:"Zendesk address",p:"yourcompany.zendesk.com"}],cta:"Connect",ok:"Connected. I can read your Zendesk tickets now."},follow:["slack","kb"]},
 slack:{label:"Add Slack so employees can reach me",logo:"assets/slack.png",
  reply:"Pick the channel where employees will ask for help. They get answers where they already work.",
  card:{title:"Add Slack",logo:"assets/slack.png",fields:[{l:"Help channel",p:"#it-help"}],cta:"Add to Slack",ok:"Slack is added. Employees can message me in the help channel."},follow:["kb","job"]},
 teams:{label:"Add Microsoft Teams",logo:"assets/teams.png",
  reply:"Choose the team where employees will ask for help. They get answers inside Teams.",
  card:{title:"Add Microsoft Teams",logo:"assets/teams.png",fields:[{l:"Team or channel",p:"IT Support"}],cta:"Sign in with Microsoft",ok:"Teams is added. Employees can message me there."},follow:["kb","job"]},
 kb:{label:"Upload policies so answers stay accurate",ic:"upload",
  reply:"Share the policies you want me to answer from. I will point to them in each answer and flag any that look out of date.",
  card:{title:"Add knowledge",ic:"upload",drop:"Drop PDFs or docs here",logos:[["assets/confluence.png","Confluence"],["assets/google-drive.png","Google Drive"]],cta:"Choose files",ok:"Knowledge added. I will answer from it from now on."},follow:["job","fs"]},
 job:{label:"Hand me a recurring job",ic:"repeat",
  reply:"Describe the job in your own words and when it should run. I will show a preview before anything is saved.",
  card:{title:"Recurring job",ic:"repeat",fields:[{l:"What should I do?",p:"Every Monday, send me last week's open tickets by team",ta:true},{l:"When",p:"Mondays, 9:00 am"}],cta:"Preview job",ok:"Here is the preview. I will not run it until you approve."},follow:["fs","slack"]}
};
var SUG=[
 {t:"Which one should I add next?",s:"Based on your current ticket volume",ic:"spark",r:"Based on your ticket volume, Ticket Resolver is the strongest next add, it clears Level-1 queue work first. Opening its overview now.",to:"#/digits/ticket-resolver"},
 {t:"What does a digital worker do?",s:"A 2-minute explainer",ic:"plus",r:"A digital worker is a specialized agent with a clear job, for example Ticket Resolver sorts, summarizes, and replies on Level-1 tickets using your SOPs. You pick who joins; you don’t build from scratch."},
 {t:"Show me a video walkthrough",s:"See a worker go live, start to finish",ic:"play",r:"Here’s the walkthrough outline: activate a worker from your crew, connect knowledge & SOPs, wire apps, then set escalations. Ticket Resolver is the example end-to-end path, open Explore your crew when you’re ready."}
];
I.play='<circle cx="10" cy="10" r="7"/><path d="M8.500 7.500l4 2.500-4 2.500z"/>';
var PN={open:false,msgs:[],nid:0};
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");}
function chipMark(c){return c.logo?'<img src="'+c.logo+'" alt="" width="18" height="18">':'<span class="mk">'+ic(c.ic||"plug",16)+'</span>';}
function cardHtml(c,id){
 var h='<div class="gs" data-card="'+id+'"><div class="gs-h">'+chipMark(c)+'<b>'+c.title+'</b></div>';
 if(c.drop){h+='<div class="gs-drop">'+ic("upload",18)+'<span>'+c.drop+'</span></div><div class="gs-logos">Or connect '+c.logos.map(function(l){return '<span><img src="'+l[0]+'" alt="" width="16" height="16">'+l[1]+'</span>';}).join('')+'</div>';}
 (c.fields||[]).forEach(function(f){h+='<label class="gs-f"><span>'+f.l+'</span>'+(f.ta?'<textarea class="dsc-assistant-input" rows="3" placeholder="'+esc(f.p)+'"></textarea>':'<input class="dsc-assistant-input" placeholder="'+esc(f.p)+'">')+'</label>';});
 return h+'<button type="button" class="'+BTNCLS+' gs-cta" data-ok="'+esc(c.ok)+'">'+c.cta+'</button></div>';
}
function renderPanel(){
 var dock=$("dock");
 if(!PN.open){dock.innerHTML="";document.getElementById("app").classList.remove("panel-open");$("askBtn").setAttribute("aria-pressed","false");return;}
 document.getElementById("app").classList.add("panel-open");$("askBtn").setAttribute("aria-pressed","true");
 var empty=PN.msgs.length===0,h='';
 h+='<aside class="dsc-assistant m-slide-x is-setup" aria-label="AI Assistant"><header class="dsc-assistant-header"><div class="dsc-assistant-heading"><button type="button" class="dsc-icon-btn" aria-label="Back" data-p="close">'+ic("chevl",20)+'</button><h2 class="dsc-assistant-title">Ask AI</h2></div><div class="dsc-assistant-actions"><button type="button" class="dsc-icon-btn" aria-label="Chat history" data-p="hist">'+ic("hist",20)+'</button><button type="button" class="dsc-icon-btn" aria-label="New chat" data-p="new">'+ic("plus",20)+'</button><button type="button" class="dsc-icon-btn" aria-label="Collapse assistant" data-p="close">'+ic("side",20)+'</button></div></header>';
 h+='<div class="dsc-assistant-body" id="pbody">';
 if(empty)h+='<div class="dsc-assistant-setup-empty"><div class="dsc-assistant-mark"><img src="assets/freddy.svg" alt="" width="48" height="48"></div></div>';
 else{h+='<ul class="dsc-assistant-messages">';PN.msgs.forEach(function(m){
   if(m.role==="typing")h+='<li class="dsc-assistant-message"><span class="dsc-assistant-typing">…</span></li>';
   else h+='<li class="dsc-assistant-message'+(m.role==="user"?' is-user':'')+'">'+esc(m.text)+(m.card||'')+'</li>';});
  h+='</ul>';}
 h+='</div>';
 if(empty){h+='<div class="dsc-assistant-suggestions">';SUG.forEach(function(s,i){h+='<button type="button" class="dsc-assistant-suggestion" data-sug="'+i+'"><span class="dsc-assistant-suggestion-icon">'+ic(s.ic,18)+'</span><span class="dsc-assistant-suggestion-copy"><span class="dsc-assistant-suggestion-title">'+s.t+'</span><span class="dsc-assistant-suggestion-sub">'+s.s+'</span></span></button>';});h+='</div>';}
 var pr=empty?["fs","slack","kb","job"]:(PN.follow||[]);
 if(pr.length){h+='<div class="dsc-assistant-prompts">';pr.forEach(function(k){h+='<button type="button" class="dsc-assistant-prompt" data-chip="'+k+'">'+ic("spark",16)+'<span>'+CH[k].label+'</span></button>';});h+='</div>';}
 h+='<form class="dsc-assistant-composer" id="pform"><label class="sr-only" for="pin">Ask the assistant</label><input id="pin" class="dsc-assistant-input" placeholder="Ask me anything" autocomplete="off"><button type="submit" class="dsc-assistant-send" aria-label="Send">'+ic("send",16)+'</button></form></aside>';
 dock.innerHTML=h;
 var b=$("pbody");b.scrollTop=b.scrollHeight;
}
function pushBot(text,card,follow){
 var id=++PN.nid;PN.msgs.push({role:"typing",id:id});renderPanel();
 setTimeout(function(){PN.msgs=PN.msgs.map(function(m){return m.id===id?{role:"bot",text:text,card:card||""}:m;});if(follow)PN.follow=follow;renderPanel();},420);
}
function ask(text,chip){
 PN.open=true;PN.follow=null;PN.msgs.push({role:"user",text:text});
 if(chip&&CH[chip]){pushBot(CH[chip].reply,cardHtml(CH[chip].card,chip),CH[chip].follow);}
 else{pushBot("Got it. I’ll look into “"+text+"” for this setup.","",["fs","slack","kb"]);}
}
function openPanel(fresh){if(fresh){PN.msgs=[];PN.follow=null;}PN.open=true;renderPanel();var i=$("pin");if(i)i.focus();}
function closePanel(){PN.open=false;renderPanel();}
$("dock").addEventListener("click",function(e){
 var t=e.target.closest("[data-p],[data-sug],[data-chip],.gs-cta");if(!t)return;
 if(t.dataset.p==="close")closePanel();
 else if(t.dataset.p==="new")openPanel(true);
 else if(t.dataset.p==="hist")toast("Prototype: chat history is not part of this step.");
 else if(t.dataset.sug!==undefined){var s=SUG[+t.dataset.sug];PN.msgs.push({role:"user",text:s.t});pushBot(s.r);if(s.to)setTimeout(function(){location.hash=s.to;},900);}
 else if(t.dataset.chip){ask(CH[t.dataset.chip].label,t.dataset.chip);}
 else if(t.classList.contains("gs-cta")){t.disabled=true;t.textContent="Done";var f=t.closest(".gs");f.classList.add("is-done");var ok=t.getAttribute("data-ok");pushBot(ok,"",PN.follow);}
});
$("dock").addEventListener("submit",function(e){e.preventDefault();var i=$("pin");var v=i.value.trim();if(!v)return;ask(v);});
$("askBtn").addEventListener("click",function(){if(PN.open)closePanel();else openPanel(false);});

/* ---------- Home views ---------- */
function chipsHtml(sm){
 var h='<div class="chips'+(sm?' sm':'')+'">';
 ["fs","zd","slack","teams","kb","job"].forEach(function(k){var c=CH[k];h+='<button type="button" class="chip" data-chip="'+k+'">'+chipMark(c)+'<span>'+c.label+'</span></button>';});
 return h+'</div>';
}
function greet(){var h=new Date().getHours();return (h<12?"Good morning":h<18?"Good afternoon":"Good evening")+", Nithin";}
function composerHtml(sm){
 return '<form class="composer'+(sm?' sm':'')+'" data-composer><label class="sr-only" for="hq">Ask Workforce Studio</label><textarea id="hq" rows="'+(sm?1:3)+'" placeholder="Ask Workforce Studio to set something up, or describe a job for your Digits…"></textarea><button type="submit" class="send" aria-label="Send">'+ic("send",18)+'</button></form>';
}
function wireHome(){
 Array.prototype.forEach.call(document.querySelectorAll("[data-composer]"),function(f){
  var ta=f.querySelector("textarea");
  f.addEventListener("submit",function(e){e.preventDefault();var v=ta.value.trim();if(v){ask(v);ta.value="";renderPanel();}else openPanel(false);});
  ta.addEventListener("keydown",function(e){if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();f.requestSubmit();}});
 });
 Array.prototype.forEach.call(document.querySelectorAll("#page .chip"),function(c){c.addEventListener("click",function(){var k=c.dataset.chip;ask(CH[k].label,k);});});
}
function homeSetup(){
 return '<div class="wrap home"><h1 class="hello">'+greet()+'</h1>'+composerHtml(false)+chipsHtml(false)+'<div class="sect gs-sect">Get started</div><div class="wo" id="wo">'+checklist("setup")+'</div></div>';
}
function homeLive(){
 var done=MODE_DONE.live.length;
 var ring='<svg width="22" height="22" viewBox="0 0 40 40" aria-hidden="true" class="ring"><circle cx="20" cy="20" r="18"></circle><circle cx="20" cy="20" r="18" class="is-bar" stroke-dasharray="'+(done/4*113.1).toFixed(1)+' 113.1" transform="rotate(-90 20 20)"></circle></svg>';
 var needs=[["software","Approve a design-tool licence request","Software Handler","Waiting for approval"],["concierge","An employee asked to speak to a person","Workplace Concierge","Handoff"],["curator","Review a drafted article before it publishes","Knowledge Curator","Review"]];
 var imp=[["Accessory requests take 22 h and are handled by hand","47 tickets a week","Saves 8–12 h a week"],["Locked accounts are unlocked by hand","72 tickets a week","Saves 7–10 h a week"],["New joiners wait 30 h for their accounts","28 tickets a week","Saves 7–9 h a week"]];
 var h='<div class="wrap home live"><button type="button" class="banner" id="banner" aria-expanded="false">'+ring+'<span><b>Setup '+done+' of 4 done</b><i>·</i>Finish setup</span>'+ic("arrow",16)+'</button><div class="wo banner-body" id="bbody" hidden>'+checklist("live")+'</div>';
 h+='<h1 class="hello sm">'+greet()+'</h1>'+composerHtml(true)+chipsHtml(true);
 h+='<div class="sect">Needs you <span>'+needs.length+'</span><a class="more" href="#/inbox">Open Inbox'+ic("arrow",14)+'</a></div><div class="list">';
 needs.forEach(function(n){h+='<a class="row inb" href="#/inbox">'+av(n[0],40)+'<div><b>'+n[1]+'</b><p>'+n[2]+'</p></div><span class="status">'+n[3]+'</span></a>';});
 h+='</div><div class="sect">This week <span class="sample">Sample data</span></div><div class="stats"><div><b>331</b><span>conversations answered</span></div><div><b>40</b><span>tickets with suggested replies</span></div><div><b>7</b><span>articles drafted</span></div></div>';
 h+='<div class="sect">Suggested improvements <span class="sample">Sample data</span></div><div class="imps">';
 imp.forEach(function(m){h+='<div class="imp"><div><b>'+m[0]+'</b><p>'+m[1]+'</p></div><div class="imp-f"><span>'+m[2]+'</span><button type="button" class="btn" data-soon>Preview</button></div></div>';});
 h+='</div><div class="sect">Your Digits <span>8</span></div><div class="crew">';
 DIGITS.forEach(function(d){h+='<a href="#/digits/'+d.s+'">'+av(d.k,26)+d.n+'</a>';});
 return h+'</div></div>';
}
VIEWS.home=function(mode){return mode==="live"?homeLive():homeSetup();};
function afterHome(mode){
 wireHome();
 var wo=$("wo");if(wo)wireChecklist(wo,"setup");
 var bb=$("bbody");if(bb){wireChecklist(bb,"live");$("banner").addEventListener("click",function(){var o=bb.hidden;bb.hidden=!o;$("banner").setAttribute("aria-expanded",o?"true":"false");$("banner").classList.toggle("is-open",o);});}
}
function renderSeg(r){
 var s=$("homeSeg");if(r[0]!=="home"){s.hidden=true;return;}
 var m=r[1]==="live"?"live":"setup";s.hidden=false;
 s.innerHTML='<span class="seg-l">Prototype</span><a href="#/home/setup" class="'+(m==="setup"?"on":"")+'">Setting up</a><a href="#/home/live" class="'+(m==="live"?"on":"")+'">Live</a>';
}

function render(){
 var r=route(); if(!r.length){location.replace("#/home/setup");return;}
 var p=r[0],v,crumb;
 if(p==="chat"){location.replace("#/home");setTimeout(function(){openPanel(true);},0);return;}
 if(p==="home"){var hm=r[1]==="live"?"live":"setup";v=VIEWS.home(hm);crumb="Home";}
 else if(p==="digits"){ if(r[1]){v=VIEWS.digit(r[1]);var d=dig(r[1]);crumb='<span>Digits / </span>'+(d?d.n:"Not found");} else {v=VIEWS.digits();crumb="All Digits";}}
 else if(p==="inbox"){v=VIEWS.inbox();crumb="Inbox";}
 else if(PAGES[p]){v=VIEWS.page(p);crumb=PAGES[p].t;}
 else {v=VIEWS.nf();crumb="Not found";}
 $("crumb").innerHTML=crumb; $("page").innerHTML=v; $("page").scrollTop=0;
 document.title=(PAGES[p]?PAGES[p].t:(p==="digits"?"Digits":"Home"))+" · Workforce Studio";
 renderNav(r);renderSeg(r);if(p==="home")afterHome(r[1]==="live"?"live":"setup");var nc=$("newchat");if(nc)nc.addEventListener("click",function(){openPanel(true);});
 Array.prototype.forEach.call(document.querySelectorAll("[data-soon]"),function(b){b.addEventListener("click",soon);});
}

/* chrome */
$("collapse").innerHTML=ic("menu"); $("searchIc").innerHTML=ic("search",16); $("plusIc").innerHTML=ic("plus",16); $("bell").innerHTML=ic("bell");$("askBtn").innerHTML='<img src="assets/freddy.svg" alt="" width="20" height="20">';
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
