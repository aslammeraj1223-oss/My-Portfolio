/* ============ EDIT YOUR CONTENT HERE ============ */
const D = {
  name: "Merajul Islam", initials: "MI",
  roles: ["AWS Cloud Enthusiast","Full-Stack Developer","Docker & Serverless Builder","Business Development Associate"],
  tagline: "Computer Science graduate building and deploying cloud-hosted applications, and connecting technical solutions to business needs.",
  summary: [
    "I'm a Computer Science and Engineering student at Lovely Professional University (B.Tech, 2022–2026) with hands-on experience in AWS infrastructure (EC2, S3, RDS), Docker containerization, full-stack development and cloud security basics (IAM, VPC, security groups).",
    "I have deployed cloud-hosted applications, built a serverless image-processing app, and published an Android game on the Amazon Appstore.",
    "Alongside engineering, I worked as a Business Development Associate at Jyesta Corporate in inside sales and EdTech consulting. I'm now looking for Cloud Sales or Business Development roles where cloud knowledge and client communication work together."
  ],
  email: "aslammeraj69@gmail.com",
  linkedin: "https://linkedin.com/in/merajul-islam-1b3a5b186/",
  github: "https://github.com/aslammeraj1223-oss",
  location: "",            // TODO: e.g. "Punjab, India"
  photo: "assets/images/profile.jpg",
  resume: "assets/Merajul_Islam_CV.pdf",
  resumeName: "Merajul_Islam_CV.pdf",
  formEndpoint: "",        // TODO: Formspree URL, e.g. "https://formspree.io/f/xxxx". Empty = opens your email app
  stats: [{l:"Projects",v:3},{l:"AWS services used",v:5},{l:"Android downloads",v:100,s:"+"},{l:"Months in sales role",v:2}],
  skills: {
    "Programming": ["C","C++","Java","Python","JavaScript"],
    "Web": ["HTML","CSS","Bootstrap","React","Node.js"],
    "Cloud & DevOps": ["AWS EC2","AWS S3","AWS RDS","AWS Lambda","Docker","IAM","VPC","Security Groups"],
    "Databases": ["MySQL","MongoDB"],
    "Operating systems": ["Linux","Windows","macOS"],
    "Sales tools": ["HubSpot CRM","Salesforce","LinkedIn Sales Navigator"],
    "Soft skills": ["Problem-solving","Team player","Adaptability"]
  },
  aws: [
    {n:"EC2",t:"Virtual servers",o:"Resizable virtual machines in the cloud.",u:["Hosting web applications","Running containers with Docker"],f:"Provides the compute layer your application runs on."},
    {n:"S3",t:"Object storage",o:"Scalable storage for files such as images and backups.",u:["Storing user uploads","Serving static assets"],f:"The storage layer; it can trigger Lambda functions on upload."},
    {n:"RDS",t:"Managed databases",o:"Managed relational databases (such as MySQL) with backups handled for you.",u:["Application data","Transactional workloads"],f:"The database layer, usually inside a private subnet."},
    {n:"Lambda",t:"Serverless compute",o:"Runs code in response to events without managing servers.",u:["Resizing images after upload","Event-driven automation"],f:"Glue between services; runs only when triggered."},
    {n:"IAM",t:"Access management",o:"Controls who and what can access which AWS resources.",u:["Least-privilege roles","Service permissions"],f:"Every service call is authorised through IAM."},
    {n:"VPC",t:"Private networking",o:"An isolated virtual network for your resources.",u:["Public and private subnets","Network isolation"],f:"Defines how EC2, RDS and others connect."},
    {n:"Security Groups",t:"Traffic rules",o:"Virtual firewalls that allow or block traffic to resources.",u:["Allow only port 80/443 publicly","Restrict database access to the app"],f:"Attached to EC2 and RDS to control inbound and outbound traffic."}
  ],
  experience: [
    {co:"Jyesta Corporate Pvt. Ltd",role:"Business Development Associate (BDA)",when:"Apr 2026 – Jun 2026",
     pts:["Inside sales and EdTech consulting: B2C direct sales, outbound prospecting, high-volume cold calling","Lead qualification, consultative counseling, educational upselling and admission funnels","Objection handling with prospective students and parents","Lead tracking in HubSpot CRM, Salesforce and LinkedIn Sales Navigator"],
     tech:["HubSpot CRM","Salesforce","LinkedIn Sales Navigator"]},
    {co:"",role:"Cloud Computing & DevOps SDE Intern",when:"Jun 2024",   // TODO: add company name and exact dates
     pts:["Gained hands-on experience in AWS cloud services, containerization and development automation","Developed and deployed a web application using Docker and AWS services"],
     tech:["EC2","S3","RDS","Lambda","Docker"]}
  ],
  projects: [
    {id:"p1",title:"Serverless Web Application (AWS & S3)",cat:"Cloud",when:"",
     desc:"A lightweight, scalable and cost-effective serverless web app. Users upload images, which are processed and stored in Amazon S3.",
     feats:["Image upload and storage in Amazon S3","AWS Lambda automatically resizes images and generates thumbnails"],
     tech:["Amazon S3","AWS Lambda","Docker"],github:"",demo:"",
     arch:"Upload → Amazon S3 → AWS Lambda (resize / thumbnail) → S3 storage.",
     problem:"",solution:"",contribution:"",challenges:"",results:""},
    {id:"p2",title:"Color Match Android Game",cat:"Mobile",when:"Apr 2025",
     desc:"An Android game where users match colors under time constraints. Live on the Amazon Appstore.",
     feats:["UI/UX built with XML","Real-time scoring logic","100+ downloads in the first month"],
     tech:["Java","XML","Android"],github:"",demo:"",   // TODO: Amazon Appstore link
     arch:"",problem:"",solution:"",contribution:"",challenges:"",results:"100+ downloads within the first month of launch."},
    {id:"p3",title:"Docker + AWS Web Application",cat:"Cloud",when:"Jun 2024",
     desc:"Web application developed and deployed with Docker and AWS services during my Cloud Computing & DevOps internship.",
     feats:["Containerized with Docker","Deployed on AWS (EC2, S3, RDS, Lambda)"],
     tech:["Docker","EC2","S3","RDS","Lambda"],github:"",demo:"",
     arch:"",problem:"",solution:"",contribution:"",challenges:"",results:""}
  ],
  education: [
    {s:"Lovely Professional University",d:"B.Tech, Computer Science and Engineering",w:"Aug 2022 – Aug 2026"},
    {s:"Concept Junior College",d:"Intermediate",w:"2018 – 2020"},
    {s:"Mowamari High School",d:"Matriculation",w:"2007 – 2018"}
  ],
  certs: [],   // e.g. {t:"AWS Cloud Practitioner",o:"Amazon Web Services",d:"2026",id:"",img:"",link:""}
  strengths: [
    ["Consultative selling","Guiding prospects to the right option through questions, not scripts."],
    ["Client relationship management","Following up and tracking every lead in a CRM."],
    ["Lead qualification","Identifying genuine need before investing time."],
    ["Objection handling","Addressing concerns calmly and with facts."],
    ["Problem-solving","Breaking technical and customer problems into steps."],
    ["Teamwork and adaptability","Learning new tools and domains quickly."]
  ]
};
/* ============ APP CODE ============ */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const tags=a=>`<div class="tags">${a.map(t=>`<span class="tag">${esc(t)}</span>`).join("")}</div>`;
const todo='<span class="todo">Details coming soon.</span>';
const sec=(h,v)=>`<h4>${h}</h4><p>${v?esc(v):todo}</p>`;
const ext=(u,t)=>u?`<a class="btn sm" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${t}</a>`:"";
const reduceMotion=matchMedia("(prefers-reduced-motion:reduce)").matches;

