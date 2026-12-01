import React,{useState,useEffect,useRef} from "react";
import {Icon,HeroArt,RobotArt,Scene,PBanner} from "./Art.jsx";
const h=React.createElement;
const GI={"</>":"code","◈":"ai","⚙":"robot","☁":"cloud","▦":"grid","✦":"spark"};
const PI=["book","book","users","cart","home","globe","heart","chart","leaf","chart"];
const TECH=["React","Next.js","Node.js","Python","TypeScript","React Native","PostgreSQL","MongoDB","AWS","Docker","OpenAI & LLM APIs","LangChain","OpenCV","REST & GraphQL"];
/* Set to a secure form endpoint / backend route to actually receive submissions */
const FORM_ENDPOINT=import.meta.env.VITE_FORM_ENDPOINT||"";
const TAGLINE="Building Technology. Empowering Ideas. Creating the Future.";

const PROJECTS=[
["TestLibrary","Education Technology","An educational assessment and testing platform focused on digital IQ tests, knowledge assessment and interactive learning experiences.","https://testlibrary-d3i.pages.dev/",["edu","plat"]],
["AnkVeda","Digital Knowledge Platform","A digital platform exploring numerology, names and number-based insights.","https://ankvedaweb.vercel.app/",["edu","plat"]],
["Community Connect","Community Technology","A digital initiative focused on connecting communities, enabling engagement and creating collaborative digital experiences.","https://communityconnect-hnobao9gq-komalshinde93596-3320.vercel.app/",["soc","agri","plat"]],
["Swadika","Food & Commerce","A digital brand and platform focused on spices, food products and culinary experiences.","https://swadika.pages.dev/",["com"]],
["GoldenAcres","Real Estate & Land Investment","A digital initiative focused on land ownership and innovative land-related investment opportunities.","https://goldenacres2.vercel.app/",["com","agri"]],
["Zorva Ventures","Global Trade & Commerce","A digital business initiative focused on Indian exports, global sourcing and international trade opportunities.","https://zorva-ventures.vercel.app/",["com"]],
["Project NOVA – A Helping Hand","Social Impact & Community Support","A social-impact initiative focused on assistance, support and creating opportunities through collaborative efforts.","https://project-nova-a-helping-hand.pages.dev/#business",["soc"]],
["DVP Capitals","Financial Technology & Financial Services","A financial solutions platform connecting customers with financial products, financing channels and business finance opportunities.","https://www.dvpcapitals.com/",["fin","com"]],
["Voice of Village","Social Impact & Rural Development","A community-oriented initiative focused on drought management, rural development, water conservation and connecting support with communities in need.","https://voiceofvillage-a-hope-for-every-lif.vercel.app/#/support",["soc","agri"]],
["Nova – Digital Card Platform","Fintech & Digital Payments","A digital card platform concept focused on modern payment experiences and USDT-based spending.","https://creditcard-website.pages.dev/",["fin","plat"]]
];
const FILTERS=[["all","All Projects"],["edu","Technology & Education"],["fin","Finance & Fintech"],["soc","Social Impact"],["agri","Agriculture & Community"],["com","Commerce & Business"],["plat","Digital Platforms"]];
const SERVICES=[
["</>","Software Engineering","Custom software, web applications, mobile applications, SaaS products, enterprise platforms and scalable digital infrastructure."],
["◈","Artificial Intelligence","AI agents, intelligent automation, conversational AI, AI integrations, machine learning applications and autonomous workflows."],
["⚙","Robotics & Emerging Technology","Research, development and experimentation in intelligent robotics, autonomous systems and human-machine interaction."],
["☁","SaaS & Digital Platforms","Developing scalable digital products, subscription platforms, marketplaces and industry-specific technology solutions."],
["▦","Enterprise Solutions","Business automation, CRM, ERP, APIs, cloud infrastructure and digital transformation."],
["✦","Innovation & Venture Building","Developing and supporting technology-driven products, independent initiatives and community-oriented ventures."]];
const CAPS=[
["Software Development",["Frontend Engineering","Backend Engineering","Full-Stack Development","Mobile Application Development","API Development","Database Architecture","Cloud Infrastructure"]],
["Artificial Intelligence",["AI Agent Development","Agentic Workflows","LLM Integration","RAG Systems","AI Voice Agents","AI WhatsApp Automation","Multi-Agent Systems"]],
["Business Technology",["CRM Development","ERP Development","Workflow Automation","Enterprise Integrations","SaaS Architecture","Business Intelligence"]],
["Emerging Technology",["Robotics Software","Computer Vision","Autonomous Systems","Intelligent Automation","Human-Machine Interaction"]]];
const BAI=["AI Agent Development","Agentic AI Systems","AI Agent Deployment","Multi-Agent Architecture","Intelligent Automation","Robotics Software","Autonomous Systems","Computer Vision","Human-Robot Interaction","AI Research & Development"];
const SVC_D={"Software Engineering":["Custom web & mobile applications","SaaS product engineering","APIs & backend systems","Scalable cloud infrastructure"],"Artificial Intelligence":["AI agents & agentic workflows","LLM & RAG integrations","AI voice & WhatsApp automation","Machine learning applications"],"Robotics & Emerging Technology":["Robotics software research","Computer vision","Autonomous systems experiments","Human-machine interaction"],"SaaS & Digital Platforms":["Subscription platforms","Marketplaces","Industry-specific products","Multi-tenant SaaS architecture"],"Enterprise Solutions":["CRM & ERP development","Workflow automation","Enterprise integrations & APIs","Digital transformation"],"Innovation & Venture Building":["Idea validation & prototyping","Product incubation","Community-oriented ventures","Partnerships with innovators"]};
const VERT=["Software Development & Digital Products","Artificial Intelligence & AI Agent Development","Robotics & Emerging Technologies","SaaS Product Development","Enterprise Technology Solutions","Digital Platforms & Business Automation","Innovation, Incubation & Venture Development","Community and Social Impact Technology"];
const IND=["Education","Healthcare","Finance & Fintech","Agriculture","Community Development","Commerce & Trade","Real Estate","Emerging Technology"];
const FOCUS_D=[["AI Agent Architecture","Designing the reasoning, memory, tool-use and guardrail layers that make agents dependable."],["Custom AI Agent Development","Agents built around a specific workflow, team or customer problem rather than generic chatbots."],["Agent Deployment & Integration","Connecting agents to existing systems, data sources, channels and approval processes."],["Autonomous Workflow Systems","End-to-end workflows that plan, act and hand off to humans where judgment is needed."],["Multi-Agent Collaboration","Specialised agents coordinating on larger tasks with clear roles and oversight."],["Computer Vision","Visual understanding for inspection, recognition and interaction use cases."],["Robotics Research","Exploratory research and prototyping in robotics software and autonomy."],["Intelligent Decision Systems","Decision support that combines data, models and rules with human review."],["Human-Robot Interaction","Voice, vision and natural interfaces so people can work alongside intelligent machines."]];
const Cards=a=>h("div",{className:"grid"},a.map(x=>h("div",{className:"card",key:x[0]},h("h3",null,x[0]),x[1]&&h("p",null,x[1]))));
const MAP="https://www.google.com/maps/search/?api=1&query=";
const OFFICES=[["Office Address – Baner","Sr No. 104/1, Sadanand Business Center, 9th Floor, NH 48, Pashan Hwy Side Rd, Baner, Pune, Maharashtra 411045"],["Office Address – Narhe","Office No. 201, Navale Icon, Navale Bridge, Wadgaon Budruk, Narhe, Pune, Maharashtra 411041"]];
const LK={style:{color:"var(--lime)"}};
const Split=(l,r)=>h("div",{className:"split",style:{marginTop:50}},h("div",null,...l),h("aside",{className:"card side"},...r));
const Ul=a=>h("ul",{className:"ul"},a.map(x=>h("li",{key:x},x)));
const Tags=a=>h("div",{className:"tags"},a.map(t=>h("span",{className:"tag",key:t},t)));
const Steps=a=>h("div",{className:"steps"},a.map((s,i)=>h(React.Fragment,{key:s},h("b",null,s),i<a.length-1&&h("span",{style:{color:"var(--lime)"}},"→"))));
const NAV=[["home","Home"],["about","About"],["services","Services"],["ai","AI & Robotics"],["projects","Projects"],["careers","Careers"],["contact","Contact"]];
const META={home:"Lemoncaps | Software, AI & Robotics Technology Company India",about:"About Lemoncaps | Technology Innovation Company",services:"Services | Custom Software, AI Agents & Enterprise Solutions",ai:"Bombay AI Robotics | AI Agent Development & Robotics Research",projects:"Innovation Portfolio | Lemoncaps Projects",collab:"Innovation & Collaboration | Lemoncaps",careers:"Careers | Build the Future With Lemoncaps",contact:"Contact Lemoncaps | Software & AI Development",legal:"Legal | Lemoncaps"};

