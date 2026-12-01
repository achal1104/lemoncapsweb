import React from "react";
/* Original inline SVG artwork: no external image files needed */
const P={
code:"M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16",
ai:"M8 8h8v8H8zM4 9h2M4 15h2M18 9h2M18 15h2M9 4v2M15 4v2M9 18v2M15 18v2",
robot:"M7 8h10a2 2 0 012 2v7a2 2 0 01-2 2H7a2 2 0 01-2-2v-7a2 2 0 012-2zM12 8V4M9 13h.01M15 13h.01M3 12v3M21 12v3",
cloud:"M7 18a4 4 0 010-8 5 5 0 019.6-1A4.5 4.5 0 0117 18z",
grid:"M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
spark:"M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z",
book:"M3 5h7a2 2 0 012 2v13a2 2 0 00-2-2H3zM21 5h-7a2 2 0 00-2 2v13a2 2 0 012-2h7z",
chart:"M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-8",
heart:"M12 20s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 10c0 5.5-7 10-7 10z",
cart:"M3 4h3l2.5 11h9L20 7H7M10 20h.01M17 20h.01",
home:"M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6",
globe:"M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
leaf:"M5 19c0-9 5-14 15-15 0 10-5 15-14 15M5 19c3-5 6-8 10-10",
users:"M9 11a3 3 0 100-6 3 3 0 000 6zM3 20c0-3 3-5 6-5s6 2 6 5M17 11a2.5 2.5 0 100-5M16 15c3 0 5 2 5 5",
mail:"M3 6h18v12H3zM3 7l9 7 9-7",
pin:"M12 21s-6-6-6-11a6 6 0 0112 0c0 5-6 11-6 11zM12 12a2 2 0 100-4 2 2 0 000 4z",
bulb:"M9 18h6M10 21h4M12 3a6 6 0 00-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0012 3z"};
const sp={fill:"none",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round"};
export const Icon=({k})=><svg viewBox="0 0 24 24" aria-hidden="true" {...sp} stroke="currentColor" style={{width:22,height:22}}><path d={P[k]}/></svg>;
const G=({k,x,y,s,c})=><g transform={`translate(${x-s/2} ${y-s/2}) scale(${s/24})`} stroke={c} {...sp}><path d={P[k]}/></g>;

export const PBanner=({k,hue})=><div className="pimg" aria-hidden="true" style={{background:`linear-gradient(135deg,hsl(${hue},70%,22%),hsl(${hue+40},75%,38%))`}}>
<svg viewBox="0 0 300 130" preserveAspectRatio="xMidYMid slice" style={{position:"absolute",inset:0,width:"100%",height:"100%"}}>
<g stroke="rgba(255,255,255,.12)">{[0,1,2,3,4,5,6,7,8,9].map(i=><line key={i} x1={i*34} y1="0" x2={i*34-60} y2="130"/>)}</g>
<circle cx="250" cy="25" r="50" fill="rgba(255,255,255,.08)"/><circle cx="40" cy="120" r="40" fill="rgba(0,0,0,.15)"/>
<G k={k} x={150} y={65} s={56} c="#fff"/></svg></div>;

export const HeroArt=()=><svg className="art" viewBox="0 0 520 420" role="img" aria-label="Software dashboard illustration">
<defs><linearGradient id="hg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#13204a"/><stop offset="1" stopColor="#0b1226"/></linearGradient></defs>
<circle cx="270" cy="210" r="190" fill="rgba(59,130,246,.12)"/>
<rect x="30" y="50" width="390" height="270" rx="16" fill="url(#hg)" stroke="rgba(255,255,255,.15)"/>
<path d="M30 90h390" stroke="rgba(255,255,255,.1)"/>
{["#ff6b6b","#f5b94a","#b6f23a"].map((c,i)=><circle key={c} cx={52+i*18} cy="70" r="5" fill={c}/>)}
{[[60,"#3b82f6",120],[84,"#b6f23a",180],[108,"#98a4bd",90],[132,"#3b82f6",150],[156,"#98a4bd",200],[180,"#b6f23a",110],[204,"#3b82f6",170],[228,"#98a4bd",80]].map(([y,c,w],i)=><rect key={i} x={60+(i%3)*18} y={y+60} width={w} height="8" rx="4" fill={c} opacity=".75"/>)}
<g className="float"><rect x="250" y="210" width="240" height="150" rx="14" fill="#101a30" stroke="rgba(182,242,58,.5)"/>
{[[276,60],[306,90],[336,50],[366,110],[396,80],[426,125]].map(([x,h],i)=><rect key={i} x={x} y={340-h} width="18" height={h} rx="4" fill={i%2?"#3b82f6":"#b6f23a"}/>)}
<path d="M270 300L320 270L370 285L440 235" stroke="#fff" strokeWidth="2" fill="none" strokeDasharray="5 4" opacity=".6"/></g>
<g className="float2"><circle cx="440" cy="100" r="38" fill="#b6f23a"/><G k="ai" x={440} y={100} s={36} c="#0a1020"/>
<circle cx="482" cy="170" r="9" fill="#3b82f6"/><circle cx="395" cy="40" r="7" fill="#b6f23a" opacity=".7"/>
<path d="M440 138L482 161" stroke="#3b82f6" strokeWidth="2"/></g>
<g className="float2"><rect x="20" y="300" width="150" height="60" rx="12" fill="#101a30" stroke="rgba(59,130,246,.6)"/><G k="cloud" x={52} y={330} s={28} c="#b6f23a"/>
<rect x="78" y="320" width="76" height="7" rx="3" fill="#98a4bd"/><rect x="78" y="336" width="48" height="7" rx="3" fill="#3b82f6"/></g></svg>;

export const RobotArt=()=><svg className="art" viewBox="0 0 400 400" role="img" aria-label="Robot illustration">
<circle cx="200" cy="210" r="160" fill="rgba(59,130,246,.15)"/><circle cx="200" cy="210" r="110" fill="rgba(182,242,58,.06)"/>
<g className="float"><path d="M200 70V40" stroke="#b6f23a" strokeWidth="4"/><circle cx="200" cy="34" r="9" fill="#b6f23a"/>
<rect x="105" y="70" width="190" height="140" rx="30" fill="#101a30" stroke="#3b82f6" strokeWidth="3"/>
<rect x="130" y="100" width="140" height="70" rx="20" fill="#070c1a"/>
<circle cx="168" cy="135" r="14" fill="#b6f23a"/><circle cx="232" cy="135" r="14" fill="#b6f23a"/>
<path d="M175 190h50" stroke="#3b82f6" strokeWidth="4" strokeLinecap="round"/>
<rect x="75" y="110" width="20" height="50" rx="8" fill="#3b82f6"/><rect x="305" y="110" width="20" height="50" rx="8" fill="#3b82f6"/>
<rect x="140" y="225" width="120" height="100" rx="20" fill="#13204a" stroke="#3b82f6" strokeWidth="3"/>
<circle cx="200" cy="275" r="22" fill="none" stroke="#b6f23a" strokeWidth="3"/><circle cx="200" cy="275" r="7" fill="#b6f23a"/>
<rect x="100" y="235" width="30" height="75" rx="14" fill="#101a30" stroke="#3b82f6" strokeWidth="3"/><rect x="270" y="235" width="30" height="75" rx="14" fill="#101a30" stroke="#3b82f6" strokeWidth="3"/></g>
{[[60,90],[340,70],[345,300],[50,290]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r={i%2?5:8} fill={i%2?"#3b82f6":"#b6f23a"} opacity=".8"/>)}</svg>;

export const Scene=({ks,c})=>{const pos=[[70,70],[390,70],[60,250],[400,250],[230,35]];
return <svg className="art" viewBox="0 0 460 300" role="img" aria-label="Connected technology illustration" style={{maxWidth:460,display:"block",margin:"0 auto 16px"}}>
{ks.map((k,i)=><line key={k} x1="230" y1="150" x2={pos[i][0]} y2={pos[i][1]} stroke="rgba(59,130,246,.55)" strokeDasharray="5 5"/>)}
<circle cx="230" cy="150" r="62" fill="rgba(182,242,58,.12)"/><circle cx="230" cy="150" r="44" fill="#b6f23a"/><G k={c} x={230} y={150} s={42} c="#0a1020"/>
{ks.map((k,i)=><g key={k} className={i%2?"float":"float2"}><circle cx={pos[i][0]} cy={pos[i][1]} r="30" fill="#101a30" stroke="#3b82f6" strokeWidth="2"/><G k={k} x={pos[i][0]} y={pos[i][1]} s={26} c="#b6f23a"/></g>)}</svg>};