/* nav */
const nav=[["home","Home"],["about","About"],["skills","Skills"],["aws","AWS"],["experience","Experience"],["projects","Projects"],["education","Education"],["contact","Contact"]];
$("#links").innerHTML=nav.map(n=>`<a class="l" href="#${n[0]}">${n[1]}</a>`).join("")+
 `<button class="btn sm" data-open="resumeD">Resume</button><a class="btn sm p" href="#contact">Let's talk</a>`;
function closeMenu(returnFocus=false){
 $("#links").classList.remove("open");
 $("#burger").setAttribute("aria-expanded","false");
 $("#burger").setAttribute("aria-label","Open menu");
 if(returnFocus)$("#burger").focus();
}
$("#burger").onclick=e=>{
 const open=$("#links").classList.toggle("open");
 e.currentTarget.setAttribute("aria-expanded",String(open));
 e.currentTarget.setAttribute("aria-label",open?"Close menu":"Open menu");
};
$("#links").onclick=e=>{if(e.target.closest("a,button"))closeMenu()};
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&$("#links").classList.contains("open"))closeMenu(true)});
document.title=`${D.name} | AWS Cloud & Full-Stack Developer`;
$("#logo").textContent=D.initials;$("#hName").textContent=D.name;$("#fName").textContent=D.name;
$("#hTag").textContent=D.tagline;$("#yr").textContent=new Date().getFullYear();
$("#orbTxt").innerHTML=D.photo?`<img src="${esc(D.photo)}" alt="Portrait of ${esc(D.name)}" width="460" height="460" loading="lazy" decoding="async">`:D.initials;