const A=(href,props,...c)=>h("a",{href,...props},...c);
const Btn=(to,txt,cls)=>A("#"+to,{className:"btn "+(cls||"p")},txt);
const Head=(eb,t,d)=>h("div",{style:{maxWidth:900,marginBottom:32}},h("div",{className:"eyebrow"},eb),h("h2",null,t),d&&h("p",null,d));

function Net(){const r=useRef();useEffect(()=>{const c=r.current,x=c.getContext("2d");if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;let W,H,id,P=[];
const rs=()=>{W=c.width=c.offsetWidth;H=c.height=c.offsetHeight;P=Array.from({length:Math.min(70,Math.floor(W/16))},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4}))};rs();addEventListener("resize",rs);
const f=()=>{x.clearRect(0,0,W,H);P.forEach((p,i)=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;x.fillStyle="#b6f23a";x.fillRect(p.x,p.y,2.5,2.5);for(let j=i+1;j<P.length;j++){const d=Math.hypot(p.x-P[j].x,p.y-P[j].y);if(d<130){x.strokeStyle="rgba(59,130,246,"+(1-d/130)*.5+")";x.beginPath();x.moveTo(p.x,p.y);x.lineTo(P[j].x,P[j].y);x.stroke()}}});id=requestAnimationFrame(f)};f();
return()=>{cancelAnimationFrame(id);removeEventListener("resize",rs)}},[]);return h("canvas",{ref:r,"aria-hidden":true})}