/* socials */
const socials=[["LinkedIn",D.linkedin],["GitHub",D.github],["Email",D.email&&"mailto:"+D.email]].filter(x=>x[1]);
$("#soc").innerHTML=socials.map(s=>`<a href="${esc(s[1])}" target="_blank" rel="noopener">${s[0]}</a>`).join("");
$("#fLinks").innerHTML=$("#soc").innerHTML;
$("#ci").innerHTML=[["Email",D.email,"mailto:"+D.email],["LinkedIn","View profile",D.linkedin],["GitHub",D.github&&"View profile",D.github],["Location",D.location,""]]
 .filter(c=>c[1]).map(c=>`<div><small class="contact-label">${c[0]}</small><br>${c[2]?`<a href="${esc(c[2])}" target="_blank" rel="noopener noreferrer">${esc(c[1])}</a>`:esc(c[1])}</div>`).join("");

/* typing */
(()=>{const el=$("#typed");
 if(reduceMotion){el.textContent=D.roles[0];return}
 let r=0,i=0,del=false;
 (function t(){const w=D.roles[r];el.textContent=w.slice(0,i);
  if(!del&&i===w.length){del=true;return setTimeout(t,1400)}
  if(del&&i===0){del=false;r=(r+1)%D.roles.length}
  i+=del?-1:1;setTimeout(t,del?35:70)})();})();

/* about + stats */
$("#aboutTxt").innerHTML=D.summary.map(p=>`<p>${esc(p)}</p>`).join("");
$("#stats").innerHTML=D.stats.map(s=>`<div class="stat"><b data-n="${s.v}" data-s="${s.s||""}">0</b><small>${esc(s.l)}</small></div>`).join("");
const count=el=>{const n=+el.dataset.n,s=el.dataset.s;if(reduceMotion){el.textContent=n+s;return}let c=0;const st=Math.max(1,Math.ceil(n/40));
 const iv=setInterval(()=>{c=Math.min(n,c+st);el.textContent=c+(c===n?s:"");if(c===n)clearInterval(iv)},30)};

/* skills */
$("#skillGrid").innerHTML=Object.entries(D.skills).map(([k,v])=>`<div class="card rv"><h3>${esc(k)}</h3>${tags(v)}</div>`).join("");
/* aws */
$("#awsGrid").innerHTML=D.aws.map((a,i)=>`<button class="card svc rv" data-aws="${i}"><b>${esc(a.n)}</b><h3>${esc(a.t)}</h3><p>${esc(a.o)}</p></button>`).join("");
/* experience */
$("#expList").innerHTML=D.experience.map(e=>`<article class="card rv"><div class="date">${esc(e.when)}</div><h3>${esc(e.role)}</h3><p>${e.co?esc(e.co):'<span class="todo">Company name coming soon</span>'}</p><ul>${e.pts.map(p=>`<li>${esc(p)}</li>`).join("")}</ul>${tags(e.tech)}</article>`).join("");
/* education */
$("#eduList").innerHTML=D.education.map(e=>`<article class="card rv"><div class="date">${esc(e.w)}</div><h3>${esc(e.s)}</h3><p>${esc(e.d)}</p></article>`).join("");
/* strengths */
$("#strGrid").innerHTML=D.strengths.map(s=>`<div class="card rv"><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></div>`).join("");
/* certs */
if(D.certs.length){$("#certifications").classList.remove("hide");
 $("#certGrid").innerHTML=D.certs.map(c=>`<div class="card"><h3>${esc(c.t)}</h3><p>${esc(c.o)} · ${esc(c.d)}</p>${c.id?`<p>ID: ${esc(c.id)}</p>`:""}<div class="row cert-actions">${ext(c.link,"Verify")}</div></div>`).join("")}

/* projects + filter */
const cats=["All",...new Set(D.projects.map(p=>p.cat))];
$("#filters").innerHTML=cats.map((c,i)=>`<button class="btn sm" aria-pressed="${i===0}" data-cat="${c}">${c}</button>`).join("");
let rio;
function drawProj(c="All"){
 $("#projGrid").innerHTML=D.projects.filter(p=>c==="All"||p.cat===c).map(p=>`<article class="card proj rv"><div class="date">${esc(p.cat)}${p.when?" · "+esc(p.when):""}</div><h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p>${tags(p.tech)}<div class="row"><button class="btn sm p" data-proj="${p.id}">View details</button>${ext(p.github||D.github,p.github?"GitHub":"GitHub profile")}${p.demo?ext(p.demo,"Live demo"):'<span class="link-placeholder">Live demo not provided</span>'}</div></article>`).join("");
 if(rio)$$(".rv:not(.in)").forEach(el=>rio.observe(el))}
drawProj();
$("#filters").onclick=e=>{const b=e.target.closest("[data-cat]");if(!b)return;
 $$("#filters button").forEach(x=>x.setAttribute("aria-pressed",x===b));drawProj(b.dataset.cat)};

/* dialogs */
const head=(id,t)=>`<div class="mh"><h3 id="${id}" class="dialog-title">${esc(t)}</h3><button class="x" data-close aria-label="Close">×</button></div>`;
function openD(d){d.showModal()}
document.addEventListener("click",e=>{
 const c=e.target.closest("[data-close]");if(c)return c.closest("dialog").close();
 const dlg=e.target;if(dlg.tagName==="DIALOG"){dlg.close();return}   // click outside
 const o=e.target.closest("[data-open]");
 if(o){const id=o.dataset.open;
  if(id==="resumeD")resumeModal();
  if(id==="aboutD")$("#aboutD").innerHTML=head("abT","About me")+`<div class="mb about-dialog-copy">${D.summary.map(p=>`<p>${esc(p)}</p>`).join("")}</div>`;
  openD($("#"+id))}
 const p=e.target.closest("[data-proj]");if(p)projModal(D.projects.find(x=>x.id===p.dataset.proj));
 const a=e.target.closest("[data-aws]");if(a)awsModal(D.aws[a.dataset.aws]);
});
function projModal(p){
 const panes={
  Overview:sec("Overview",p.desc)+sec("Problem",p.problem)+sec("Solution",p.solution)+sec("My contribution",p.contribution)+sec("Challenges",p.challenges)+sec("Results",p.results),
  Architecture:sec("Architecture",p.arch),
  Technologies:`<h4>Technologies</h4>${tags(p.tech)}`,
  Features:`<h4>Key features</h4><ul>${p.feats.map(f=>`<li>${esc(f)}</li>`).join("")}</ul>`};
 const d=$("#projD");
 d.innerHTML=head("pT",p.title)+`<div class="mb"><div class="tabs" role="tablist">${Object.keys(panes).map((k,i)=>`<button role="tab" aria-selected="${i===0}" data-tab="${k}">${k}</button>`).join("")}</div><div id="pane">${panes.Overview}</div><div class="row project-actions">${ext(p.github||D.github,p.github?"GitHub":"GitHub profile")}${p.demo?ext(p.demo,"Live demo"):'<span class="link-placeholder">Live demo not provided</span>'}</div></div>`;
 d.onclick=e=>{const t=e.target.closest("[data-tab]");if(!t)return;
  d.querySelectorAll("[data-tab]").forEach(x=>x.setAttribute("aria-selected",x===t));$("#pane").innerHTML=panes[t.dataset.tab]};
 openD(d)}