function Form({fields,submit,kind}){
const [v,setV]=useState({}),[er,setEr]=useState({}),[st,setSt]=useState(null);
const set=(n,val)=>setV(o=>({...o,[n]:val}));
const go=async e=>{e.preventDefault();const E={};
fields.forEach(f=>{const val=v[f.n];if(f.req&&!(val&&(val.name||String(val).trim())))E[f.n]="Required";
else if(f.t==="email"&&val&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(val))E[f.n]="Enter a valid email";
else if(f.t==="tel"&&val&&!/^[+\d][\d\s()-]{6,}$/.test(val))E[f.n]="Enter a valid phone number";
else if(f.t==="url"&&val&&!/^https?:\/\/.+\..+/.test(val))E[f.n]="Start with http:// or https://";
else if(f.t==="file"&&val){if(val.size>5242880)E[f.n]="Max 5 MB";else if(!/\.(pdf|docx?)$/i.test(val.name))E[f.n]="PDF or Word only"}});
setEr(E);if(Object.keys(E).length){setSt(null);return}
if(!FORM_ENDPOINT){setSt("demo");return}
try{const fd=new FormData();fd.append("form",kind);Object.entries(v).forEach(([k,x])=>fd.append(k,x));const r=await fetch(FORM_ENDPOINT,{method:"POST",body:fd});if(!r.ok)throw 0;setSt("ok");setV({})}catch(x){setSt("fail")}};
return h("form",{onSubmit:go,noValidate:true},
fields.map(f=>h("label",{key:f.n},f.l+(f.req?" *":""),
f.t==="select"?h("select",{value:v[f.n]||"",onChange:e=>set(f.n,e.target.value)},h("option",{value:""},"Select…"),f.o.map(o=>h("option",{key:o},o))):
f.t==="textarea"?h("textarea",{rows:5,value:v[f.n]||"",onChange:e=>set(f.n,e.target.value)}):
f.t==="file"?h("input",{type:"file",accept:".pdf,.doc,.docx",onChange:e=>set(f.n,e.target.files[0])}):
h("input",{type:f.t||"text",value:v[f.n]||"",onChange:e=>set(f.n,e.target.value)}),
er[f.n]&&h("span",{className:"err",role:"alert"},er[f.n]))),
h("button",{className:"btn p",type:"submit"},"Submit"),
st==="ok"&&h("div",{className:"msg",role:"status"},"Thank you. Your submission has been received."),
st==="demo"&&h("div",{className:"msg warn",role:"status"},"Your details passed validation, but no backend is connected yet, so nothing was sent. The site owner needs to set FORM_ENDPOINT to a secure form service or API route."),
st==="fail"&&h("div",{className:"msg warn",role:"alert"},"Something went wrong sending your form. Please try again."))}

const CF=[{n:"name",l:"Name",req:1},{n:"company",l:"Company"},{n:"email",l:"Email",t:"email",req:1},{n:"phone",l:"Phone",t:"tel"},{n:"type",l:"Inquiry Type",t:"select",req:1,o:["Software Development","AI & Automation","AI Agent Development","Robotics","Enterprise Solutions","Partnership","Investment & Business Collaboration","Careers","Other"]},{n:"budget",l:"Project Budget (optional)"},{n:"message",l:"Message",t:"textarea",req:1}];
const COLF=[{n:"name",l:"Full Name",req:1},{n:"email",l:"Email Address",t:"email",req:1},{n:"phone",l:"Phone Number",t:"tel"},{n:"org",l:"Organization"},{n:"type",l:"Collaboration Type",t:"select",req:1,o:["Submit a Technology Idea","Propose a New Product","Join a Research Initiative","Collaborate on AI & Robotics","Develop a Joint Venture","Community Technology Project"]},{n:"desc",l:"Project / Idea Description",t:"textarea",req:1},{n:"url",l:"Website or Portfolio URL",t:"url"}];
const ROLES=["Software Engineers","Full-Stack Developers","AI Engineers","AI Agent Developers","Robotics Engineers","Data Scientists","UI/UX Designers","Business Development Professionals","Project Managers","Research Associates"];
const JF=[{n:"name",l:"Full Name",req:1},{n:"email",l:"Email",t:"email",req:1},{n:"phone",l:"Phone",t:"tel"},{n:"role",l:"Area of Interest",t:"select",req:1,o:[...ROLES,"General Expression of Interest"]},{n:"portfolio",l:"Portfolio / GitHub / LinkedIn URL",t:"url"},{n:"cv",l:"CV (PDF or Word, max 5 MB)",t:"file",req:1},{n:"note",l:"Tell us about yourself",t:"textarea"}];
function PShot({p,i}){
const slug=p[0].toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const srcs=["/img/"+slug+".png","/img/"+slug+".jpg"];
const [n,setN]=useState(0);
return n>=srcs.length?h(PBanner,{k:PI[i],hue:i*37+70}):h("img",{className:"pshot",src:srcs[n],alt:p[0]+" website preview",loading:"lazy",onError:()=>setN(n+1)})}

function Projects({limit}){
const [f,setF]=useState("all");
const list=PROJECTS.filter(p=>f==="all"||p[4].includes(f)).slice(0,limit||99);
return h("div",null,
h("div",{className:"filters",role:"group","aria-label":"Filter projects"},FILTERS.map(([k,l])=>h("button",{key:k,className:"f"+(f===k?" on":""),"aria-pressed":f===k,onClick:()=>setF(k)},l))),
h("div",{className:"grid"},list.map(p=>{const i=PROJECTS.indexOf(p);return h("article",{className:"card pc",key:p[0]},
h(PShot,{p,i}),
h("small",null,p[1]),h("h3",null,p[0]),h("p",null,p[2]),
h("div",{className:"links"},A(p[3],{target:"_blank",rel:"noopener noreferrer","aria-label":"Explore "+p[0]},"Explore Project →"),A(p[3],{target:"_blank",rel:"noopener noreferrer","aria-label":p[0]+" website"},"Visit website ↗")))})))}