function awsModal(a){const d=$("#awsD");
 d.innerHTML=head("aT","Amazon "+a.n+" · "+a.t)+`<div class="mb"><h4>What it is</h4><p>${esc(a.o)}</p><h4>Use cases</h4><ul>${a.u.map(u=>`<li>${esc(u)}</li>`).join("")}</ul><h4>Where it fits</h4><p>${esc(a.f)}</p></div>`;openD(d)}
function resumeModal(){const d=$("#resumeD");
 d.innerHTML=head("rT","Resume")+`<div class="mb"><div id="rBody"><p class="todo">Loading resume…</p></div></div>`;
 fetch(D.resume).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>{const u=URL.createObjectURL(b);
  $("#rBody").innerHTML=`<iframe src="${u}" title="Resume preview"></iframe><div class="row resume-actions"><a class="btn p" href="${u}" download="${esc(D.resumeName||"resume.pdf")}">Download PDF</a><a class="btn" href="${u}" target="_blank" rel="noopener noreferrer">Open in new tab</a></div>`})
 .catch(()=>{$("#rBody").innerHTML=`<p>Resume could not be loaded. Check the <b>resume</b> value in the data block.</p>`})}

/* contact form */
const rules={fn:v=>v.trim().length>=2||"Enter your name (2+ characters).",fe:v=>/^\S+@\S+\.\S+$/.test(v)||"Enter a valid email address.",fs:v=>v.trim().length>=3||"Enter a subject (3+ characters).",fm:v=>v.trim().length>=10||"Write at least 10 characters."};
$("#form").addEventListener("submit",async e=>{e.preventDefault();let ok=true;
 Object.keys(rules).forEach((k,i)=>{const input=$("#"+k),r=rules[k](input.value);input.setAttribute("aria-invalid",String(r!==true));$("#e"+(i+1)).textContent=r===true?"":r;if(r!==true)ok=false});
 if(!ok)return;
 const data={name:$("#fn").value,email:$("#fe").value,subject:$("#fs").value,message:$("#fm").value};
 if(!D.formEndpoint){location.href=`mailto:${D.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(data.message+"\n\n"+data.name+" ("+data.email+")")}`;return done("Your email app should open with the message ready to send.")}
 try{const r=await fetch(D.formEndpoint,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(data)});
  if(!r.ok)throw 0;$("#form").reset();done("Thanks, I'll reply by email soon.")}
 catch{$("#e4").textContent="Could not send. Check your connection or email me directly."}});
function done(m){const d=$("#okD");d.innerHTML=head("okT","Message ready")+`<div class="mb"><p>${esc(m)}</p></div>`;openD(d)}

/* scroll: progress, active link, reveal, counters */
addEventListener("scroll",()=>{const h=document.documentElement;$("#bar").style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+"%"},{passive:true});
const links=$$(".links a.l");
const sectionObserver=new IntersectionObserver(es=>es.forEach(e=>{
 if(e.isIntersecting)links.forEach(l=>l.classList.toggle("on",l.getAttribute("href")==="#"+e.target.id))
}),{rootMargin:"-45% 0px -50% 0px"});
$$("main section").forEach(s=>sectionObserver.observe(s));
if(reduceMotion)$$(".rv").forEach(el=>el.classList.add("in"));
else{
 rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");rio.unobserve(e.target)}}),{threshold:.1});
 $$(".rv:not(.in)").forEach(el=>rio.observe(el));
}
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){$$("#stats b").forEach(count);cio.disconnect()}}),{threshold:.4});
cio.observe($("#stats"));