function Home(){return h("div",null,
h("div",{className:"hero",style:{"--bg-img":"url(/img/data-road.jpg)","--bg-pos":"center","--bg-w":"75%"}},h(Net),h("div",{className:"w herogrid"},h("div",null,h("div",{className:"eyebrow"},"Lemoncaps Products and Tech Solutions"),h("h1",null,"Engineering ",h("span",null,"Tomorrow"),", Today."),h("p",null,"Lemoncaps is a technology development and innovation company building intelligent software, AI-powered systems, digital platforms and next-generation technologies to solve real-world challenges."),h("div",{className:"row"},Btn("services","Explore Our Technologies"),Btn("collab","Collaborate With Us","s"))),h(HeroArt))),
h("section",null,h("div",{className:"w"},Head("What We Build","Six disciplines. One engineering culture."),h("div",{className:"grid"},SERVICES.map(s=>h("div",{className:"card",key:s[1]},h("div",{className:"ico"},h(Icon,{k:GI[s[0]]})),h("h3",null,s[1]),h("p",null,s[2])))))),
h("section",{className:"ai bgimg",style:{"--bg-img":"url(/img/team-coding.jpg)","--bg-pos":"center 35%","--bg-w":"45%"}},h("div",{className:"w"},h("div",null,h("div",{className:"eyebrow"},"Bombay AI Robotics"),h("h2",null,"Beyond Software. Into Intelligent Machines."),h("p",{style:{maxWidth:680}},"Under the banner of Bombay AI Robotics, we are working towards building intelligent technology systems that combine artificial intelligence, robotics, automation and human-machine interaction. These are our technology focus areas and development initiatives, not completed commercial products."),h("div",{className:"tags"},BAI.map(t=>h("span",{className:"tag",key:t},t))),h("div",{className:"row"},Btn("ai","Explore Bombay AI Robotics"))))),
h("section",null,h("div",{className:"w"},Head("Our Innovation Ecosystem","One Technology Company. Multiple Real-World Innovations.","Lemoncaps develops and supports a growing ecosystem of digital platforms and initiatives across education, healthcare, finance, agriculture, community development, commerce and emerging technology."),h(Projects))),
h("section",{className:"alt"},h("div",{className:"w"},Head("How We Work","From idea to intelligent product.","Every Lemoncaps product follows the same disciplined path, from first research to continuous improvement."),Steps(["Research","Ideation","Architecture","Development","Testing","Deployment","Continuous Innovation"]),h("h3",{style:{marginTop:44}},"Industries We Work Across"),Tags(IND))),h("section",null,h("div",{className:"w"},Head("Capabilities","Technology Built Around Real-World Needs."),Caps(),h("h3",{style:{marginTop:40}},"Technologies We Work With"),Tags(TECH))),
h("section",{className:"alt"},h("div",{className:"w"},Head("Philosophy","We Don’t Just Build Software. We Build Solutions."),h("div",{className:"grid"},[["Innovation First","Exploring new ideas and technologies."],["Problem Driven","Developing technology around genuine problems."],["Scalable Architecture","Building products designed for future growth."],["Impact Oriented","Creating commercial and social value through technology."]].map((p,i)=>h("div",{className:"card",key:p[0]},h("div",{className:"ico"},"0"+(i+1)),h("h3",null,p[0]),h("p",null,p[1])))))),
h("section",null,h("div",{className:"w"},Head("Collaboration","Have an Idea? Let’s Build It Together."),h("div",{className:"tags"},["Entrepreneurs","Startups","Technology Developers","AI Researchers","Robotics Engineers","Software Engineers","Business Partners","Investors","Social Innovators","Educational Institutions"].map(t=>h("span",{className:"tag",key:t},t))),h("div",{className:"row"},Btn("collab","Start a Collaboration"),Btn("careers","Join Our Innovation Network","s")))),
h("section",null,h("div",{className:"w",style:{textAlign:"center"}},h("h2",null,"The Future Is Built by Those Who Create It."),h("p",{style:{maxWidth:640,margin:"0 auto 1em"}},"Partner with Lemoncaps to develop intelligent products, build scalable technology and transform innovative ideas into reality."),h("div",{className:"row",style:{justifyContent:"center"}},Btn("contact","Contact Our Team"),Btn("projects","Explore Our Projects","s")))))}

function Caps(){return h("div",{className:"grid"},CAPS.map(c=>h("div",{className:"card",key:c[0]},h("h3",{style:{color:"var(--lime)"}},c[0]),h("div",{className:"tags"},c[1].map(t=>h("span",{className:"tag",key:t},t))))))}
const PIMG={"What We Do":["dev-code","center","42%"],"Careers":["team-coding","center 30%","100%","full"],"Contact":["dev-code","center","100%","full"],"Innovation Portfolio":["data-road","center","55%"],"Innovation & Collaboration":["team-meeting","center 40%","62%"]};
const Page=(eb,t,d,...c)=>h("div",null,h("section",{className:PIMG[eb]?"bgimg"+(PIMG[eb][3]?" full":""):"",style:{paddingBottom:PIMG[eb]?(PIMG[eb][3]?120:90):30,...(PIMG[eb]?{"--bg-img":"url(/img/"+PIMG[eb][0]+".jpg)","--bg-pos":PIMG[eb][1],"--bg-w":PIMG[eb][2]}:{})}},h("div",{className:"w"},Head(eb,t,d))),...c);
const Sec=(cls,...c)=>h("section",{className:cls,style:{paddingTop:cls?80:20}},h("div",{className:"w"},...c));

function Reveal({children,delay=0,className=""}){
const r=useRef(),[on,setOn]=useState(false);
useEffect(()=>{const el=r.current;if(!el)return;
if(!("IntersectionObserver" in window)){setOn(true);return}
const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){setOn(true);io.disconnect()}},{threshold:.15});
io.observe(el);return()=>io.disconnect()},[]);
return h("div",{ref:r,className:"ln"+(on?" in":"")+(className?" "+className:""),style:{transitionDelay:delay+"ms"}},children)}

function Services(){
const rows=SERVICES.map((s,i)=>
h(Reveal,{key:s[1],delay:(i%3)*90},
h("span",{className:"n"},"0"+(i+1)),
h("h3",null,s[1]),
h("div",null,
h("p",null,s[2]),
h("ul",{className:"ul"},SVC_D[s[1]].map(x=>h("li",{key:x},x)))
)
));
return Page("What We Do","Software, AI and platforms engineered to scale.","Eight business verticals, one engineering team: from custom software to AI agents, enterprise systems and venture building.",
Sec("",h("div",null,rows)),
Sec("alt",h("h2",null,"Technology & Capabilities"),Caps(),h("div",{className:"row"},Btn("contact","Discuss a Project")))
)}

const AIP=[["01","AI Agent Development","Designing and building custom AI agents and agentic workflows around specific business and community problems.",["Agentic workflows","LLM integration","RAG systems","AI voice agents"]],["02","AI Agent Deployment & Enterprise Integration","Taking agents into production: integrating with CRMs, ERPs, APIs, voice and messaging channels.",["CRM & ERP","APIs","AI WhatsApp automation","Enterprise integrations"]],["03","Robotics & Autonomous Systems Research","Early-stage research and experimentation in robotics software, computer vision and human-robot interaction. This is a research initiative, not a finished commercial robotics product.",["Robotics software","Computer vision","Autonomous systems","Human-robot interaction"]]];

const PAGES={
home:Home,

about:()=>h("div",null,
h("section",{className:"bgimg",style:{paddingBottom:40,"--bg-img":"url(/img/team-meeting.jpg)","--bg-pos":"center 40%","--bg-w":"62%"}},
h("div",{className:"w"},
h("div",null,
h("div",{className:"eyebrow"},"About Us"),
h("h1",{style:{fontSize:"clamp(2.2rem,5vw,3.8rem)"}},"Technology, entrepreneurship and ",h("span",{style:{color:"var(--lime)"}},"social innovation.")),
h("p",{style:{maxWidth:640,fontSize:"1.1rem"}},"Lemoncaps Products and Tech Solutions Private Limited is an innovation-focused technology company committed to developing software, digital products, artificial intelligence applications and emerging technology solutions."),
h("div",{className:"row"},Btn("services","What We Do"),Btn("contact","Contact Us","s"))))),
Sec("alt",h("div",{className:"grid"},[["◎","Our Vision","To become a globally recognized technology innovation company developing intelligent systems, scalable software products and technologies that improve how people live and businesses operate."],["➜","Our Mission","To transform innovative ideas into practical technology solutions through research, engineering, collaboration and continuous development."]].map(x=>h("div",{className:"card",key:x[1],style:{padding:32}},h("div",{className:"ico"},x[0]),h("h2",{style:{fontSize:"1.8rem"}},x[1]),h("p",{style:{fontSize:"1.05rem",marginBottom:0}},x[2]))))),
Sec("",h("div",{className:"eyebrow"},"Core Business Verticals"),h("h2",null,"Eight verticals. One engineering team."),h("div",{className:"grid"},VERT.map((t,i)=>h("div",{className:"card",key:t,style:{display:"flex",gap:14,alignItems:"center"}},h("div",{className:"ico",style:{margin:0,flex:"0 0 42px",fontSize:".95rem",fontWeight:700}},"0"+(i+1)),h("h3",{style:{margin:0,fontSize:"1.05rem"}},t))))),
Sec("alt",h("div",{className:"eyebrow"},"What We Believe"),h("h2",null,"Principles behind every product."),h("div",null,[["Technology should solve real problems","We start from genuine needs in business, education, finance and communities, and build technology around them."],["Ideas deserve a path to reality","We work with founders, researchers and innovators to move concepts into scalable, commercially viable products."],["Impact matters","We support community-oriented initiatives alongside commercial products, creating value for both."],["Engineering with discipline","Clean architecture, testing and continuous improvement across every product we ship."]].map((b,i)=>h(Reveal,{key:b[0],delay:(i%3)*90},h("span",{className:"n"},"0"+(i+1)),h("h3",null,b[0]),h("p",null,b[1]))))),
Sec("",h("div",{className:"eyebrow"},"Our Approach"),h("h2",null,"From research to continuous innovation."),Steps(["Research","Ideation","Architecture","Development","Testing","Deployment","Continuous Innovation"]),h("h3",{style:{marginTop:40}},"Industries We Work Across"),Tags(IND)),
Sec("alt",h("div",{style:{textAlign:"center"}},h("h2",null,"Have an idea? Let’s build it together."),h("p",{style:{maxWidth:560,margin:"0 auto 1em"}},"Partner with Lemoncaps to turn innovative ideas into scalable technology."),h("div",{className:"row",style:{justifyContent:"center"}},Btn("collab","Start a Collaboration"),Btn("contact","Contact Our Team","s"))))),
services:Services,
ai:()=>h("div",null,
h("div",{className:"hero",style:{"--bg-img":"url(/img/ai-hero.jpg)","--bg-pos":"center 30%","--bg-w":"65%"}},h("div",{className:"w"},h("div",null,h("div",{className:"eyebrow"},"Bombay AI Robotics"),h("h1",{style:{fontSize:"clamp(2.2rem,6vw,4rem)"}},"Building the Next Generation of ",h("span",null,"Intelligent Systems.")),h("p",null,"An emerging technology initiative under the Lemoncaps ecosystem, focused on artificial intelligence, autonomous intelligence, robotics and intelligent automation."),h("div",{className:"row"},Btn("collab","Collaborate With Bombay AI Robotics"))))),
Sec("",h("h2",null,"Three Focus Tracks"),h("div",{className:"grid"},AIP.map(x=>h("div",{className:"card",key:x[0]},h("div",{className:"ico"},x[0]),h("h3",null,x[1]),h("p",null,x[2]),Tags(x[3]))))),
Sec("alt",h("h2",null,"Focus Areas"),Cards(FOCUS_D)),
Sec("",h("h2",null,"How an Agent Project Runs"),Steps(["Discover","Design","Build","Integrate","Evaluate","Deploy","Improve"]),h("p",{style:{marginTop:30,fontSize:".9rem"}},"Bombay AI Robotics is an emerging initiative. Robotics work described here is research and development, not a completed commercial product line."),h("div",{className:"row"},Btn("collab","Collaborate With Bombay AI Robotics")))),
projects:()=>Page("Innovation Portfolio","One Technology Company. Multiple Real-World Innovations.","Each card links to the live website of the platform or initiative.",Sec("",h(Projects),h("p",{style:{marginTop:30,fontSize:".9rem"}},"Projects listed here are part of the wider Lemoncaps ecosystem and may include internally developed initiatives, associated ventures and community collaborations. Each card opens the live website in a new tab."))),
collab:()=>Page("Innovation & Collaboration","Bring your idea to Lemoncaps.",null,Sec("",h(Scene,{ks:["code","ai","robot","cloud","users"],c:"bulb"}),h("div",{className:"grid",style:{marginBottom:40}},["Submit a Technology Idea","Propose a New Product","Join a Research Initiative","Collaborate on AI & Robotics","Develop a Joint Venture","Partner on Community Technology Projects"].map(t=>h("div",{className:"card",key:t},h("h3",null,t)))),h("h3",null,"Who Can Collaborate"),Tags(["Entrepreneurs","Startups","Technology Developers","AI Researchers","Robotics Engineers","Software Engineers","Business Partners","Investors","Social Innovators","Educational Institutions"]),h("h3",{style:{marginTop:40}},"How It Works"),Steps(["Submit your idea","Initial review","Discovery call","Scope & roadmap","Build together"]),Split([h("h2",null,"Submit Your Proposal"),h(Form,{fields:COLF,kind:"collaboration"})],[h("h3",null,"What to Include"),Ul(["The problem or opportunity you are addressing","Current stage: idea, prototype or live product","Skills, team or resources you bring","Links to your website, deck or portfolio"]),h("h3",{style:{marginTop:24}},"Areas of Collaboration"),Ul(["AI agents and automation","Robotics and autonomous systems research","SaaS and digital platforms","Community and social-impact technology"])]))),
careers:()=>Page("Careers","Build the Future With Us.","We are interested in people who want to build meaningful technologies. No open role listed for you? Send a general expression of interest below.",Sec("",h("h2",null,"Areas We Hire In"),Cards(ROLES.map(r=>[r,"We welcome applications from "+r.toLowerCase()+" who want to build meaningful technology."])),h("h2",{style:{marginTop:50}},"Why Build With Lemoncaps"),Cards([["Real products","Work on platforms across education, fintech, commerce and community impact."],["AI-first engineering","Hands-on work with AI agents, LLM integrations and automation."],["Innovation culture","Space to propose ideas, prototype and see them shipped."],["Growth","Collaborate with founders, researchers and engineers across domains."]]),Split([h("h2",null,"Apply Now"),h("p",null,"No open role for you? Choose General Expression of Interest in the form."),h(Form,{fields:JF,kind:"careers"})],[h("h3",null,"What to Include"),Ul(["Your CV as a PDF or Word file (max 5 MB)","Links to GitHub, portfolio or LinkedIn","The area you would like to work in","A short note on what you want to build"]),h("h3",{style:{marginTop:24}},"General Interest"),h("p",null,"Even without a listed opening, choose General Expression of Interest and tell us about your skills. Applications are reviewed by the Lemoncaps team.")]))),
contact:()=>Page("Contact","Talk to the Lemoncaps team.","Lemoncaps Products and Tech Solutions Private Limited",Sec("",h("div",{className:"grid",style:{marginBottom:40}},h("div",{className:"card"},h("h3",null,"Email"),h("p",null,A("mailto:Connect.dvpa@gmail.com",LK,"Connect.dvpa@gmail.com"))),h("div",{className:"card"},h("h3",null,"Phone"),h("p",null,A("tel:+917410716166",LK,"+91 74107 16166"))),OFFICES.map(o=>h("div",{className:"card",key:o[0]},h("h3",null,o[0]),h("p",null,o[1]),A(MAP+encodeURIComponent(o[1]),{target:"_blank",rel:"noopener noreferrer",...LK},"View on Google Maps ↗")))),h("h3",null,"We Can Help With"),Tags(CF[4].o),h("h3",{style:{marginTop:40}},"What Happens Next"),Steps(["You send an inquiry","We review it","We reply to discuss scope"]),Split([h("h2",null,"Send Us a Message"),h(Form,{fields:CF,kind:"contact"})],[h("h3",null,"For a Faster Reply"),Ul(["Pick the inquiry type closest to your need","Outline the problem and the outcome you want","Mention your timeline","Add a budget range if you have one"]),h("h3",{style:{marginTop:24}},"Company"),h("p",null,"Lemoncaps Products and Tech Solutions Private Limited"),h("p",null,"Offices in Baner and Narhe, Pune."),h("p",null,A("mailto:Connect.dvpa@gmail.com",LK,"Connect.dvpa@gmail.com")),h("p",null,A("tel:+917410716166",LK,"+91 74107 16166"))]))),
legal:()=>Page("Legal","Privacy Policy, Terms & Conditions, Disclaimer","Placeholder: these documents must be drafted or reviewed by qualified legal counsel before launch.")
};

function App(){
const get=()=>location.hash.slice(1)||"home";
const [r,setR]=useState(get()),[o,setO]=useState(false);
useEffect(()=>{const f=()=>{setR(PAGES[get()]?get():"home");setO(false);scrollTo(0,0)};addEventListener("hashchange",f);return()=>removeEventListener("hashchange",f)},[]);
useEffect(()=>{document.title=META[r]||META.home},[r]);
const P=PAGES[r]||Home;
const FC=[["Company",[["about",
    "About Us"],["services","What We Do"],["careers","Careers"],["contact","Contact"]]],["Technology",[["services","Software Development"],["services","Artificial Intelligence"],["ai","AI Agents"],["ai","Robotics"],["services","Enterprise Solutions"]]],["Innovation",[["projects","Our Projects"],["collab","Collaboration"],["ai","Bombay AI Robotics"]]],["Legal",[["legal","Privacy Policy"],["legal","Terms & Conditions"],["legal","Disclaimer"]]]];
return h(React.Fragment,null,
h("header",null,h("div",{className:"w nav"},A("#home",{className:"logo"},h("i"),"LEMONCAPS"),
h("button",{className:"menu","aria-label":"Menu","aria-expanded":o,onClick:()=>setO(!o)},o?"✕":"☰"),
h("nav",{className:o?"open":"","aria-label":"Main"},NAV.map(n=>A("#"+n[0],{key:n[0],className:r===n[0]?"on":""},n[1])),Btn("collab","Let’s Collaborate")))),
h("main",null,h(P)),
h("footer",null,h("div",{className:"w"},h("div",{style:{marginBottom:30}},h("div",{className:"logo"},h("i"),"LEMONCAPS"),h("p",{style:{marginTop:10}},TAGLINE),A("mailto:Connect.dvpa@gmail.com",null,"Connect.dvpa@gmail.com"),A("tel:+917410716166",null,"+91 74107 16166")),
h("div",{className:"fg"},FC.map(c=>h("div",{key:c[0]},h("h4",null,c[0]),c[1].map((l,i)=>A("#"+l[0],{key:i},l[1]))))),
h("div",{className:"copy"},"© 2026 Lemoncaps Products and Tech Solutions Private Limited. All Rights Reserved.",h("br"),"Social links: LinkedIn · X · Instagram · YouTube (placeholders, to be configured)"))))}
export default App;