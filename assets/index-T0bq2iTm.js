(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();const zr=[{id:"ember",label:"เพลิง Ember",c:["#fff6e0","#ffc14d","#ff7a1a","#b8300a","#2a0802"]},{id:"holy_gold",label:"ทองศักดิ์สิทธิ์",c:["#ffffff","#fff0a8","#ffd24a","#c98a12","#3a2204"]},{id:"solar",label:"สุริยะ",c:["#ffffff","#fff3b0","#ffb84d","#ff6a00","#3d1000"]},{id:"magma",label:"แมกมา",c:["#fff2c4","#ffb020","#ff4d00","#9e1500","#200300"]},{id:"crimson_gold",label:"ชาดทอง",c:["#fff4d6","#ffcf5c","#e04a1a","#8c0f1a","#1f0306"]},{id:"blood",label:"โลหิต",c:["#ffe3e3","#ff4a4a","#c4101c","#6a0410","#1a0004"]},{id:"rose_gold",label:"โรสโกลด์",c:["#fff1ea","#ffc3a8","#f08a6a","#a34b3a","#2a0e0a"]},{id:"sakura",label:"ซากุระ",c:["#fff0f6","#ffb3d9","#ff6fb5","#c2187a","#2e0418"]},{id:"twilight",label:"สนธยา",c:["#fff0fa","#ffa3d1","#b36bff","#4c2a9e","#0e0728"]},{id:"arcane",label:"อาคมม่วง",c:["#fbe7ff","#d58cff","#a347ff","#5b1bb8","#16062e"]},{id:"compline_ink",label:"หมึกคอมพลิน",c:["#f0e6ff","#9f7aea","#553c9a","#2d1b4e","#0b0614"]},{id:"lightning",label:"อสนี",c:["#ffffff","#e3f4ff","#8fd3ff","#3a7bff","#0a1440"]},{id:"blue_flame",label:"เพลิงฟ้า",c:["#ffffff","#c9e8ff","#4da3ff","#1d3fbf","#060c2e"]},{id:"frost",label:"น้ำแข็ง",c:["#ffffff","#bff4ff","#5cc8ff","#1f6fd1","#071a3a"]},{id:"abyss_teal",label:"น้ำลึก",c:["#e8fffb","#7af5e0","#14c8b0","#0a6b66","#021816"]},{id:"aurora",label:"ออโรรา",c:["#f0fff8","#8ff5d0","#5ec8ff","#9b6bff","#120a2e"]},{id:"emerald",label:"มรกต",c:["#eafff2","#7cf2a8","#22c55e","#14703a","#03190c"]},{id:"verdigris",label:"สนิมเขียว",c:["#effff6","#9ff0c8","#3fbf8f","#1d6b55","#05181a"]},{id:"poison",label:"พิษ",c:["#f4ffe0","#b8ff5c","#5fd12a","#1f7a12","#061a04"]},{id:"moon_silver",label:"เงินจันทรา",c:["#ffffff","#e6ecf5","#aab8cc","#5d6b80","#141a24"]},{id:"bone_ash",label:"เถ้ากระดูก",c:["#fffaf0","#e8dcc4","#b8a582","#6b5d48","#1a150e"]}];function dc(n){const t=String(n||"#000").replace("#",""),e=parseInt(t.slice(0,2),16)||0,i=parseInt(t.slice(2,4),16)||0,s=parseInt(t.slice(4,6),16)||0;return .2126*e+.7152*i+.0722*s}function Ih(n,t){if(!t||n.keepColor)return n;const[e,i,s,a,o]=t.c;if(n.type==="debris")return n.colorGlow=s,n.colorCore=i,n;n.colorCore=e,n.colorMain=s,n.colorGlow=a;const r=Array.isArray(n.colorOverLife)&&n.colorOverLife.length>=2?n.colorOverLife:null,l=[e,s,a,o];if(!r)return n.colorOverLife=[{t:0,hex:e},{t:.25,hex:s},{t:.68,hex:a},{t:1,hex:o}],n;const c=dc(r[0].hex)<dc(r[r.length-1].hex),h=r.length;return n.colorOverLife=r.map((d,u)=>{let f=Math.round(u/(h-1)*(l.length-1));c&&(f=l.length-1-f);const _=c?[e,i,s,a][Math.min(3,f)]:l[f];return{t:d.t,hex:_}}),n}function q0(n,t){const e=zr.find(i=>i.id===t);return e&&n.layers.forEach(i=>Ih(i,e)),n}const $0=[{id:"all",label:"ทั้งหมด (48)"},{id:"slash",label:"ฟัน/อาวุธ"},{id:"ring",label:"วงเวท/บาเรีย"},{id:"beam",label:"เสา/พายุ"},{id:"burst",label:"ระเบิด/อนุภาค"},{id:"energy",label:"สายฟ้า/เวท"}],Ys=[{id:"slash",cat:"slash",label:"รอยฟันเสี้ยว (Crescent Slash)",icon:"🌙",color:"#f56ecd"},{id:"double_slash",cat:"slash",label:"รอยฟันไขว้ X (Cross X-Slash)",icon:"✕",color:"#ff5ca8"},{id:"vertical_slash",cat:"slash",label:"ฟันผ่าแนวตั้ง (Vertical Cleave)",icon:"⟊",color:"#ffbe44"},{id:"spin_slash",cat:"slash",label:"พายุฟันหมุน 360° (Whirlwind)",icon:"🌀",color:"#c084fc"},{id:"sword_rain",cat:"slash",label:"ฝนดาบพุ่งลง (Sword Rain)",icon:"⚔",color:"#ffe074"},{id:"spear_thrust",cat:"slash",label:"หอกพุ่งทะลวง (Piercing Lance)",icon:"➤",color:"#7ce8ff"},{id:"crescent_wave",cat:"slash",label:"คลื่นคมดาบพุ่ง (Blade Wave)",icon:"☽",color:"#ff7842"},{id:"spike_halo",cat:"ring",label:"วงแหวนหนามแสง (Spike Halo)",icon:"☀",color:"#ffbd4a"},{id:"ring",cat:"ring",label:"คลื่นวงแหวน Noise (Shockwave Ring)",icon:"◎",color:"#60d8ff"},{id:"double_ring",cat:"ring",label:"วงแหวนคู่ซ้อน (Double Ripple)",icon:"◉",color:"#84f2ae"},{id:"rune",cat:"ring",label:"วงเวทบนพื้น (Calligraphic Rune)",icon:"✡",color:"#ff9b42"},{id:"hex_shield",cat:"ring",label:"โดมบาเรีย Voronoi (Energy Dome)",icon:"⬡",color:"#5eead4"},{id:"orbit_rings",cat:"ring",label:"ริบบิ้นโคจร (Orbit Ribbons)",icon:"⚛",color:"#a855f7"},{id:"portal_vortex",cat:"ring",label:"ประตูมิติวน (Vortex Portal)",icon:"❂",color:"#d946ef"},{id:"ground_crack",cat:"ring",label:"พื้นแตกร้าว (Ground Cracks)",icon:"⚡",color:"#ff7a29"},{id:"beam",cat:"beam",label:"เสาลำแสง Fresnel (Sky Beam)",icon:"┃",color:"#ffe074"},{id:"laser_ray",cat:"beam",label:"เลเซอร์แนวนอน (Laser Ray)",icon:"━",color:"#38bdf8"},{id:"tornado",cat:"beam",label:"พายุหมุนเกลียว (Vortex Tornado)",icon:"🌪",color:"#7dd3fc"},{id:"helix_pillar",cat:"beam",label:"เกลียวคู่พุ่งฟ้า (Double Helix)",icon:"🧬",color:"#84f2ae"},{id:"pillar_ring",cat:"beam",label:"วงเสาแสงล้อม (Pillar Circle)",icon:"⦀",color:"#fbbf24"},{id:"cone_blast",cat:"beam",label:"กรวยกระแทก (Shock Cone)",icon:"◸",color:"#fb7185"},{id:"starburst",cat:"burst",label:"แฟลชระเบิด 2-3f (Impact Flash)",icon:"✦",color:"#fff0a8"},{id:"sparks",cat:"burst",label:"สะเก็ดไฟพุ่งยืด (Velocity Sparks)",icon:"✧",color:"#ff8c38"},{id:"debris",cat:"burst",label:"หินทึบแตก 3D (Cracked Debris)",icon:"🪨",color:"#b89f86"},{id:"ice_spikes",cat:"burst",label:"หนามน้ำแข็งผุด (Ice Spikes)",icon:"❄",color:"#67e8f9"},{id:"fire_plume",cat:"burst",label:"เปลวไฟพวยพุ่ง (Flame Plume)",icon:"🔥",color:"#ff6422"},{id:"petal_storm",cat:"burst",label:"กลีบดอกไม้ปลิว (Petal Storm)",icon:"❀",color:"#f472b6"},{id:"meteor",cat:"burst",label:"อุกกาบาตเพลิง (Meteor)",icon:"☄",color:"#ff7a29"},{id:"flame_wall",cat:"burst",label:"กำแพงเพลิงวงกลม (Flame Wall)",icon:"🔥",color:"#ff8a24"},{id:"rising_arrows",cat:"energy",label:"ลูกศรบัฟลอยขึ้น (Buff Arrows)",icon:"⇑",color:"#7cf2a8"},{id:"rising_stars",cat:"energy",label:"ดาวระยิบลอยขึ้น (Twinkle Stars)",icon:"✶",color:"#fff0a8"},{id:"snowfall",cat:"energy",label:"หิมะโปรย (Snowfall)",icon:"❅",color:"#bff4ff"},{id:"wisps",cat:"energy",label:"ดวงไฟวิญญาณลอย (Wisps)",icon:"∘",color:"#ffc14d"},{id:"projectile_fire",cat:"burst",label:"ลูกไฟพุ่ง (Fireball Projectile)",icon:"☄",color:"#ff7a1a"},{id:"projectile_ice",cat:"burst",label:"ผลึกน้ำแข็งพุ่ง (Ice Shard)",icon:"◆",color:"#5cc8ff"},{id:"projectile_arcane",cat:"energy",label:"ลูกเวทพุ่ง (Arcane Bolt)",icon:"✺",color:"#d58cff"},{id:"ground_cells",cat:"ring",label:"พื้นเซลล์ดาเมจ (DoT Ground Cells)",icon:"⬢",color:"#ff7a1a"},{id:"flame_patch",cat:"burst",label:"กองไฟกระจาย (Flame Patch)",icon:"🔥",color:"#ff8a24"},{id:"crystal_cluster",cat:"burst",label:"ผลึกน้ำแข็งผุด (Crystal Cluster)",icon:"❖",color:"#bff4ff"},{id:"smoke_cloud",cat:"burst",label:"กลุ่มควัน/หมอก (Smoke Cloud)",icon:"☁",color:"#8a7f88"},{id:"bubbles",cat:"energy",label:"ฟองพิษ/ฟองน้ำ (Bubbles)",icon:"○",color:"#5fd12a"},{id:"telegraph_circle",cat:"ring",label:"วงเตือนโจมตี (Telegraph Circle)",icon:"◌",color:"#ff3b3b"},{id:"rising_crosses",cat:"energy",label:"กากบาทฮีลลอยขึ้น (Heal Crosses)",icon:"✚",color:"#7cf2a8"},{id:"smoke_ring",cat:"burst",label:"วงควันกระแทก (Dust Ring)",icon:"☁",color:"#94a3b8"},{id:"lightning",cat:"energy",label:"สายฟ้า 3D (Lightning Arc)",icon:"↯",color:"#7ce8ff"},{id:"orb",cat:"energy",label:"แกนพลังงาน (Energy Core Orb)",icon:"●",color:"#84f2ae"},{id:"chains",cat:"energy",label:"โซ่เวทมนตร์ (Arcane Chains)",icon:"⛓",color:"#e879f9"},{id:"music_notes",cat:"energy",label:"โน้ตดนตรีลอย (Music Notes ♪)",icon:"♪",color:"#6ee7b7"}],Uh={burst:{sizeOverLife:[{t:0,v:.25},{t:.14,v:1.05},{t:.55,v:1.35},{t:1,v:1.6}],alphaOverLife:[{t:0,v:0},{t:.08,v:1},{t:.6,v:.78},{t:1,v:0}],erosionOverLife:[{t:0,v:.04},{t:.35,v:.16},{t:.75,v:.58},{t:1,v:.98}]},anticipation:{sizeOverLife:[{t:0,v:1.85},{t:.55,v:1.05},{t:.9,v:.28},{t:1,v:.12}],alphaOverLife:[{t:0,v:0},{t:.45,v:.28},{t:.88,v:1},{t:1,v:0}],erosionOverLife:[{t:0,v:.6},{t:.65,v:.15},{t:1,v:.02}]},impactFlash:{sizeOverLife:[{t:0,v:.65},{t:.22,v:1.45},{t:.55,v:.85},{t:1,v:.2}],alphaOverLife:[{t:0,v:1},{t:.3,v:1},{t:.6,v:.28},{t:1,v:0}],erosionOverLife:[{t:0,v:.02},{t:.35,v:.22},{t:1,v:.98}]},dissipation:{sizeOverLife:[{t:0,v:.55},{t:.28,v:1.1},{t:1,v:1.5}],alphaOverLife:[{t:0,v:0},{t:.1,v:.95},{t:.55,v:.62},{t:1,v:0}],erosionOverLife:[{t:0,v:.05},{t:.3,v:.22},{t:.72,v:.65},{t:1,v:.98}]}};function Oe(n="#fff8dc",t="#ffaa33",e="#d94e14",i="#2b0904"){return[{t:0,hex:n},{t:.25,hex:t},{t:.68,hex:e},{t:1,hex:i}]}function H(n="ring",t={}){var r,l;const e=t.colorMain||((r=Ys.find(c=>c.id===n))==null?void 0:r.color)||"#ffaa33",i=t.colorCore||"#fff9e0",s=t.colorGlow||e,a=t.phase||"dissipation",o=Uh[a==="impact"?"impactFlash":a==="anticipation"?"anticipation":"burst"];return{id:`L_${Math.random().toString(36).slice(2,8)}`,name:t.name||((l=Ys.find(c=>c.id===n))==null?void 0:l.label.split(" ")[0])||n,type:n,phase:a,flashStyle:t.flashStyle||"star_asymmetric",visible:!0,locked:!1,solo:!1,startFrame:0,endFrame:90,speed:1,colorCore:i,colorMain:e,colorGlow:s,colorOverLife:t.colorOverLife||Oe(i,e,s,"#1f080c"),sizeOverLife:t.sizeOverLife||JSON.parse(JSON.stringify(o.sizeOverLife)),alphaOverLife:t.alphaOverLife||JSON.parse(JSON.stringify(o.alphaOverLife)),erosionOverLife:t.erosionOverLife||JSON.parse(JSON.stringify(o.erosionOverLife)),opacity:.95,coreBoost:1.55,additive:!0,uvScrollX:.15,uvScrollY:-.65,noiseScale:2.2,noiseStrength:.55,erosionSoft:.16,posX:0,posY:.4,posZ:0,rotX:0,rotY:0,rotZ:0,spinY:45,radius:1.4,arcDeg:210,count:10,subEmitter:{enabled:!1,kind:"sparks",count:28,speedMin:1.6,speedMax:4.2,sizeMin:.08,sizeMax:.24,lifeMin:.4,lifeMax:.95,...t.subEmitter||{}},...t}}const Xs=[{id:"earthshatter_pursuit",group:"knight",name:"Earthshatter Pursuit",tag:"3-Phase · Knight Heavy",accent:"#ffae38",totalFrames:140,layers:[H("ring",{name:"1. Gather Ring + Inward Suction",phase:"anticipation",startFrame:0,endFrame:20,colorCore:"#ffffff",colorMain:"#ffbe44",colorGlow:"#ff6614",colorOverLife:Oe("#b34a10","#ff9922","#ffd970","#ffffff"),sizeOverLife:[{t:0,v:1.9},{t:.45,v:1.68},{t:.8,v:.82},{t:1,v:0}],alphaOverLife:[{t:0,v:0},{t:.25,v:.55},{t:.82,v:.92},{t:1,v:0}],posY:.16,radius:1.85,coreBoost:1,subEmitter:{enabled:!0,kind:"inward",count:32,speedMin:1.5,speedMax:2.8,sizeMin:.07,sizeMax:.21,lifeMin:.55,lifeMax:.95}}),H("starburst",{name:"2. Asymmetric Flash (3f)",phase:"impact",flashStyle:"star_asymmetric",startFrame:20,endFrame:25,colorCore:"#ffffff",colorMain:"#ffe680",colorGlow:"#ff8818",colorOverLife:Oe("#ffffff","#ffe680","#ff7714","#4a1204"),posY:1.15,radius:2.1,coreBoost:2.4}),H("spike_halo",{name:"3. Tilted Spike Halo + 50 Sparks",phase:"dissipation",startFrame:20,endFrame:118,colorCore:"#fffbe0",colorMain:"#ffc64d",colorGlow:"#d94e14",colorOverLife:Oe("#ffffff","#ffc84a","#e65410","#290802"),posY:.85,rotX:-65,spinY:22,radius:1.75,coreBoost:1.7,subEmitter:{enabled:!0,kind:"sparks",count:52,speedMin:2.2,speedMax:5.8,sizeMin:.1,sizeMax:.28,lifeMin:.35,lifeMax:.85,drag:2.4,gravity:3.2,stretch:.08,emberCount:12}}),H("ground_crack",{name:"4. Glowing Ground Cracks",phase:"dissipation",startFrame:20,endFrame:128,colorCore:"#fff0b8",colorMain:"#ff8c24",colorGlow:"#b82a08",colorOverLife:Oe("#fff0b8","#ff8c24","#b82a08","#240602"),posY:.04,spinY:0,radius:2.35,coreBoost:1.25,noiseStrength:.45}),H("rune",{name:"5. Dimmed Seal + Dust Ring",phase:"dissipation",startFrame:20,endFrame:132,colorCore:"#d98a2b",colorMain:"#d98a2b",colorGlow:"#7a3b10",colorOverLife:Oe("#d98a2b","#b86b1d","#7a340e","#240b03"),opacity:.58,coreBoost:.82,posY:.06,spinY:18,radius:2.15,noiseStrength:.55,subEmitter:{enabled:!0,kind:"dust",count:18,speedMin:1.2,speedMax:2.6,sizeMin:.42,sizeMax:.88,lifeMin:.7,lifeMax:1}}),H("debris",{name:"6. Cracked Basalt Debris",phase:"dissipation",startFrame:20,endFrame:118,additive:!1,colorCore:"#ff9438",colorMain:"#2a2420",colorGlow:"#ff5a14",posY:0,radius:2,count:16,coreBoost:1.2,rimPower:3,rimIntensity:.6,gravity:-18})]},{id:"reliquary_ward",group:"knight",name:"Reliquary Ward",tag:"3-Phase · Voronoi Dome + Accent",accent:"#ff9a3c",totalFrames:150,layers:[H("ring",{name:"1. Votive Gather (Anticipation)",phase:"anticipation",startFrame:0,endFrame:18,colorCore:"#ffffff",colorMain:"#ffb04a",colorGlow:"#c2410c",colorOverLife:Oe("#b34a10","#ff9922","#ffd970","#ffffff"),sizeOverLife:[{t:0,v:1.9},{t:.45,v:1.6},{t:.8,v:.8},{t:1,v:0}],alphaOverLife:[{t:0,v:0},{t:.25,v:.55},{t:.82,v:.92},{t:1,v:0}],posY:.12,radius:1.9,coreBoost:1,subEmitter:{enabled:!0,kind:"inward",count:30,speedMin:1.5,speedMax:2.8,sizeMin:.07,sizeMax:.2,lifeMin:.55,lifeMax:.95}}),H("starburst",{name:"2. Ward Snap Flash (3f)",phase:"impact",flashStyle:"cross_flare",startFrame:18,endFrame:23,colorCore:"#ffffff",colorMain:"#ffe2a0",colorGlow:"#ff7a1a",colorOverLife:Oe("#ffffff","#ffe2a0","#ff7714","#4a1204"),posY:.9,radius:2,coreBoost:2.3}),H("hex_shield",{name:"3. Voronoi Ember Dome",phase:"dissipation",startFrame:18,endFrame:140,colorCore:"#fff4d6",colorMain:"#ff9a2e",colorGlow:"#a8320a",colorOverLife:[{t:0,hex:"#ffe6a8"},{t:.12,hex:"#ffa23a"},{t:.82,hex:"#ff8a24"},{t:1,hex:"#3a0d03"}],sizeOverLife:[{t:0,v:.35},{t:.1,v:1.06},{t:.2,v:1},{t:.88,v:1.02},{t:1,v:1.12}],alphaOverLife:[{t:0,v:0},{t:.06,v:1},{t:.85,v:.88},{t:1,v:0}],erosionOverLife:[{t:0,v:.55},{t:.12,v:.06},{t:.8,v:.12},{t:1,v:.95}],posY:0,radius:1.55,coreBoost:1.9,spinY:0,subEmitter:{enabled:!0,kind:"embers",count:26,speedMin:.8,speedMax:1.8,sizeMin:.06,sizeMax:.16}}),H("rune",{name:"4. Reliquary Glyph Seal",phase:"dissipation",startFrame:10,endFrame:146,colorCore:"#e07a2c",colorMain:"#c4541c",colorGlow:"#5c1606",colorOverLife:[{t:0,hex:"#ff9a4a"},{t:.15,hex:"#c4541c"},{t:.85,hex:"#a8401a"},{t:1,hex:"#200602"}],sizeOverLife:[{t:0,v:.6},{t:.12,v:1},{t:1,v:1.04}],alphaOverLife:[{t:0,v:0},{t:.1,v:.9},{t:.88,v:.8},{t:1,v:0}],erosionOverLife:[{t:0,v:.5},{t:.14,v:.05},{t:.85,v:.1},{t:1,v:.95}],opacity:.7,coreBoost:.85,posY:.03,spinY:10,radius:2.35}),H("orbit_rings",{name:"5. Vesper Accent Ribbons",keepColor:!0,phase:"dissipation",startFrame:24,endFrame:136,colorCore:"#fbe7ff",colorMain:"#c06bff",colorGlow:"#6d28d9",colorOverLife:[{t:0,hex:"#f0c8ff"},{t:.15,hex:"#c06bff"},{t:.85,hex:"#a855f7"},{t:1,hex:"#1e0838"}],sizeOverLife:[{t:0,v:.7},{t:.15,v:1},{t:1,v:1.05}],alphaOverLife:[{t:0,v:0},{t:.1,v:.95},{t:.85,v:.85},{t:1,v:0}],erosionOverLife:[{t:0,v:.3},{t:.12,v:.04},{t:.85,v:.1},{t:1,v:.9}],posY:.95,radius:1.75,count:2,coreBoost:1.5})]},{id:"oath_judgement",group:"knight",name:"Oath Judgement",tag:"3-Phase · Cross Flare + Beam",accent:"#ffe074",totalFrames:135,layers:[H("ring",{name:"1. Gather Halo (Anticipation)",phase:"anticipation",startFrame:0,endFrame:22,colorCore:"#ffffff",colorMain:"#ffe074",colorOverLife:Oe("#a66314","#ffe074","#ffffff","#ffffff"),posY:.2,radius:2,subEmitter:{enabled:!0,kind:"inward",count:26,speedMin:1.4,speedMax:2.8,sizeMin:.07,sizeMax:.2}}),H("starburst",{name:"2. Holy Cross Flash (3f)",phase:"impact",flashStyle:"cross_flare",startFrame:21,endFrame:27,colorCore:"#ffffff",colorMain:"#ffe896",posY:1.1,radius:2.2,coreBoost:2.35}),H("beam",{name:"3. Fresnel Sky Pillar",phase:"dissipation",startFrame:21,endFrame:115,colorCore:"#ffffff",colorMain:"#ffd966",colorGlow:"#d95b14",colorOverLife:Oe("#ffffff","#ffe074","#e66a14","#2e0d02"),posY:0,radius:1.2,uvScrollY:-1.4,noiseStrength:.65,coreBoost:1.85,subEmitter:{enabled:!0,kind:"embers",count:38,speedMin:1.4,speedMax:3.6,sizeMin:.08,sizeMax:.24}}),H("ring",{name:"4. Broken Shockwave Ring",phase:"dissipation",startFrame:22,endFrame:92,colorCore:"#ffffff",colorMain:"#ffd866",colorGlow:"#cc4e10",colorOverLife:Oe("#ffffff","#ffd866","#cc4e10","#260a02"),posY:.1,radius:1.75,subEmitter:{enabled:!0,kind:"dust",count:16,speedMin:1,speedMax:2.4,sizeMin:.26,sizeMax:.55}})]},{id:"shadow_crescent",group:"dancer",name:"Shadow Crescent",tag:"3-Phase · Diamond Cut Flash",accent:"#f56ecd",totalFrames:100,layers:[H("orb",{name:"1. Blade Glint (Anticipation)",phase:"anticipation",startFrame:0,endFrame:14,colorCore:"#ffffff",colorMain:"#ff7de0",colorOverLife:Oe("#6b21a8","#ff66d4","#ffffff","#ffffff"),posY:1.15,radius:.75,subEmitter:{enabled:!0,kind:"inward",count:18,speedMin:1.4,speedMax:2.6,sizeMin:.06,sizeMax:.16}}),H("starburst",{name:"2. Katana Cut Flash (2f)",phase:"impact",flashStyle:"diamond_cut",startFrame:13,endFrame:18,colorCore:"#ffffff",colorMain:"#ff9ce8",posY:1.15,radius:1.75,coreBoost:2.25}),H("slash",{name:"3. Painterly Neon Slash",phase:"dissipation",startFrame:13,endFrame:78,colorCore:"#ffffff",colorMain:"#ff5ec8",colorGlow:"#7e22ce",colorOverLife:Oe("#ffffff","#ff66d4","#9333ea","#1e0538"),posY:1.15,rotX:14,rotZ:-16,spinY:185,radius:2,uvScrollX:.85,noiseStrength:.6,coreBoost:1.75,subEmitter:{enabled:!0,kind:"sparks",count:36,speedMin:2,speedMax:4.8,sizeMin:.06,sizeMax:.18}}),H("double_slash",{name:"4. Echo Cross Slash",phase:"dissipation",startFrame:22,endFrame:92,colorCore:"#ffffff",colorMain:"#c084fc",colorGlow:"#ec4899",colorOverLife:Oe("#ffffff","#c084fc","#db2777","#230536"),posY:1.2,spinY:-160,radius:1.9})]},{id:"frost_shatter",group:"mage",name:"Frost Shatter",tag:"3-Phase · Crystal Flash",accent:"#6be4ff",totalFrames:120,layers:[H("ring",{name:"1. Frost Gather (Anticipation)",phase:"anticipation",startFrame:0,endFrame:20,colorCore:"#ffffff",colorMain:"#67e8f9",colorOverLife:Oe("#1d4ed8","#67e8f9","#ffffff","#ffffff"),posY:.12,radius:1.9,subEmitter:{enabled:!0,kind:"inward",count:24,speedMin:1.3,speedMax:2.5,sizeMin:.06,sizeMax:.18}}),H("starburst",{name:"2. Crystal Snap Flash (3f)",phase:"impact",flashStyle:"frost_crystal",startFrame:19,endFrame:25,colorCore:"#ffffff",colorMain:"#a5f3fc",posY:.9,radius:1.95,coreBoost:2.2}),H("ice_spikes",{name:"3. Ice Spike Eruption",phase:"dissipation",startFrame:19,endFrame:110,colorCore:"#ffffff",colorMain:"#67e8f9",colorGlow:"#1d4ed8",colorOverLife:Oe("#ffffff","#67e8f9","#2563eb","#0c1e4a"),posY:0,radius:2,count:12,subEmitter:{enabled:!0,kind:"sparks",count:38,speedMin:1.8,speedMax:4.2,sizeMin:.06,sizeMax:.2}}),H("ring",{name:"4. Cryo Shockwave Ring",phase:"dissipation",startFrame:20,endFrame:90,colorCore:"#ffffff",colorMain:"#7dd3fc",colorGlow:"#1d4ed8",colorOverLife:Oe("#ffffff","#7dd3fc","#1d4ed8","#0a1638"),posY:.12,radius:1.8,subEmitter:{enabled:!0,kind:"dust",count:16,speedMin:.8,speedMax:1.9,sizeMin:.25,sizeMax:.5}})]},{id:"grand_concert",group:"bard",name:"Grand Concert",tag:"Arcane Bard · ○○○○",accent:"#84f2ae",totalFrames:140,layers:[H("rune",{name:"1. Symphony Stage Seal",phase:"dissipation",startFrame:0,endFrame:136,colorCore:"#ffffff",colorMain:"#6ee7b7",colorGlow:"#fbbf24",colorOverLife:Oe("#ffffff","#6ee7b7","#f59e0b","#063b2a"),posY:.06,spinY:36,radius:2.3}),H("beam",{name:"2. Maestro Spotlight",phase:"dissipation",startFrame:10,endFrame:124,colorCore:"#ffffff",colorMain:"#ffe074",colorGlow:"#34d399",colorOverLife:Oe("#ffffff","#ffe074","#10b981","#052e16"),posY:0,radius:1.15,uvScrollY:-1.1,coreBoost:1.7,subEmitter:{enabled:!0,kind:"embers",count:32,speedMin:.9,speedMax:2.4,sizeMin:.08,sizeMax:.2}}),H("music_notes",{name:"3. Floating Notes ♪",phase:"dissipation",startFrame:12,endFrame:134,colorCore:"#ffffff",colorMain:"#6ee7b7",colorGlow:"#ffe074",posY:.65,spinY:95,radius:2.1,count:12})]}],j0=[{t:0,v:.4},{t:.1,v:1.05},{t:.2,v:1},{t:1,v:1.05}],Nh=[{t:0,v:0},{t:.07,v:1},{t:.82,v:.85},{t:1,v:0}],Z0=[{t:0,v:.5},{t:.12,v:.05},{t:.8,v:.12},{t:1,v:.95}],ls=[{t:0,v:1},{t:.9,v:1},{t:1,v:0}],Br=[{t:0,hex:"#ffffff"},{t:.12,hex:"#cccccc"},{t:.85,hex:"#888888"},{t:1,hex:"#111111"}],J0=[{t:0,hex:"#111111"},{t:.4,hex:"#555555"},{t:.8,hex:"#aaaaaa"},{t:1,hex:"#ffffff"}],Ue=n=>JSON.parse(JSON.stringify(n)),ft=(n={})=>({sizeOverLife:Ue(j0),alphaOverLife:Ue(Nh),erosionOverLife:Ue(Z0),colorOverLife:Ue(Br),...n}),Ye=(n={})=>H("ring",{name:"Gather (Anticipation)",phase:"anticipation",startFrame:0,endFrame:18,colorOverLife:Ue(J0),sizeOverLife:[{t:0,v:1.9},{t:.45,v:1.6},{t:.8,v:.8},{t:1,v:0}],alphaOverLife:[{t:0,v:0},{t:.25,v:.55},{t:.82,v:.92},{t:1,v:0}],posY:.12,radius:1.8,coreBoost:1,subEmitter:{enabled:!0,kind:"inward",count:28,speedMin:1.5,speedMax:2.8,sizeMin:.07,sizeMax:.2,lifeMin:.55,lifeMax:.95},...n}),te=(n,t,e={})=>H("starburst",{name:"Impact Flash (3f)",phase:"impact",flashStyle:t,startFrame:n,endFrame:n+5,posY:.9,radius:2,coreBoost:2.3,...e});function vi(n,t){const e=zr.find(i=>i.id===n);return t.map((i,s)=>(Ih(i,e),/^\d+\./.test(i.name)||(i.name=`${s+1}. ${i.name}`),i))}const Oh=[{id:"sexton_thunder",name:"Sexton's Thunder",tag:"Lightning · 4 Bolts",accent:"#8fd3ff",totalFrames:120,layers:vi("lightning",[Ye({name:"Static Gather"}),te(16,"cross_flare",{posY:.5}),H("lightning",ft({name:"Sky Bolts",startFrame:16,endFrame:62,count:4,radius:1.7,posY:0,alphaOverLife:Ue(ls)})),H("ring",{name:"Shock Ring",startFrame:17,endFrame:70,posY:.06,radius:2,subEmitter:{enabled:!0,kind:"sparks",count:46,speedMin:2.4,speedMax:6,sizeMin:.08,sizeMax:.24,emberCount:6}}),H("ground_crack",ft({name:"Scorch Cracks",startFrame:17,endFrame:116,posY:.04,radius:2.1,coreBoost:1.2}))])},{id:"tithe_of_blades",name:"Tithe of Blades",tag:"Sword Rain · Holy",accent:"#ffd24a",totalFrames:140,layers:vi("holy_gold",[H("rune",ft({name:"Tithe Seal",startFrame:0,endFrame:136,posY:.04,radius:2.4,spinY:14,opacity:.7,coreBoost:.9})),H("sword_rain",ft({name:"Falling Blades",startFrame:10,endFrame:120,count:12,radius:1.6,posY:0,coreBoost:1.9})),H("ground_crack",ft({name:"Blade Cracks",startFrame:16,endFrame:128,posY:.03,radius:2.2,coreBoost:1.1,opacity:.8})),H("rising_stars",ft({name:"Rising Glints",startFrame:14,endFrame:136,count:22,radius:2,posY:0}))])},{id:"censer_meteor",name:"Censer Meteor",tag:"Meteor · Crater",accent:"#ff4d00",totalFrames:140,layers:vi("magma",[H("meteor",{name:"Falling Meteor",startFrame:0,endFrame:60,radius:1.6,posY:0,rotY:-40,alphaOverLife:Ue(ls),colorOverLife:Ue(Br)}),te(19,"star_asymmetric",{posY:.7,radius:2.4}),H("ring",{name:"Crater Shockwave",startFrame:20,endFrame:72,posY:.06,radius:2.3}),H("ground_crack",ft({name:"Molten Crater",startFrame:19,endFrame:136,posY:.04,radius:2.6,coreBoost:1.35})),H("debris",{name:"Basalt Ejecta",startFrame:19,endFrame:116,additive:!1,colorMain:"#2a2420",count:18,radius:2,posY:0,gravity:-18}),H("smoke_ring",{name:"Ash Plume",startFrame:20,endFrame:110,additive:!1,count:18,radius:1.3,posY:0})])},{id:"compline_pyre",name:"Compline Pyre",tag:"Flame Wall · Embers",accent:"#ff8a24",totalFrames:150,layers:vi("ember",[Ye({name:"Kindling Gather",endFrame:14}),H("rune",ft({name:"Pyre Seal",startFrame:6,endFrame:146,posY:.04,radius:2.3,opacity:.65,coreBoost:.85,spinY:10})),H("flame_wall",ft({name:"Ring of Fire",startFrame:12,endFrame:140,radius:1.75,posY:0,coreBoost:1.7})),H("wisps",ft({name:"Votive Wisps",startFrame:16,endFrame:146,count:34,radius:1.6,posY:0})),H("fire_plume",{name:"Rising Embers",startFrame:14,endFrame:90,count:26,radius:.6,posY:.2})])},{id:"vesper_benediction",name:"Vesper Benediction",tag:"Buff · Rising Arrows",accent:"#7cf2a8",totalFrames:140,layers:vi("emerald",[H("double_ring",ft({name:"Blessing Rings",startFrame:0,endFrame:130,posY:.05,radius:1.5})),H("beam",ft({name:"Soft Light Column",startFrame:4,endFrame:120,radius:.85,posY:0,coreBoost:1.1,opacity:.6})),H("rising_arrows",ft({name:"Buff Arrows",startFrame:6,endFrame:136,count:16,radius:1.3,posY:0})),H("rising_stars",ft({name:"Sparkle Motes",startFrame:8,endFrame:136,count:22,radius:1.5,posY:0}))])},{id:"hushmere_snowfall",name:"Hushmere Snowfall",tag:"Frost · Ice Spikes",accent:"#5cc8ff",totalFrames:150,layers:vi("frost",[H("snowfall",ft({name:"Drifting Snow",startFrame:0,endFrame:150,count:60,radius:2.6,posY:0})),Ye({name:"Frost Gather",endFrame:20}),te(20,"frost_crystal",{posY:.6}),H("ice_spikes",ft({name:"Ice Eruption",startFrame:20,endFrame:128,count:10,radius:1.6,posY:0})),H("ring",{name:"Rime Shockwave",startFrame:21,endFrame:80,posY:.06,radius:2.1,subEmitter:{enabled:!0,kind:"dust",count:14,speedMin:.8,speedMax:1.9,sizeMin:.25,sizeMax:.5}})])},{id:"wick_petal_waltz",name:"Wick Petal Waltz",tag:"Dancer · Petal Storm",accent:"#ff6fb5",totalFrames:120,layers:vi("sakura",[te(8,"diamond_cut",{posY:1,radius:1.8}),H("spin_slash",{name:"Whirl Slash",startFrame:8,endFrame:56,posY:.9,radius:1.6,spinY:260}),H("petal_storm",ft({name:"Petal Whirl",startFrame:4,endFrame:116,count:42,radius:1.5,posY:0})),H("double_ring",{name:"Ripple Rings",startFrame:10,endFrame:84,posY:.05,radius:1.7})])},{id:"taper_ascension",name:"Taper Ascension",tag:"Pillar Circle · Stars",accent:"#fff0a8",totalFrames:150,layers:vi("solar",[H("rune",ft({name:"Taper Seal",startFrame:0,endFrame:146,posY:.04,radius:2.3,opacity:.7,coreBoost:.9})),te(14,"cross_flare",{posY:1.4}),H("pillar_ring",ft({name:"Six Tapers",startFrame:14,endFrame:128,count:6,radius:1.8,posY:0})),H("rising_stars",ft({name:"Ascending Stars",startFrame:16,endFrame:146,count:34,radius:2,posY:0}))])},{id:"bellfounder_quake",name:"Bellfounder Quake",tag:"Ground Slam · Debris",accent:"#e8dcc4",totalFrames:130,layers:vi("crimson_gold",[Ye({name:"Slam Gather",endFrame:16}),te(16,"star_asymmetric",{posY:.5,radius:2.3}),H("ground_crack",ft({name:"Fault Lines",startFrame:16,endFrame:126,posY:.04,radius:2.8,coreBoost:1.3})),H("double_ring",{name:"Quake Ripples",startFrame:17,endFrame:80,posY:.06,radius:2.4}),H("debris",{name:"Flagstone Ejecta",startFrame:16,endFrame:110,additive:!1,colorMain:"#2a2420",count:22,radius:2.3,posY:0,gravity:-18}),H("smoke_ring",{name:"Dust Wall",startFrame:17,endFrame:104,additive:!1,count:20,radius:1.6,posY:0})])},{id:"matins_lance",name:"Matins Lance",tag:"Thrust · Sparks",accent:"#ffb84d",totalFrames:90,layers:vi("solar",[Ye({name:"Lance Gather",endFrame:10,radius:1,posY:1}),te(10,"diamond_cut",{posY:1,radius:1.5}),H("spear_thrust",{name:"Piercing Lance",startFrame:10,endFrame:44,posY:1,radius:.75}),H("sparks",{name:"Tip Sparks",startFrame:12,endFrame:50,count:36,radius:.5,posY:1}),H("ring",{name:"Recoil Ring",startFrame:11,endFrame:46,posY:1,rotX:0,rotZ:90,radius:.9})])},{id:"penitent_vortex",name:"Penitent Vortex",tag:"Ground Portal · Tornado",accent:"#a347ff",totalFrames:150,layers:vi("arcane",[Ye({name:"Penance Gather",endFrame:18}),H("portal_vortex",ft({name:"Ground Maw",startFrame:8,endFrame:146,posY:.05,rotX:-90,radius:1.9,spinY:0})),H("tornado",ft({name:"Spiral Column",startFrame:18,endFrame:130,posY:0,radius:1})),H("wisps",ft({name:"Lost Wisps",startFrame:18,endFrame:146,count:30,radius:1.8,posY:0}))])},{id:"knell_crescent",name:"Knell Crescent",tag:"Blade Wave · Blood",accent:"#ff4a4a",totalFrames:100,layers:vi("blood",[te(6,"diamond_cut",{posY:.9,radius:1.7}),H("crescent_wave",{name:"Crimson Wave",startFrame:6,endFrame:54,posY:.9,radius:1.5}),H("sparks",{name:"Blood Sparks",startFrame:8,endFrame:46,count:34,radius:.6,posY:.9}),H("ring",{name:"Knell Ring",startFrame:7,endFrame:60,posY:.06,radius:1.6})])}];Oh.forEach(n=>n.group=n.group||"showcase");Xs.push(...Oh);const Yo=[{id:"all",label:"ทั้งหมด"},{id:"slash",label:"ฟัน"},{id:"knight",label:"อัศวิน"},{id:"dancer",label:"แดนเซอร์"},{id:"mage",label:"เวท"},{id:"bard",label:"บาร์ด"},{id:"enemy",label:"ศัตรู/บอส"},{id:"reaction",label:"ปฏิกิริยาธาตุ"},{id:"common",label:"ทั่วไป"},{id:"showcase",label:"โชว์เคส"}],K0=[{t:0,v:.94},{t:1,v:1.06}],Q0=[{t:0,v:1},{t:.65,v:1},{t:1,v:0}],td=[{t:0,v:.02},{t:.55,v:.06},{t:1,v:.55}],ii=(n,t,e,i={})=>H(n,{name:"Slash",phase:"impact",startFrame:t,endFrame:e,posY:.9,radius:1.5,arcDeg:170,slashThick:.34,spinY:0,coreBoost:2,sizeOverLife:Ue(K0),alphaOverLife:Ue(Q0),erosionOverLife:Ue(td),colorOverLife:Ue(Br),...i}),Ze=(n,t,e={})=>H("sparks",{name:"Hit Sparks",phase:"impact",startFrame:n,endFrame:t,count:26,radius:.45,posY:.9,...e}),Ni=(n,t,e={})=>te(n,t,{radius:1.1,posY:.9,...e}),Ae=(n,t,e={})=>H("ring",{name:"Ground Ring",startFrame:n,endFrame:t,posY:.06,radius:1.5,...e}),Ji=(n,t,e,i,s)=>(n.keepColor=!0,n.colorCore=t,n.colorMain=e,n.colorGlow=i,n.colorOverLife=[{t:0,hex:t},{t:.25,hex:e},{t:.7,hex:i},{t:1,hex:s}],n),Tt=(n,t,e,i,s,a,o,r)=>({id:n,group:t,name:e,tag:i,accent:s,totalFrames:a,layers:vi(o,r)}),Wi=(n,t,e,i={})=>ii(n,t+2,e+5,{name:"Echo Trail",...i,radius:(i.radius||1.5)*.86,slashThick:(i.slashThick||.34)*.55,opacity:.55,coreBoost:1.3,posY:(i.posY??.9)-.05}),An=(n,t,e={})=>H("rising_stars",ft({name:"Glints",startFrame:n,endFrame:t,count:10,radius:1.2,posY:0,...e})),ze=(n,t,e,i={})=>H(n,ft({name:"Motes",startFrame:t,endFrame:e,count:18,radius:1.2,posY:0,...i})),_i=(n,t,e={})=>H("ground_crack",ft({name:"Ground Cracks",startFrame:n,endFrame:t,posY:.04,radius:1.6,coreBoost:1.2,...e})),Yi=(n,t,e={})=>H("smoke_ring",{name:"Dust",startFrame:n,endFrame:t,additive:!1,count:12,radius:1,posY:0,...e}),oi=(n,t,e={})=>H("rune",ft({name:"Seal",startFrame:n,endFrame:t,posY:.04,radius:1.8,opacity:.6,coreBoost:.85,spinY:12,...e})),Fa=(n,t,e={})=>H("telegraph_circle",{name:"Warning",startFrame:n,endFrame:t,posY:.03,radius:1.8,alphaOverLife:Ue(ls),sizeOverLife:[{t:0,v:1},{t:1,v:1}],erosionOverLife:[{t:0,v:.02},{t:1,v:.05}],...e}),zh=(n,t,e={})=>H("debris",{name:"Ice Chunks",startFrame:n,endFrame:t,additive:!1,colorMain:"#2b4256",colorGlow:"#7fe3ff",colorCore:"#bff4ff",keepColor:!0,count:12,radius:1.4,posY:0,gravity:-18,...e}),ed=[Tt("oath_strike_1","slash","Oath Strike I","Slash · light1","#ffd24a",50,"holy_gold",[ii("slash",0,22,{name:"Rising Sweep",rotZ:-18}),Wi("slash",0,22,{rotZ:-18}),Ni(5,"star_asymmetric",{radius:.8}),Ze(4,30),Ae(4,36,{name:"Step Ring",radius:1.1,opacity:.6}),An(4,48,{count:8})]),Tt("oath_strike_2","slash","Oath Strike II","Slash · light2","#ffd24a",50,"holy_gold",[ii("slash",0,22,{name:"Return Sweep",rotX:180,rotZ:22}),Wi("slash",0,22,{rotX:180,rotZ:22}),Ni(5,"star_asymmetric",{radius:.8}),Ze(4,30),Ae(4,36,{name:"Step Ring",radius:1.1,opacity:.6}),An(4,48,{count:8})]),Tt("oath_cleave","slash","Oath Cleave","Slash · heavy","#ffb84d",100,"solar",[Ye({name:"Cleave Wind-up",endFrame:8,radius:1.3,posY:.4}),ii("vertical_slash",8,36,{name:"Overhead Cleave",radius:1.9,slashThick:.4,posY:1.1}),Wi("vertical_slash",8,36,{radius:1.9,slashThick:.4,posY:1.1}),te(16,"star_asymmetric",{posY:.4,radius:2}),_i(16,96,{name:"Cleave Cracks",radius:1.9,coreBoost:1.3}),H("debris",{name:"Flagstone Chips",startFrame:16,endFrame:84,additive:!1,colorMain:"#2a2420",count:9,radius:1.3,posY:0,gravity:-18}),Yi(16,80,{name:"Cleave Dust",count:14,radius:1.2}),Ze(16,44,{count:34,posY:.4})]),Tt("oath_spin","slash","Oath Spin","Slash · light3 (Knight spin finisher)","#ffd24a",70,"holy_gold",[ii("spin_slash",0,30,{name:"Oath Whirl",radius:1.75,slashThick:.3,spinY:300,coreBoost:1.8}),Wi("spin_slash",3,34,{radius:1.55,slashThick:.2,spinY:300}),Ze(8,38,{count:36}),Ae(6,52,{name:"Spin Ring",radius:1.7}),ze("wisps",10,66,{name:"Spin Embers",count:12,radius:1.2})]),Tt("penance_execution","slash","Penance Execution","Slash · execution / counter","#ff4a4a",90,"crimson_gold",[Ye({name:"Execution Focus",endFrame:8,radius:1.2,posY:.7}),oi(4,86,{name:"Penance Seal",radius:1.6}),ii("double_slash",8,34,{name:"Cross Execution",radius:1.7,slashThick:.38}),Wi("double_slash",8,34,{radius:1.7,slashThick:.38}),te(14,"diamond_cut",{radius:2}),Ze(14,42,{count:44}),Ae(15,60,{name:"Execution Ring",radius:1.6}),ze("wisps",14,86,{name:"Rising Embers",count:16,radius:1})]),Tt("twin_fang","slash","Twin Fang I–II","Slash · dual1 / dual2","#ff6fb5",50,"sakura",[ii("slash",0,16,{name:"Fang Right",radius:1.25,arcDeg:140,slashThick:.28,rotZ:-25}),Wi("slash",0,16,{radius:1.25,arcDeg:140,slashThick:.28,rotZ:-25}),ii("slash",6,22,{name:"Fang Left",radius:1.25,arcDeg:140,slashThick:.28,rotX:180,rotZ:25,posY:1}),Wi("slash",6,22,{radius:1.25,arcDeg:140,slashThick:.28,rotX:180,rotZ:25,posY:1}),Ze(6,28,{count:20}),H("petal_storm",ft({name:"Flicked Petals",startFrame:2,endFrame:46,count:10,radius:.8,posY:0}))]),Tt("twin_fang_finisher","slash","Twin Fang Finisher","Slash · dual3 / dual4","#ff6fb5",70,"sakura",[ii("double_slash",0,22,{name:"X Finisher",radius:1.4,slashThick:.32}),Wi("double_slash",0,22,{radius:1.4,slashThick:.32}),Ni(6,"diamond_cut",{radius:1.4}),Ze(6,32,{count:34}),Ae(7,46,{name:"Finisher Ring",radius:1.3}),H("petal_storm",ft({name:"Petal Burst",startFrame:4,endFrame:66,count:18,radius:1,posY:0}))]),Tt("waltz_whirl","slash","Waltz Whirl","Slash · dancer_heavy / WaltzStart","#ff6fb5",100,"sakura",[ii("spin_slash",0,34,{name:"Whirl",radius:1.7,slashThick:.22,spinY:220,coreBoost:1.5,opacity:.8}),ii("spin_slash",10,44,{name:"Second Whirl",radius:1.45,slashThick:.14,spinY:-260,coreBoost:1.2,opacity:.55,posY:.7}),H("double_ring",ft({name:"Waltz Floor",startFrame:0,endFrame:90,posY:.05,radius:1.6,opacity:.7})),H("petal_storm",ft({name:"Petal Whirl",startFrame:2,endFrame:96,count:34,radius:1.3,posY:0})),An(6,96,{count:12,radius:1.5})]),Tt("judgement_blade","knight","Judgement Blade","JudgementWarn → JudgementImpact","#ffd24a",120,"holy_gold",[Ye({name:"Judgement Call",endFrame:16,radius:1.8}),oi(0,116,{name:"Judgement Seal",radius:1.9,opacity:.75,coreBoost:.9}),H("sword_rain",ft({name:"Sky Sword",startFrame:14,endFrame:108,count:3,radius:.25,posY:0,coreBoost:2.1})),te(20,"cross_flare",{posY:.6}),H("beam",ft({name:"Holy Column",startFrame:18,endFrame:86,radius:.9,posY:0,coreBoost:1.5,opacity:.7})),_i(20,116,{name:"Verdict Cracks",radius:1.8}),Ae(20,70,{name:"Verdict Ring",radius:1.9}),An(22,116,{count:18,radius:1.6})]),Tt("bulwark_ward","knight","Bulwark Ward","BulwarkStart / BulwarkBlock","#ffd24a",130,"holy_gold",[te(0,"cross_flare",{posY:.9,radius:1.6}),oi(0,126,{name:"Bulwark Seal",radius:1.6}),H("hex_shield",ft({name:"Bulwark Dome",startFrame:0,endFrame:124,radius:1.3,posY:0,coreBoost:1.7})),Ae(0,40,{name:"Raise Ring",radius:1.4}),H("orbit_rings",ft({name:"Oath Ribbons",startFrame:6,endFrame:120,posY:.8,radius:1.45,count:2,coreBoost:1.4})),An(6,126,{name:"Ward Glints",count:14})]),Tt("vow_banner","knight","Vow Banner","VowStart / vowBannerPulse","#ffd24a",130,"solar",[Ye({name:"Vow Gather",endFrame:12,radius:1.5}),te(12,"cross_flare",{posY:1.2}),oi(8,126,{name:"Vow Seal",radius:1.7}),H("double_ring",ft({name:"Vow Rings",startFrame:12,endFrame:124,posY:.05,radius:1.4})),H("beam",ft({name:"Vow Light",startFrame:12,endFrame:118,radius:.7,posY:0,coreBoost:1.4,opacity:.75})),ze("rising_stars",14,126,{name:"Vow Motes",count:22,radius:1.3}),ze("wisps",14,126,{name:"Vow Wisps",count:14,radius:1.2})]),Tt("vesper_step","dancer","Vesper Step","ShadowStreak / afterimage (dodge)","#b36bff",60,"twilight",[H("laser_ray",{name:"Step Streak",phase:"impact",startFrame:0,endFrame:18,posY:.9,radius:.35,sizeOverLife:[{t:0,v:1},{t:1,v:.2}]}),ii("crescent_wave",2,22,{name:"Step Crescent",radius:1,arcDeg:120,slashThick:.2,opacity:.7}),ze("wisps",0,56,{name:"Afterimage Wisps",count:18,radius:.7}),Ae(0,34,{name:"Step Ring",radius:.9}),Yi(0,40,{name:"Kick-off Dust",count:8,radius:.6}),An(2,56,{count:8,radius:.9})]),Tt("knife_fan","dancer","Knife Fan","KnifeFan","#ff6fb5",60,"sakura",[ii("slash",0,18,{name:"Fan Arc",radius:1.8,arcDeg:110,slashThick:.18}),Wi("slash",0,18,{radius:1.8,arcDeg:110,slashThick:.18}),Ni(0,"diamond_cut",{radius:1}),H("sparks",{name:"Thrown Glints",startFrame:0,endFrame:32,count:34,radius:1.2,posY:.9}),Ae(1,34,{name:"Release Ring",radius:1}),H("petal_storm",ft({name:"Petal Spray",startFrame:2,endFrame:56,count:10,radius:.9,posY:0}))]),Tt("cinder_bolt","mage","Cinder Bolt","MageBolt (fire) impact","#ff7a1a",90,"ember",[H("orb",{name:"Cinder Core",phase:"impact",startFrame:0,endFrame:20,posY:.9,radius:.7}),Ni(0,"star_asymmetric",{radius:1.5}),Ze(0,30,{count:38}),_i(1,86,{name:"Scorch Mark",radius:1.1,coreBoost:1.1}),Ae(1,40,{name:"Scorch Ring",radius:1.2}),H("fire_plume",{name:"Cinder Embers",startFrame:2,endFrame:70,count:22,radius:.4,posY:.4}),Yi(2,70,{name:"Soot Puff",count:8,radius:.7})]),Tt("fire_whip","mage","Fire Whip","FireWhip","#ff7a1a",70,"magma",[ii("crescent_wave",0,30,{name:"Lash",radius:1.5,arcDeg:120,slashThick:.26}),Wi("crescent_wave",0,30,{radius:1.5,arcDeg:120,slashThick:.26}),Ni(0,"star_asymmetric",{radius:1}),H("fire_plume",{name:"Lash Embers",startFrame:4,endFrame:60,count:24,radius:.8,posY:.6}),_i(6,66,{name:"Lash Scorch",radius:1.2,coreBoost:1,opacity:.8})]),Tt("dragon_breath","mage","Dragon Breath","DragonBreath (cone)","#ff4d00",110,"magma",[Ye({name:"Breath Intake",endFrame:12,radius:1,posY:.9}),te(12,"star_asymmetric",{posY:.9,radius:1.4}),H("cone_blast",ft({name:"Breath Cone",startFrame:12,endFrame:96,posY:.9,rotZ:-90,radius:.75,coreBoost:1.6})),H("fire_plume",{name:"Breath Embers",startFrame:14,endFrame:104,count:34,radius:1.2,posY:.9}),_i(16,106,{name:"Scorched Path",radius:2,coreBoost:1,opacity:.75}),Yi(20,100,{name:"Smoke",count:14,radius:1.4})]),Tt("rime_lance","mage","Rime Lance","IceLance","#5cc8ff",80,"frost",[Ye({name:"Rime Gather",endFrame:8,radius:.9,posY:.9}),H("spear_thrust",{name:"Rime Lance",phase:"impact",startFrame:8,endFrame:38,posY:.9,radius:.55}),Ni(8,"frost_crystal",{radius:1.1}),H("ice_spikes",ft({name:"Frost Bloom",startFrame:10,endFrame:70,count:5,radius:.7,posY:0})),Ae(9,44,{name:"Rime Ring",radius:1}),H("snowfall",ft({name:"Rime Dust",startFrame:8,endFrame:76,count:24,radius:1.3,posY:0}))]),Tt("blizzard_pulse","mage","Blizzard Pulse","BlizzardPulse","#5cc8ff",110,"frost",[Ye({name:"Frost Gather",endFrame:12,radius:1.8}),oi(6,106,{name:"Frost Seal",radius:2.1}),Ae(12,62,{name:"Pulse Ring",radius:2.1,subEmitter:{enabled:!0,kind:"dust",count:12,speedMin:.8,speedMax:1.8,sizeMin:.25,sizeMax:.5}}),te(12,"frost_crystal",{posY:.5,radius:1.6}),H("ice_spikes",ft({name:"Frost Spikes",startFrame:14,endFrame:88,count:8,radius:1.4,posY:0})),H("snowfall",ft({name:"Blizzard Snow",startFrame:0,endFrame:108,count:56,radius:2.3,posY:0}))]),Tt("time_dome","mage","Compline Hourglass","TimeDome","#aab8cc",150,"moon_silver",[te(0,"cross_flare",{posY:1,radius:1.8}),H("hex_shield",ft({name:"Stilled Dome",startFrame:0,endFrame:146,radius:1.9,posY:0,coreBoost:1.5})),oi(0,146,{name:"Clock Seal",radius:2.2,spinY:-8,opacity:.7,coreBoost:.9}),Ji(H("orbit_rings",ft({name:"Gilded Hands",startFrame:8,endFrame:140,posY:1,radius:2,count:2,coreBoost:1.4})),"#fff6d0","#ffd24a","#c98a12","#3a2204"),ze("rising_stars",4,146,{name:"Frozen Motes",count:26,radius:1.7})]),Tt("choir_note","bard","Choir Note","RhythmHit / note burst","#7cf2a8",90,"emerald",[Ni(0,"cross_flare",{radius:1.3}),oi(0,86,{name:"Stave Seal",radius:1.5,spinY:30}),H("music_notes",ft({name:"Burst Notes",startFrame:0,endFrame:84,count:10,radius:1.3,posY:.6,spinY:120})),H("double_ring",{name:"Note Ripples",startFrame:1,endFrame:56,posY:.06,radius:1.5}),H("beam",ft({name:"Chord Light",startFrame:0,endFrame:70,radius:.6,posY:0,coreBoost:1.2,opacity:.55})),An(2,86,{count:16,radius:1.4})]),Tt("tele_red","enemy","Telegraph · Normal","EnemyTelegraph (TELE_RED)","#ff3b3b",80,"blood",[Fa(0,54,{name:"Red Warning"}),te(50,"star_asymmetric",{name:"Strike",posY:.4,radius:1.6}),_i(50,78,{name:"Strike Cracks",radius:1.6}),Yi(50,78,{name:"Strike Dust",count:10,radius:1.2})]),Tt("tele_parry","enemy","Telegraph · Parry Window","EnemyTelegraph (TELE_PARRY)","#fff0a8",80,"holy_gold",[Fa(0,54,{name:"Parry Warning"}),te(46,"cross_flare",{name:"Parry Glint",posY:1.2,radius:1.3}),Ae(50,76,{name:"Window Ring",radius:1.9}),Ze(48,74,{count:26,posY:1})]),Tt("tele_purple","enemy","Telegraph · Unparryable","EnemyZone (TELE_PURPLE)","#a347ff",90,"arcane",[Fa(0,60,{name:"Purple Zone",radius:2.2}),H("rune",{name:"Zone Glyphs",startFrame:0,endFrame:64,posY:.04,radius:2,opacity:.55,coreBoost:.8,spinY:30,alphaOverLife:Ue(Nh)}),ze("wisps",0,60,{name:"Zone Wisps",count:16,radius:1.8}),te(56,"star_asymmetric",{name:"Zone Burst Flash",posY:.4,radius:2}),Ae(56,86,{name:"Zone Burst",radius:2.4}),H("cone_blast",{name:"Zone Eruption",startFrame:56,endFrame:86,posY:0,radius:1.6,sizeOverLife:[{t:0,v:.6},{t:1,v:1.2}]})]),Tt("knell_wave","enemy","Knell Wave","BossWave · Unrung Knight (parryable)","#fff0a8",100,"holy_gold",[Ye({name:"Knell Toll",endFrame:14,radius:1.2,posY:.5}),H("spike_halo",ft({name:"Bell Halo",startFrame:8,endFrame:70,posY:1.6,rotX:0,radius:1.1,spinY:30,coreBoost:1.6})),te(14,"cross_flare",{posY:1}),H("ring",{name:"Knell Wave",startFrame:14,endFrame:84,posY:.1,radius:2.6,sizeOverLife:[{t:0,v:.2},{t:1,v:2.4}]}),H("double_ring",{name:"Echo Rings",startFrame:18,endFrame:90,posY:.06,radius:2,sizeOverLife:[{t:0,v:.2},{t:1,v:2.2}]}),oi(10,96,{name:"Belfry Seal",radius:1.6}),Yi(14,80,{name:"Toll Dust",count:16,radius:1.6})]),Tt("censer_ring","enemy","Censer Ring of Fire","Great Thurible · CENSER","#a347ff",150,"arcane",[Fa(0,30,{name:"Censer Warning",radius:2.4}),oi(0,146,{name:"Censer Seal",radius:2.5,spinY:-10}),te(26,"star_asymmetric",{posY:.5,radius:2}),H("flame_wall",ft({name:"Purple Fire Ring",startFrame:26,endFrame:144,radius:2.4,posY:0,coreBoost:1.6})),H("fire_plume",{name:"Censer Embers",startFrame:28,endFrame:120,count:30,radius:2,posY:.3}),ze("wisps",30,146,{name:"Incense Wisps",count:26,radius:2.2}),Yi(28,120,{name:"Incense Smoke",count:16,radius:2})]),Tt("reaction_overload","reaction","Overload","Reaction · OVERLOAD (Burn + Shock)","#ffb020",90,"magma",[te(0,"star_asymmetric",{posY:.9,radius:2}),Ji(H("lightning",{name:"Arc Discharge",startFrame:0,endFrame:32,count:3,radius:1,posY:0,alphaOverLife:Ue(ls)}),"#ffffff","#ffe066","#ff8a1a","#3a1400"),Ze(0,38,{count:44}),Ae(1,50,{name:"Overload Ring",radius:1.8}),_i(1,86,{name:"Blast Scorch",radius:1.6}),H("debris",{name:"Blast Chips",startFrame:1,endFrame:70,additive:!1,colorMain:"#2a2420",count:8,radius:1.2,posY:0,gravity:-18}),Yi(2,76,{name:"Blast Smoke",count:12,radius:1.2})]),Tt("reaction_melt","reaction","Melt","Reaction · MELT (Burn + Cold)","#ff7a1a",100,"ember",[te(0,"star_asymmetric",{posY:.9,radius:1.6}),H("orb",{name:"Melt Core",phase:"impact",startFrame:0,endFrame:24,posY:.9,radius:.9}),Ji(Ae(0,56,{name:"Cold Ring",radius:1.6}),"#ffffff","#8fd3ff","#1f6fd1","#071a3a"),Ji(H("ice_spikes",{name:"Melting Ice",startFrame:0,endFrame:40,count:6,radius:.9,posY:0}),"#ffffff","#8fd3ff","#1f6fd1","#071a3a"),Yi(2,96,{name:"Steam Burst",count:18,radius:1.2}),ze("wisps",2,96,{name:"Steam Motes",count:20,radius:1})]),Tt("reaction_superconduct","reaction","Superconduct","Reaction · SUPERCONDUCT (Cold + Shock)","#8fd3ff",90,"lightning",[H("lightning",{name:"Cold Arcs",startFrame:0,endFrame:34,count:3,radius:1.1,posY:0,alphaOverLife:Ue(ls)}),te(0,"frost_crystal",{posY:.8,radius:1.6}),Ae(1,54,{name:"Conduct Ring",radius:1.9}),H("ice_spikes",ft({name:"Charged Spikes",startFrame:2,endFrame:70,count:6,radius:1.1,posY:0})),_i(1,86,{name:"Frost Cracks",radius:1.6}),H("snowfall",{name:"Ice Dust",startFrame:0,endFrame:86,count:28,radius:1.5,posY:0})]),Tt("reaction_shatter","reaction","Shatter","Reaction · SHATTER (Frozen + Poise)","#bff4ff",90,"frost",[te(0,"frost_crystal",{posY:.9,radius:2}),zh(0,80,{name:"Ice Chunks",count:14}),Ze(0,34,{name:"Ice Shards",count:46}),Ae(1,50,{name:"Shatter Ring",radius:1.7}),_i(1,86,{name:"Rime Cracks",radius:1.5}),H("snowfall",{name:"Frost Dust",startFrame:0,endFrame:86,count:22,radius:1.3,posY:0})]),Tt("hit_spark","common","Hit Spark","Hit / hitImpact","#ffc14d",40,"ember",[Ni(0,"star_asymmetric",{radius:1}),ii("slash",0,12,{name:"Cut Glint",radius:.8,arcDeg:100,slashThick:.2,opacity:.8,rotZ:-35}),Ze(0,26,{count:24}),Ae(0,24,{name:"Hit Ring",radius:.7,opacity:.6})]),Tt("parry_flash","common","Parry Flash","Parry / parryFlash","#fff0a8",60,"holy_gold",[te(0,"cross_flare",{posY:1,radius:1.7}),H("spike_halo",{name:"Parry Halo",phase:"impact",startFrame:0,endFrame:26,posY:1,rotX:0,radius:.9,spinY:60,coreBoost:1.8}),Ze(0,32,{count:40,posY:1}),Ae(0,36,{name:"Parry Floor Ring",radius:1.3}),An(2,56,{count:10,radius:1})]),Tt("ember_death","common","Ember Death Ash","EnemyDied / enemyDeathBurst","#ff7a1a",110,"ember",[Ni(0,"star_asymmetric",{radius:1.2}),H("orb",{name:"Snuffed Core",phase:"impact",startFrame:0,endFrame:16,posY:.9,radius:.8}),Ze(0,30,{count:26}),ze("wisps",0,106,{name:"Rising Ash",count:32,radius:.9}),Yi(0,80,{name:"Soot Puff",count:14,radius:.9}),_i(0,100,{name:"Ash Mark",radius:.9,coreBoost:.9,opacity:.7}),Ae(0,36,{name:"Death Ring",radius:1.2})]),Tt("flask_heal","common","Flask Heal","FlaskHeal / healBurst","#7cf2a8",110,"emerald",[Ni(0,"cross_flare",{posY:1,radius:1.3}),H("double_ring",ft({name:"Heal Rings",startFrame:0,endFrame:96,posY:.05,radius:1.2})),H("beam",ft({name:"Heal Light",startFrame:0,endFrame:90,radius:.6,posY:0,coreBoost:1.2,opacity:.55})),ze("rising_crosses",0,106,{name:"Heal Crosses",count:16,radius:1}),ze("wisps",2,106,{name:"Heal Motes",count:18,radius:1})]),Tt("duo_unlocked","common","Duo Unlocked","DuoUnlocked / DuoProc","#fff0a8",140,"solar",[Ye({name:"Duo Gather",endFrame:14,radius:1.8}),te(14,"cross_flare",{posY:1.2,radius:2.2}),H("beam",ft({name:"Unlock Column",startFrame:14,endFrame:120,radius:1,posY:0,coreBoost:1.6})),oi(10,136,{name:"Unlock Seal",radius:2.1,opacity:.7,coreBoost:.9}),Ji(H("orbit_rings",ft({name:"Duo Ribbons",startFrame:18,endFrame:130,posY:1.2,radius:1.6,count:2,coreBoost:1.5})),"#fbe7ff","#c06bff","#6d28d9","#1e0838"),ze("rising_stars",18,136,{name:"Ascending Stars",count:30,radius:1.6})])];Xs.push(...ed);Yo.splice(Yo.findIndex(n=>n.id==="bard"),0,{id:"zone",label:"พื้นดาเมจต่อเนื่อง"},{id:"status",label:"สถานะ"});const id=[{t:0,v:0},{t:.08,v:1},{t:.9,v:.9},{t:1,v:0}],Ta=(n,t,e,i={})=>H(n,ft({startFrame:t,endFrame:e,posY:0,alphaOverLife:Ue(id),...i})),an=(n,t,e={})=>Ta("ground_cells",n,t,{name:"Ground Cells",radius:2,posY:.02,spinY:8,coreBoost:1.3,...e}),Xn=(n,t,e={})=>Ta("flame_patch",n,t,{name:"Flames",radius:1.8,count:12,coreBoost:1.5,...e}),qn=(n,t,e={})=>Ta("crystal_cluster",n,t,{name:"Crystals",radius:1.6,count:10,coreBoost:1.4,...e}),rn=(n,t,e={})=>Ta("smoke_cloud",n,t,{name:"Smoke",radius:1.6,count:16,additive:!1,...e}),Zr=(n,t,e={})=>Ta("bubbles",n,t,{name:"Bubbles",radius:1.6,count:26,...e}),ka=(n,t,e,i={})=>H(n,{name:"Projectile",phase:"impact",startFrame:t,endFrame:e,posY:0,radius:.7,count:1,alphaOverLife:Ue(ls),colorOverLife:Ue(Br),sizeOverLife:[{t:0,v:1},{t:1,v:1}],erosionOverLife:[{t:0,v:.02},{t:1,v:.05}],...i}),Fn=(n,t)=>Math.round(n+.45*(t-n)),nd=n=>Ji(n,"#a89ca6","#6a6070","#5a5058","#1a161c"),Ci=Fn(0,50),Oi=Fn(0,44),sd=[Tt("fireball","mage","Fireball","MageBolt · fireball","#ff7a1a",120,"ember",[ka("projectile_fire",0,50,{name:"Fireball",radius:.75}),te(Ci,"star_asymmetric",{posY:.9,radius:2.2}),H("orb",{name:"Blast Core",phase:"impact",startFrame:Ci,endFrame:Ci+26,posY:.9,radius:1.4,noiseStrength:.9,uvScrollY:-2,sizeOverLife:[{t:0,v:.4},{t:.25,v:1.2},{t:1,v:1.5}],erosionOverLife:[{t:0,v:.05},{t:.4,v:.25},{t:1,v:.95}]}),Ae(Ci,Ci+40,{name:"Blast Ring",radius:1.8}),Ze(Ci,Ci+34,{count:46}),_i(Ci,116,{name:"Scorch",radius:1.5}),H("debris",{name:"Blast Chips",startFrame:Ci,endFrame:Ci+60,additive:!1,colorMain:"#2a2420",count:8,radius:1.1,posY:0,gravity:-18}),rn(Ci+2,116,{name:"Blast Smoke",radius:1,count:12}),Xn(Ci+2,116,{name:"Lingering Fires",radius:1.2,count:7})]),Tt("fire_serpent","mage","Fire Serpent","FireSerpent","#ff4d00",120,"magma",[ka("projectile_fire",0,70,{name:"Serpent Head",radius:.6,projWave:.9}),te(Fn(0,70),"star_asymmetric",{posY:.9,radius:1.9}),Ae(Fn(0,70),Fn(0,70)+40,{name:"Coil Ring",radius:1.6}),Ze(Fn(0,70),Fn(0,70)+34,{count:40}),Xn(Fn(0,70),116,{name:"Coil Fires",radius:1.3,count:9}),H("fire_plume",{name:"Serpent Embers",startFrame:4,endFrame:100,count:30,radius:1.4,posY:.4})]),Tt("burning_ground","zone","Burning Ground","MageZone · fire (DoT)","#ff7a1a",180,"ember",[te(0,"star_asymmetric",{posY:.4,radius:1.8}),an(0,176,{name:"Lava Cells",radius:2.1}),_i(0,176,{name:"Molten Cracks",radius:2.2,coreBoost:1.3}),Xn(4,176,{name:"Ground Fires",radius:1.9,count:14}),H("fire_plume",{name:"Rising Embers",startFrame:4,endFrame:176,count:34,radius:1.8,posY:.2}),rn(10,176,{name:"Heat Smoke",radius:1.8,count:12,opacity:.6})]),Tt("volcanic_ash","zone","Volcanic Ash","MageZone · ash (Volcanic Ash duo)","#8a7f88",180,"magma",[nd(rn(0,170,{name:"Ash Cloud",radius:1.9,count:26,opacity:.9})),an(0,170,{name:"Cinder Bed",radius:1.9,coreBoost:1,opacity:.6}),H("sparks",{name:"Ember Flecks",startFrame:6,endFrame:160,count:40,radius:1.6,posY:.6}),te(150,"star_asymmetric",{name:"Re-detonation",posY:.6,radius:2.4}),Ae(150,180,{name:"Detonation Ring",radius:2.2})]),Tt("martyr_blaze","mage","Martyr Blaze","MartyrBlaze (self aura)","#ff7a1a",160,"crimson_gold",[Ye({name:"Blaze Ignite",endFrame:12,radius:1.3}),H("flame_wall",ft({name:"Martyr Ring",startFrame:10,endFrame:156,radius:1.2,posY:0,coreBoost:1.6})),oi(8,156,{name:"Martyr Seal",radius:1.5}),Xn(12,156,{name:"Inner Fires",radius:.9,count:6}),ze("wisps",12,156,{name:"Blaze Wisps",count:24,radius:1.2})]),Tt("cinder_dash","mage","Cinder Dash","CinderDash","#ff7a1a",90,"ember",[H("laser_ray",{name:"Dash Streak",phase:"impact",startFrame:0,endFrame:18,posY:.6,radius:.5,sizeOverLife:[{t:0,v:1},{t:1,v:.2}]}),Xn(0,86,{name:"Burning Trail",radius:1.4,count:10,posX:-1.8}),H("fire_plume",{name:"Trail Embers",startFrame:2,endFrame:80,count:22,radius:1.2,posY:.3,posX:-1.6}),Ae(14,50,{name:"Arrival Ring",radius:1,posX:0})]),Tt("ice_shard_volley","mage","Ice Shard Volley","MageBolt · shard ×3","#5cc8ff",100,"frost",[ka("projectile_ice",0,44,{name:"Ice Shards",radius:.7,count:3}),te(Oi,"frost_crystal",{posY:.9,radius:1.8}),qn(Oi,96,{name:"Shard Bloom",radius:.9,count:8}),Ae(Oi,Oi+36,{name:"Rime Ring",radius:1.4}),Ze(Oi,Oi+30,{name:"Ice Splinters",count:34}),H("snowfall",ft({name:"Ice Dust",startFrame:Oi,endFrame:96,count:24,radius:1.3,posY:0}))]),Tt("frost_field","zone","Frost Field","MageZone · ice (DoT / chill)","#5cc8ff",180,"frost",[te(0,"frost_crystal",{posY:.4,radius:1.8}),an(0,176,{name:"Frost Cells",radius:2.1}),oi(0,176,{name:"Rime Seal",radius:2.1,opacity:.5}),qn(2,176,{name:"Ice Crystals",radius:1.9,count:14}),Ji(rn(6,176,{name:"Frost Mist",radius:1.9,count:14,opacity:.45}),"#e8f6ff","#b9dcf0","#7aa6c4","#2a3a48"),H("snowfall",ft({name:"Snow",startFrame:0,endFrame:176,count:40,radius:2.1,posY:0}))]),Tt("blizzard_storm","zone","Blizzard Storm","MageZone · blizz","#bff4ff",200,"frost",[an(0,196,{name:"Frozen Floor",radius:2.6,opacity:.7}),H("tornado",ft({name:"Storm Column",startFrame:0,endFrame:196,posY:0,radius:2,opacity:.5,coreBoost:1})),H("snowfall",ft({name:"Blizzard Snow",startFrame:0,endFrame:196,count:80,radius:2.6,posY:0})),Ji(rn(0,196,{name:"Whiteout",radius:2.3,count:20,opacity:.5}),"#ffffff","#dcecf7","#a7c3d6","#3c4c58"),qn(6,196,{name:"Rime Crystals",radius:2.2,count:10})]),Tt("ice_mirror_beam","mage","Ice Mirror Beam","IceMirrorBeam","#bff4ff",110,"frost",[qn(0,106,{name:"Mirror Crystals",radius:.5,count:6,posX:-3}),H("laser_ray",ft({name:"Mirror Beam",startFrame:8,endFrame:96,posY:.9,posX:-3,radius:.5,coreBoost:1.8})),te(8,"frost_crystal",{posY:.9,posX:-3,radius:1.2}),H("snowfall",ft({name:"Beam Frost",startFrame:8,endFrame:104,count:30,radius:2.2,posY:0}))]),Tt("ice_golem_slam","mage","Ice Golem Slam","IceGolemSlam","#5cc8ff",110,"frost",[Ye({name:"Slam Wind-up",endFrame:14,radius:1.6}),te(14,"frost_crystal",{posY:.4,radius:2.2}),qn(14,106,{name:"Slam Spikes",radius:1.7,count:14}),_i(14,106,{name:"Frost Fissures",radius:2.1}),zh(14,90,{name:"Ice Chunks",count:12}),Ji(Yi(14,96,{name:"Snow Burst",count:16,radius:1.5}),"#ffffff","#dcecf7","#a7c3d6","#3c4c58")]),Tt("ice_wolf_lunge","mage","Ice Wolf Lunge","IceWolfLunge","#5cc8ff",80,"frost",[ii("crescent_wave",0,30,{name:"Fang Arc",radius:1.4,arcDeg:130,slashThick:.3}),Wi("crescent_wave",0,30,{radius:1.4,arcDeg:130,slashThick:.3}),qn(8,76,{name:"Bite Crystals",radius:.8,count:6,posX:2.2}),H("snowfall",ft({name:"Lunge Frost",startFrame:0,endFrame:76,count:24,radius:1.5,posY:0}))]),Tt("singularity","mage","Singularity","SingularityBurst / ConsumeDrain","#a347ff",140,"arcane",[H("portal_vortex",ft({name:"Event Horizon",startFrame:0,endFrame:120,posY:1.2,rotX:0,radius:1.2,coreBoost:1.6})),Ye({name:"Pull",startFrame:0,endFrame:110,radius:2.4,posY:1.2,subEmitter:{enabled:!0,kind:"inward",count:60,speedMin:1.5,speedMax:2.8,sizeMin:.07,sizeMax:.2,lifeMin:.3,lifeMax:.6}}),H("portal_vortex",ft({name:"Ground Maw",startFrame:0,endFrame:120,posY:.05,rotX:-90,radius:1.9,opacity:.6})),te(110,"star_asymmetric",{name:"Collapse",posY:1.2,radius:2.6}),H("ring",{name:"Collapse Ring",startFrame:110,endFrame:140,posY:.06,radius:2.4})]),Tt("arcane_bolt","mage","Arcane Bolt","MageBolt · arcane","#d58cff",90,"arcane",[ka("projectile_arcane",0,44,{name:"Arcane Bolt",radius:.6}),te(Oi,"cross_flare",{posY:.9,radius:1.5}),H("double_ring",{name:"Rune Ripple",startFrame:Oi,endFrame:Oi+46,posY:.06,radius:1.3}),ze("rising_stars",Oi,86,{name:"Arcane Glints",count:16,radius:1})]),Tt("poison_mire","zone","Poison Mire","Poison pool (DoT)","#5fd12a",180,"poison",[an(0,176,{name:"Mire Cells",radius:2}),Zr(0,176,{name:"Toxic Bubbles",radius:1.8,count:30}),rn(4,176,{name:"Miasma",radius:1.8,count:14,opacity:.6}),ze("wisps",4,176,{name:"Spore Motes",count:20,radius:1.8})]),Tt("blood_pool","zone","Blood Pool","Great Thurible · BloodPool (P2)","#c4101c",180,"blood",[an(0,176,{name:"Blood Cells",radius:1.8,coreBoost:1.1}),Zr(0,176,{name:"Blood Bubbles",radius:1.6,count:22}),oi(0,176,{name:"Penitent Seal",radius:1.9,opacity:.45}),ze("wisps",6,176,{name:"Blood Mist",count:14,radius:1.6})]),Tt("incense_smoke","zone","Incense Smoke","Great Thurible · IncenseSmoke (P3)","#a347ff",200,"compline_ink",[rn(0,196,{name:"Incense Cloud",radius:2,count:28,opacity:.85}),ze("wisps",0,196,{name:"Censer Sparks",count:26,radius:2}),an(0,196,{name:"Ash Floor",radius:2,opacity:.4,coreBoost:.9})]),Tt("votive_pyre","zone","Votive Pyre","Elite affix ember_sworn (healing pyre)","#ffc14d",180,"ember",[oi(0,176,{name:"Pyre Seal",radius:1.6}),Xn(0,176,{name:"Pyre Flames",radius:.6,count:7}),H("rising_crosses",ft({name:"Enemy Heal",startFrame:10,endFrame:176,count:10,radius:1.5,posY:0})),H("fire_plume",{name:"Pyre Embers",startFrame:2,endFrame:176,count:26,radius:.6,posY:.4})]),Tt("holy_sanctum","zone","Holy Sanctum","MageZone · holy / Sworn Sanctuary","#ffd24a",180,"holy_gold",[oi(0,176,{name:"Sanctum Seal",radius:2.2,opacity:.75}),an(0,176,{name:"Gilded Floor",radius:2,opacity:.45,coreBoost:1}),H("beam",ft({name:"Sanctum Light",startFrame:0,endFrame:170,radius:1.6,posY:0,coreBoost:.9,opacity:.4})),ze("rising_stars",4,176,{name:"Blessed Motes",count:30,radius:2})]),Tt("tide_whirlpool","zone","Tide Whirlpool","Hushmere water zone (pull)","#14c8b0",180,"abyss_teal",[H("portal_vortex",ft({name:"Whirlpool",startFrame:0,endFrame:176,posY:.04,rotX:-90,radius:2,spinY:0})),Zr(0,176,{name:"Foam Bubbles",radius:1.8,count:26}),H("ring",ft({name:"Tide Rim",startFrame:0,endFrame:176,posY:.06,radius:2,opacity:.6}))]),Tt("status_burn","status","Status · Burning","Burning attribute","#ff7a1a",120,"ember",[Xn(0,116,{name:"Body Flames",radius:.45,count:6}),H("fire_plume",{name:"Burn Embers",startFrame:0,endFrame:116,count:16,radius:.4,posY:.6}),rn(0,116,{name:"Burn Smoke",radius:.4,count:6,opacity:.4})]),Tt("status_chill","status","Status · Chill","Chill attribute","#8fd3ff",120,"frost",[H("ring",ft({name:"Chill Ring",startFrame:0,endFrame:116,posY:.05,radius:.7,opacity:.7})),H("snowfall",ft({name:"Chill Snow",startFrame:0,endFrame:116,count:16,radius:.6,posY:0})),Ji(rn(0,116,{name:"Cold Breath",radius:.5,count:6,opacity:.35}),"#e8f6ff","#b9dcf0","#7aa6c4","#2a3a48")]),Tt("status_frozen","status","Status · Frozen","Frozen attribute (shell)","#bff4ff",120,"frost",[te(0,"frost_crystal",{posY:.9,radius:1.2}),qn(0,116,{name:"Ice Shell",radius:.6,count:12}),H("hex_shield",ft({name:"Frost Coat",startFrame:0,endFrame:116,radius:.8,posY:0,opacity:.6,coreBoost:1.2}))]),Tt("status_bleed","status","Status · Bleeding","Bleeding attribute","#c4101c",120,"blood",[H("snowfall",ft({name:"Blood Drips",startFrame:0,endFrame:116,count:14,radius:.4,posY:-1.6})),an(0,116,{name:"Blood Splash",radius:.6,opacity:.7}),H("sparks",{name:"Bleed Spurts",startFrame:0,endFrame:40,count:12,radius:.3,posY:.9})]),Tt("status_shock","status","Status · Shocked","Shocked attribute","#8fd3ff",120,"lightning",[H("lightning",ft({name:"Static Arcs",startFrame:0,endFrame:116,count:1,radius:.3,posY:0,alphaOverLife:Ue(ls)})),H("sparks",{name:"Static Sparks",startFrame:0,endFrame:60,count:18,radius:.3,posY:.9}),H("ring",ft({name:"Shock Ring",startFrame:0,endFrame:116,posY:.05,radius:.6,opacity:.6}))])];Xs.push(...sd);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const kl="170",Os={ROTATE:0,DOLLY:1,PAN:2},Is={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ad=0,uc=1,rd=2,Bh=1,od=2,un=3,Bn=0,ci=1,Be=2,xn=0,si=1,Ie=2,fc=3,pc=4,Vh=5,ns=100,ld=101,cd=102,hd=103,dd=104,ud=200,Gh=201,fd=202,pd=203,Xo=204,Pr=205,md=206,gd=207,vd=208,_d=209,xd=210,yd=211,Md=212,bd=213,Sd=214,qo=0,$o=1,jo=2,qs=3,Zo=4,Jo=5,Ko=6,Qo=7,Hh=0,wd=1,Ed=2,On=0,Ad=1,Td=2,Cd=3,Wh=4,Pd=5,Rd=6,Ld=7,Yh=300,$s=301,js=302,tl=303,el=304,Vr=306,Si=1e3,mn=1001,il=1002,bi=1003,Dd=1004,Ia=1005,Fi=1006,Jr=1007,gn=1008,Sn=1009,Xh=1010,qh=1011,Ma=1012,Il=1013,cs=1014,vn=1015,yn=1016,Ul=1017,Nl=1018,Zs=1020,$h=35902,jh=1021,Zh=1022,yi=1023,Jh=1024,Kh=1025,zs=1026,Js=1027,Qh=1028,Ol=1029,t0=1030,zl=1031,Bl=1033,_r=33776,xr=33777,yr=33778,Mr=33779,nl=35840,sl=35841,al=35842,rl=35843,ol=36196,ll=37492,cl=37496,hl=37808,dl=37809,ul=37810,fl=37811,pl=37812,ml=37813,gl=37814,vl=37815,_l=37816,xl=37817,yl=37818,Ml=37819,bl=37820,Sl=37821,br=36492,wl=36494,El=36495,e0=36283,Al=36284,Tl=36285,Cl=36286,Fd=3200,kd=3201,Vl=0,Id=1,Un="",li="srgb",ta="srgb-linear",Gr="linear",_e="srgb",fs=7680,mc=519,Ud=512,Nd=513,Od=514,i0=515,zd=516,Bd=517,Vd=518,Gd=519,Pl=35044,Ua=35048,gc="300 es",_n=2e3,Rr=2001;class ds{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let a=0,o=s.length;a<o;a++)s[a].call(this,t);t.target=null}}}const Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sr=Math.PI/180,Rl=180/Math.PI;function zn(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]).toLowerCase()}function qe(n,t,e){return Math.max(t,Math.min(e,n))}function Hd(n,t){return(n%t+t)%t}function Kr(n,t,e){return(1-e)*n+e*t}function Ki(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function xe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Wd={DEG2RAD:Sr};class tt{constructor(t=0,e=0){tt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(qe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),a=this.x-t.x,o=this.y-t.y;return this.x=a*i-o*s+t.x,this.y=a*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $t{constructor(t,e,i,s,a,o,r,l,c){$t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,a,o,r,l,c)}set(t,e,i,s,a,o,r,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=r,h[3]=e,h[4]=a,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,a=this.elements,o=i[0],r=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],_=i[8],v=s[0],g=s[3],p=s[6],x=s[1],w=s[4],y=s[7],P=s[2],A=s[5],b=s[8];return a[0]=o*v+r*x+l*P,a[3]=o*g+r*w+l*A,a[6]=o*p+r*y+l*b,a[1]=c*v+h*x+d*P,a[4]=c*g+h*w+d*A,a[7]=c*p+h*y+d*b,a[2]=u*v+f*x+_*P,a[5]=u*g+f*w+_*A,a[8]=u*p+f*y+_*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*r*c-i*a*h+i*r*l+s*a*c-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8],d=h*o-r*c,u=r*l-h*a,f=c*a-o*l,_=e*d+i*u+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return t[0]=d*v,t[1]=(s*c-h*i)*v,t[2]=(r*i-s*o)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*a-r*e)*v,t[6]=f*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*a)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,a,o,r){const l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*o+c*r)+o+t,-s*c,s*l,-s*(-c*o+l*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(Qr.makeScale(t,e)),this}rotate(t){return this.premultiply(Qr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Qr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Qr=new $t;function n0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ba(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Yd(){const n=ba("canvas");return n.style.display="block",n}const vc={};function ma(n){n in vc||(vc[n]=!0,console.warn(n))}function Xd(n,t,e){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:i()}}setTimeout(a,e)})}function qd(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function $d(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const he={enabled:!0,workingColorSpace:ta,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===_e&&(n.r=Mn(n.r),n.g=Mn(n.g),n.b=Mn(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===_e&&(n.r=Bs(n.r),n.g=Bs(n.g),n.b=Bs(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Un?Gr:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Mn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Bs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const _c=[.64,.33,.3,.6,.15,.06],xc=[.2126,.7152,.0722],yc=[.3127,.329],Mc=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bc=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);he.define({[ta]:{primaries:_c,whitePoint:yc,transfer:Gr,toXYZ:Mc,fromXYZ:bc,luminanceCoefficients:xc,workingColorSpaceConfig:{unpackColorSpace:li},outputColorSpaceConfig:{drawingBufferColorSpace:li}},[li]:{primaries:_c,whitePoint:yc,transfer:_e,toXYZ:Mc,fromXYZ:bc,luminanceCoefficients:xc,outputColorSpaceConfig:{drawingBufferColorSpace:li}}});let ps;class jd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ps===void 0&&(ps=ba("canvas")),ps.width=t.width,ps.height=t.height;const i=ps.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=ps}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ba("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),a=s.data;for(let o=0;o<a.length;o++)a[o]=Mn(a[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Mn(e[i]/255)*255):e[i]=Mn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Zd=0;class s0{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=zn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let o=0,r=s.length;o<r;o++)s[o].isDataTexture?a.push(to(s[o].image)):a.push(to(s[o]))}else a=to(s);i.url=a}return e||(t.images[this.uuid]=i),i}}function to(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?jd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Jd=0;class Je extends ds{constructor(t=Je.DEFAULT_IMAGE,e=Je.DEFAULT_MAPPING,i=mn,s=mn,a=Fi,o=gn,r=yi,l=Sn,c=Je.DEFAULT_ANISOTROPY,h=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=zn(),this.name="",this.source=new s0(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=o,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Si:t.x=t.x-Math.floor(t.x);break;case mn:t.x=t.x<0?0:1;break;case il:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Si:t.y=t.y-Math.floor(t.y);break;case mn:t.y=t.y<0?0:1;break;case il:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=Yh;Je.DEFAULT_ANISOTROPY=1;class Wt{constructor(t=0,e=0,i=0,s=1){Wt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,a=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*a,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*a,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*a,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,a;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],_=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(_+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(c+1)/2,y=(f+1)/2,P=(p+1)/2,A=(h+u)/4,b=(d+v)/4,E=(_+g)/4;return w>y&&w>P?w<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(w),s=A/i,a=b/i):y>P?y<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(y),i=A/s,a=E/s):P<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(P),i=b/a,s=E/a),this.set(i,s,a,e),this}let x=Math.sqrt((g-_)*(g-_)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(g-_)/x,this.y=(d-v)/x,this.z=(u-h)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Kd extends ds{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Wt(0,0,t,e),this.scissorTest=!1,this.viewport=new Wt(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const a=new Je(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let r=0;r<o;r++)this.textures[r]=a.clone(),this.textures[r].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new s0(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xi extends Kd{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class a0 extends Je{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=bi,this.minFilter=bi,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Qd extends Je{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=bi,this.minFilter=bi,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class hs{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,a,o,r){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3];const u=a[o+0],f=a[o+1],_=a[o+2],v=a[o+3];if(r===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(r===1){t[e+0]=u,t[e+1]=f,t[e+2]=_,t[e+3]=v;return}if(d!==v||l!==u||c!==f||h!==_){let g=1-r;const p=l*u+c*f+h*_+d*v,x=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){const P=Math.sqrt(w),A=Math.atan2(P,p*x);g=Math.sin(g*A)/P,r=Math.sin(r*A)/P}const y=r*x;if(l=l*g+u*y,c=c*g+f*y,h=h*g+_*y,d=d*g+v*y,g===1-r){const P=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=P,c*=P,h*=P,d*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,a,o){const r=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=a[o],u=a[o+1],f=a[o+2],_=a[o+3];return t[e]=r*_+h*d+l*f-c*u,t[e+1]=l*_+h*u+c*d-r*f,t[e+2]=c*_+h*f+r*u-l*d,t[e+3]=h*_-r*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,a=t._z,o=t._order,r=Math.cos,l=Math.sin,c=r(i/2),h=r(s/2),d=r(a/2),u=l(i/2),f=l(s/2),_=l(a/2);switch(o){case"XYZ":this._x=u*h*d+c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d-u*f*_;break;case"YXZ":this._x=u*h*d+c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d+u*f*_;break;case"ZXY":this._x=u*h*d-c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d-u*f*_;break;case"ZYX":this._x=u*h*d-c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d+u*f*_;break;case"YZX":this._x=u*h*d+c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d-u*f*_;break;case"XZY":this._x=u*h*d-c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d+u*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],a=e[8],o=e[1],r=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+r+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(a-c)*f,this._z=(o-s)*f}else if(i>r&&i>d){const f=2*Math.sqrt(1+i-r-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(a+c)/f}else if(r>d){const f=2*Math.sqrt(1+r-i-d);this._w=(a-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-i-r);this._w=(o-s)/f,this._x=(a+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qe(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,a=t._z,o=t._w,r=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*r+s*c-a*l,this._y=s*h+o*l+a*r-i*c,this._z=a*h+o*c+i*l-s*r,this._w=o*h-i*r-s*l-a*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,a=this._z,o=this._w;let r=o*t._w+i*t._x+s*t._y+a*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=o,this._x=i,this._y=s,this._z=a,this;const l=1-r*r;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*a+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,r),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=a*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,e=0,i=0){F.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6]*s,this.y=a[1]*e+a[4]*i+a[7]*s,this.z=a[2]*e+a[5]*i+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,a=t.elements,o=1/(a[3]*e+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*i+a[8]*s+a[12])*o,this.y=(a[1]*e+a[5]*i+a[9]*s+a[13])*o,this.z=(a[2]*e+a[6]*i+a[10]*s+a[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,a=t.x,o=t.y,r=t.z,l=t.w,c=2*(o*s-r*i),h=2*(r*e-a*s),d=2*(a*i-o*e);return this.x=e+l*c+o*d-r*h,this.y=i+l*h+r*c-a*d,this.z=s+l*d+a*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s,this.y=a[1]*e+a[5]*i+a[9]*s,this.z=a[2]*e+a[6]*i+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,a=t.z,o=e.x,r=e.y,l=e.z;return this.x=s*l-a*r,this.y=a*o-i*l,this.z=i*r-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return eo.copy(this).projectOnVector(t),this.sub(eo)}reflect(t){return this.sub(eo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(qe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const eo=new F,Sc=new hs;class Ca{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let o=0,r=a.count;o<r;o++)t.isMesh===!0?t.getVertexPosition(o,zi):zi.fromBufferAttribute(a,o),zi.applyMatrix4(t.matrixWorld),this.expandByPoint(zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Na.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Na.copy(i.boundingBox)),Na.applyMatrix4(t.matrixWorld),this.union(Na)}const s=t.children;for(let a=0,o=s.length;a<o;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zi),zi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(sa),Oa.subVectors(this.max,sa),ms.subVectors(t.a,sa),gs.subVectors(t.b,sa),vs.subVectors(t.c,sa),Tn.subVectors(gs,ms),Cn.subVectors(vs,gs),$n.subVectors(ms,vs);let e=[0,-Tn.z,Tn.y,0,-Cn.z,Cn.y,0,-$n.z,$n.y,Tn.z,0,-Tn.x,Cn.z,0,-Cn.x,$n.z,0,-$n.x,-Tn.y,Tn.x,0,-Cn.y,Cn.x,0,-$n.y,$n.x,0];return!io(e,ms,gs,vs,Oa)||(e=[1,0,0,0,1,0,0,0,1],!io(e,ms,gs,vs,Oa))?!1:(za.crossVectors(Tn,Cn),e=[za.x,za.y,za.z],io(e,ms,gs,vs,Oa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(on[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),on[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),on[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),on[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),on[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),on[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),on[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),on[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(on),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const on=[new F,new F,new F,new F,new F,new F,new F,new F],zi=new F,Na=new Ca,ms=new F,gs=new F,vs=new F,Tn=new F,Cn=new F,$n=new F,sa=new F,Oa=new F,za=new F,jn=new F;function io(n,t,e,i,s){for(let a=0,o=n.length-3;a<=o;a+=3){jn.fromArray(n,a);const r=s.x*Math.abs(jn.x)+s.y*Math.abs(jn.y)+s.z*Math.abs(jn.z),l=t.dot(jn),c=e.dot(jn),h=i.dot(jn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>r)return!1}return!0}const tu=new Ca,aa=new F,no=new F;class Hr{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):tu.setFromPoints(t).getCenter(i);let s=0;for(let a=0,o=t.length;a<o;a++)s=Math.max(s,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;aa.subVectors(t,this.center);const e=aa.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(aa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(no.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(aa.copy(t.center).add(no)),this.expandByPoint(aa.copy(t.center).sub(no))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ln=new F,so=new F,Ba=new F,Pn=new F,ao=new F,Va=new F,ro=new F;class Gl{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ln.copy(this.origin).addScaledVector(this.direction,e),ln.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){so.copy(t).add(e).multiplyScalar(.5),Ba.copy(e).sub(t).normalize(),Pn.copy(this.origin).sub(so);const a=t.distanceTo(e)*.5,o=-this.direction.dot(Ba),r=Pn.dot(this.direction),l=-Pn.dot(Ba),c=Pn.lengthSq(),h=Math.abs(1-o*o);let d,u,f,_;if(h>0)if(d=o*l-r,u=o*r-l,_=a*h,d>=0)if(u>=-_)if(u<=_){const v=1/h;d*=v,u*=v,f=d*(d+o*u+2*r)+u*(o*d+u+2*l)+c}else u=a,d=Math.max(0,-(o*u+r)),f=-d*d+u*(u+2*l)+c;else u=-a,d=Math.max(0,-(o*u+r)),f=-d*d+u*(u+2*l)+c;else u<=-_?(d=Math.max(0,-(-o*a+r)),u=d>0?-a:Math.min(Math.max(-a,-l),a),f=-d*d+u*(u+2*l)+c):u<=_?(d=0,u=Math.min(Math.max(-a,-l),a),f=u*(u+2*l)+c):(d=Math.max(0,-(o*a+r)),u=d>0?a:Math.min(Math.max(-a,-l),a),f=-d*d+u*(u+2*l)+c);else u=o>0?-a:a,d=Math.max(0,-(o*u+r)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(so).addScaledVector(Ba,u),f}intersectSphere(t,e){ln.subVectors(t.center,this.origin);const i=ln.dot(this.direction),s=ln.dot(ln)-i*i,a=t.radius*t.radius;if(s>a)return null;const o=Math.sqrt(a-s),r=i-o,l=i+o;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,a,o,r,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(a=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(a=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||a>s||((a>i||isNaN(i))&&(i=a),(o<s||isNaN(s))&&(s=o),d>=0?(r=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(r=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||r>s)||((r>i||i!==i)&&(i=r),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ln)!==null}intersectTriangle(t,e,i,s,a){ao.subVectors(e,t),Va.subVectors(i,t),ro.crossVectors(ao,Va);let o=this.direction.dot(ro),r;if(o>0){if(s)return null;r=1}else if(o<0)r=-1,o=-o;else return null;Pn.subVectors(this.origin,t);const l=r*this.direction.dot(Va.crossVectors(Pn,Va));if(l<0)return null;const c=r*this.direction.dot(ao.cross(Pn));if(c<0||l+c>o)return null;const h=-r*Pn.dot(ro);return h<0?null:this.at(h/o,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Me{constructor(t,e,i,s,a,o,r,l,c,h,d,u,f,_,v,g){Me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,a,o,r,l,c,h,d,u,f,_,v,g)}set(t,e,i,s,a,o,r,l,c,h,d,u,f,_,v,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=a,p[5]=o,p[9]=r,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=_,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Me().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/_s.setFromMatrixColumn(t,0).length(),a=1/_s.setFromMatrixColumn(t,1).length(),o=1/_s.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*a,e[5]=i[5]*a,e[6]=i[6]*a,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,a=t.z,o=Math.cos(i),r=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){const u=o*h,f=o*d,_=r*h,v=r*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+_*c,e[5]=u-v*c,e[9]=-r*l,e[2]=v-u*c,e[6]=_+f*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,_=c*h,v=c*d;e[0]=u+v*r,e[4]=_*r-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-r,e[2]=f*r-_,e[6]=v+u*r,e[10]=o*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,_=c*h,v=c*d;e[0]=u-v*r,e[4]=-o*d,e[8]=_+f*r,e[1]=f+_*r,e[5]=o*h,e[9]=v-u*r,e[2]=-o*c,e[6]=r,e[10]=o*l}else if(t.order==="ZYX"){const u=o*h,f=o*d,_=r*h,v=r*d;e[0]=l*h,e[4]=_*c-f,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=f*c-_,e[2]=-c,e[6]=r*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,f=o*c,_=r*l,v=r*c;e[0]=l*h,e[4]=v-u*d,e[8]=_*d+f,e[1]=d,e[5]=o*h,e[9]=-r*h,e[2]=-c*h,e[6]=f*d+_,e[10]=u-v*d}else if(t.order==="XZY"){const u=o*l,f=o*c,_=r*l,v=r*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=o*h,e[9]=f*d-_,e[2]=_*d-f,e[6]=r*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(eu,t,iu)}lookAt(t,e,i){const s=this.elements;return mi.subVectors(t,e),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),Rn.crossVectors(i,mi),Rn.lengthSq()===0&&(Math.abs(i.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),Rn.crossVectors(i,mi)),Rn.normalize(),Ga.crossVectors(mi,Rn),s[0]=Rn.x,s[4]=Ga.x,s[8]=mi.x,s[1]=Rn.y,s[5]=Ga.y,s[9]=mi.y,s[2]=Rn.z,s[6]=Ga.z,s[10]=mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,a=this.elements,o=i[0],r=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],_=i[2],v=i[6],g=i[10],p=i[14],x=i[3],w=i[7],y=i[11],P=i[15],A=s[0],b=s[4],E=s[8],S=s[12],M=s[1],L=s[5],U=s[9],k=s[13],N=s[2],Y=s[6],W=s[10],J=s[14],X=s[3],nt=s[7],ut=s[11],Lt=s[15];return a[0]=o*A+r*M+l*N+c*X,a[4]=o*b+r*L+l*Y+c*nt,a[8]=o*E+r*U+l*W+c*ut,a[12]=o*S+r*k+l*J+c*Lt,a[1]=h*A+d*M+u*N+f*X,a[5]=h*b+d*L+u*Y+f*nt,a[9]=h*E+d*U+u*W+f*ut,a[13]=h*S+d*k+u*J+f*Lt,a[2]=_*A+v*M+g*N+p*X,a[6]=_*b+v*L+g*Y+p*nt,a[10]=_*E+v*U+g*W+p*ut,a[14]=_*S+v*k+g*J+p*Lt,a[3]=x*A+w*M+y*N+P*X,a[7]=x*b+w*L+y*Y+P*nt,a[11]=x*E+w*U+y*W+P*ut,a[15]=x*S+w*k+y*J+P*Lt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],a=t[12],o=t[1],r=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],_=t[3],v=t[7],g=t[11],p=t[15];return _*(+a*l*d-s*c*d-a*r*u+i*c*u+s*r*f-i*l*f)+v*(+e*l*f-e*c*u+a*o*u-s*o*f+s*c*h-a*l*h)+g*(+e*c*d-e*r*f-a*o*d+i*o*f+a*r*h-i*c*h)+p*(-s*r*h-e*l*d+e*r*u+s*o*d-i*o*u+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],_=t[12],v=t[13],g=t[14],p=t[15],x=d*g*c-v*u*c+v*l*f-r*g*f-d*l*p+r*u*p,w=_*u*c-h*g*c-_*l*f+o*g*f+h*l*p-o*u*p,y=h*v*c-_*d*c+_*r*f-o*v*f-h*r*p+o*d*p,P=_*d*l-h*v*l-_*r*u+o*v*u+h*r*g-o*d*g,A=e*x+i*w+s*y+a*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/A;return t[0]=x*b,t[1]=(v*u*a-d*g*a-v*s*f+i*g*f+d*s*p-i*u*p)*b,t[2]=(r*g*a-v*l*a+v*s*c-i*g*c-r*s*p+i*l*p)*b,t[3]=(d*l*a-r*u*a-d*s*c+i*u*c+r*s*f-i*l*f)*b,t[4]=w*b,t[5]=(h*g*a-_*u*a+_*s*f-e*g*f-h*s*p+e*u*p)*b,t[6]=(_*l*a-o*g*a-_*s*c+e*g*c+o*s*p-e*l*p)*b,t[7]=(o*u*a-h*l*a+h*s*c-e*u*c-o*s*f+e*l*f)*b,t[8]=y*b,t[9]=(_*d*a-h*v*a-_*i*f+e*v*f+h*i*p-e*d*p)*b,t[10]=(o*v*a-_*r*a+_*i*c-e*v*c-o*i*p+e*r*p)*b,t[11]=(h*r*a-o*d*a-h*i*c+e*d*c+o*i*f-e*r*f)*b,t[12]=P*b,t[13]=(h*v*s-_*d*s+_*i*u-e*v*u-h*i*g+e*d*g)*b,t[14]=(_*r*s-o*v*s-_*i*l+e*v*l+o*i*g-e*r*g)*b,t[15]=(o*d*s-h*r*s+h*i*l-e*d*l-o*i*u+e*r*u)*b,this}scale(t){const e=this.elements,i=t.x,s=t.y,a=t.z;return e[0]*=i,e[4]*=s,e[8]*=a,e[1]*=i,e[5]*=s,e[9]*=a,e[2]*=i,e[6]*=s,e[10]*=a,e[3]*=i,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),a=1-i,o=t.x,r=t.y,l=t.z,c=a*o,h=a*r;return this.set(c*o+i,c*r-s*l,c*l+s*r,0,c*r+s*l,h*r+i,h*l-s*o,0,c*l-s*r,h*l+s*o,a*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,a,o){return this.set(1,i,a,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,a=e._x,o=e._y,r=e._z,l=e._w,c=a+a,h=o+o,d=r+r,u=a*c,f=a*h,_=a*d,v=o*h,g=o*d,p=r*d,x=l*c,w=l*h,y=l*d,P=i.x,A=i.y,b=i.z;return s[0]=(1-(v+p))*P,s[1]=(f+y)*P,s[2]=(_-w)*P,s[3]=0,s[4]=(f-y)*A,s[5]=(1-(u+p))*A,s[6]=(g+x)*A,s[7]=0,s[8]=(_+w)*b,s[9]=(g-x)*b,s[10]=(1-(u+v))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let a=_s.set(s[0],s[1],s[2]).length();const o=_s.set(s[4],s[5],s[6]).length(),r=_s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),t.x=s[12],t.y=s[13],t.z=s[14],Bi.copy(this);const c=1/a,h=1/o,d=1/r;return Bi.elements[0]*=c,Bi.elements[1]*=c,Bi.elements[2]*=c,Bi.elements[4]*=h,Bi.elements[5]*=h,Bi.elements[6]*=h,Bi.elements[8]*=d,Bi.elements[9]*=d,Bi.elements[10]*=d,e.setFromRotationMatrix(Bi),i.x=a,i.y=o,i.z=r,this}makePerspective(t,e,i,s,a,o,r=_n){const l=this.elements,c=2*a/(e-t),h=2*a/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s);let f,_;if(r===_n)f=-(o+a)/(o-a),_=-2*o*a/(o-a);else if(r===Rr)f=-o/(o-a),_=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,a,o,r=_n){const l=this.elements,c=1/(e-t),h=1/(i-s),d=1/(o-a),u=(e+t)*c,f=(i+s)*h;let _,v;if(r===_n)_=(o+a)*d,v=-2*d;else if(r===Rr)_=a*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const _s=new F,Bi=new Me,eu=new F(0,0,0),iu=new F(1,1,1),Rn=new F,Ga=new F,mi=new F,wc=new Me,Ec=new hs;class Xe{constructor(t=0,e=0,i=0,s=Xe.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,a=s[0],o=s[4],r=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(qe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(r,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-qe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(r,f));break;case"XZY":this._z=Math.asin(-qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(r,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return wc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ec.setFromEuler(this),this.setFromQuaternion(Ec,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xe.DEFAULT_ORDER="XYZ";class r0{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let nu=0;const Ac=new F,xs=new hs,cn=new Me,Ha=new F,ra=new F,su=new F,au=new hs,Tc=new F(1,0,0),Cc=new F(0,1,0),Pc=new F(0,0,1),Rc={type:"added"},ru={type:"removed"},ys={type:"childadded",child:null},oo={type:"childremoved",child:null};class Ve extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nu++}),this.uuid=zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ve.DEFAULT_UP.clone();const t=new F,e=new Xe,i=new hs,s=new F(1,1,1);function a(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(a),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new $t}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=Ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new r0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.multiply(xs),this}rotateOnWorldAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.premultiply(xs),this}rotateX(t){return this.rotateOnAxis(Tc,t)}rotateY(t){return this.rotateOnAxis(Cc,t)}rotateZ(t){return this.rotateOnAxis(Pc,t)}translateOnAxis(t,e){return Ac.copy(t).applyQuaternion(this.quaternion),this.position.add(Ac.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tc,t)}translateY(t){return this.translateOnAxis(Cc,t)}translateZ(t){return this.translateOnAxis(Pc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(cn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ha.copy(t):Ha.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cn.lookAt(ra,Ha,this.up):cn.lookAt(Ha,ra,this.up),this.quaternion.setFromRotationMatrix(cn),s&&(cn.extractRotation(s.matrixWorld),xs.setFromRotationMatrix(cn),this.quaternion.premultiply(xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rc),ys.child=t,this.dispatchEvent(ys),ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ru),oo.child=t,this.dispatchEvent(oo),oo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),cn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),cn.multiply(t.parent.matrixWorld)),t.applyMatrix4(cn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rc),ys.child=t,this.dispatchEvent(ys),ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,t,su),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,au,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];a(t.shapes,d)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(a(t.materials,this.material[l]));s.material=r}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];s.animations.push(a(t.animations,l))}}if(e){const r=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),_=o(t.nodes);r.length>0&&(i.geometries=r),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(r){const l=[];for(const c in r){const h=r[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Ve.DEFAULT_UP=new F(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Vi=new F,hn=new F,lo=new F,dn=new F,Ms=new F,bs=new F,Lc=new F,co=new F,ho=new F,uo=new F,fo=new Wt,po=new Wt,mo=new Wt;class Li{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Vi.subVectors(t,e),s.cross(Vi);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,i,s,a){Vi.subVectors(s,e),hn.subVectors(i,e),lo.subVectors(t,e);const o=Vi.dot(Vi),r=Vi.dot(hn),l=Vi.dot(lo),c=hn.dot(hn),h=hn.dot(lo),d=o*c-r*r;if(d===0)return a.set(0,0,0),null;const u=1/d,f=(c*l-r*h)*u,_=(o*h-r*l)*u;return a.set(1-f-_,_,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,dn)===null?!1:dn.x>=0&&dn.y>=0&&dn.x+dn.y<=1}static getInterpolation(t,e,i,s,a,o,r,l){return this.getBarycoord(t,e,i,s,dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,dn.x),l.addScaledVector(o,dn.y),l.addScaledVector(r,dn.z),l)}static getInterpolatedAttribute(t,e,i,s,a,o){return fo.setScalar(0),po.setScalar(0),mo.setScalar(0),fo.fromBufferAttribute(t,e),po.fromBufferAttribute(t,i),mo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(fo,a.x),o.addScaledVector(po,a.y),o.addScaledVector(mo,a.z),o}static isFrontFacing(t,e,i,s){return Vi.subVectors(i,e),hn.subVectors(t,e),Vi.cross(hn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vi.subVectors(this.c,this.b),hn.subVectors(this.a,this.b),Vi.cross(hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Li.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Li.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,a){return Li.getInterpolation(t,this.a,this.b,this.c,e,i,s,a)}containsPoint(t){return Li.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Li.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,a=this.c;let o,r;Ms.subVectors(s,i),bs.subVectors(a,i),co.subVectors(t,i);const l=Ms.dot(co),c=bs.dot(co);if(l<=0&&c<=0)return e.copy(i);ho.subVectors(t,s);const h=Ms.dot(ho),d=bs.dot(ho);if(h>=0&&d<=h)return e.copy(s);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Ms,o);uo.subVectors(t,a);const f=Ms.dot(uo),_=bs.dot(uo);if(_>=0&&f<=_)return e.copy(a);const v=f*c-l*_;if(v<=0&&c>=0&&_<=0)return r=c/(c-_),e.copy(i).addScaledVector(bs,r);const g=h*_-f*d;if(g<=0&&d-h>=0&&f-_>=0)return Lc.subVectors(a,s),r=(d-h)/(d-h+(f-_)),e.copy(s).addScaledVector(Lc,r);const p=1/(g+v+u);return o=v*p,r=u*p,e.copy(i).addScaledVector(Ms,o).addScaledVector(bs,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const o0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ln={h:0,s:0,l:0},Wa={h:0,s:0,l:0};function go(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class dt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=li){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=i,he.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=he.workingColorSpace){if(t=Hd(t,1),e=qe(e,0,1),i=qe(i,0,1),e===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+e):i+e-i*e,o=2*i-a;this.r=go(o,a,t+1/3),this.g=go(o,a,t),this.b=go(o,a,t-1/3)}return he.toWorkingColorSpace(this,s),this}setStyle(t,e=li){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const o=s[1],r=s[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=li){const i=o0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mn(t.r),this.g=Mn(t.g),this.b=Mn(t.b),this}copyLinearToSRGB(t){return this.r=Bs(t.r),this.g=Bs(t.g),this.b=Bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=li){return he.fromWorkingColorSpace(ti.copy(this),t),Math.round(qe(ti.r*255,0,255))*65536+Math.round(qe(ti.g*255,0,255))*256+Math.round(qe(ti.b*255,0,255))}getHexString(t=li){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.fromWorkingColorSpace(ti.copy(this),e);const i=ti.r,s=ti.g,a=ti.b,o=Math.max(i,s,a),r=Math.min(i,s,a);let l,c;const h=(r+o)/2;if(r===o)l=0,c=0;else{const d=o-r;switch(c=h<=.5?d/(o+r):d/(2-o-r),o){case i:l=(s-a)/d+(s<a?6:0);break;case s:l=(a-i)/d+2;break;case a:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.fromWorkingColorSpace(ti.copy(this),e),t.r=ti.r,t.g=ti.g,t.b=ti.b,t}getStyle(t=li){he.fromWorkingColorSpace(ti.copy(this),t);const e=ti.r,i=ti.g,s=ti.b;return t!==li?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ln),this.setHSL(Ln.h+t,Ln.s+e,Ln.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ln),t.getHSL(Wa);const i=Kr(Ln.h,Wa.h,e),s=Kr(Ln.s,Wa.s,e),a=Kr(Ln.l,Wa.l,e);return this.setHSL(i,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*s,this.g=a[1]*e+a[4]*i+a[7]*s,this.b=a[2]*e+a[5]*i+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ti=new dt;dt.NAMES=o0;let ou=0;class Hn extends ds{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=zn(),this.name="",this.blending=si,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xo,this.blendDst=Pr,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new dt(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fs,this.stencilZFail=fs,this.stencilZPass=fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==si&&(i.blending=this.blending),this.side!==Bn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Xo&&(i.blendSrc=this.blendSrc),this.blendDst!==Pr&&(i.blendDst=this.blendDst),this.blendEquation!==ns&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==qs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==fs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==fs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){const o=[];for(const r in a){const l=a[r];delete l.metadata,o.push(l)}return o}if(e){const a=s(t.textures),o=s(t.images);a.length>0&&(i.textures=a),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class bn extends Hn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xe,this.combine=Hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ke=new F,Ya=new tt;class hi{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Pl,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ya.fromBufferAttribute(this,e),Ya.applyMatrix3(t),this.setXY(e,Ya.x,Ya.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ki(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=xe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ki(e,this.array)),e}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ki(e,this.array)),e}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ki(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ki(e,this.array)),e}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array),s=xe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,a){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array),s=xe(s,this.array),a=xe(a,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Pl&&(t.usage=this.usage),t}}class l0 extends hi{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class c0 extends hi{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class jt extends hi{constructor(t,e,i){super(new Float32Array(t),e,i)}}let lu=0;const Pi=new Me,vo=new Ve,Ss=new F,gi=new Ca,oa=new Ca,We=new F;class Le extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(n0(t)?c0:l0)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new $t().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pi.makeRotationFromQuaternion(t),this.applyMatrix4(Pi),this}rotateX(t){return Pi.makeRotationX(t),this.applyMatrix4(Pi),this}rotateY(t){return Pi.makeRotationY(t),this.applyMatrix4(Pi),this}rotateZ(t){return Pi.makeRotationZ(t),this.applyMatrix4(Pi),this}translate(t,e,i){return Pi.makeTranslation(t,e,i),this.applyMatrix4(Pi),this}scale(t,e,i){return Pi.makeScale(t,e,i),this.applyMatrix4(Pi),this}lookAt(t){return vo.lookAt(t),vo.updateMatrix(),this.applyMatrix4(vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,a=t.length;s<a;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jt(i,3))}else{for(let i=0,s=e.count;i<s;i++){const a=t[i];e.setXYZ(i,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ca);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const a=e[i];gi.setFromBufferAttribute(a),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,gi.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const i=this.boundingSphere.center;if(gi.setFromBufferAttribute(t),e)for(let a=0,o=e.length;a<o;a++){const r=e[a];oa.setFromBufferAttribute(r),this.morphTargetsRelative?(We.addVectors(gi.min,oa.min),gi.expandByPoint(We),We.addVectors(gi.max,oa.max),gi.expandByPoint(We)):(gi.expandByPoint(oa.min),gi.expandByPoint(oa.max))}gi.getCenter(i);let s=0;for(let a=0,o=t.count;a<o;a++)We.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared(We));if(e)for(let a=0,o=e.length;a<o;a++){const r=e[a],l=this.morphTargetsRelative;for(let c=0,h=r.count;c<h;c++)We.fromBufferAttribute(r,c),l&&(Ss.fromBufferAttribute(t,c),We.add(Ss)),s=Math.max(s,i.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hi(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),r=[],l=[];for(let E=0;E<i.count;E++)r[E]=new F,l[E]=new F;const c=new F,h=new F,d=new F,u=new tt,f=new tt,_=new tt,v=new F,g=new F;function p(E,S,M){c.fromBufferAttribute(i,E),h.fromBufferAttribute(i,S),d.fromBufferAttribute(i,M),u.fromBufferAttribute(a,E),f.fromBufferAttribute(a,S),_.fromBufferAttribute(a,M),h.sub(c),d.sub(c),f.sub(u),_.sub(u);const L=1/(f.x*_.y-_.x*f.y);isFinite(L)&&(v.copy(h).multiplyScalar(_.y).addScaledVector(d,-f.y).multiplyScalar(L),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-_.x).multiplyScalar(L),r[E].add(v),r[S].add(v),r[M].add(v),l[E].add(g),l[S].add(g),l[M].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let E=0,S=x.length;E<S;++E){const M=x[E],L=M.start,U=M.count;for(let k=L,N=L+U;k<N;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const w=new F,y=new F,P=new F,A=new F;function b(E){P.fromBufferAttribute(s,E),A.copy(P);const S=r[E];w.copy(S),w.sub(P.multiplyScalar(P.dot(S))).normalize(),y.crossVectors(A,S);const L=y.dot(l[E])<0?-1:1;o.setXYZW(E,w.x,w.y,w.z,L)}for(let E=0,S=x.length;E<S;++E){const M=x[E],L=M.start,U=M.count;for(let k=L,N=L+U;k<N;k+=3)b(t.getX(k+0)),b(t.getX(k+1)),b(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new hi(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const s=new F,a=new F,o=new F,r=new F,l=new F,c=new F,h=new F,d=new F;if(t)for(let u=0,f=t.count;u<f;u+=3){const _=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,_),a.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,a),d.subVectors(s,a),h.cross(d),r.fromBufferAttribute(i,_),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),r.add(h),l.add(h),c.add(h),i.setXYZ(_,r.x,r.y,r.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),a.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,a),d.subVectors(s,a),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(r,l){const c=r.array,h=r.itemSize,d=r.normalized,u=new c.constructor(l.length*h);let f=0,_=0;for(let v=0,g=l.length;v<g;v++){r.isInterleavedBufferAttribute?f=l[v]*r.data.stride+r.offset:f=l[v]*h;for(let p=0;p<h;p++)u[_++]=c[f++]}return new hi(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Le,i=this.index.array,s=this.attributes;for(const r in s){const l=s[r],c=t(l,i);e.setAttribute(r,c)}const a=this.morphAttributes;for(const r in a){const l=[],c=a[r];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let r=0,l=o.length;r<l;r++){const c=o[r];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const a=t.morphAttributes;for(const c in a){const h=[],d=a[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Dc=new Me,Zn=new Gl,Xa=new Hr,Fc=new F,qa=new F,$a=new F,ja=new F,_o=new F,Za=new F,kc=new F,Ja=new F;class st extends Ve{constructor(t=new Le,e=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const r=this.morphTargetInfluences;if(a&&r){Za.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=r[l],d=a[l];h!==0&&(_o.fromBufferAttribute(d,t),o?Za.addScaledVector(_o,h):Za.addScaledVector(_o.sub(e),h))}e.add(Za)}return e}raycast(t,e){const i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xa.copy(i.boundingSphere),Xa.applyMatrix4(a),Zn.copy(t.ray).recast(t.near),!(Xa.containsPoint(Zn.origin)===!1&&(Zn.intersectSphere(Xa,Fc)===null||Zn.origin.distanceToSquared(Fc)>(t.far-t.near)**2))&&(Dc.copy(a).invert(),Zn.copy(t.ray).applyMatrix4(Dc),!(i.boundingBox!==null&&Zn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Zn)))}_computeIntersections(t,e,i){let s;const a=this.geometry,o=this.material,r=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,u=a.groups,f=a.drawRange;if(r!==null)if(Array.isArray(o))for(let _=0,v=u.length;_<v;_++){const g=u[_],p=o[g.materialIndex],x=Math.max(g.start,f.start),w=Math.min(r.count,Math.min(g.start+g.count,f.start+f.count));for(let y=x,P=w;y<P;y+=3){const A=r.getX(y),b=r.getX(y+1),E=r.getX(y+2);s=Ka(this,p,t,i,c,h,d,A,b,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const _=Math.max(0,f.start),v=Math.min(r.count,f.start+f.count);for(let g=_,p=v;g<p;g+=3){const x=r.getX(g),w=r.getX(g+1),y=r.getX(g+2);s=Ka(this,o,t,i,c,h,d,x,w,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,v=u.length;_<v;_++){const g=u[_],p=o[g.materialIndex],x=Math.max(g.start,f.start),w=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=x,P=w;y<P;y+=3){const A=y,b=y+1,E=y+2;s=Ka(this,p,t,i,c,h,d,A,b,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const _=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=_,p=v;g<p;g+=3){const x=g,w=g+1,y=g+2;s=Ka(this,o,t,i,c,h,d,x,w,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function cu(n,t,e,i,s,a,o,r){let l;if(t.side===ci?l=i.intersectTriangle(o,a,s,!0,r):l=i.intersectTriangle(s,a,o,t.side===Bn,r),l===null)return null;Ja.copy(r),Ja.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Ja);return c<e.near||c>e.far?null:{distance:c,point:Ja.clone(),object:n}}function Ka(n,t,e,i,s,a,o,r,l,c){n.getVertexPosition(r,qa),n.getVertexPosition(l,$a),n.getVertexPosition(c,ja);const h=cu(n,t,e,i,qa,$a,ja,kc);if(h){const d=new F;Li.getBarycoord(kc,qa,$a,ja,d),s&&(h.uv=Li.getInterpolatedAttribute(s,r,l,c,d,new tt)),a&&(h.uv1=Li.getInterpolatedAttribute(a,r,l,c,d,new tt)),o&&(h.normal=Li.getInterpolatedAttribute(o,r,l,c,d,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:r,b:l,c,normal:new F,materialIndex:0};Li.getNormal(qa,$a,ja,u.normal),h.face=u,h.barycoord=d}return h}class Wn extends Le{constructor(t=1,e=1,i=1,s=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:a,depthSegments:o};const r=this;s=Math.floor(s),a=Math.floor(a),o=Math.floor(o);const l=[],c=[],h=[],d=[];let u=0,f=0;_("z","y","x",-1,-1,i,e,t,o,a,0),_("z","y","x",1,-1,i,e,-t,o,a,1),_("x","z","y",1,1,t,i,e,s,o,2),_("x","z","y",1,-1,t,i,-e,s,o,3),_("x","y","z",1,-1,t,e,i,s,a,4),_("x","y","z",-1,-1,t,e,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(d,2));function _(v,g,p,x,w,y,P,A,b,E,S){const M=y/b,L=P/E,U=y/2,k=P/2,N=A/2,Y=b+1,W=E+1;let J=0,X=0;const nt=new F;for(let ut=0;ut<W;ut++){const Lt=ut*L-k;for(let Yt=0;Yt<Y;Yt++){const se=Yt*M-U;nt[v]=se*x,nt[g]=Lt*w,nt[p]=N,c.push(nt.x,nt.y,nt.z),nt[v]=0,nt[g]=0,nt[p]=A>0?1:-1,h.push(nt.x,nt.y,nt.z),d.push(Yt/b),d.push(1-ut/E),J+=1}}for(let ut=0;ut<E;ut++)for(let Lt=0;Lt<b;Lt++){const Yt=u+Lt+Y*ut,se=u+Lt+Y*(ut+1),K=u+(Lt+1)+Y*(ut+1),rt=u+(Lt+1)+Y*ut;l.push(Yt,se,rt),l.push(se,K,rt),X+=6}r.addGroup(f,X,S),f+=X,u+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ks(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function ri(n){const t={};for(let e=0;e<n.length;e++){const i=Ks(n[e]);for(const s in i)t[s]=i[s]}return t}function hu(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function h0(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}const Lr={clone:Ks,merge:ri};var du=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class be extends Hn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=du,this.fragmentShader=uu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ks(t.uniforms),this.uniformsGroups=hu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class d0 extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=_n}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Dn=new F,Ic=new tt,Uc=new tt;class xi extends d0{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Rl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rl*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Dn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Dn.x,Dn.y).multiplyScalar(-t/Dn.z),Dn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Dn.x,Dn.y).multiplyScalar(-t/Dn.z)}getViewSize(t,e){return this.getViewBounds(t,Ic,Uc),e.subVectors(Uc,Ic)}setViewOffset(t,e,i,s,a,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Sr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,a=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;a+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const r=this.filmOffset;r!==0&&(a+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ws=-90,Es=1;class fu extends Ve{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new xi(ws,Es,t,e);s.layers=this.layers,this.add(s);const a=new xi(ws,Es,t,e);a.layers=this.layers,this.add(a);const o=new xi(ws,Es,t,e);o.layers=this.layers,this.add(o);const r=new xi(ws,Es,t,e);r.layers=this.layers,this.add(r);const l=new xi(ws,Es,t,e);l.layers=this.layers,this.add(l);const c=new xi(ws,Es,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,a,o,r,l]=e;for(const c of e)this.remove(c);if(t===_n)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Rr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,o,r,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,a),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,r),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class u0 extends Je{constructor(t,e,i,s,a,o,r,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:$s,super(t,e,i,s,a,o,r,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class pu extends Xi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new u0(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Fi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Wn(5,5,5),a=new be({name:"CubemapFromEquirect",uniforms:Ks(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ci,blending:xn});a.uniforms.tEquirect.value=e;const o=new st(s,a),r=e.minFilter;return e.minFilter===gn&&(e.minFilter=Fi),new fu(1,10,this).update(t,o),e.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){const a=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(a)}}const xo=new F,mu=new F,gu=new $t;class kn{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=xo.subVectors(i,e).cross(mu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(xo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||gu.getNormalMatrix(t),s=this.coplanarPoint(xo).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Jn=new Hr,Qa=new F;class Hl{constructor(t=new kn,e=new kn,i=new kn,s=new kn,a=new kn,o=new kn){this.planes=[t,e,i,s,a,o]}set(t,e,i,s,a,o){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(i),r[3].copy(s),r[4].copy(a),r[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=_n){const i=this.planes,s=t.elements,a=s[0],o=s[1],r=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],_=s[9],v=s[10],g=s[11],p=s[12],x=s[13],w=s[14],y=s[15];if(i[0].setComponents(l-a,u-c,g-f,y-p).normalize(),i[1].setComponents(l+a,u+c,g+f,y+p).normalize(),i[2].setComponents(l+o,u+h,g+_,y+x).normalize(),i[3].setComponents(l-o,u-h,g-_,y-x).normalize(),i[4].setComponents(l-r,u-d,g-v,y-w).normalize(),e===_n)i[5].setComponents(l+r,u+d,g+v,y+w).normalize();else if(e===Rr)i[5].setComponents(r,d,v,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Jn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Jn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Jn)}intersectsSprite(t){return Jn.center.set(0,0,0),Jn.radius=.7071067811865476,Jn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Jn)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Qa.x=s.normal.x>0?t.max.x:t.min.x,Qa.y=s.normal.y>0?t.max.y:t.min.y,Qa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Qa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function f0(){let n=null,t=!1,e=null,i=null;function s(a,o){e(a,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){n=a}}}function vu(n){const t=new WeakMap;function e(r,l){const c=r.array,h=r.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),r.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:d}}function i(r,l,c){const h=l.array,d=l.updateRanges;if(n.bindBuffer(c,r),d.length===0)n.bufferSubData(c,0,h);else{d.sort((f,_)=>f.start-_.start);let u=0;for(let f=1;f<d.length;f++){const _=d[u],v=d[f];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,_=d.length;f<_;f++){const v=d[f];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function a(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=t.get(r);l&&(n.deleteBuffer(l.buffer),t.delete(r))}function o(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const h=t.get(r);(!h||h.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=t.get(r);if(c===void 0)t.set(r,e(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,r,l),c.version=r.version}}return{get:s,remove:a,update:o}}class zt extends Le{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const a=t/2,o=e/2,r=Math.floor(i),l=Math.floor(s),c=r+1,h=l+1,d=t/r,u=e/l,f=[],_=[],v=[],g=[];for(let p=0;p<h;p++){const x=p*u-o;for(let w=0;w<c;w++){const y=w*d-a;_.push(y,-x,0),v.push(0,0,1),g.push(w/r),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<r;x++){const w=x+c*p,y=x+c*(p+1),P=x+1+c*(p+1),A=x+1+c*p;f.push(w,y,A),f.push(y,P,A)}this.setIndex(f),this.setAttribute("position",new jt(_,3)),this.setAttribute("normal",new jt(v,3)),this.setAttribute("uv",new jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zt(t.width,t.height,t.widthSegments,t.heightSegments)}}var _u=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xu=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,yu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Su=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Eu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Au=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Tu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ru=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Lu=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Du=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Fu=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ku=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Iu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Uu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ou=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bu=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Vu=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Gu=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Hu=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Wu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$u="gl_FragColor = linearToOutputTexel( gl_FragColor );",ju=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Ju=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ku=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Qu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ef=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,af=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,of=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,df=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,uf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ff=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,vf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,_f=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,xf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,yf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ef=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Af=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Cf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Df=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ff=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,If=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Nf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Of=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vf=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Gf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,$f=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,ep=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ip=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,np=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,sp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ap=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,rp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,op=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,lp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,up=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,fp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,vp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _p=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Ep=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ap=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Tp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Lp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Dp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Fp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ip=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Up=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Np=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Op=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,zp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Bp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Hp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Yp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,qp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$p=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Zp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Jp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Kt={alphahash_fragment:_u,alphahash_pars_fragment:xu,alphamap_fragment:yu,alphamap_pars_fragment:Mu,alphatest_fragment:bu,alphatest_pars_fragment:Su,aomap_fragment:wu,aomap_pars_fragment:Eu,batching_pars_vertex:Au,batching_vertex:Tu,begin_vertex:Cu,beginnormal_vertex:Pu,bsdfs:Ru,iridescence_fragment:Lu,bumpmap_pars_fragment:Du,clipping_planes_fragment:Fu,clipping_planes_pars_fragment:ku,clipping_planes_pars_vertex:Iu,clipping_planes_vertex:Uu,color_fragment:Nu,color_pars_fragment:Ou,color_pars_vertex:zu,color_vertex:Bu,common:Vu,cube_uv_reflection_fragment:Gu,defaultnormal_vertex:Hu,displacementmap_pars_vertex:Wu,displacementmap_vertex:Yu,emissivemap_fragment:Xu,emissivemap_pars_fragment:qu,colorspace_fragment:$u,colorspace_pars_fragment:ju,envmap_fragment:Zu,envmap_common_pars_fragment:Ju,envmap_pars_fragment:Ku,envmap_pars_vertex:Qu,envmap_physical_pars_fragment:df,envmap_vertex:tf,fog_vertex:ef,fog_pars_vertex:nf,fog_fragment:sf,fog_pars_fragment:af,gradientmap_pars_fragment:rf,lightmap_pars_fragment:of,lights_lambert_fragment:lf,lights_lambert_pars_fragment:cf,lights_pars_begin:hf,lights_toon_fragment:uf,lights_toon_pars_fragment:ff,lights_phong_fragment:pf,lights_phong_pars_fragment:mf,lights_physical_fragment:gf,lights_physical_pars_fragment:vf,lights_fragment_begin:_f,lights_fragment_maps:xf,lights_fragment_end:yf,logdepthbuf_fragment:Mf,logdepthbuf_pars_fragment:bf,logdepthbuf_pars_vertex:Sf,logdepthbuf_vertex:wf,map_fragment:Ef,map_pars_fragment:Af,map_particle_fragment:Tf,map_particle_pars_fragment:Cf,metalnessmap_fragment:Pf,metalnessmap_pars_fragment:Rf,morphinstance_vertex:Lf,morphcolor_vertex:Df,morphnormal_vertex:Ff,morphtarget_pars_vertex:kf,morphtarget_vertex:If,normal_fragment_begin:Uf,normal_fragment_maps:Nf,normal_pars_fragment:Of,normal_pars_vertex:zf,normal_vertex:Bf,normalmap_pars_fragment:Vf,clearcoat_normal_fragment_begin:Gf,clearcoat_normal_fragment_maps:Hf,clearcoat_pars_fragment:Wf,iridescence_pars_fragment:Yf,opaque_fragment:Xf,packing:qf,premultiplied_alpha_fragment:$f,project_vertex:jf,dithering_fragment:Zf,dithering_pars_fragment:Jf,roughnessmap_fragment:Kf,roughnessmap_pars_fragment:Qf,shadowmap_pars_fragment:tp,shadowmap_pars_vertex:ep,shadowmap_vertex:ip,shadowmask_pars_fragment:np,skinbase_vertex:sp,skinning_pars_vertex:ap,skinning_vertex:rp,skinnormal_vertex:op,specularmap_fragment:lp,specularmap_pars_fragment:cp,tonemapping_fragment:hp,tonemapping_pars_fragment:dp,transmission_fragment:up,transmission_pars_fragment:fp,uv_pars_fragment:pp,uv_pars_vertex:mp,uv_vertex:gp,worldpos_vertex:vp,background_vert:_p,background_frag:xp,backgroundCube_vert:yp,backgroundCube_frag:Mp,cube_vert:bp,cube_frag:Sp,depth_vert:wp,depth_frag:Ep,distanceRGBA_vert:Ap,distanceRGBA_frag:Tp,equirect_vert:Cp,equirect_frag:Pp,linedashed_vert:Rp,linedashed_frag:Lp,meshbasic_vert:Dp,meshbasic_frag:Fp,meshlambert_vert:kp,meshlambert_frag:Ip,meshmatcap_vert:Up,meshmatcap_frag:Np,meshnormal_vert:Op,meshnormal_frag:zp,meshphong_vert:Bp,meshphong_frag:Vp,meshphysical_vert:Gp,meshphysical_frag:Hp,meshtoon_vert:Wp,meshtoon_frag:Yp,points_vert:Xp,points_frag:qp,shadow_vert:$p,shadow_frag:jp,sprite_vert:Zp,sprite_frag:Jp},pt={common:{diffuse:{value:new dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new dt(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Zi={basic:{uniforms:ri([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:ri([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new dt(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:ri([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new dt(0)},specular:{value:new dt(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:ri([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:ri([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new dt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:ri([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:ri([pt.points,pt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:ri([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:ri([pt.common,pt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:ri([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:ri([pt.sprite,pt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:ri([pt.common,pt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:ri([pt.lights,pt.fog,{color:{value:new dt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};Zi.physical={uniforms:ri([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new dt(0)},specularColor:{value:new dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};const tr={r:0,b:0,g:0},Kn=new Xe,Kp=new Me;function Qp(n,t,e,i,s,a,o){const r=new dt(0);let l=a===!0?0:1,c,h,d=null,u=0,f=null;function _(x){let w=x.isScene===!0?x.background:null;return w&&w.isTexture&&(w=(x.backgroundBlurriness>0?e:t).get(w)),w}function v(x){let w=!1;const y=_(x);y===null?p(r,l):y&&y.isColor&&(p(y,1),w=!0);const P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(x,w){const y=_(w);y&&(y.isCubeTexture||y.mapping===Vr)?(h===void 0&&(h=new st(new Wn(1,1,1),new be({name:"BackgroundCubeMaterial",uniforms:Ks(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,A,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Kn.copy(w.backgroundRotation),Kn.x*=-1,Kn.y*=-1,Kn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Kn.y*=-1,Kn.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Kp.makeRotationFromEuler(Kn)),h.material.toneMapped=he.getTransfer(y.colorSpace)!==_e,(d!==y||u!==y.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,d=y,u=y.version,f=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new st(new zt(2,2),new be({name:"BackgroundMaterial",uniforms:Ks(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=he.getTransfer(y.colorSpace)!==_e,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||u!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=y,u=y.version,f=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,w){x.getRGB(tr,h0(n)),i.buffers.color.setClear(tr.r,tr.g,tr.b,w,o)}return{getClearColor:function(){return r},setClearColor:function(x,w=1){r.set(x),l=w,p(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(r,l)},render:v,addToRenderList:g}}function tm(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let a=s,o=!1;function r(M,L,U,k,N){let Y=!1;const W=d(k,U,L);a!==W&&(a=W,c(a.object)),Y=f(M,k,U,N),Y&&_(M,k,U,N),N!==null&&t.update(N,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,y(M,L,U,k),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function d(M,L,U){const k=U.wireframe===!0;let N=i[M.id];N===void 0&&(N={},i[M.id]=N);let Y=N[L.id];Y===void 0&&(Y={},N[L.id]=Y);let W=Y[k];return W===void 0&&(W=u(l()),Y[k]=W),W}function u(M){const L=[],U=[],k=[];for(let N=0;N<e;N++)L[N]=0,U[N]=0,k[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:U,attributeDivisors:k,object:M,attributes:{},index:null}}function f(M,L,U,k){const N=a.attributes,Y=L.attributes;let W=0;const J=U.getAttributes();for(const X in J)if(J[X].location>=0){const ut=N[X];let Lt=Y[X];if(Lt===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(Lt=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(Lt=M.instanceColor)),ut===void 0||ut.attribute!==Lt||Lt&&ut.data!==Lt.data)return!0;W++}return a.attributesNum!==W||a.index!==k}function _(M,L,U,k){const N={},Y=L.attributes;let W=0;const J=U.getAttributes();for(const X in J)if(J[X].location>=0){let ut=Y[X];ut===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(ut=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(ut=M.instanceColor));const Lt={};Lt.attribute=ut,ut&&ut.data&&(Lt.data=ut.data),N[X]=Lt,W++}a.attributes=N,a.attributesNum=W,a.index=k}function v(){const M=a.newAttributes;for(let L=0,U=M.length;L<U;L++)M[L]=0}function g(M){p(M,0)}function p(M,L){const U=a.newAttributes,k=a.enabledAttributes,N=a.attributeDivisors;U[M]=1,k[M]===0&&(n.enableVertexAttribArray(M),k[M]=1),N[M]!==L&&(n.vertexAttribDivisor(M,L),N[M]=L)}function x(){const M=a.newAttributes,L=a.enabledAttributes;for(let U=0,k=L.length;U<k;U++)L[U]!==M[U]&&(n.disableVertexAttribArray(U),L[U]=0)}function w(M,L,U,k,N,Y,W){W===!0?n.vertexAttribIPointer(M,L,U,N,Y):n.vertexAttribPointer(M,L,U,k,N,Y)}function y(M,L,U,k){v();const N=k.attributes,Y=U.getAttributes(),W=L.defaultAttributeValues;for(const J in Y){const X=Y[J];if(X.location>=0){let nt=N[J];if(nt===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(nt=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(nt=M.instanceColor)),nt!==void 0){const ut=nt.normalized,Lt=nt.itemSize,Yt=t.get(nt);if(Yt===void 0)continue;const se=Yt.buffer,K=Yt.type,rt=Yt.bytesPerElement,Et=K===n.INT||K===n.UNSIGNED_INT||nt.gpuType===Il;if(nt.isInterleavedBufferAttribute){const ct=nt.data,bt=ct.stride,Dt=nt.offset;if(ct.isInstancedInterleavedBuffer){for(let It=0;It<X.locationSize;It++)p(X.location+It,ct.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let It=0;It<X.locationSize;It++)g(X.location+It);n.bindBuffer(n.ARRAY_BUFFER,se);for(let It=0;It<X.locationSize;It++)w(X.location+It,Lt/X.locationSize,K,ut,bt*rt,(Dt+Lt/X.locationSize*It)*rt,Et)}else{if(nt.isInstancedBufferAttribute){for(let ct=0;ct<X.locationSize;ct++)p(X.location+ct,nt.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let ct=0;ct<X.locationSize;ct++)g(X.location+ct);n.bindBuffer(n.ARRAY_BUFFER,se);for(let ct=0;ct<X.locationSize;ct++)w(X.location+ct,Lt/X.locationSize,K,ut,Lt*rt,Lt/X.locationSize*ct*rt,Et)}}else if(W!==void 0){const ut=W[J];if(ut!==void 0)switch(ut.length){case 2:n.vertexAttrib2fv(X.location,ut);break;case 3:n.vertexAttrib3fv(X.location,ut);break;case 4:n.vertexAttrib4fv(X.location,ut);break;default:n.vertexAttrib1fv(X.location,ut)}}}}x()}function P(){E();for(const M in i){const L=i[M];for(const U in L){const k=L[U];for(const N in k)h(k[N].object),delete k[N];delete L[U]}delete i[M]}}function A(M){if(i[M.id]===void 0)return;const L=i[M.id];for(const U in L){const k=L[U];for(const N in k)h(k[N].object),delete k[N];delete L[U]}delete i[M.id]}function b(M){for(const L in i){const U=i[L];if(U[M.id]===void 0)continue;const k=U[M.id];for(const N in k)h(k[N].object),delete k[N];delete U[M.id]}}function E(){S(),o=!0,a!==s&&(a=s,c(a.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:E,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function em(n,t,e){let i;function s(c){i=c}function a(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,d){d!==0&&(n.drawArraysInstanced(i,c,h,d),e.update(h,i,d))}function r(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let f=0;for(let _=0;_<d;_++)f+=h[_];e.update(f,i,1)}function l(c,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<c.length;_++)o(c[_],h[_],u[_]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,d);let _=0;for(let v=0;v<d;v++)_+=h[v]*u[v];e.update(_,i,1)}}this.setMode=s,this.render=a,this.renderInstances=o,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function im(n,t,e,i){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==yi&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(b){const E=b===yn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Sn&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==vn&&!E)}function l(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=_>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:w,maxFragmentUniforms:y,vertexTextures:P,maxSamples:A}}function nm(n){const t=this;let e=null,i=0,s=!1,a=!1;const o=new kn,r=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const _=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,p=n.get(d);if(!s||_===null||_.length===0||a&&!g)a?h(null):c();else{const x=a?0:i,w=x*4;let y=p.clippingState||null;l.value=y,y=h(_,u,w,f);for(let P=0;P!==w;++P)y[P]=e[P];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,_){const v=d!==null?d.length:0;let g=null;if(v!==0){if(g=l.value,_!==!0||g===null){const p=f+v*4,x=u.matrixWorldInverse;r.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let w=0,y=f;w!==v;++w,y+=4)o.copy(d[w]).applyMatrix4(x,r),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function sm(n){let t=new WeakMap;function e(o,r){return r===tl?o.mapping=$s:r===el&&(o.mapping=js),o}function i(o){if(o&&o.isTexture){const r=o.mapping;if(r===tl||r===el)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new pu(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const r=o.target;r.removeEventListener("dispose",s);const l=t.get(r);l!==void 0&&(t.delete(r),l.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}class Wl extends d0{constructor(t=-1,e=1,i=1,s=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=i-t,o=i+t,r=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,o=a+c*this.view.width,r-=h*this.view.offsetY,l=r-h*this.view.height}this.projectionMatrix.makeOrthographic(a,o,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Us=4,Nc=[.125,.215,.35,.446,.526,.582],ss=20,yo=new Wl,Oc=new dt;let Mo=null,bo=0,So=0,wo=!1;const es=(1+Math.sqrt(5))/2,As=1/es,zc=[new F(-es,As,0),new F(es,As,0),new F(-As,0,es),new F(As,0,es),new F(0,es,-As),new F(0,es,As),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)];class Bc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Mo=this._renderer.getRenderTarget(),bo=this._renderer.getActiveCubeFace(),So=this._renderer.getActiveMipmapLevel(),wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,i,s,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Mo,bo,So),this._renderer.xr.enabled=wo,t.scissorTest=!1,er(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===$s||t.mapping===js?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Mo=this._renderer.getRenderTarget(),bo=this._renderer.getActiveCubeFace(),So=this._renderer.getActiveMipmapLevel(),wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Fi,minFilter:Fi,generateMipmaps:!1,type:yn,format:yi,colorSpace:ta,depthBuffer:!1},s=Vc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vc(t,e,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=am(a)),this._blurMaterial=rm(a,t,e)}return s}_compileMaterial(t){const e=new st(this._lodPlanes[0],t);this._renderer.compile(e,yo)}_sceneToCubeUV(t,e,i,s){const r=new xi(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Oc),h.toneMapping=On,h.autoClear=!1;const f=new bn({name:"PMREM.Background",side:ci,depthWrite:!1,depthTest:!1}),_=new st(new Wn,f);let v=!1;const g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,v=!0):(f.color.copy(Oc),v=!0);for(let p=0;p<6;p++){const x=p%3;x===0?(r.up.set(0,l[p],0),r.lookAt(c[p],0,0)):x===1?(r.up.set(0,0,l[p]),r.lookAt(0,c[p],0)):(r.up.set(0,l[p],0),r.lookAt(0,0,c[p]));const w=this._cubeSize;er(s,x*w,p>2?w:0,w,w),h.setRenderTarget(s),v&&h.render(_,r),h.render(t,r)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===$s||t.mapping===js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gc());const a=s?this._cubemapMaterial:this._equirectMaterial,o=new st(this._lodPlanes[0],a),r=a.uniforms;r.envMap.value=t;const l=this._cubeSize;er(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,yo)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const o=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),r=zc[(s-a-1)%zc.length];this._blur(t,a-1,a,o,r)}e.autoClear=i}_blur(t,e,i,s,a){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",a),this._halfBlur(o,t,i,i,s,"longitudinal",a)}_halfBlur(t,e,i,s,a,o,r){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new st(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[i]-1,_=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*ss-1),v=a/_,g=isFinite(a)?1+Math.floor(h*v):ss;g>ss&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ss}`);const p=[];let x=0;for(let b=0;b<ss;++b){const E=b/v,S=Math.exp(-E*E/2);p.push(S),b===0?x+=S:b<g&&(x+=2*S)}for(let b=0;b<p.length;b++)p[b]=p[b]/x;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",r&&(u.poleAxis.value=r);const{_lodMax:w}=this;u.dTheta.value=_,u.mipInt.value=w-i;const y=this._sizeLods[s],P=3*y*(s>w-Us?s-w+Us:0),A=4*(this._cubeSize-y);er(e,P,A,3*y,2*y),l.setRenderTarget(e),l.render(d,yo)}}function am(n){const t=[],e=[],i=[];let s=n;const a=n-Us+1+Nc.length;for(let o=0;o<a;o++){const r=Math.pow(2,s);e.push(r);let l=1/r;o>n-Us?l=Nc[o-n+Us-1]:o===0&&(l=0),i.push(l);const c=1/(r-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,_=6,v=3,g=2,p=1,x=new Float32Array(v*_*f),w=new Float32Array(g*_*f),y=new Float32Array(p*_*f);for(let A=0;A<f;A++){const b=A%3*2/3-1,E=A>2?0:-1,S=[b,E,0,b+2/3,E,0,b+2/3,E+1,0,b,E,0,b+2/3,E+1,0,b,E+1,0];x.set(S,v*_*A),w.set(u,g*_*A);const M=[A,A,A,A,A,A];y.set(M,p*_*A)}const P=new Le;P.setAttribute("position",new hi(x,v)),P.setAttribute("uv",new hi(w,g)),P.setAttribute("faceIndex",new hi(y,p)),t.push(P),s>Us&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Vc(n,t,e){const i=new Xi(n,t,e);return i.texture.mapping=Vr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function er(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function rm(n,t,e){const i=new Float32Array(ss),s=new F(0,1,0);return new be({name:"SphericalGaussianBlur",defines:{n:ss,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:xn,depthTest:!1,depthWrite:!1})}function Gc(){return new be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:xn,depthTest:!1,depthWrite:!1})}function Hc(){return new be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xn,depthTest:!1,depthWrite:!1})}function Yl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function om(n){let t=new WeakMap,e=null;function i(r){if(r&&r.isTexture){const l=r.mapping,c=l===tl||l===el,h=l===$s||l===js;if(c||h){let d=t.get(r);const u=d!==void 0?d.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==u)return e===null&&(e=new Bc(n)),d=c?e.fromEquirectangular(r,d):e.fromCubemap(r,d),d.texture.pmremVersion=r.pmremVersion,t.set(r,d),d.texture;if(d!==void 0)return d.texture;{const f=r.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Bc(n)),d=c?e.fromEquirectangular(r):e.fromCubemap(r),d.texture.pmremVersion=r.pmremVersion,t.set(r,d),r.addEventListener("dispose",a),d.texture):null}}}return r}function s(r){let l=0;const c=6;for(let h=0;h<c;h++)r[h]!==void 0&&l++;return l===c}function a(r){const l=r.target;l.removeEventListener("dispose",a);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function lm(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&ma("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function cm(n,t,e,i){const s={},a=new WeakMap;function o(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const _ in u.attributes)t.remove(u.attributes[_]);for(const _ in u.morphAttributes){const v=u.morphAttributes[_];for(let g=0,p=v.length;g<p;g++)t.remove(v[g])}u.removeEventListener("dispose",o),delete s[u.id];const f=a.get(u);f&&(t.remove(f),a.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function r(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const _ in u)t.update(u[_],n.ARRAY_BUFFER);const f=d.morphAttributes;for(const _ in f){const v=f[_];for(let g=0,p=v.length;g<p;g++)t.update(v[g],n.ARRAY_BUFFER)}}function c(d){const u=[],f=d.index,_=d.attributes.position;let v=0;if(f!==null){const x=f.array;v=f.version;for(let w=0,y=x.length;w<y;w+=3){const P=x[w+0],A=x[w+1],b=x[w+2];u.push(P,A,A,b,b,P)}}else if(_!==void 0){const x=_.array;v=_.version;for(let w=0,y=x.length/3-1;w<y;w+=3){const P=w+0,A=w+1,b=w+2;u.push(P,A,A,b,b,P)}}else return;const g=new(n0(u)?c0:l0)(u,1);g.version=v;const p=a.get(d);p&&t.remove(p),a.set(d,g)}function h(d){const u=a.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return a.get(d)}return{get:r,update:l,getWireframeAttribute:h}}function hm(n,t,e){let i;function s(u){i=u}let a,o;function r(u){a=u.type,o=u.bytesPerElement}function l(u,f){n.drawElements(i,f,a,u*o),e.update(f,i,1)}function c(u,f,_){_!==0&&(n.drawElementsInstanced(i,f,a,u*o,_),e.update(f,i,_))}function h(u,f,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,a,u,0,_);let g=0;for(let p=0;p<_;p++)g+=f[p];e.update(g,i,1)}function d(u,f,_,v){if(_===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/o,f[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,a,u,0,v,0,_);let p=0;for(let x=0;x<_;x++)p+=f[x]*v[x];e.update(p,i,1)}}this.setMode=s,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function dm(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,o,r){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=r*(a/3);break;case n.LINES:e.lines+=r*(a/2);break;case n.LINE_STRIP:e.lines+=r*(a-1);break;case n.LINE_LOOP:e.lines+=r*a;break;case n.POINTS:e.points+=r*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function um(n,t,e){const i=new WeakMap,s=new Wt;function a(o,r,l){const c=o.morphTargetInfluences,h=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(r);if(u===void 0||u.count!==d){let S=function(){b.dispose(),i.delete(r),r.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();const f=r.morphAttributes.position!==void 0,_=r.morphAttributes.normal!==void 0,v=r.morphAttributes.color!==void 0,g=r.morphAttributes.position||[],p=r.morphAttributes.normal||[],x=r.morphAttributes.color||[];let w=0;f===!0&&(w=1),_===!0&&(w=2),v===!0&&(w=3);let y=r.attributes.position.count*w,P=1;y>t.maxTextureSize&&(P=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const A=new Float32Array(y*P*4*d),b=new a0(A,y,P,d);b.type=vn,b.needsUpdate=!0;const E=w*4;for(let M=0;M<d;M++){const L=g[M],U=p[M],k=x[M],N=y*P*4*M;for(let Y=0;Y<L.count;Y++){const W=Y*E;f===!0&&(s.fromBufferAttribute(L,Y),A[N+W+0]=s.x,A[N+W+1]=s.y,A[N+W+2]=s.z,A[N+W+3]=0),_===!0&&(s.fromBufferAttribute(U,Y),A[N+W+4]=s.x,A[N+W+5]=s.y,A[N+W+6]=s.z,A[N+W+7]=0),v===!0&&(s.fromBufferAttribute(k,Y),A[N+W+8]=s.x,A[N+W+9]=s.y,A[N+W+10]=s.z,A[N+W+11]=k.itemSize===4?s.w:1)}}u={count:d,texture:b,size:new tt(y,P)},i.set(r,u),r.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];const _=r.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:a}}function fm(n,t,e,i){let s=new WeakMap;function a(l){const c=i.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function o(){s=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}class p0 extends Je{constructor(t,e,i,s,a,o,r,l,c,h=zs){if(h!==zs&&h!==Js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===zs&&(i=cs),i===void 0&&h===Js&&(i=Zs),super(null,s,a,o,r,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:bi,this.minFilter=l!==void 0?l:bi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const m0=new Je,Wc=new p0(1,1),g0=new a0,v0=new Qd,_0=new u0,Yc=[],Xc=[],qc=new Float32Array(16),$c=new Float32Array(9),jc=new Float32Array(4);function ea(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let a=Yc[s];if(a===void 0&&(a=new Float32Array(s),Yc[s]=a),t!==0){i.toArray(a,0);for(let o=1,r=0;o!==t;++o)r+=e,n[o].toArray(a,r)}return a}function Ge(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function He(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Wr(n,t){let e=Xc[t];e===void 0&&(e=new Int32Array(t),Xc[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function pm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function mm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2fv(this.addr,t),He(e,t)}}function gm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;n.uniform3fv(this.addr,t),He(e,t)}}function vm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4fv(this.addr,t),He(e,t)}}function _m(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,i))return;jc.set(i),n.uniformMatrix2fv(this.addr,!1,jc),He(e,i)}}function xm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,i))return;$c.set(i),n.uniformMatrix3fv(this.addr,!1,$c),He(e,i)}}function ym(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,i))return;qc.set(i),n.uniformMatrix4fv(this.addr,!1,qc),He(e,i)}}function Mm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function bm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2iv(this.addr,t),He(e,t)}}function Sm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3iv(this.addr,t),He(e,t)}}function wm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4iv(this.addr,t),He(e,t)}}function Em(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Am(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2uiv(this.addr,t),He(e,t)}}function Tm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3uiv(this.addr,t),He(e,t)}}function Cm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4uiv(this.addr,t),He(e,t)}}function Pm(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?(Wc.compareFunction=i0,a=Wc):a=m0,e.setTexture2D(t||a,s)}function Rm(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||v0,s)}function Lm(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||_0,s)}function Dm(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||g0,s)}function Fm(n){switch(n){case 5126:return pm;case 35664:return mm;case 35665:return gm;case 35666:return vm;case 35674:return _m;case 35675:return xm;case 35676:return ym;case 5124:case 35670:return Mm;case 35667:case 35671:return bm;case 35668:case 35672:return Sm;case 35669:case 35673:return wm;case 5125:return Em;case 36294:return Am;case 36295:return Tm;case 36296:return Cm;case 35678:case 36198:case 36298:case 36306:case 35682:return Pm;case 35679:case 36299:case 36307:return Rm;case 35680:case 36300:case 36308:case 36293:return Lm;case 36289:case 36303:case 36311:case 36292:return Dm}}function km(n,t){n.uniform1fv(this.addr,t)}function Im(n,t){const e=ea(t,this.size,2);n.uniform2fv(this.addr,e)}function Um(n,t){const e=ea(t,this.size,3);n.uniform3fv(this.addr,e)}function Nm(n,t){const e=ea(t,this.size,4);n.uniform4fv(this.addr,e)}function Om(n,t){const e=ea(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function zm(n,t){const e=ea(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Bm(n,t){const e=ea(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Vm(n,t){n.uniform1iv(this.addr,t)}function Gm(n,t){n.uniform2iv(this.addr,t)}function Hm(n,t){n.uniform3iv(this.addr,t)}function Wm(n,t){n.uniform4iv(this.addr,t)}function Ym(n,t){n.uniform1uiv(this.addr,t)}function Xm(n,t){n.uniform2uiv(this.addr,t)}function qm(n,t){n.uniform3uiv(this.addr,t)}function $m(n,t){n.uniform4uiv(this.addr,t)}function jm(n,t,e){const i=this.cache,s=t.length,a=Wr(e,s);Ge(i,a)||(n.uniform1iv(this.addr,a),He(i,a));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||m0,a[o])}function Zm(n,t,e){const i=this.cache,s=t.length,a=Wr(e,s);Ge(i,a)||(n.uniform1iv(this.addr,a),He(i,a));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||v0,a[o])}function Jm(n,t,e){const i=this.cache,s=t.length,a=Wr(e,s);Ge(i,a)||(n.uniform1iv(this.addr,a),He(i,a));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||_0,a[o])}function Km(n,t,e){const i=this.cache,s=t.length,a=Wr(e,s);Ge(i,a)||(n.uniform1iv(this.addr,a),He(i,a));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||g0,a[o])}function Qm(n){switch(n){case 5126:return km;case 35664:return Im;case 35665:return Um;case 35666:return Nm;case 35674:return Om;case 35675:return zm;case 35676:return Bm;case 5124:case 35670:return Vm;case 35667:case 35671:return Gm;case 35668:case 35672:return Hm;case 35669:case 35673:return Wm;case 5125:return Ym;case 36294:return Xm;case 36295:return qm;case 36296:return $m;case 35678:case 36198:case 36298:case 36306:case 35682:return jm;case 35679:case 36299:case 36307:return Zm;case 35680:case 36300:case 36308:case 36293:return Jm;case 36289:case 36303:case 36311:case 36292:return Km}}class t1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Fm(e.type)}}class e1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qm(e.type)}}class i1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let a=0,o=s.length;a!==o;++a){const r=s[a];r.setValue(t,e[r.id],i)}}}const Eo=/(\w+)(\])?(\[|\.)?/g;function Zc(n,t){n.seq.push(t),n.map[t.id]=t}function n1(n,t,e){const i=n.name,s=i.length;for(Eo.lastIndex=0;;){const a=Eo.exec(i),o=Eo.lastIndex;let r=a[1];const l=a[2]==="]",c=a[3];if(l&&(r=r|0),c===void 0||c==="["&&o+2===s){Zc(e,c===void 0?new t1(r,n,t):new e1(r,n,t));break}else{let d=e.map[r];d===void 0&&(d=new i1(r),Zc(e,d)),e=d}}}class wr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const a=t.getActiveUniform(e,s),o=t.getUniformLocation(e,a.name);n1(a,o,this)}}setValue(t,e,i,s){const a=this.map[e];a!==void 0&&a.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let a=0,o=e.length;a!==o;++a){const r=e[a],l=i[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,a=t.length;s!==a;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function Jc(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const s1=37297;let a1=0;function r1(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let o=s;o<a;o++){const r=o+1;i.push(`${r===t?">":" "} ${r}: ${e[o]}`)}return i.join(`
`)}const Kc=new $t;function o1(n){he._getMatrix(Kc,he.workingColorSpace,n);const t=`mat3( ${Kc.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(n)){case Gr:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Qc(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+r1(n.getShaderSource(t),o)}else return s}function l1(n,t){const e=o1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function c1(n,t){let e;switch(t){case Ad:e="Linear";break;case Td:e="Reinhard";break;case Cd:e="Cineon";break;case Wh:e="ACESFilmic";break;case Rd:e="AgX";break;case Ld:e="Neutral";break;case Pd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ir=new F;function h1(){he.getLuminanceCoefficients(ir);const n=ir.x.toFixed(4),t=ir.y.toFixed(4),e=ir.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function d1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function u1(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function f1(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const a=n.getActiveAttrib(t,s),o=a.name;let r=1;a.type===n.FLOAT_MAT2&&(r=2),a.type===n.FLOAT_MAT3&&(r=3),a.type===n.FLOAT_MAT4&&(r=4),e[o]={type:a.type,location:n.getAttribLocation(t,o),locationSize:r}}return e}function ga(n){return n!==""}function th(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function eh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const p1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ll(n){return n.replace(p1,g1)}const m1=new Map;function g1(n,t){let e=Kt[t];if(e===void 0){const i=m1.get(t);if(i!==void 0)e=Kt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ll(e)}const v1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ih(n){return n.replace(v1,_1)}function _1(n,t,e,i){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function nh(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function x1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Bh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===od?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===un&&(t="SHADOWMAP_TYPE_VSM"),t}function y1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case $s:case js:t="ENVMAP_TYPE_CUBE";break;case Vr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function M1(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case js:t="ENVMAP_MODE_REFRACTION";break}return t}function b1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Hh:t="ENVMAP_BLENDING_MULTIPLY";break;case wd:t="ENVMAP_BLENDING_MIX";break;case Ed:t="ENVMAP_BLENDING_ADD";break}return t}function S1(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function w1(n,t,e,i){const s=n.getContext(),a=e.defines;let o=e.vertexShader,r=e.fragmentShader;const l=x1(e),c=y1(e),h=M1(e),d=b1(e),u=S1(e),f=d1(e),_=u1(a),v=s.createProgram();let g,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ga).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ga).join(`
`),p.length>0&&(p+=`
`)):(g=[nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),p=[nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==On?"#define TONE_MAPPING":"",e.toneMapping!==On?Kt.tonemapping_pars_fragment:"",e.toneMapping!==On?c1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,l1("linearToOutputTexel",e.outputColorSpace),h1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ga).join(`
`)),o=Ll(o),o=th(o,e),o=eh(o,e),r=Ll(r),r=th(r,e),r=eh(r,e),o=ih(o),r=ih(r),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const w=x+g+o,y=x+p+r,P=Jc(s,s.VERTEX_SHADER,w),A=Jc(s,s.FRAGMENT_SHADER,y);s.attachShader(v,P),s.attachShader(v,A),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function b(L){if(n.debug.checkShaderErrors){const U=s.getProgramInfoLog(v).trim(),k=s.getShaderInfoLog(P).trim(),N=s.getShaderInfoLog(A).trim();let Y=!0,W=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,P,A);else{const J=Qc(s,P,"vertex"),X=Qc(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+U+`
`+J+`
`+X)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(k===""||N==="")&&(W=!1);W&&(L.diagnostics={runnable:Y,programLog:U,vertexShader:{log:k,prefix:g},fragmentShader:{log:N,prefix:p}})}s.deleteShader(P),s.deleteShader(A),E=new wr(s,v),S=f1(s,v)}let E;this.getUniforms=function(){return E===void 0&&b(this),E};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,s1)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=a1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=A,this}let E1=0;class A1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),a=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(a)===!1&&(o.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new T1(t),e.set(t,i)),i}}class T1{constructor(t){this.id=E1++,this.code=t,this.usedTimes=0}}function C1(n,t,e,i,s,a,o){const r=new r0,l=new A1,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,M,L,U,k){const N=U.fog,Y=k.geometry,W=S.isMeshStandardMaterial?U.environment:null,J=(S.isMeshStandardMaterial?e:t).get(S.envMap||W),X=J&&J.mapping===Vr?J.image.height:null,nt=_[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const ut=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Lt=ut!==void 0?ut.length:0;let Yt=0;Y.morphAttributes.position!==void 0&&(Yt=1),Y.morphAttributes.normal!==void 0&&(Yt=2),Y.morphAttributes.color!==void 0&&(Yt=3);let se,K,rt,Et;if(nt){const ve=Zi[nt];se=ve.vertexShader,K=ve.fragmentShader}else se=S.vertexShader,K=S.fragmentShader,l.update(S),rt=l.getVertexShaderID(S),Et=l.getFragmentShaderID(S);const ct=n.getRenderTarget(),bt=n.state.buffers.depth.getReversed(),Dt=k.isInstancedMesh===!0,It=k.isBatchedMesh===!0,ae=!!S.map,Zt=!!S.matcap,Re=!!J,G=!!S.aoMap,Ai=!!S.lightMap,re=!!S.bumpMap,oe=!!S.normalMap,Nt=!!S.displacementMap,Te=!!S.emissiveMap,Ut=!!S.metalnessMap,D=!!S.roughnessMap,T=S.anisotropy>0,q=S.clearcoat>0,et=S.dispersion>0,at=S.iridescence>0,Q=S.sheen>0,Ft=S.transmission>0,gt=T&&!!S.anisotropyMap,Mt=q&&!!S.clearcoatMap,ce=q&&!!S.clearcoatNormalMap,ot=q&&!!S.clearcoatRoughnessMap,St=at&&!!S.iridescenceMap,Ot=at&&!!S.iridescenceThicknessMap,Vt=Q&&!!S.sheenColorMap,wt=Q&&!!S.sheenRoughnessMap,le=!!S.specularMap,Jt=!!S.specularColorMap,we=!!S.specularIntensityMap,z=Ft&&!!S.transmissionMap,mt=Ft&&!!S.thicknessMap,Z=!!S.gradientMap,it=!!S.alphaMap,yt=S.alphaTest>0,_t=!!S.alphaHash,Xt=!!S.extensions;let Fe=On;S.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Fe=n.toneMapping);const Ke={shaderID:nt,shaderType:S.type,shaderName:S.name,vertexShader:se,fragmentShader:K,defines:S.defines,customVertexShaderID:rt,customFragmentShaderID:Et,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:It,batchingColor:It&&k._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&k.instanceColor!==null,instancingMorph:Dt&&k.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ct===null?n.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:ta,alphaToCoverage:!!S.alphaToCoverage,map:ae,matcap:Zt,envMap:Re,envMapMode:Re&&J.mapping,envMapCubeUVHeight:X,aoMap:G,lightMap:Ai,bumpMap:re,normalMap:oe,displacementMap:u&&Nt,emissiveMap:Te,normalMapObjectSpace:oe&&S.normalMapType===Id,normalMapTangentSpace:oe&&S.normalMapType===Vl,metalnessMap:Ut,roughnessMap:D,anisotropy:T,anisotropyMap:gt,clearcoat:q,clearcoatMap:Mt,clearcoatNormalMap:ce,clearcoatRoughnessMap:ot,dispersion:et,iridescence:at,iridescenceMap:St,iridescenceThicknessMap:Ot,sheen:Q,sheenColorMap:Vt,sheenRoughnessMap:wt,specularMap:le,specularColorMap:Jt,specularIntensityMap:we,transmission:Ft,transmissionMap:z,thicknessMap:mt,gradientMap:Z,opaque:S.transparent===!1&&S.blending===si&&S.alphaToCoverage===!1,alphaMap:it,alphaTest:yt,alphaHash:_t,combine:S.combine,mapUv:ae&&v(S.map.channel),aoMapUv:G&&v(S.aoMap.channel),lightMapUv:Ai&&v(S.lightMap.channel),bumpMapUv:re&&v(S.bumpMap.channel),normalMapUv:oe&&v(S.normalMap.channel),displacementMapUv:Nt&&v(S.displacementMap.channel),emissiveMapUv:Te&&v(S.emissiveMap.channel),metalnessMapUv:Ut&&v(S.metalnessMap.channel),roughnessMapUv:D&&v(S.roughnessMap.channel),anisotropyMapUv:gt&&v(S.anisotropyMap.channel),clearcoatMapUv:Mt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:ce&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:wt&&v(S.sheenRoughnessMap.channel),specularMapUv:le&&v(S.specularMap.channel),specularColorMapUv:Jt&&v(S.specularColorMap.channel),specularIntensityMapUv:we&&v(S.specularIntensityMap.channel),transmissionMapUv:z&&v(S.transmissionMap.channel),thicknessMapUv:mt&&v(S.thicknessMap.channel),alphaMapUv:it&&v(S.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(oe||T),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!Y.attributes.uv&&(ae||it),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:bt,skinning:k.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Lt,morphTextureStride:Yt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Fe,decodeVideoTexture:ae&&S.map.isVideoTexture===!0&&he.getTransfer(S.map.colorSpace)===_e,decodeVideoTextureEmissive:Te&&S.emissiveMap.isVideoTexture===!0&&he.getTransfer(S.emissiveMap.colorSpace)===_e,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Be,flipSided:S.side===ci,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Xt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&S.extensions.multiDraw===!0||It)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ke.vertexUv1s=c.has(1),Ke.vertexUv2s=c.has(2),Ke.vertexUv3s=c.has(3),c.clear(),Ke}function p(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const L in S.defines)M.push(L),M.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(x(M,S),w(M,S),M.push(n.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function x(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function w(S,M){r.disableAll(),M.supportsVertexTextures&&r.enable(0),M.instancing&&r.enable(1),M.instancingColor&&r.enable(2),M.instancingMorph&&r.enable(3),M.matcap&&r.enable(4),M.envMap&&r.enable(5),M.normalMapObjectSpace&&r.enable(6),M.normalMapTangentSpace&&r.enable(7),M.clearcoat&&r.enable(8),M.iridescence&&r.enable(9),M.alphaTest&&r.enable(10),M.vertexColors&&r.enable(11),M.vertexAlphas&&r.enable(12),M.vertexUv1s&&r.enable(13),M.vertexUv2s&&r.enable(14),M.vertexUv3s&&r.enable(15),M.vertexTangents&&r.enable(16),M.anisotropy&&r.enable(17),M.alphaHash&&r.enable(18),M.batching&&r.enable(19),M.dispersion&&r.enable(20),M.batchingColor&&r.enable(21),S.push(r.mask),r.disableAll(),M.fog&&r.enable(0),M.useFog&&r.enable(1),M.flatShading&&r.enable(2),M.logarithmicDepthBuffer&&r.enable(3),M.reverseDepthBuffer&&r.enable(4),M.skinning&&r.enable(5),M.morphTargets&&r.enable(6),M.morphNormals&&r.enable(7),M.morphColors&&r.enable(8),M.premultipliedAlpha&&r.enable(9),M.shadowMapEnabled&&r.enable(10),M.doubleSided&&r.enable(11),M.flipSided&&r.enable(12),M.useDepthPacking&&r.enable(13),M.dithering&&r.enable(14),M.transmission&&r.enable(15),M.sheen&&r.enable(16),M.opaque&&r.enable(17),M.pointsUvs&&r.enable(18),M.decodeVideoTexture&&r.enable(19),M.decodeVideoTextureEmissive&&r.enable(20),M.alphaToCoverage&&r.enable(21),S.push(r.mask)}function y(S){const M=_[S.type];let L;if(M){const U=Zi[M];L=Lr.clone(U.uniforms)}else L=S.uniforms;return L}function P(S,M){let L;for(let U=0,k=h.length;U<k;U++){const N=h[U];if(N.cacheKey===M){L=N,++L.usedTimes;break}}return L===void 0&&(L=new w1(n,M,S,a),h.push(L)),L}function A(S){if(--S.usedTimes===0){const M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function b(S){l.remove(S)}function E(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:P,releaseProgram:A,releaseShaderCache:b,programs:h,dispose:E}}function P1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let r=n.get(o);return r===void 0&&(r={},n.set(o,r)),r}function i(o){n.delete(o)}function s(o,r,l){n.get(o)[r]=l}function a(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:a}}function R1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function sh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ah(){const n=[];let t=0;const e=[],i=[],s=[];function a(){t=0,e.length=0,i.length=0,s.length=0}function o(d,u,f,_,v,g){let p=n[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:_,renderOrder:d.renderOrder,z:v,group:g},n[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=_,p.renderOrder=d.renderOrder,p.z=v,p.group=g),t++,p}function r(d,u,f,_,v,g){const p=o(d,u,f,_,v,g);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(d,u,f,_,v,g){const p=o(d,u,f,_,v,g);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||R1),i.length>1&&i.sort(u||sh),s.length>1&&s.sort(u||sh)}function h(){for(let d=t,u=n.length;d<u;d++){const f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:a,push:r,unshift:l,finish:h,sort:c}}function L1(){let n=new WeakMap;function t(i,s){const a=n.get(i);let o;return a===void 0?(o=new ah,n.set(i,[o])):s>=a.length?(o=new ah,a.push(o)):o=a[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function D1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new dt};break;case"SpotLight":e={position:new F,direction:new F,color:new dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new dt,groundColor:new dt};break;case"RectAreaLight":e={color:new dt,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function F1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let k1=0;function I1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function U1(n){const t=new D1,e=F1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);const s=new F,a=new Me,o=new Me;function r(c){let h=0,d=0,u=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,_=0,v=0,g=0,p=0,x=0,w=0,y=0,P=0,A=0,b=0;c.sort(I1);for(let S=0,M=c.length;S<M;S++){const L=c[S],U=L.color,k=L.intensity,N=L.distance,Y=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=U.r*k,d+=U.g*k,u+=U.b*k;else if(L.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(L.sh.coefficients[W],k);b++}else if(L.isDirectionalLight){const W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const J=L.shadow,X=e.get(L);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,i.directionalShadow[f]=X,i.directionalShadowMap[f]=Y,i.directionalShadowMatrix[f]=L.shadow.matrix,x++}i.directional[f]=W,f++}else if(L.isSpotLight){const W=t.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(U).multiplyScalar(k),W.distance=N,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,i.spot[v]=W;const J=L.shadow;if(L.map&&(i.spotLightMap[P]=L.map,P++,J.updateMatrices(L),L.castShadow&&A++),i.spotLightMatrix[v]=J.matrix,L.castShadow){const X=e.get(L);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,i.spotShadow[v]=X,i.spotShadowMap[v]=Y,y++}v++}else if(L.isRectAreaLight){const W=t.get(L);W.color.copy(U).multiplyScalar(k),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),i.rectArea[g]=W,g++}else if(L.isPointLight){const W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){const J=L.shadow,X=e.get(L);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,X.shadowCameraNear=J.camera.near,X.shadowCameraFar=J.camera.far,i.pointShadow[_]=X,i.pointShadowMap[_]=Y,i.pointShadowMatrix[_]=L.shadow.matrix,w++}i.point[_]=W,_++}else if(L.isHemisphereLight){const W=t.get(L);W.skyColor.copy(L.color).multiplyScalar(k),W.groundColor.copy(L.groundColor).multiplyScalar(k),i.hemi[p]=W,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pt.LTC_FLOAT_1,i.rectAreaLTC2=pt.LTC_FLOAT_2):(i.rectAreaLTC1=pt.LTC_HALF_1,i.rectAreaLTC2=pt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const E=i.hash;(E.directionalLength!==f||E.pointLength!==_||E.spotLength!==v||E.rectAreaLength!==g||E.hemiLength!==p||E.numDirectionalShadows!==x||E.numPointShadows!==w||E.numSpotShadows!==y||E.numSpotMaps!==P||E.numLightProbes!==b)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=g,i.point.length=_,i.hemi.length=p,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=y+P-A,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=b,E.directionalLength=f,E.pointLength=_,E.spotLength=v,E.rectAreaLength=g,E.hemiLength=p,E.numDirectionalShadows=x,E.numPointShadows=w,E.numSpotShadows=y,E.numSpotMaps=P,E.numLightProbes=b,i.version=k1++)}function l(c,h){let d=0,u=0,f=0,_=0,v=0;const g=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const w=c[p];if(w.isDirectionalLight){const y=i.directional[d];y.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(w.isSpotLight){const y=i.spot[f];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(w.isRectAreaLight){const y=i.rectArea[_];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(g),o.identity(),a.copy(w.matrixWorld),a.premultiply(g),o.extractRotation(a),y.halfWidth.set(w.width*.5,0,0),y.halfHeight.set(0,w.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),_++}else if(w.isPointLight){const y=i.point[u];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(g),u++}else if(w.isHemisphereLight){const y=i.hemi[v];y.direction.setFromMatrixPosition(w.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:r,setupView:l,state:i}}function rh(n){const t=new U1(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function a(h){e.push(h)}function o(h){i.push(h)}function r(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:r,setupLightsView:l,pushLight:a,pushShadow:o}}function N1(n){let t=new WeakMap;function e(s,a=0){const o=t.get(s);let r;return o===void 0?(r=new rh(n),t.set(s,[r])):a>=o.length?(r=new rh(n),o.push(r)):r=o[a],r}function i(){t=new WeakMap}return{get:e,dispose:i}}class O1 extends Hn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class z1 extends Hn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const B1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function G1(n,t,e){let i=new Hl;const s=new tt,a=new tt,o=new Wt,r=new O1({depthPacking:kd}),l=new z1,c={},h=e.maxTextureSize,d={[Bn]:ci,[ci]:Bn,[Be]:Be},u=new be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:B1,fragmentShader:V1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const _=new Le;_.setAttribute("position",new hi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new st(_,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bh;let p=this.type;this.render=function(A,b,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const S=n.getRenderTarget(),M=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),U=n.state;U.setBlending(xn),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const k=p!==un&&this.type===un,N=p===un&&this.type!==un;for(let Y=0,W=A.length;Y<W;Y++){const J=A[Y],X=J.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const nt=X.getFrameExtents();if(s.multiply(nt),a.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/nt.x),s.x=a.x*nt.x,X.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/nt.y),s.y=a.y*nt.y,X.mapSize.y=a.y)),X.map===null||k===!0||N===!0){const Lt=this.type!==un?{minFilter:bi,magFilter:bi}:{};X.map!==null&&X.map.dispose(),X.map=new Xi(s.x,s.y,Lt),X.map.texture.name=J.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();const ut=X.getViewportCount();for(let Lt=0;Lt<ut;Lt++){const Yt=X.getViewport(Lt);o.set(a.x*Yt.x,a.y*Yt.y,a.x*Yt.z,a.y*Yt.w),U.viewport(o),X.updateMatrices(J,Lt),i=X.getFrustum(),y(b,E,X.camera,J,this.type)}X.isPointLightShadow!==!0&&this.type===un&&x(X,E),X.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(S,M,L)};function x(A,b){const E=t.update(v);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Xi(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(b,null,E,u,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(b,null,E,f,v,null)}function w(A,b,E,S){let M=null;const L=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)M=L;else if(M=E.isPointLight===!0?l:r,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const U=M.uuid,k=b.uuid;let N=c[U];N===void 0&&(N={},c[U]=N);let Y=N[k];Y===void 0&&(Y=M.clone(),N[k]=Y,b.addEventListener("dispose",P)),M=Y}if(M.visible=b.visible,M.wireframe=b.wireframe,S===un?M.side=b.shadowSide!==null?b.shadowSide:b.side:M.side=b.shadowSide!==null?b.shadowSide:d[b.side],M.alphaMap=b.alphaMap,M.alphaTest=b.alphaTest,M.map=b.map,M.clipShadows=b.clipShadows,M.clippingPlanes=b.clippingPlanes,M.clipIntersection=b.clipIntersection,M.displacementMap=b.displacementMap,M.displacementScale=b.displacementScale,M.displacementBias=b.displacementBias,M.wireframeLinewidth=b.wireframeLinewidth,M.linewidth=b.linewidth,E.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const U=n.properties.get(M);U.light=E}return M}function y(A,b,E,S,M){if(A.visible===!1)return;if(A.layers.test(b.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===un)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);const k=t.update(A),N=A.material;if(Array.isArray(N)){const Y=k.groups;for(let W=0,J=Y.length;W<J;W++){const X=Y[W],nt=N[X.materialIndex];if(nt&&nt.visible){const ut=w(A,nt,S,M);A.onBeforeShadow(n,A,b,E,k,ut,X),n.renderBufferDirect(E,null,k,ut,A,X),A.onAfterShadow(n,A,b,E,k,ut,X)}}}else if(N.visible){const Y=w(A,N,S,M);A.onBeforeShadow(n,A,b,E,k,Y,null),n.renderBufferDirect(E,null,k,Y,A,null),A.onAfterShadow(n,A,b,E,k,Y,null)}}const U=A.children;for(let k=0,N=U.length;k<N;k++)y(U[k],b,E,S,M)}function P(A){A.target.removeEventListener("dispose",P);for(const E in c){const S=c[E],M=A.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const H1={[qo]:$o,[jo]:Ko,[Zo]:Qo,[qs]:Jo,[$o]:qo,[Ko]:jo,[Qo]:Zo,[Jo]:qs};function W1(n,t){function e(){let z=!1;const mt=new Wt;let Z=null;const it=new Wt(0,0,0,0);return{setMask:function(yt){Z!==yt&&!z&&(n.colorMask(yt,yt,yt,yt),Z=yt)},setLocked:function(yt){z=yt},setClear:function(yt,_t,Xt,Fe,Ke){Ke===!0&&(yt*=Fe,_t*=Fe,Xt*=Fe),mt.set(yt,_t,Xt,Fe),it.equals(mt)===!1&&(n.clearColor(yt,_t,Xt,Fe),it.copy(mt))},reset:function(){z=!1,Z=null,it.set(-1,0,0,0)}}}function i(){let z=!1,mt=!1,Z=null,it=null,yt=null;return{setReversed:function(_t){if(mt!==_t){const Xt=t.get("EXT_clip_control");mt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);const Fe=yt;yt=null,this.setClear(Fe)}mt=_t},getReversed:function(){return mt},setTest:function(_t){_t?ct(n.DEPTH_TEST):bt(n.DEPTH_TEST)},setMask:function(_t){Z!==_t&&!z&&(n.depthMask(_t),Z=_t)},setFunc:function(_t){if(mt&&(_t=H1[_t]),it!==_t){switch(_t){case qo:n.depthFunc(n.NEVER);break;case $o:n.depthFunc(n.ALWAYS);break;case jo:n.depthFunc(n.LESS);break;case qs:n.depthFunc(n.LEQUAL);break;case Zo:n.depthFunc(n.EQUAL);break;case Jo:n.depthFunc(n.GEQUAL);break;case Ko:n.depthFunc(n.GREATER);break;case Qo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}it=_t}},setLocked:function(_t){z=_t},setClear:function(_t){yt!==_t&&(mt&&(_t=1-_t),n.clearDepth(_t),yt=_t)},reset:function(){z=!1,Z=null,it=null,yt=null,mt=!1}}}function s(){let z=!1,mt=null,Z=null,it=null,yt=null,_t=null,Xt=null,Fe=null,Ke=null;return{setTest:function(ve){z||(ve?ct(n.STENCIL_TEST):bt(n.STENCIL_TEST))},setMask:function(ve){mt!==ve&&!z&&(n.stencilMask(ve),mt=ve)},setFunc:function(ve,Ii,nn){(Z!==ve||it!==Ii||yt!==nn)&&(n.stencilFunc(ve,Ii,nn),Z=ve,it=Ii,yt=nn)},setOp:function(ve,Ii,nn){(_t!==ve||Xt!==Ii||Fe!==nn)&&(n.stencilOp(ve,Ii,nn),_t=ve,Xt=Ii,Fe=nn)},setLocked:function(ve){z=ve},setClear:function(ve){Ke!==ve&&(n.clearStencil(ve),Ke=ve)},reset:function(){z=!1,mt=null,Z=null,it=null,yt=null,_t=null,Xt=null,Fe=null,Ke=null}}}const a=new e,o=new i,r=new s,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],_=null,v=!1,g=null,p=null,x=null,w=null,y=null,P=null,A=null,b=new dt(0,0,0),E=0,S=!1,M=null,L=null,U=null,k=null,N=null;const Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,J=0;const X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(X)[1]),W=J>=1):X.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),W=J>=2);let nt=null,ut={};const Lt=n.getParameter(n.SCISSOR_BOX),Yt=n.getParameter(n.VIEWPORT),se=new Wt().fromArray(Lt),K=new Wt().fromArray(Yt);function rt(z,mt,Z,it){const yt=new Uint8Array(4),_t=n.createTexture();n.bindTexture(z,_t),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xt=0;Xt<Z;Xt++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(mt,0,n.RGBA,1,1,it,0,n.RGBA,n.UNSIGNED_BYTE,yt):n.texImage2D(mt+Xt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,yt);return _t}const Et={};Et[n.TEXTURE_2D]=rt(n.TEXTURE_2D,n.TEXTURE_2D,1),Et[n.TEXTURE_CUBE_MAP]=rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[n.TEXTURE_2D_ARRAY]=rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Et[n.TEXTURE_3D]=rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),r.setClear(0),ct(n.DEPTH_TEST),o.setFunc(qs),re(!1),oe(uc),ct(n.CULL_FACE),G(xn);function ct(z){h[z]!==!0&&(n.enable(z),h[z]=!0)}function bt(z){h[z]!==!1&&(n.disable(z),h[z]=!1)}function Dt(z,mt){return d[z]!==mt?(n.bindFramebuffer(z,mt),d[z]=mt,z===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=mt),z===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=mt),!0):!1}function It(z,mt){let Z=f,it=!1;if(z){Z=u.get(mt),Z===void 0&&(Z=[],u.set(mt,Z));const yt=z.textures;if(Z.length!==yt.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let _t=0,Xt=yt.length;_t<Xt;_t++)Z[_t]=n.COLOR_ATTACHMENT0+_t;Z.length=yt.length,it=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,it=!0);it&&n.drawBuffers(Z)}function ae(z){return _!==z?(n.useProgram(z),_=z,!0):!1}const Zt={[ns]:n.FUNC_ADD,[ld]:n.FUNC_SUBTRACT,[cd]:n.FUNC_REVERSE_SUBTRACT};Zt[hd]=n.MIN,Zt[dd]=n.MAX;const Re={[ud]:n.ZERO,[Gh]:n.ONE,[fd]:n.SRC_COLOR,[Xo]:n.SRC_ALPHA,[xd]:n.SRC_ALPHA_SATURATE,[vd]:n.DST_COLOR,[md]:n.DST_ALPHA,[pd]:n.ONE_MINUS_SRC_COLOR,[Pr]:n.ONE_MINUS_SRC_ALPHA,[_d]:n.ONE_MINUS_DST_COLOR,[gd]:n.ONE_MINUS_DST_ALPHA,[yd]:n.CONSTANT_COLOR,[Md]:n.ONE_MINUS_CONSTANT_COLOR,[bd]:n.CONSTANT_ALPHA,[Sd]:n.ONE_MINUS_CONSTANT_ALPHA};function G(z,mt,Z,it,yt,_t,Xt,Fe,Ke,ve){if(z===xn){v===!0&&(bt(n.BLEND),v=!1);return}if(v===!1&&(ct(n.BLEND),v=!0),z!==Vh){if(z!==g||ve!==S){if((p!==ns||y!==ns)&&(n.blendEquation(n.FUNC_ADD),p=ns,y=ns),ve)switch(z){case si:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ie:n.blendFunc(n.ONE,n.ONE);break;case fc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case si:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ie:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case fc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}x=null,w=null,P=null,A=null,b.set(0,0,0),E=0,g=z,S=ve}return}yt=yt||mt,_t=_t||Z,Xt=Xt||it,(mt!==p||yt!==y)&&(n.blendEquationSeparate(Zt[mt],Zt[yt]),p=mt,y=yt),(Z!==x||it!==w||_t!==P||Xt!==A)&&(n.blendFuncSeparate(Re[Z],Re[it],Re[_t],Re[Xt]),x=Z,w=it,P=_t,A=Xt),(Fe.equals(b)===!1||Ke!==E)&&(n.blendColor(Fe.r,Fe.g,Fe.b,Ke),b.copy(Fe),E=Ke),g=z,S=!1}function Ai(z,mt){z.side===Be?bt(n.CULL_FACE):ct(n.CULL_FACE);let Z=z.side===ci;mt&&(Z=!Z),re(Z),z.blending===si&&z.transparent===!1?G(xn):G(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),a.setMask(z.colorWrite);const it=z.stencilWrite;r.setTest(it),it&&(r.setMask(z.stencilWriteMask),r.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),r.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Te(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ct(n.SAMPLE_ALPHA_TO_COVERAGE):bt(n.SAMPLE_ALPHA_TO_COVERAGE)}function re(z){M!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),M=z)}function oe(z){z!==ad?(ct(n.CULL_FACE),z!==L&&(z===uc?n.cullFace(n.BACK):z===rd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):bt(n.CULL_FACE),L=z}function Nt(z){z!==U&&(W&&n.lineWidth(z),U=z)}function Te(z,mt,Z){z?(ct(n.POLYGON_OFFSET_FILL),(k!==mt||N!==Z)&&(n.polygonOffset(mt,Z),k=mt,N=Z)):bt(n.POLYGON_OFFSET_FILL)}function Ut(z){z?ct(n.SCISSOR_TEST):bt(n.SCISSOR_TEST)}function D(z){z===void 0&&(z=n.TEXTURE0+Y-1),nt!==z&&(n.activeTexture(z),nt=z)}function T(z,mt,Z){Z===void 0&&(nt===null?Z=n.TEXTURE0+Y-1:Z=nt);let it=ut[Z];it===void 0&&(it={type:void 0,texture:void 0},ut[Z]=it),(it.type!==z||it.texture!==mt)&&(nt!==Z&&(n.activeTexture(Z),nt=Z),n.bindTexture(z,mt||Et[z]),it.type=z,it.texture=mt)}function q(){const z=ut[nt];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function et(){try{n.compressedTexImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function at(){try{n.compressedTexImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Q(){try{n.texSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ft(){try{n.texSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function gt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Mt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ce(){try{n.texStorage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ot(){try{n.texStorage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function St(){try{n.texImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ot(){try{n.texImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Vt(z){se.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),se.copy(z))}function wt(z){K.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),K.copy(z))}function le(z,mt){let Z=c.get(mt);Z===void 0&&(Z=new WeakMap,c.set(mt,Z));let it=Z.get(z);it===void 0&&(it=n.getUniformBlockIndex(mt,z.name),Z.set(z,it))}function Jt(z,mt){const it=c.get(mt).get(z);l.get(mt)!==it&&(n.uniformBlockBinding(mt,it,z.__bindingPointIndex),l.set(mt,it))}function we(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},nt=null,ut={},d={},u=new WeakMap,f=[],_=null,v=!1,g=null,p=null,x=null,w=null,y=null,P=null,A=null,b=new dt(0,0,0),E=0,S=!1,M=null,L=null,U=null,k=null,N=null,se.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),a.reset(),o.reset(),r.reset()}return{buffers:{color:a,depth:o,stencil:r},enable:ct,disable:bt,bindFramebuffer:Dt,drawBuffers:It,useProgram:ae,setBlending:G,setMaterial:Ai,setFlipSided:re,setCullFace:oe,setLineWidth:Nt,setPolygonOffset:Te,setScissorTest:Ut,activeTexture:D,bindTexture:T,unbindTexture:q,compressedTexImage2D:et,compressedTexImage3D:at,texImage2D:St,texImage3D:Ot,updateUBOMapping:le,uniformBlockBinding:Jt,texStorage2D:ce,texStorage3D:ot,texSubImage2D:Q,texSubImage3D:Ft,compressedTexSubImage2D:gt,compressedTexSubImage3D:Mt,scissor:Vt,viewport:wt,reset:we}}function oh(n,t,e,i){const s=Y1(i);switch(e){case jh:return n*t;case Jh:return n*t;case Kh:return n*t*2;case Qh:return n*t/s.components*s.byteLength;case Ol:return n*t/s.components*s.byteLength;case t0:return n*t*2/s.components*s.byteLength;case zl:return n*t*2/s.components*s.byteLength;case Zh:return n*t*3/s.components*s.byteLength;case yi:return n*t*4/s.components*s.byteLength;case Bl:return n*t*4/s.components*s.byteLength;case _r:case xr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case yr:case Mr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case sl:case rl:return Math.max(n,16)*Math.max(t,8)/4;case nl:case al:return Math.max(n,8)*Math.max(t,8)/2;case ol:case ll:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case cl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case dl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ul:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case fl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case pl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ml:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case gl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case vl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case _l:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case xl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case yl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case bl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case br:case wl:case El:return Math.ceil(n/4)*Math.ceil(t/4)*16;case e0:case Al:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Tl:case Cl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Y1(n){switch(n){case Sn:case Xh:return{byteLength:1,components:1};case Ma:case qh:case yn:return{byteLength:2,components:1};case Ul:case Nl:return{byteLength:2,components:4};case cs:case Il:case vn:return{byteLength:4,components:1};case $h:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function X1(n,t,e,i,s,a,o){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(D,T){return f?new OffscreenCanvas(D,T):ba("canvas")}function v(D,T,q){let et=1;const at=Ut(D);if((at.width>q||at.height>q)&&(et=q/Math.max(at.width,at.height)),et<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const Q=Math.floor(et*at.width),Ft=Math.floor(et*at.height);d===void 0&&(d=_(Q,Ft));const gt=T?_(Q,Ft):d;return gt.width=Q,gt.height=Ft,gt.getContext("2d").drawImage(D,0,0,Q,Ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+Q+"x"+Ft+")."),gt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),D;return D}function g(D){return D.generateMipmaps}function p(D){n.generateMipmap(D)}function x(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(D,T,q,et,at=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Q=T;if(T===n.RED&&(q===n.FLOAT&&(Q=n.R32F),q===n.HALF_FLOAT&&(Q=n.R16F),q===n.UNSIGNED_BYTE&&(Q=n.R8)),T===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(Q=n.R8UI),q===n.UNSIGNED_SHORT&&(Q=n.R16UI),q===n.UNSIGNED_INT&&(Q=n.R32UI),q===n.BYTE&&(Q=n.R8I),q===n.SHORT&&(Q=n.R16I),q===n.INT&&(Q=n.R32I)),T===n.RG&&(q===n.FLOAT&&(Q=n.RG32F),q===n.HALF_FLOAT&&(Q=n.RG16F),q===n.UNSIGNED_BYTE&&(Q=n.RG8)),T===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(Q=n.RG8UI),q===n.UNSIGNED_SHORT&&(Q=n.RG16UI),q===n.UNSIGNED_INT&&(Q=n.RG32UI),q===n.BYTE&&(Q=n.RG8I),q===n.SHORT&&(Q=n.RG16I),q===n.INT&&(Q=n.RG32I)),T===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),q===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),q===n.UNSIGNED_INT&&(Q=n.RGB32UI),q===n.BYTE&&(Q=n.RGB8I),q===n.SHORT&&(Q=n.RGB16I),q===n.INT&&(Q=n.RGB32I)),T===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),q===n.UNSIGNED_INT&&(Q=n.RGBA32UI),q===n.BYTE&&(Q=n.RGBA8I),q===n.SHORT&&(Q=n.RGBA16I),q===n.INT&&(Q=n.RGBA32I)),T===n.RGB&&q===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),T===n.RGBA){const Ft=at?Gr:he.getTransfer(et);q===n.FLOAT&&(Q=n.RGBA32F),q===n.HALF_FLOAT&&(Q=n.RGBA16F),q===n.UNSIGNED_BYTE&&(Q=Ft===_e?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function y(D,T){let q;return D?T===null||T===cs||T===Zs?q=n.DEPTH24_STENCIL8:T===vn?q=n.DEPTH32F_STENCIL8:T===Ma&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===cs||T===Zs?q=n.DEPTH_COMPONENT24:T===vn?q=n.DEPTH_COMPONENT32F:T===Ma&&(q=n.DEPTH_COMPONENT16),q}function P(D,T){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==bi&&D.minFilter!==Fi?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function A(D){const T=D.target;T.removeEventListener("dispose",A),E(T),T.isVideoTexture&&h.delete(T)}function b(D){const T=D.target;T.removeEventListener("dispose",b),M(T)}function E(D){const T=i.get(D);if(T.__webglInit===void 0)return;const q=D.source,et=u.get(q);if(et){const at=et[T.__cacheKey];at.usedTimes--,at.usedTimes===0&&S(D),Object.keys(et).length===0&&u.delete(q)}i.remove(D)}function S(D){const T=i.get(D);n.deleteTexture(T.__webglTexture);const q=D.source,et=u.get(q);delete et[T.__cacheKey],o.memory.textures--}function M(D){const T=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(T.__webglFramebuffer[et]))for(let at=0;at<T.__webglFramebuffer[et].length;at++)n.deleteFramebuffer(T.__webglFramebuffer[et][at]);else n.deleteFramebuffer(T.__webglFramebuffer[et]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[et])}else{if(Array.isArray(T.__webglFramebuffer))for(let et=0;et<T.__webglFramebuffer.length;et++)n.deleteFramebuffer(T.__webglFramebuffer[et]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let et=0;et<T.__webglColorRenderbuffer.length;et++)T.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[et]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const q=D.textures;for(let et=0,at=q.length;et<at;et++){const Q=i.get(q[et]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),o.memory.textures--),i.remove(q[et])}i.remove(D)}let L=0;function U(){L=0}function k(){const D=L;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),L+=1,D}function N(D){const T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function Y(D,T){const q=i.get(D);if(D.isVideoTexture&&Nt(D),D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){const et=D.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(q,D,T);return}}e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+T)}function W(D,T){const q=i.get(D);if(D.version>0&&q.__version!==D.version){K(q,D,T);return}e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+T)}function J(D,T){const q=i.get(D);if(D.version>0&&q.__version!==D.version){K(q,D,T);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+T)}function X(D,T){const q=i.get(D);if(D.version>0&&q.__version!==D.version){rt(q,D,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+T)}const nt={[Si]:n.REPEAT,[mn]:n.CLAMP_TO_EDGE,[il]:n.MIRRORED_REPEAT},ut={[bi]:n.NEAREST,[Dd]:n.NEAREST_MIPMAP_NEAREST,[Ia]:n.NEAREST_MIPMAP_LINEAR,[Fi]:n.LINEAR,[Jr]:n.LINEAR_MIPMAP_NEAREST,[gn]:n.LINEAR_MIPMAP_LINEAR},Lt={[Ud]:n.NEVER,[Gd]:n.ALWAYS,[Nd]:n.LESS,[i0]:n.LEQUAL,[Od]:n.EQUAL,[Vd]:n.GEQUAL,[zd]:n.GREATER,[Bd]:n.NOTEQUAL};function Yt(D,T){if(T.type===vn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Fi||T.magFilter===Jr||T.magFilter===Ia||T.magFilter===gn||T.minFilter===Fi||T.minFilter===Jr||T.minFilter===Ia||T.minFilter===gn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,nt[T.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,nt[T.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,nt[T.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,ut[T.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,ut[T.minFilter]),T.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,Lt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===bi||T.minFilter!==Ia&&T.minFilter!==gn||T.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function se(D,T){let q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",A));const et=T.source;let at=u.get(et);at===void 0&&(at={},u.set(et,at));const Q=N(T);if(Q!==D.__cacheKey){at[Q]===void 0&&(at[Q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),at[Q].usedTimes++;const Ft=at[D.__cacheKey];Ft!==void 0&&(at[D.__cacheKey].usedTimes--,Ft.usedTimes===0&&S(T)),D.__cacheKey=Q,D.__webglTexture=at[Q].texture}return q}function K(D,T,q){let et=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(et=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(et=n.TEXTURE_3D);const at=se(D,T),Q=T.source;e.bindTexture(et,D.__webglTexture,n.TEXTURE0+q);const Ft=i.get(Q);if(Q.version!==Ft.__version||at===!0){e.activeTexture(n.TEXTURE0+q);const gt=he.getPrimaries(he.workingColorSpace),Mt=T.colorSpace===Un?null:he.getPrimaries(T.colorSpace),ce=T.colorSpace===Un||gt===Mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let ot=v(T.image,!1,s.maxTextureSize);ot=Te(T,ot);const St=a.convert(T.format,T.colorSpace),Ot=a.convert(T.type);let Vt=w(T.internalFormat,St,Ot,T.colorSpace,T.isVideoTexture);Yt(et,T);let wt;const le=T.mipmaps,Jt=T.isVideoTexture!==!0,we=Ft.__version===void 0||at===!0,z=Q.dataReady,mt=P(T,ot);if(T.isDepthTexture)Vt=y(T.format===Js,T.type),we&&(Jt?e.texStorage2D(n.TEXTURE_2D,1,Vt,ot.width,ot.height):e.texImage2D(n.TEXTURE_2D,0,Vt,ot.width,ot.height,0,St,Ot,null));else if(T.isDataTexture)if(le.length>0){Jt&&we&&e.texStorage2D(n.TEXTURE_2D,mt,Vt,le[0].width,le[0].height);for(let Z=0,it=le.length;Z<it;Z++)wt=le[Z],Jt?z&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,wt.width,wt.height,St,Ot,wt.data):e.texImage2D(n.TEXTURE_2D,Z,Vt,wt.width,wt.height,0,St,Ot,wt.data);T.generateMipmaps=!1}else Jt?(we&&e.texStorage2D(n.TEXTURE_2D,mt,Vt,ot.width,ot.height),z&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ot.width,ot.height,St,Ot,ot.data)):e.texImage2D(n.TEXTURE_2D,0,Vt,ot.width,ot.height,0,St,Ot,ot.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Jt&&we&&e.texStorage3D(n.TEXTURE_2D_ARRAY,mt,Vt,le[0].width,le[0].height,ot.depth);for(let Z=0,it=le.length;Z<it;Z++)if(wt=le[Z],T.format!==yi)if(St!==null)if(Jt){if(z)if(T.layerUpdates.size>0){const yt=oh(wt.width,wt.height,T.format,T.type);for(const _t of T.layerUpdates){const Xt=wt.data.subarray(_t*yt/wt.data.BYTES_PER_ELEMENT,(_t+1)*yt/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,_t,wt.width,wt.height,1,St,Xt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,wt.width,wt.height,ot.depth,St,wt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Z,Vt,wt.width,wt.height,ot.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Jt?z&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,wt.width,wt.height,ot.depth,St,Ot,wt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Z,Vt,wt.width,wt.height,ot.depth,0,St,Ot,wt.data)}else{Jt&&we&&e.texStorage2D(n.TEXTURE_2D,mt,Vt,le[0].width,le[0].height);for(let Z=0,it=le.length;Z<it;Z++)wt=le[Z],T.format!==yi?St!==null?Jt?z&&e.compressedTexSubImage2D(n.TEXTURE_2D,Z,0,0,wt.width,wt.height,St,wt.data):e.compressedTexImage2D(n.TEXTURE_2D,Z,Vt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Jt?z&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,wt.width,wt.height,St,Ot,wt.data):e.texImage2D(n.TEXTURE_2D,Z,Vt,wt.width,wt.height,0,St,Ot,wt.data)}else if(T.isDataArrayTexture)if(Jt){if(we&&e.texStorage3D(n.TEXTURE_2D_ARRAY,mt,Vt,ot.width,ot.height,ot.depth),z)if(T.layerUpdates.size>0){const Z=oh(ot.width,ot.height,T.format,T.type);for(const it of T.layerUpdates){const yt=ot.data.subarray(it*Z/ot.data.BYTES_PER_ELEMENT,(it+1)*Z/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,it,ot.width,ot.height,1,St,Ot,yt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,St,Ot,ot.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Vt,ot.width,ot.height,ot.depth,0,St,Ot,ot.data);else if(T.isData3DTexture)Jt?(we&&e.texStorage3D(n.TEXTURE_3D,mt,Vt,ot.width,ot.height,ot.depth),z&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,St,Ot,ot.data)):e.texImage3D(n.TEXTURE_3D,0,Vt,ot.width,ot.height,ot.depth,0,St,Ot,ot.data);else if(T.isFramebufferTexture){if(we)if(Jt)e.texStorage2D(n.TEXTURE_2D,mt,Vt,ot.width,ot.height);else{let Z=ot.width,it=ot.height;for(let yt=0;yt<mt;yt++)e.texImage2D(n.TEXTURE_2D,yt,Vt,Z,it,0,St,Ot,null),Z>>=1,it>>=1}}else if(le.length>0){if(Jt&&we){const Z=Ut(le[0]);e.texStorage2D(n.TEXTURE_2D,mt,Vt,Z.width,Z.height)}for(let Z=0,it=le.length;Z<it;Z++)wt=le[Z],Jt?z&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,St,Ot,wt):e.texImage2D(n.TEXTURE_2D,Z,Vt,St,Ot,wt);T.generateMipmaps=!1}else if(Jt){if(we){const Z=Ut(ot);e.texStorage2D(n.TEXTURE_2D,mt,Vt,Z.width,Z.height)}z&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,St,Ot,ot)}else e.texImage2D(n.TEXTURE_2D,0,Vt,St,Ot,ot);g(T)&&p(et),Ft.__version=Q.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function rt(D,T,q){if(T.image.length!==6)return;const et=se(D,T),at=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+q);const Q=i.get(at);if(at.version!==Q.__version||et===!0){e.activeTexture(n.TEXTURE0+q);const Ft=he.getPrimaries(he.workingColorSpace),gt=T.colorSpace===Un?null:he.getPrimaries(T.colorSpace),Mt=T.colorSpace===Un||Ft===gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const ce=T.isCompressedTexture||T.image[0].isCompressedTexture,ot=T.image[0]&&T.image[0].isDataTexture,St=[];for(let it=0;it<6;it++)!ce&&!ot?St[it]=v(T.image[it],!0,s.maxCubemapSize):St[it]=ot?T.image[it].image:T.image[it],St[it]=Te(T,St[it]);const Ot=St[0],Vt=a.convert(T.format,T.colorSpace),wt=a.convert(T.type),le=w(T.internalFormat,Vt,wt,T.colorSpace),Jt=T.isVideoTexture!==!0,we=Q.__version===void 0||et===!0,z=at.dataReady;let mt=P(T,Ot);Yt(n.TEXTURE_CUBE_MAP,T);let Z;if(ce){Jt&&we&&e.texStorage2D(n.TEXTURE_CUBE_MAP,mt,le,Ot.width,Ot.height);for(let it=0;it<6;it++){Z=St[it].mipmaps;for(let yt=0;yt<Z.length;yt++){const _t=Z[yt];T.format!==yi?Vt!==null?Jt?z&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,yt,0,0,_t.width,_t.height,Vt,_t.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,yt,le,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,yt,0,0,_t.width,_t.height,Vt,wt,_t.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,yt,le,_t.width,_t.height,0,Vt,wt,_t.data)}}}else{if(Z=T.mipmaps,Jt&&we){Z.length>0&&mt++;const it=Ut(St[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,mt,le,it.width,it.height)}for(let it=0;it<6;it++)if(ot){Jt?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,St[it].width,St[it].height,Vt,wt,St[it].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,le,St[it].width,St[it].height,0,Vt,wt,St[it].data);for(let yt=0;yt<Z.length;yt++){const Xt=Z[yt].image[it].image;Jt?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,yt+1,0,0,Xt.width,Xt.height,Vt,wt,Xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,yt+1,le,Xt.width,Xt.height,0,Vt,wt,Xt.data)}}else{Jt?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Vt,wt,St[it]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,le,Vt,wt,St[it]);for(let yt=0;yt<Z.length;yt++){const _t=Z[yt];Jt?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,yt+1,0,0,Vt,wt,_t.image[it]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,yt+1,le,Vt,wt,_t.image[it])}}}g(T)&&p(n.TEXTURE_CUBE_MAP),Q.__version=at.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function Et(D,T,q,et,at,Q){const Ft=a.convert(q.format,q.colorSpace),gt=a.convert(q.type),Mt=w(q.internalFormat,Ft,gt,q.colorSpace),ce=i.get(T),ot=i.get(q);if(ot.__renderTarget=T,!ce.__hasExternalTextures){const St=Math.max(1,T.width>>Q),Ot=Math.max(1,T.height>>Q);at===n.TEXTURE_3D||at===n.TEXTURE_2D_ARRAY?e.texImage3D(at,Q,Mt,St,Ot,T.depth,0,Ft,gt,null):e.texImage2D(at,Q,Mt,St,Ot,0,Ft,gt,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),oe(T)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,at,ot.__webglTexture,0,re(T)):(at===n.TEXTURE_2D||at>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,et,at,ot.__webglTexture,Q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(D,T,q){if(n.bindRenderbuffer(n.RENDERBUFFER,D),T.depthBuffer){const et=T.depthTexture,at=et&&et.isDepthTexture?et.type:null,Q=y(T.stencilBuffer,at),Ft=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=re(T);oe(T)?r.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt,Q,T.width,T.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt,Q,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Q,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ft,n.RENDERBUFFER,D)}else{const et=T.textures;for(let at=0;at<et.length;at++){const Q=et[at],Ft=a.convert(Q.format,Q.colorSpace),gt=a.convert(Q.type),Mt=w(Q.internalFormat,Ft,gt,Q.colorSpace),ce=re(T);q&&oe(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,Mt,T.width,T.height):oe(T)?r.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce,Mt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Mt,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function bt(D,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const et=i.get(T.depthTexture);et.__renderTarget=T,(!et.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),Y(T.depthTexture,0);const at=et.__webglTexture,Q=re(T);if(T.depthTexture.format===zs)oe(T)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0);else if(T.depthTexture.format===Js)oe(T)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function Dt(D){const T=i.get(D),q=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){const et=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),et){const at=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,et.removeEventListener("dispose",at)};et.addEventListener("dispose",at),T.__depthDisposeCallback=at}T.__boundDepthTexture=et}if(D.depthTexture&&!T.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");bt(T.__webglFramebuffer,D)}else if(q){T.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[et]),T.__webglDepthbuffer[et]===void 0)T.__webglDepthbuffer[et]=n.createRenderbuffer(),ct(T.__webglDepthbuffer[et],D,!1);else{const at=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=T.__webglDepthbuffer[et];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ct(T.__webglDepthbuffer,D,!1);else{const et=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,at=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,at),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,at)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function It(D,T,q){const et=i.get(D);T!==void 0&&Et(et.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&Dt(D)}function ae(D){const T=D.texture,q=i.get(D),et=i.get(T);D.addEventListener("dispose",b);const at=D.textures,Q=D.isWebGLCubeRenderTarget===!0,Ft=at.length>1;if(Ft||(et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture()),et.__version=T.version,o.memory.textures++),Q){q.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer[gt]=[];for(let Mt=0;Mt<T.mipmaps.length;Mt++)q.__webglFramebuffer[gt][Mt]=n.createFramebuffer()}else q.__webglFramebuffer[gt]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer=[];for(let gt=0;gt<T.mipmaps.length;gt++)q.__webglFramebuffer[gt]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Ft)for(let gt=0,Mt=at.length;gt<Mt;gt++){const ce=i.get(at[gt]);ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&oe(D)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let gt=0;gt<at.length;gt++){const Mt=at[gt];q.__webglColorRenderbuffer[gt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[gt]);const ce=a.convert(Mt.format,Mt.colorSpace),ot=a.convert(Mt.type),St=w(Mt.internalFormat,ce,ot,Mt.colorSpace,D.isXRRenderTarget===!0),Ot=re(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ot,St,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,q.__webglColorRenderbuffer[gt])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),ct(q.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture),Yt(n.TEXTURE_CUBE_MAP,T);for(let gt=0;gt<6;gt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Mt=0;Mt<T.mipmaps.length;Mt++)Et(q.__webglFramebuffer[gt][Mt],D,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Mt);else Et(q.__webglFramebuffer[gt],D,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);g(T)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ft){for(let gt=0,Mt=at.length;gt<Mt;gt++){const ce=at[gt],ot=i.get(ce);e.bindTexture(n.TEXTURE_2D,ot.__webglTexture),Yt(n.TEXTURE_2D,ce),Et(q.__webglFramebuffer,D,ce,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,0),g(ce)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let gt=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(gt=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(gt,et.__webglTexture),Yt(gt,T),T.mipmaps&&T.mipmaps.length>0)for(let Mt=0;Mt<T.mipmaps.length;Mt++)Et(q.__webglFramebuffer[Mt],D,T,n.COLOR_ATTACHMENT0,gt,Mt);else Et(q.__webglFramebuffer,D,T,n.COLOR_ATTACHMENT0,gt,0);g(T)&&p(gt),e.unbindTexture()}D.depthBuffer&&Dt(D)}function Zt(D){const T=D.textures;for(let q=0,et=T.length;q<et;q++){const at=T[q];if(g(at)){const Q=x(D),Ft=i.get(at).__webglTexture;e.bindTexture(Q,Ft),p(Q),e.unbindTexture()}}}const Re=[],G=[];function Ai(D){if(D.samples>0){if(oe(D)===!1){const T=D.textures,q=D.width,et=D.height;let at=n.COLOR_BUFFER_BIT;const Q=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ft=i.get(D),gt=T.length>1;if(gt)for(let Mt=0;Mt<T.length;Mt++)e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Mt=0;Mt<T.length;Mt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(at|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(at|=n.STENCIL_BUFFER_BIT)),gt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ft.__webglColorRenderbuffer[Mt]);const ce=i.get(T[Mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ce,0)}n.blitFramebuffer(0,0,q,et,0,0,q,et,at,n.NEAREST),l===!0&&(Re.length=0,G.length=0,Re.push(n.COLOR_ATTACHMENT0+Mt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Re.push(Q),G.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,G)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Re))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),gt)for(let Mt=0;Mt<T.length;Mt++){e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,Ft.__webglColorRenderbuffer[Mt]);const ce=i.get(T[Mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,ce,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const T=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function re(D){return Math.min(s.maxSamples,D.samples)}function oe(D){const T=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Nt(D){const T=o.render.frame;h.get(D)!==T&&(h.set(D,T),D.update())}function Te(D,T){const q=D.colorSpace,et=D.format,at=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||q!==ta&&q!==Un&&(he.getTransfer(q)===_e?(et!==yi||at!==Sn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),T}function Ut(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=U,this.setTexture2D=Y,this.setTexture2DArray=W,this.setTexture3D=J,this.setTextureCube=X,this.rebindTextures=It,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=Zt,this.updateMultisampleRenderTarget=Ai,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=oe}function q1(n,t){function e(i,s=Un){let a;const o=he.getTransfer(s);if(i===Sn)return n.UNSIGNED_BYTE;if(i===Ul)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Nl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$h)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Xh)return n.BYTE;if(i===qh)return n.SHORT;if(i===Ma)return n.UNSIGNED_SHORT;if(i===Il)return n.INT;if(i===cs)return n.UNSIGNED_INT;if(i===vn)return n.FLOAT;if(i===yn)return n.HALF_FLOAT;if(i===jh)return n.ALPHA;if(i===Zh)return n.RGB;if(i===yi)return n.RGBA;if(i===Jh)return n.LUMINANCE;if(i===Kh)return n.LUMINANCE_ALPHA;if(i===zs)return n.DEPTH_COMPONENT;if(i===Js)return n.DEPTH_STENCIL;if(i===Qh)return n.RED;if(i===Ol)return n.RED_INTEGER;if(i===t0)return n.RG;if(i===zl)return n.RG_INTEGER;if(i===Bl)return n.RGBA_INTEGER;if(i===_r||i===xr||i===yr||i===Mr)if(o===_e)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===_r)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===xr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===yr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Mr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===_r)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===xr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===yr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Mr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===nl||i===sl||i===al||i===rl)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===nl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===sl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===al)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===rl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ol||i===ll||i===cl)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===ol||i===ll)return o===_e?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===cl)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===hl||i===dl||i===ul||i===fl||i===pl||i===ml||i===gl||i===vl||i===_l||i===xl||i===yl||i===Ml||i===bl||i===Sl)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===hl)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dl)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ul)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fl)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===pl)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ml)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gl)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vl)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_l)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xl)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yl)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ml)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===bl)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sl)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===br||i===wl||i===El)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===br)return o===_e?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===El)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===e0||i===Al||i===Tl||i===Cl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===br)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Al)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Tl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Cl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class $1 extends xi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ht extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const j1={type:"move"};class Ao{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,a=null,o=null;const r=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,i),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,_=.005;c.inputState.pinching&&u>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(j1)))}return r!==null&&(r.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ht;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Z1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,J1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class K1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new Je,a=t.properties.get(s);a.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new be({vertexShader:Z1,fragmentShader:J1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new st(new zt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Q1 extends ds{constructor(t,e){super();const i=this;let s=null,a=1,o=null,r="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,_=null;const v=new K1,g=e.getContextAttributes();let p=null,x=null;const w=[],y=[],P=new tt;let A=null;const b=new xi;b.viewport=new Wt;const E=new xi;E.viewport=new Wt;const S=[b,E],M=new $1;let L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let rt=w[K];return rt===void 0&&(rt=new Ao,w[K]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(K){let rt=w[K];return rt===void 0&&(rt=new Ao,w[K]=rt),rt.getGripSpace()},this.getHand=function(K){let rt=w[K];return rt===void 0&&(rt=new Ao,w[K]=rt),rt.getHandSpace()};function k(K){const rt=y.indexOf(K.inputSource);if(rt===-1)return;const Et=w[rt];Et!==void 0&&(Et.update(K.inputSource,K.frame,c||o),Et.dispatchEvent({type:K.type,data:K.inputSource}))}function N(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",Y);for(let K=0;K<w.length;K++){const rt=y[K];rt!==null&&(y[K]=null,w[K].disconnect(rt))}L=null,U=null,v.reset(),t.setRenderTarget(p),f=null,u=null,d=null,s=null,x=null,se.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",N),s.addEventListener("inputsourceschange",Y),g.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){const rt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Xi(f.framebufferWidth,f.framebufferHeight,{format:yi,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let rt=null,Et=null,ct=null;g.depth&&(ct=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=g.stencil?Js:zs,Et=g.stencil?Zs:cs);const bt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:a};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(bt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new Xi(u.textureWidth,u.textureHeight,{format:yi,type:Sn,depthTexture:new p0(u.textureWidth,u.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(r),se.setContext(s),se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Y(K){for(let rt=0;rt<K.removed.length;rt++){const Et=K.removed[rt],ct=y.indexOf(Et);ct>=0&&(y[ct]=null,w[ct].disconnect(Et))}for(let rt=0;rt<K.added.length;rt++){const Et=K.added[rt];let ct=y.indexOf(Et);if(ct===-1){for(let Dt=0;Dt<w.length;Dt++)if(Dt>=y.length){y.push(Et),ct=Dt;break}else if(y[Dt]===null){y[Dt]=Et,ct=Dt;break}if(ct===-1)break}const bt=w[ct];bt&&bt.connect(Et)}}const W=new F,J=new F;function X(K,rt,Et){W.setFromMatrixPosition(rt.matrixWorld),J.setFromMatrixPosition(Et.matrixWorld);const ct=W.distanceTo(J),bt=rt.projectionMatrix.elements,Dt=Et.projectionMatrix.elements,It=bt[14]/(bt[10]-1),ae=bt[14]/(bt[10]+1),Zt=(bt[9]+1)/bt[5],Re=(bt[9]-1)/bt[5],G=(bt[8]-1)/bt[0],Ai=(Dt[8]+1)/Dt[0],re=It*G,oe=It*Ai,Nt=ct/(-G+Ai),Te=Nt*-G;if(rt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Te),K.translateZ(Nt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),bt[10]===-1)K.projectionMatrix.copy(rt.projectionMatrix),K.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const Ut=It+Nt,D=ae+Nt,T=re-Te,q=oe+(ct-Te),et=Zt*ae/D*Ut,at=Re*ae/D*Ut;K.projectionMatrix.makePerspective(T,q,et,at,Ut,D),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function nt(K,rt){rt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(rt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let rt=K.near,Et=K.far;v.texture!==null&&(v.depthNear>0&&(rt=v.depthNear),v.depthFar>0&&(Et=v.depthFar)),M.near=E.near=b.near=rt,M.far=E.far=b.far=Et,(L!==M.near||U!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,U=M.far),b.layers.mask=K.layers.mask|2,E.layers.mask=K.layers.mask|4,M.layers.mask=b.layers.mask|E.layers.mask;const ct=K.parent,bt=M.cameras;nt(M,ct);for(let Dt=0;Dt<bt.length;Dt++)nt(bt[Dt],ct);bt.length===2?X(M,b,E):M.projectionMatrix.copy(b.projectionMatrix),ut(K,M,ct)};function ut(K,rt,Et){Et===null?K.matrix.copy(rt.matrixWorld):(K.matrix.copy(Et.matrixWorld),K.matrix.invert(),K.matrix.multiply(rt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(rt.projectionMatrix),K.projectionMatrixInverse.copy(rt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Rl*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let Lt=null;function Yt(K,rt){if(h=rt.getViewerPose(c||o),_=rt,h!==null){const Et=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let ct=!1;Et.length!==M.cameras.length&&(M.cameras.length=0,ct=!0);for(let Dt=0;Dt<Et.length;Dt++){const It=Et[Dt];let ae=null;if(f!==null)ae=f.getViewport(It);else{const Re=d.getViewSubImage(u,It);ae=Re.viewport,Dt===0&&(t.setRenderTargetTextures(x,Re.colorTexture,u.ignoreDepthValues?void 0:Re.depthStencilTexture),t.setRenderTarget(x))}let Zt=S[Dt];Zt===void 0&&(Zt=new xi,Zt.layers.enable(Dt),Zt.viewport=new Wt,S[Dt]=Zt),Zt.matrix.fromArray(It.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(It.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(ae.x,ae.y,ae.width,ae.height),Dt===0&&(M.matrix.copy(Zt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ct===!0&&M.cameras.push(Zt)}const bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")){const Dt=d.getDepthInformation(Et[0]);Dt&&Dt.isValid&&Dt.texture&&v.init(t,Dt,s.renderState)}}for(let Et=0;Et<w.length;Et++){const ct=y[Et],bt=w[Et];ct!==null&&bt!==void 0&&bt.update(ct,rt,c||o)}Lt&&Lt(K,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),_=null}const se=new f0;se.setAnimationLoop(Yt),this.setAnimationLoop=function(K){Lt=K},this.dispose=function(){}}}const Qn=new Xe,tg=new Me;function eg(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,h0(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,x,w,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?a(g,p):p.isMeshToonMaterial?(a(g,p),d(g,p)):p.isMeshPhongMaterial?(a(g,p),h(g,p)):p.isMeshStandardMaterial?(a(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(a(g,p),_(g,p)):p.isMeshDepthMaterial?a(g,p):p.isMeshDistanceMaterial?(a(g,p),v(g,p)):p.isMeshNormalMaterial?a(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&r(g,p)):p.isPointsMaterial?l(g,p,x,w):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===ci&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===ci&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const x=t.get(p),w=x.envMap,y=x.envMapRotation;w&&(g.envMap.value=w,Qn.copy(y),Qn.x*=-1,Qn.y*=-1,Qn.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Qn.y*=-1,Qn.z*=-1),g.envMapRotation.value.setFromMatrix4(tg.makeRotationFromEuler(Qn)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function r(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,x,w){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=w*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ci&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const x=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ig(n,t,e,i){let s={},a={},o=[];const r=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,w){const y=w.program;i.uniformBlockBinding(x,y)}function c(x,w){let y=s[x.id];y===void 0&&(_(x),y=h(x),s[x.id]=y,x.addEventListener("dispose",g));const P=w.program;i.updateUBOMapping(x,P);const A=t.render.frame;a[x.id]!==A&&(u(x),a[x.id]=A)}function h(x){const w=d();x.__bindingPointIndex=w;const y=n.createBuffer(),P=x.__size,A=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,P,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,y),y}function d(){for(let x=0;x<r;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const w=s[x.id],y=x.uniforms,P=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let A=0,b=y.length;A<b;A++){const E=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,M=E.length;S<M;S++){const L=E[S];if(f(L,A,S,P)===!0){const U=L.__offset,k=Array.isArray(L.value)?L.value:[L.value];let N=0;for(let Y=0;Y<k.length;Y++){const W=k[Y],J=v(W);typeof W=="number"||typeof W=="boolean"?(L.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,U+N,L.__data)):W.isMatrix3?(L.__data[0]=W.elements[0],L.__data[1]=W.elements[1],L.__data[2]=W.elements[2],L.__data[3]=0,L.__data[4]=W.elements[3],L.__data[5]=W.elements[4],L.__data[6]=W.elements[5],L.__data[7]=0,L.__data[8]=W.elements[6],L.__data[9]=W.elements[7],L.__data[10]=W.elements[8],L.__data[11]=0):(W.toArray(L.__data,N),N+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(x,w,y,P){const A=x.value,b=w+"_"+y;if(P[b]===void 0)return typeof A=="number"||typeof A=="boolean"?P[b]=A:P[b]=A.clone(),!0;{const E=P[b];if(typeof A=="number"||typeof A=="boolean"){if(E!==A)return P[b]=A,!0}else if(E.equals(A)===!1)return E.copy(A),!0}return!1}function _(x){const w=x.uniforms;let y=0;const P=16;for(let b=0,E=w.length;b<E;b++){const S=Array.isArray(w[b])?w[b]:[w[b]];for(let M=0,L=S.length;M<L;M++){const U=S[M],k=Array.isArray(U.value)?U.value:[U.value];for(let N=0,Y=k.length;N<Y;N++){const W=k[N],J=v(W),X=y%P,nt=X%J.boundary,ut=X+nt;y+=nt,ut!==0&&P-ut<J.storage&&(y+=P-ut),U.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=J.storage}}}const A=y%P;return A>0&&(y+=P-A),x.__size=y,x.__cache={},this}function v(x){const w={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(w.boundary=4,w.storage=4):x.isVector2?(w.boundary=8,w.storage=8):x.isVector3||x.isColor?(w.boundary=16,w.storage=12):x.isVector4?(w.boundary=16,w.storage=16):x.isMatrix3?(w.boundary=48,w.storage=48):x.isMatrix4?(w.boundary=64,w.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),w}function g(x){const w=x.target;w.removeEventListener("dispose",g);const y=o.indexOf(w.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete a[w.id]}function p(){for(const x in s)n.deleteBuffer(s[x]);o=[],s={},a={}}return{bind:l,update:c,dispose:p}}class ng{constructor(t={}){const{canvas:e=Yd(),context:i=null,depth:s=!0,stencil:a=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const _=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const x=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=li,this.toneMapping=On,this.toneMappingExposure=1;const y=this;let P=!1,A=0,b=0,E=null,S=-1,M=null;const L=new Wt,U=new Wt;let k=null;const N=new dt(0);let Y=0,W=e.width,J=e.height,X=1,nt=null,ut=null;const Lt=new Wt(0,0,W,J),Yt=new Wt(0,0,W,J);let se=!1;const K=new Hl;let rt=!1,Et=!1;const ct=new Me,bt=new Me,Dt=new F,It=new Wt,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Zt=!1;function Re(){return E===null?X:1}let G=i;function Ai(C,B){return e.getContext(C,B)}try{const C={alpha:!0,depth:s,stencil:a,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${kl}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),G===null){const B="webgl2";if(G=Ai(B,C),G===null)throw Ai(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let re,oe,Nt,Te,Ut,D,T,q,et,at,Q,Ft,gt,Mt,ce,ot,St,Ot,Vt,wt,le,Jt,we,z;function mt(){re=new lm(G),re.init(),Jt=new q1(G,re),oe=new im(G,re,t,Jt),Nt=new W1(G,re),oe.reverseDepthBuffer&&u&&Nt.buffers.depth.setReversed(!0),Te=new dm(G),Ut=new P1,D=new X1(G,re,Nt,Ut,oe,Jt,Te),T=new sm(y),q=new om(y),et=new vu(G),we=new tm(G,et),at=new cm(G,et,Te,we),Q=new fm(G,at,et,Te),Vt=new um(G,oe,D),ot=new nm(Ut),Ft=new C1(y,T,q,re,oe,we,ot),gt=new eg(y,Ut),Mt=new L1,ce=new N1(re),Ot=new Qp(y,T,q,Nt,Q,f,l),St=new G1(y,Q,oe),z=new ig(G,Te,oe,Nt),wt=new em(G,re,Te),le=new hm(G,re,Te),Te.programs=Ft.programs,y.capabilities=oe,y.extensions=re,y.properties=Ut,y.renderLists=Mt,y.shadowMap=St,y.state=Nt,y.info=Te}mt();const Z=new Q1(y,G);this.xr=Z,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const C=re.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=re.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(C){C!==void 0&&(X=C,this.setSize(W,J,!1))},this.getSize=function(C){return C.set(W,J)},this.setSize=function(C,B,$=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=C,J=B,e.width=Math.floor(C*X),e.height=Math.floor(B*X),$===!0&&(e.style.width=C+"px",e.style.height=B+"px"),this.setViewport(0,0,C,B)},this.getDrawingBufferSize=function(C){return C.set(W*X,J*X).floor()},this.setDrawingBufferSize=function(C,B,$){W=C,J=B,X=$,e.width=Math.floor(C*$),e.height=Math.floor(B*$),this.setViewport(0,0,C,B)},this.getCurrentViewport=function(C){return C.copy(L)},this.getViewport=function(C){return C.copy(Lt)},this.setViewport=function(C,B,$,j){C.isVector4?Lt.set(C.x,C.y,C.z,C.w):Lt.set(C,B,$,j),Nt.viewport(L.copy(Lt).multiplyScalar(X).round())},this.getScissor=function(C){return C.copy(Yt)},this.setScissor=function(C,B,$,j){C.isVector4?Yt.set(C.x,C.y,C.z,C.w):Yt.set(C,B,$,j),Nt.scissor(U.copy(Yt).multiplyScalar(X).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(C){Nt.setScissorTest(se=C)},this.setOpaqueSort=function(C){nt=C},this.setTransparentSort=function(C){ut=C},this.getClearColor=function(C){return C.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor.apply(Ot,arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha.apply(Ot,arguments)},this.clear=function(C=!0,B=!0,$=!0){let j=0;if(C){let V=!1;if(E!==null){const lt=E.texture.format;V=lt===Bl||lt===zl||lt===Ol}if(V){const lt=E.texture.type,xt=lt===Sn||lt===cs||lt===Ma||lt===Zs||lt===Ul||lt===Nl,Ct=Ot.getClearColor(),Pt=Ot.getClearAlpha(),Gt=Ct.r,qt=Ct.g,Rt=Ct.b;xt?(_[0]=Gt,_[1]=qt,_[2]=Rt,_[3]=Pt,G.clearBufferuiv(G.COLOR,0,_)):(v[0]=Gt,v[1]=qt,v[2]=Rt,v[3]=Pt,G.clearBufferiv(G.COLOR,0,v))}else j|=G.COLOR_BUFFER_BIT}B&&(j|=G.DEPTH_BUFFER_BIT),$&&(j|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Mt.dispose(),ce.dispose(),Ut.dispose(),T.dispose(),q.dispose(),Q.dispose(),we.dispose(),z.dispose(),Ft.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",nc),Z.removeEventListener("sessionend",sc),Yn.stop()};function it(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const C=Te.autoReset,B=St.enabled,$=St.autoUpdate,j=St.needsUpdate,V=St.type;mt(),Te.autoReset=C,St.enabled=B,St.autoUpdate=$,St.needsUpdate=j,St.type=V}function _t(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Xt(C){const B=C.target;B.removeEventListener("dispose",Xt),Fe(B)}function Fe(C){Ke(C),Ut.remove(C)}function Ke(C){const B=Ut.get(C).programs;B!==void 0&&(B.forEach(function($){Ft.releaseProgram($)}),C.isShaderMaterial&&Ft.releaseShaderCache(C))}this.renderBufferDirect=function(C,B,$,j,V,lt){B===null&&(B=ae);const xt=V.isMesh&&V.matrixWorld.determinant()<0,Ct=W0(C,B,$,j,V);Nt.setMaterial(j,xt);let Pt=$.index,Gt=1;if(j.wireframe===!0){if(Pt=at.getWireframeAttribute($),Pt===void 0)return;Gt=2}const qt=$.drawRange,Rt=$.attributes.position;let de=qt.start*Gt,Ee=(qt.start+qt.count)*Gt;lt!==null&&(de=Math.max(de,lt.start*Gt),Ee=Math.min(Ee,(lt.start+lt.count)*Gt)),Pt!==null?(de=Math.max(de,0),Ee=Math.min(Ee,Pt.count)):Rt!=null&&(de=Math.max(de,0),Ee=Math.min(Ee,Rt.count));const Ce=Ee-de;if(Ce<0||Ce===1/0)return;we.setup(V,j,Ct,$,Pt);let di,me=wt;if(Pt!==null&&(di=et.get(Pt),me=le,me.setIndex(di)),V.isMesh)j.wireframe===!0?(Nt.setLineWidth(j.wireframeLinewidth*Re()),me.setMode(G.LINES)):me.setMode(G.TRIANGLES);else if(V.isLine){let kt=j.linewidth;kt===void 0&&(kt=1),Nt.setLineWidth(kt*Re()),V.isLineSegments?me.setMode(G.LINES):V.isLineLoop?me.setMode(G.LINE_LOOP):me.setMode(G.LINE_STRIP)}else V.isPoints?me.setMode(G.POINTS):V.isSprite&&me.setMode(G.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)me.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))me.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const kt=V._multiDrawStarts,sn=V._multiDrawCounts,ge=V._multiDrawCount,Ui=Pt?et.get(Pt).bytesPerElement:1,us=Ut.get(j).currentProgram.getUniforms();for(let pi=0;pi<ge;pi++)us.setValue(G,"_gl_DrawID",pi),me.render(kt[pi]/Ui,sn[pi])}else if(V.isInstancedMesh)me.renderInstances(de,Ce,V.count);else if($.isInstancedBufferGeometry){const kt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,sn=Math.min($.instanceCount,kt);me.renderInstances(de,Ce,sn)}else me.render(de,Ce)};function ve(C,B,$){C.transparent===!0&&C.side===Be&&C.forceSinglePass===!1?(C.side=ci,C.needsUpdate=!0,Da(C,B,$),C.side=Bn,C.needsUpdate=!0,Da(C,B,$),C.side=Be):Da(C,B,$)}this.compile=function(C,B,$=null){$===null&&($=C),p=ce.get($),p.init(B),w.push(p),$.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),C!==$&&C.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();const j=new Set;return C.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const lt=V.material;if(lt)if(Array.isArray(lt))for(let xt=0;xt<lt.length;xt++){const Ct=lt[xt];ve(Ct,$,V),j.add(Ct)}else ve(lt,$,V),j.add(lt)}),w.pop(),p=null,j},this.compileAsync=function(C,B,$=null){const j=this.compile(C,B,$);return new Promise(V=>{function lt(){if(j.forEach(function(xt){Ut.get(xt).currentProgram.isReady()&&j.delete(xt)}),j.size===0){V(C);return}setTimeout(lt,10)}re.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let Ii=null;function nn(C){Ii&&Ii(C)}function nc(){Yn.stop()}function sc(){Yn.start()}const Yn=new f0;Yn.setAnimationLoop(nn),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(C){Ii=C,Z.setAnimationLoop(C),C===null?Yn.stop():Yn.start()},Z.addEventListener("sessionstart",nc),Z.addEventListener("sessionend",sc),this.render=function(C,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(B),B=Z.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,B,E),p=ce.get(C,w.length),p.init(B),w.push(p),bt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),K.setFromProjectionMatrix(bt),Et=this.localClippingEnabled,rt=ot.init(this.clippingPlanes,Et),g=Mt.get(C,x.length),g.init(),x.push(g),Z.enabled===!0&&Z.isPresenting===!0){const lt=y.xr.getDepthSensingMesh();lt!==null&&jr(lt,B,-1/0,y.sortObjects)}jr(C,B,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(nt,ut),Zt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Zt&&Ot.addToRenderList(g,C),this.info.render.frame++,rt===!0&&ot.beginShadows();const $=p.state.shadowsArray;St.render($,C,B),rt===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=g.opaque,V=g.transmissive;if(p.setupLights(),B.isArrayCamera){const lt=B.cameras;if(V.length>0)for(let xt=0,Ct=lt.length;xt<Ct;xt++){const Pt=lt[xt];rc(j,V,C,Pt)}Zt&&Ot.render(C);for(let xt=0,Ct=lt.length;xt<Ct;xt++){const Pt=lt[xt];ac(g,C,Pt,Pt.viewport)}}else V.length>0&&rc(j,V,C,B),Zt&&Ot.render(C),ac(g,C,B);E!==null&&(D.updateMultisampleRenderTarget(E),D.updateRenderTargetMipmap(E)),C.isScene===!0&&C.onAfterRender(y,C,B),we.resetDefaultState(),S=-1,M=null,w.pop(),w.length>0?(p=w[w.length-1],rt===!0&&ot.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function jr(C,B,$,j){if(C.visible===!1)return;if(C.layers.test(B.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(B);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||K.intersectsSprite(C)){j&&It.setFromMatrixPosition(C.matrixWorld).applyMatrix4(bt);const xt=Q.update(C),Ct=C.material;Ct.visible&&g.push(C,xt,Ct,$,It.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||K.intersectsObject(C))){const xt=Q.update(C),Ct=C.material;if(j&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),It.copy(C.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),It.copy(xt.boundingSphere.center)),It.applyMatrix4(C.matrixWorld).applyMatrix4(bt)),Array.isArray(Ct)){const Pt=xt.groups;for(let Gt=0,qt=Pt.length;Gt<qt;Gt++){const Rt=Pt[Gt],de=Ct[Rt.materialIndex];de&&de.visible&&g.push(C,xt,de,$,It.z,Rt)}}else Ct.visible&&g.push(C,xt,Ct,$,It.z,null)}}const lt=C.children;for(let xt=0,Ct=lt.length;xt<Ct;xt++)jr(lt[xt],B,$,j)}function ac(C,B,$,j){const V=C.opaque,lt=C.transmissive,xt=C.transparent;p.setupLightsView($),rt===!0&&ot.setGlobalState(y.clippingPlanes,$),j&&Nt.viewport(L.copy(j)),V.length>0&&La(V,B,$),lt.length>0&&La(lt,B,$),xt.length>0&&La(xt,B,$),Nt.buffers.depth.setTest(!0),Nt.buffers.depth.setMask(!0),Nt.buffers.color.setMask(!0),Nt.setPolygonOffset(!1)}function rc(C,B,$,j){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new Xi(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?yn:Sn,minFilter:gn,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));const lt=p.state.transmissionRenderTarget[j.id],xt=j.viewport||L;lt.setSize(xt.z,xt.w);const Ct=y.getRenderTarget();y.setRenderTarget(lt),y.getClearColor(N),Y=y.getClearAlpha(),Y<1&&y.setClearColor(16777215,.5),y.clear(),Zt&&Ot.render($);const Pt=y.toneMapping;y.toneMapping=On;const Gt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),rt===!0&&ot.setGlobalState(y.clippingPlanes,j),La(C,$,j),D.updateMultisampleRenderTarget(lt),D.updateRenderTargetMipmap(lt),re.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let Rt=0,de=B.length;Rt<de;Rt++){const Ee=B[Rt],Ce=Ee.object,di=Ee.geometry,me=Ee.material,kt=Ee.group;if(me.side===Be&&Ce.layers.test(j.layers)){const sn=me.side;me.side=ci,me.needsUpdate=!0,oc(Ce,$,j,di,me,kt),me.side=sn,me.needsUpdate=!0,qt=!0}}qt===!0&&(D.updateMultisampleRenderTarget(lt),D.updateRenderTargetMipmap(lt))}y.setRenderTarget(Ct),y.setClearColor(N,Y),Gt!==void 0&&(j.viewport=Gt),y.toneMapping=Pt}function La(C,B,$){const j=B.isScene===!0?B.overrideMaterial:null;for(let V=0,lt=C.length;V<lt;V++){const xt=C[V],Ct=xt.object,Pt=xt.geometry,Gt=j===null?xt.material:j,qt=xt.group;Ct.layers.test($.layers)&&oc(Ct,B,$,Pt,Gt,qt)}}function oc(C,B,$,j,V,lt){C.onBeforeRender(y,B,$,j,V,lt),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),V.onBeforeRender(y,B,$,j,C,lt),V.transparent===!0&&V.side===Be&&V.forceSinglePass===!1?(V.side=ci,V.needsUpdate=!0,y.renderBufferDirect($,B,j,V,C,lt),V.side=Bn,V.needsUpdate=!0,y.renderBufferDirect($,B,j,V,C,lt),V.side=Be):y.renderBufferDirect($,B,j,V,C,lt),C.onAfterRender(y,B,$,j,V,lt)}function Da(C,B,$){B.isScene!==!0&&(B=ae);const j=Ut.get(C),V=p.state.lights,lt=p.state.shadowsArray,xt=V.state.version,Ct=Ft.getParameters(C,V.state,lt,B,$),Pt=Ft.getProgramCacheKey(Ct);let Gt=j.programs;j.environment=C.isMeshStandardMaterial?B.environment:null,j.fog=B.fog,j.envMap=(C.isMeshStandardMaterial?q:T).get(C.envMap||j.environment),j.envMapRotation=j.environment!==null&&C.envMap===null?B.environmentRotation:C.envMapRotation,Gt===void 0&&(C.addEventListener("dispose",Xt),Gt=new Map,j.programs=Gt);let qt=Gt.get(Pt);if(qt!==void 0){if(j.currentProgram===qt&&j.lightsStateVersion===xt)return cc(C,Ct),qt}else Ct.uniforms=Ft.getUniforms(C),C.onBeforeCompile(Ct,y),qt=Ft.acquireProgram(Ct,Pt),Gt.set(Pt,qt),j.uniforms=Ct.uniforms;const Rt=j.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Rt.clippingPlanes=ot.uniform),cc(C,Ct),j.needsLights=X0(C),j.lightsStateVersion=xt,j.needsLights&&(Rt.ambientLightColor.value=V.state.ambient,Rt.lightProbe.value=V.state.probe,Rt.directionalLights.value=V.state.directional,Rt.directionalLightShadows.value=V.state.directionalShadow,Rt.spotLights.value=V.state.spot,Rt.spotLightShadows.value=V.state.spotShadow,Rt.rectAreaLights.value=V.state.rectArea,Rt.ltc_1.value=V.state.rectAreaLTC1,Rt.ltc_2.value=V.state.rectAreaLTC2,Rt.pointLights.value=V.state.point,Rt.pointLightShadows.value=V.state.pointShadow,Rt.hemisphereLights.value=V.state.hemi,Rt.directionalShadowMap.value=V.state.directionalShadowMap,Rt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Rt.spotShadowMap.value=V.state.spotShadowMap,Rt.spotLightMatrix.value=V.state.spotLightMatrix,Rt.spotLightMap.value=V.state.spotLightMap,Rt.pointShadowMap.value=V.state.pointShadowMap,Rt.pointShadowMatrix.value=V.state.pointShadowMatrix),j.currentProgram=qt,j.uniformsList=null,qt}function lc(C){if(C.uniformsList===null){const B=C.currentProgram.getUniforms();C.uniformsList=wr.seqWithValue(B.seq,C.uniforms)}return C.uniformsList}function cc(C,B){const $=Ut.get(C);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function W0(C,B,$,j,V){B.isScene!==!0&&(B=ae),D.resetTextureUnits();const lt=B.fog,xt=j.isMeshStandardMaterial?B.environment:null,Ct=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:ta,Pt=(j.isMeshStandardMaterial?q:T).get(j.envMap||xt),Gt=j.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,qt=!!$.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Rt=!!$.morphAttributes.position,de=!!$.morphAttributes.normal,Ee=!!$.morphAttributes.color;let Ce=On;j.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ce=y.toneMapping);const di=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,me=di!==void 0?di.length:0,kt=Ut.get(j),sn=p.state.lights;if(rt===!0&&(Et===!0||C!==M)){const Ti=C===M&&j.id===S;ot.setState(j,C,Ti)}let ge=!1;j.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==sn.state.version||kt.outputColorSpace!==Ct||V.isBatchedMesh&&kt.batching===!1||!V.isBatchedMesh&&kt.batching===!0||V.isBatchedMesh&&kt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&kt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&kt.instancing===!1||!V.isInstancedMesh&&kt.instancing===!0||V.isSkinnedMesh&&kt.skinning===!1||!V.isSkinnedMesh&&kt.skinning===!0||V.isInstancedMesh&&kt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&kt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&kt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&kt.instancingMorph===!1&&V.morphTexture!==null||kt.envMap!==Pt||j.fog===!0&&kt.fog!==lt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==ot.numPlanes||kt.numIntersection!==ot.numIntersection)||kt.vertexAlphas!==Gt||kt.vertexTangents!==qt||kt.morphTargets!==Rt||kt.morphNormals!==de||kt.morphColors!==Ee||kt.toneMapping!==Ce||kt.morphTargetsCount!==me)&&(ge=!0):(ge=!0,kt.__version=j.version);let Ui=kt.currentProgram;ge===!0&&(Ui=Da(j,B,V));let us=!1,pi=!1,ia=!1;const Pe=Ui.getUniforms(),$i=kt.uniforms;if(Nt.useProgram(Ui.program)&&(us=!0,pi=!0,ia=!0),j.id!==S&&(S=j.id,pi=!0),us||M!==C){Nt.buffers.depth.getReversed()?(ct.copy(C.projectionMatrix),qd(ct),$d(ct),Pe.setValue(G,"projectionMatrix",ct)):Pe.setValue(G,"projectionMatrix",C.projectionMatrix),Pe.setValue(G,"viewMatrix",C.matrixWorldInverse);const wn=Pe.map.cameraPosition;wn!==void 0&&wn.setValue(G,Dt.setFromMatrixPosition(C.matrixWorld)),oe.logarithmicDepthBuffer&&Pe.setValue(G,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Pe.setValue(G,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,pi=!0,ia=!0)}if(V.isSkinnedMesh){Pe.setOptional(G,V,"bindMatrix"),Pe.setOptional(G,V,"bindMatrixInverse");const Ti=V.skeleton;Ti&&(Ti.boneTexture===null&&Ti.computeBoneTexture(),Pe.setValue(G,"boneTexture",Ti.boneTexture,D))}V.isBatchedMesh&&(Pe.setOptional(G,V,"batchingTexture"),Pe.setValue(G,"batchingTexture",V._matricesTexture,D),Pe.setOptional(G,V,"batchingIdTexture"),Pe.setValue(G,"batchingIdTexture",V._indirectTexture,D),Pe.setOptional(G,V,"batchingColorTexture"),V._colorsTexture!==null&&Pe.setValue(G,"batchingColorTexture",V._colorsTexture,D));const na=$.morphAttributes;if((na.position!==void 0||na.normal!==void 0||na.color!==void 0)&&Vt.update(V,$,Ui),(pi||kt.receiveShadow!==V.receiveShadow)&&(kt.receiveShadow=V.receiveShadow,Pe.setValue(G,"receiveShadow",V.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&($i.envMap.value=Pt,$i.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&B.environment!==null&&($i.envMapIntensity.value=B.environmentIntensity),pi&&(Pe.setValue(G,"toneMappingExposure",y.toneMappingExposure),kt.needsLights&&Y0($i,ia),lt&&j.fog===!0&&gt.refreshFogUniforms($i,lt),gt.refreshMaterialUniforms($i,j,X,J,p.state.transmissionRenderTarget[C.id]),wr.upload(G,lc(kt),$i,D)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(wr.upload(G,lc(kt),$i,D),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Pe.setValue(G,"center",V.center),Pe.setValue(G,"modelViewMatrix",V.modelViewMatrix),Pe.setValue(G,"normalMatrix",V.normalMatrix),Pe.setValue(G,"modelMatrix",V.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const Ti=j.uniformsGroups;for(let wn=0,En=Ti.length;wn<En;wn++){const hc=Ti[wn];z.update(hc,Ui),z.bind(hc,Ui)}}return Ui}function Y0(C,B){C.ambientLightColor.needsUpdate=B,C.lightProbe.needsUpdate=B,C.directionalLights.needsUpdate=B,C.directionalLightShadows.needsUpdate=B,C.pointLights.needsUpdate=B,C.pointLightShadows.needsUpdate=B,C.spotLights.needsUpdate=B,C.spotLightShadows.needsUpdate=B,C.rectAreaLights.needsUpdate=B,C.hemisphereLights.needsUpdate=B}function X0(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(C,B,$){Ut.get(C.texture).__webglTexture=B,Ut.get(C.depthTexture).__webglTexture=$;const j=Ut.get(C);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=$===void 0,j.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,B){const $=Ut.get(C);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(C,B=0,$=0){E=C,A=B,b=$;let j=!0,V=null,lt=!1,xt=!1;if(C){const Pt=Ut.get(C);if(Pt.__useDefaultFramebuffer!==void 0)Nt.bindFramebuffer(G.FRAMEBUFFER,null),j=!1;else if(Pt.__webglFramebuffer===void 0)D.setupRenderTarget(C);else if(Pt.__hasExternalTextures)D.rebindTextures(C,Ut.get(C.texture).__webglTexture,Ut.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Rt=C.depthTexture;if(Pt.__boundDepthTexture!==Rt){if(Rt!==null&&Ut.has(Rt)&&(C.width!==Rt.image.width||C.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(C)}}const Gt=C.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(xt=!0);const qt=Ut.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(qt[B])?V=qt[B][$]:V=qt[B],lt=!0):C.samples>0&&D.useMultisampledRTT(C)===!1?V=Ut.get(C).__webglMultisampledFramebuffer:Array.isArray(qt)?V=qt[$]:V=qt,L.copy(C.viewport),U.copy(C.scissor),k=C.scissorTest}else L.copy(Lt).multiplyScalar(X).floor(),U.copy(Yt).multiplyScalar(X).floor(),k=se;if(Nt.bindFramebuffer(G.FRAMEBUFFER,V)&&j&&Nt.drawBuffers(C,V),Nt.viewport(L),Nt.scissor(U),Nt.setScissorTest(k),lt){const Pt=Ut.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+B,Pt.__webglTexture,$)}else if(xt){const Pt=Ut.get(C.texture),Gt=B||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Pt.__webglTexture,$||0,Gt)}S=-1},this.readRenderTargetPixels=function(C,B,$,j,V,lt,xt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Ut.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&xt!==void 0&&(Ct=Ct[xt]),Ct){Nt.bindFramebuffer(G.FRAMEBUFFER,Ct);try{const Pt=C.texture,Gt=Pt.format,qt=Pt.type;if(!oe.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!oe.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=C.width-j&&$>=0&&$<=C.height-V&&G.readPixels(B,$,j,V,Jt.convert(Gt),Jt.convert(qt),lt)}finally{const Pt=E!==null?Ut.get(E).__webglFramebuffer:null;Nt.bindFramebuffer(G.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(C,B,$,j,V,lt,xt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Ut.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&xt!==void 0&&(Ct=Ct[xt]),Ct){const Pt=C.texture,Gt=Pt.format,qt=Pt.type;if(!oe.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!oe.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=C.width-j&&$>=0&&$<=C.height-V){Nt.bindFramebuffer(G.FRAMEBUFFER,Ct);const Rt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Rt),G.bufferData(G.PIXEL_PACK_BUFFER,lt.byteLength,G.STREAM_READ),G.readPixels(B,$,j,V,Jt.convert(Gt),Jt.convert(qt),0);const de=E!==null?Ut.get(E).__webglFramebuffer:null;Nt.bindFramebuffer(G.FRAMEBUFFER,de);const Ee=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Xd(G,Ee,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Rt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,lt),G.deleteBuffer(Rt),G.deleteSync(Ee),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,B=null,$=0){C.isTexture!==!0&&(ma("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,C=arguments[1]);const j=Math.pow(2,-$),V=Math.floor(C.image.width*j),lt=Math.floor(C.image.height*j),xt=B!==null?B.x:0,Ct=B!==null?B.y:0;D.setTexture2D(C,0),G.copyTexSubImage2D(G.TEXTURE_2D,$,0,0,xt,Ct,V,lt),Nt.unbindTexture()},this.copyTextureToTexture=function(C,B,$=null,j=null,V=0){C.isTexture!==!0&&(ma("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,C=arguments[1],B=arguments[2],V=arguments[3]||0,$=null);let lt,xt,Ct,Pt,Gt,qt,Rt,de,Ee;const Ce=C.isCompressedTexture?C.mipmaps[V]:C.image;$!==null?(lt=$.max.x-$.min.x,xt=$.max.y-$.min.y,Ct=$.isBox3?$.max.z-$.min.z:1,Pt=$.min.x,Gt=$.min.y,qt=$.isBox3?$.min.z:0):(lt=Ce.width,xt=Ce.height,Ct=Ce.depth||1,Pt=0,Gt=0,qt=0),j!==null?(Rt=j.x,de=j.y,Ee=j.z):(Rt=0,de=0,Ee=0);const di=Jt.convert(B.format),me=Jt.convert(B.type);let kt;B.isData3DTexture?(D.setTexture3D(B,0),kt=G.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(D.setTexture2DArray(B,0),kt=G.TEXTURE_2D_ARRAY):(D.setTexture2D(B,0),kt=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,B.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,B.unpackAlignment);const sn=G.getParameter(G.UNPACK_ROW_LENGTH),ge=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Ui=G.getParameter(G.UNPACK_SKIP_PIXELS),us=G.getParameter(G.UNPACK_SKIP_ROWS),pi=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Ce.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ce.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Pt),G.pixelStorei(G.UNPACK_SKIP_ROWS,Gt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,qt);const ia=C.isDataArrayTexture||C.isData3DTexture,Pe=B.isDataArrayTexture||B.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const $i=Ut.get(C),na=Ut.get(B),Ti=Ut.get($i.__renderTarget),wn=Ut.get(na.__renderTarget);Nt.bindFramebuffer(G.READ_FRAMEBUFFER,Ti.__webglFramebuffer),Nt.bindFramebuffer(G.DRAW_FRAMEBUFFER,wn.__webglFramebuffer);for(let En=0;En<Ct;En++)ia&&G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ut.get(C).__webglTexture,V,qt+En),C.isDepthTexture?(Pe&&G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ut.get(B).__webglTexture,V,Ee+En),G.blitFramebuffer(Pt,Gt,lt,xt,Rt,de,lt,xt,G.DEPTH_BUFFER_BIT,G.NEAREST)):Pe?G.copyTexSubImage3D(kt,V,Rt,de,Ee+En,Pt,Gt,lt,xt):G.copyTexSubImage2D(kt,V,Rt,de,Ee+En,Pt,Gt,lt,xt);Nt.bindFramebuffer(G.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Pe?C.isDataTexture||C.isData3DTexture?G.texSubImage3D(kt,V,Rt,de,Ee,lt,xt,Ct,di,me,Ce.data):B.isCompressedArrayTexture?G.compressedTexSubImage3D(kt,V,Rt,de,Ee,lt,xt,Ct,di,Ce.data):G.texSubImage3D(kt,V,Rt,de,Ee,lt,xt,Ct,di,me,Ce):C.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,V,Rt,de,lt,xt,di,me,Ce.data):C.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,V,Rt,de,Ce.width,Ce.height,di,Ce.data):G.texSubImage2D(G.TEXTURE_2D,V,Rt,de,lt,xt,di,me,Ce);G.pixelStorei(G.UNPACK_ROW_LENGTH,sn),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ge),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Ui),G.pixelStorei(G.UNPACK_SKIP_ROWS,us),G.pixelStorei(G.UNPACK_SKIP_IMAGES,pi),V===0&&B.generateMipmaps&&G.generateMipmap(kt),Nt.unbindTexture()},this.copyTextureToTexture3D=function(C,B,$=null,j=null,V=0){return C.isTexture!==!0&&(ma("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,j=arguments[1]||null,C=arguments[2],B=arguments[3],V=arguments[4]||0),ma('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,B,$,j,V)},this.initRenderTarget=function(C){Ut.get(C).__webglFramebuffer===void 0&&D.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?D.setTextureCube(C,0):C.isData3DTexture?D.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?D.setTexture2DArray(C,0):D.setTexture2D(C,0),Nt.unbindTexture()},this.resetState=function(){A=0,b=0,E=null,Nt.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}}class Xl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new dt(t),this.density=e}clone(){return new Xl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class sg extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xe,this.environmentIntensity=1,this.environmentRotation=new Xe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ag{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Pl,this.updateRanges=[],this.version=0,this.uuid=zn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,a=this.stride;s<a;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ai=new F;class Dr{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ai.fromBufferAttribute(this,e),ai.applyMatrix4(t),this.setXYZ(e,ai.x,ai.y,ai.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ai.fromBufferAttribute(this,e),ai.applyNormalMatrix(t),this.setXYZ(e,ai.x,ai.y,ai.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ai.fromBufferAttribute(this,e),ai.transformDirection(t),this.setXYZ(e,ai.x,ai.y,ai.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Ki(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=xe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ki(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ki(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ki(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ki(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array),s=xe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array),s=xe(s,this.array),a=xe(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return new hi(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Dr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class fn extends Hn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new dt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ts;const la=new F,Cs=new F,Ps=new F,Rs=new tt,ca=new tt,x0=new Me,nr=new F,ha=new F,sr=new F,lh=new tt,To=new tt,ch=new tt;class In extends Ve{constructor(t=new fn){if(super(),this.isSprite=!0,this.type="Sprite",Ts===void 0){Ts=new Le;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ag(e,5);Ts.setIndex([0,1,2,0,2,3]),Ts.setAttribute("position",new Dr(i,3,0,!1)),Ts.setAttribute("uv",new Dr(i,2,3,!1))}this.geometry=Ts,this.material=t,this.center=new tt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Cs.setFromMatrixScale(this.matrixWorld),x0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ps.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Cs.multiplyScalar(-Ps.z);const i=this.material.rotation;let s,a;i!==0&&(a=Math.cos(i),s=Math.sin(i));const o=this.center;ar(nr.set(-.5,-.5,0),Ps,o,Cs,s,a),ar(ha.set(.5,-.5,0),Ps,o,Cs,s,a),ar(sr.set(.5,.5,0),Ps,o,Cs,s,a),lh.set(0,0),To.set(1,0),ch.set(1,1);let r=t.ray.intersectTriangle(nr,ha,sr,!1,la);if(r===null&&(ar(ha.set(-.5,.5,0),Ps,o,Cs,s,a),To.set(0,1),r=t.ray.intersectTriangle(nr,sr,ha,!1,la),r===null))return;const l=t.ray.origin.distanceTo(la);l<t.near||l>t.far||e.push({distance:l,point:la.clone(),uv:Li.getInterpolation(la,nr,ha,sr,lh,To,ch,new tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ar(n,t,e,i,s,a){Rs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(ca.x=a*Rs.x-s*Rs.y,ca.y=s*Rs.x+a*Rs.y):ca.copy(Rs),n.copy(t),n.x+=ca.x,n.y+=ca.y,n.applyMatrix4(x0)}class y0 extends Je{constructor(t=null,e=1,i=1,s,a,o,r,l,c=bi,h=bi,d,u){super(null,o,r,l,c,h,s,a,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class is extends hi{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}class M0 extends Hn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Fr=new F,kr=new F,hh=new Me,da=new Gl,rr=new Hr,Co=new F,dh=new F;class rg extends Ve{constructor(t=new Le,e=new M0){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,a=e.count;s<a;s++)Fr.fromBufferAttribute(e,s-1),kr.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Fr.distanceTo(kr);t.setAttribute("lineDistance",new jt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,a=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),rr.copy(i.boundingSphere),rr.applyMatrix4(s),rr.radius+=a,t.ray.intersectsSphere(rr)===!1)return;hh.copy(s).invert(),da.copy(t.ray).applyMatrix4(hh);const r=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){const f=Math.max(0,o.start),_=Math.min(h.count,o.start+o.count);for(let v=f,g=_-1;v<g;v+=c){const p=h.getX(v),x=h.getX(v+1),w=or(this,t,da,l,p,x);w&&e.push(w)}if(this.isLineLoop){const v=h.getX(_-1),g=h.getX(f),p=or(this,t,da,l,v,g);p&&e.push(p)}}else{const f=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let v=f,g=_-1;v<g;v+=c){const p=or(this,t,da,l,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=or(this,t,da,l,_-1,f);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}}function or(n,t,e,i,s,a){const o=n.geometry.attributes.position;if(Fr.fromBufferAttribute(o,s),kr.fromBufferAttribute(o,a),e.distanceSqToSegment(Fr,kr,Co,dh)>i)return;Co.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Co);if(!(l<t.near||l>t.far))return{distance:l,point:dh.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const uh=new F,fh=new F;class og extends rg{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,a=e.count;s<a;s+=2)uh.fromBufferAttribute(e,s),fh.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+uh.distanceTo(fh);t.setAttribute("lineDistance",new jt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ei extends Je{constructor(t,e,i,s,a,o,r,l,c){super(t,e,i,s,a,o,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class en{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),a=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),a+=i.distanceTo(s),e.push(a),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const a=i.length;let o;e?o=e:o=t*i[a-1];let r=0,l=a-1,c;for(;r<=l;)if(s=Math.floor(r+(l-r)/2),c=i[s]-o,c<0)r=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(a-1);const h=i[s],u=i[s+1]-h,f=(o-h)/u;return(s+f)/(a-1)}getTangent(t,e){let s=t-1e-4,a=t+1e-4;s<0&&(s=0),a>1&&(a=1);const o=this.getPoint(s),r=this.getPoint(a),l=e||(o.isVector2?new tt:new F);return l.copy(r).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new F,s=[],a=[],o=[],r=new F,l=new Me;for(let f=0;f<=t;f++){const _=f/t;s[f]=this.getTangentAt(_,new F)}a[0]=new F,o[0]=new F;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),r.crossVectors(s[0],i).normalize(),a[0].crossVectors(s[0],r),o[0].crossVectors(s[0],a[0]);for(let f=1;f<=t;f++){if(a[f]=a[f-1].clone(),o[f]=o[f-1].clone(),r.crossVectors(s[f-1],s[f]),r.length()>Number.EPSILON){r.normalize();const _=Math.acos(qe(s[f-1].dot(s[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(r,_))}o[f].crossVectors(s[f],a[f])}if(e===!0){let f=Math.acos(qe(a[0].dot(a[t]),-1,1));f/=t,s[0].dot(r.crossVectors(a[0],a[t]))>0&&(f=-f);for(let _=1;_<=t;_++)a[_].applyMatrix4(l.makeRotationAxis(s[_],f*_)),o[_].crossVectors(s[_],a[_])}return{tangents:s,normals:a,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ql extends en{constructor(t=0,e=0,i=1,s=1,a=0,o=Math.PI*2,r=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=o,this.aClockwise=r,this.aRotation=l}getPoint(t,e=new tt){const i=e,s=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const o=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(o?a=0:a=s),this.aClockwise===!0&&!o&&(a===s?a=-s:a=a-s);const r=this.aStartAngle+t*a;let l=this.aX+this.xRadius*Math.cos(r),c=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class lg extends ql{constructor(t,e,i,s,a,o){super(t,e,i,i,s,a,o),this.isArcCurve=!0,this.type="ArcCurve"}}function $l(){let n=0,t=0,e=0,i=0;function s(a,o,r,l){n=a,t=r,e=-3*a+3*o-2*r-l,i=2*a-2*o+r+l}return{initCatmullRom:function(a,o,r,l,c){s(o,r,c*(r-a),c*(l-o))},initNonuniformCatmullRom:function(a,o,r,l,c,h,d){let u=(o-a)/c-(r-a)/(c+h)+(r-o)/h,f=(r-o)/h-(l-o)/(h+d)+(l-r)/d;u*=h,f*=h,s(o,r,u,f)},calc:function(a){const o=a*a,r=o*a;return n+t*a+e*o+i*r}}}const lr=new F,Po=new $l,Ro=new $l,Lo=new $l;class Ir extends en{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new F){const i=e,s=this.points,a=s.length,o=(a-(this.closed?0:1))*t;let r=Math.floor(o),l=o-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/a)+1)*a:l===0&&r===a-1&&(r=a-2,l=1);let c,h;this.closed||r>0?c=s[(r-1)%a]:(lr.subVectors(s[0],s[1]).add(s[0]),c=lr);const d=s[r%a],u=s[(r+1)%a];if(this.closed||r+2<a?h=s[(r+2)%a]:(lr.subVectors(s[a-1],s[a-2]).add(s[a-1]),h=lr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),_<1e-4&&(_=v),g<1e-4&&(g=v),Po.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,_,v,g),Ro.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,_,v,g),Lo.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,_,v,g)}else this.curveType==="catmullrom"&&(Po.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Ro.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Lo.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(Po.calc(l),Ro.calc(l),Lo.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ph(n,t,e,i,s){const a=(i-t)*.5,o=(s-e)*.5,r=n*n,l=n*r;return(2*e-2*i+a+o)*l+(-3*e+3*i-2*a-o)*r+a*n+e}function cg(n,t){const e=1-n;return e*e*t}function hg(n,t){return 2*(1-n)*n*t}function dg(n,t){return n*n*t}function _a(n,t,e,i){return cg(n,t)+hg(n,e)+dg(n,i)}function ug(n,t){const e=1-n;return e*e*e*t}function fg(n,t){const e=1-n;return 3*e*e*n*t}function pg(n,t){return 3*(1-n)*n*n*t}function mg(n,t){return n*n*n*t}function xa(n,t,e,i,s){return ug(n,t)+fg(n,e)+pg(n,i)+mg(n,s)}class b0 extends en{constructor(t=new tt,e=new tt,i=new tt,s=new tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new tt){const i=e,s=this.v0,a=this.v1,o=this.v2,r=this.v3;return i.set(xa(t,s.x,a.x,o.x,r.x),xa(t,s.y,a.y,o.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class gg extends en{constructor(t=new F,e=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new F){const i=e,s=this.v0,a=this.v1,o=this.v2,r=this.v3;return i.set(xa(t,s.x,a.x,o.x,r.x),xa(t,s.y,a.y,o.y,r.y),xa(t,s.z,a.z,o.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class S0 extends en{constructor(t=new tt,e=new tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new tt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vg extends en{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class w0 extends en{constructor(t=new tt,e=new tt,i=new tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new tt){const i=e,s=this.v0,a=this.v1,o=this.v2;return i.set(_a(t,s.x,a.x,o.x),_a(t,s.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class E0 extends en{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){const i=e,s=this.v0,a=this.v1,o=this.v2;return i.set(_a(t,s.x,a.x,o.x),_a(t,s.y,a.y,o.y),_a(t,s.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class A0 extends en{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new tt){const i=e,s=this.points,a=(s.length-1)*t,o=Math.floor(a),r=a-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(ph(r,l.x,c.x,h.x,d.x),ph(r,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new tt().fromArray(s))}return this}}var Dl=Object.freeze({__proto__:null,ArcCurve:lg,CatmullRomCurve3:Ir,CubicBezierCurve:b0,CubicBezierCurve3:gg,EllipseCurve:ql,LineCurve:S0,LineCurve3:vg,QuadraticBezierCurve:w0,QuadraticBezierCurve3:E0,SplineCurve:A0});class _g extends en{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dl[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let a=0;for(;a<s.length;){if(s[a]>=i){const o=s[a]-i,r=this.curves[a],l=r.getLength(),c=l===0?0:1-o/l;return r.getPointAt(c,e)}a++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,a=this.curves;s<a.length;s++){const o=a[s],r=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(r);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Dl[s.type]().fromJSON(s))}return this}}class xg extends _g{constructor(t){super(),this.type="Path",this.currentPoint=new tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new S0(this.currentPoint.clone(),new tt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const a=new w0(this.currentPoint.clone(),new tt(t,e),new tt(i,s));return this.curves.push(a),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,a,o){const r=new b0(this.currentPoint.clone(),new tt(t,e),new tt(i,s),new tt(a,o));return this.curves.push(r),this.currentPoint.set(a,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new A0(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,a,o){const r=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+r,e+l,i,s,a,o),this}absarc(t,e,i,s,a,o){return this.absellipse(t,e,i,i,s,a,o),this}ellipse(t,e,i,s,a,o,r,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,a,o,r,l),this}absellipse(t,e,i,s,a,o,r,l){const c=new ql(t,e,i,s,a,o,r,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Yr extends Le{constructor(t=[new tt(0,-.5),new tt(.5,0),new tt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=qe(s,0,Math.PI*2);const a=[],o=[],r=[],l=[],c=[],h=1/e,d=new F,u=new tt,f=new F,_=new F,v=new F;let g=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-g,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-g,f.z=p*0,_.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(_)}for(let x=0;x<=e;x++){const w=i+x*h*s,y=Math.sin(w),P=Math.cos(w);for(let A=0;A<=t.length-1;A++){d.x=t[A].x*y,d.y=t[A].y,d.z=t[A].x*P,o.push(d.x,d.y,d.z),u.x=x/e,u.y=A/(t.length-1),r.push(u.x,u.y);const b=l[3*A+0]*y,E=l[3*A+1],S=l[3*A+0]*P;c.push(b,E,S)}}for(let x=0;x<e;x++)for(let w=0;w<t.length-1;w++){const y=w+x*t.length,P=y,A=y+t.length,b=y+t.length+1,E=y+1;a.push(P,A,E),a.push(b,E,A)}this.setIndex(a),this.setAttribute("position",new jt(o,3)),this.setAttribute("uv",new jt(r,2)),this.setAttribute("normal",new jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yr(t.points,t.segments,t.phiStart,t.phiLength)}}class jl extends Yr{constructor(t=1,e=1,i=4,s=8){const a=new xg;a.absarc(0,-e/2,t,Math.PI*1.5,0),a.absarc(0,e/2,t,0,Math.PI*.5),super(a.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new jl(t.radius,t.length,t.capSegments,t.radialSegments)}}class ni extends Le{constructor(t=1,e=1,i=1,s=32,a=1,o=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:a,openEnded:o,thetaStart:r,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const h=[],d=[],u=[],f=[];let _=0;const v=[],g=i/2;let p=0;x(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new jt(d,3)),this.setAttribute("normal",new jt(u,3)),this.setAttribute("uv",new jt(f,2));function x(){const y=new F,P=new F;let A=0;const b=(e-t)/i;for(let E=0;E<=a;E++){const S=[],M=E/a,L=M*(e-t)+t;for(let U=0;U<=s;U++){const k=U/s,N=k*l+r,Y=Math.sin(N),W=Math.cos(N);P.x=L*Y,P.y=-M*i+g,P.z=L*W,d.push(P.x,P.y,P.z),y.set(Y,b,W).normalize(),u.push(y.x,y.y,y.z),f.push(k,1-M),S.push(_++)}v.push(S)}for(let E=0;E<s;E++)for(let S=0;S<a;S++){const M=v[S][E],L=v[S+1][E],U=v[S+1][E+1],k=v[S][E+1];(t>0||S!==0)&&(h.push(M,L,k),A+=3),(e>0||S!==a-1)&&(h.push(L,U,k),A+=3)}c.addGroup(p,A,0),p+=A}function w(y){const P=_,A=new tt,b=new F;let E=0;const S=y===!0?t:e,M=y===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,g*M,0),u.push(0,M,0),f.push(.5,.5),_++;const L=_;for(let U=0;U<=s;U++){const N=U/s*l+r,Y=Math.cos(N),W=Math.sin(N);b.x=S*W,b.y=g*M,b.z=S*Y,d.push(b.x,b.y,b.z),u.push(0,M,0),A.x=Y*.5+.5,A.y=W*.5*M+.5,f.push(A.x,A.y),_++}for(let U=0;U<s;U++){const k=P+U,N=L+U;y===!0?h.push(N,N+1,k):h.push(N+1,N,k),E+=3}c.addGroup(p,E,y===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ni(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xr extends ni{constructor(t=1,e=1,i=32,s=1,a=!1,o=0,r=Math.PI*2){super(0,t,e,i,s,a,o,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:r}}static fromJSON(t){return new Xr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Pa extends Le{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const a=[],o=[];r(s),c(i),h(),this.setAttribute("position",new jt(a,3)),this.setAttribute("normal",new jt(a.slice(),3)),this.setAttribute("uv",new jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function r(x){const w=new F,y=new F,P=new F;for(let A=0;A<e.length;A+=3)f(e[A+0],w),f(e[A+1],y),f(e[A+2],P),l(w,y,P,x)}function l(x,w,y,P){const A=P+1,b=[];for(let E=0;E<=A;E++){b[E]=[];const S=x.clone().lerp(y,E/A),M=w.clone().lerp(y,E/A),L=A-E;for(let U=0;U<=L;U++)U===0&&E===A?b[E][U]=S:b[E][U]=S.clone().lerp(M,U/L)}for(let E=0;E<A;E++)for(let S=0;S<2*(A-E)-1;S++){const M=Math.floor(S/2);S%2===0?(u(b[E][M+1]),u(b[E+1][M]),u(b[E][M])):(u(b[E][M+1]),u(b[E+1][M+1]),u(b[E+1][M]))}}function c(x){const w=new F;for(let y=0;y<a.length;y+=3)w.x=a[y+0],w.y=a[y+1],w.z=a[y+2],w.normalize().multiplyScalar(x),a[y+0]=w.x,a[y+1]=w.y,a[y+2]=w.z}function h(){const x=new F;for(let w=0;w<a.length;w+=3){x.x=a[w+0],x.y=a[w+1],x.z=a[w+2];const y=g(x)/2/Math.PI+.5,P=p(x)/Math.PI+.5;o.push(y,1-P)}_(),d()}function d(){for(let x=0;x<o.length;x+=6){const w=o[x+0],y=o[x+2],P=o[x+4],A=Math.max(w,y,P),b=Math.min(w,y,P);A>.9&&b<.1&&(w<.2&&(o[x+0]+=1),y<.2&&(o[x+2]+=1),P<.2&&(o[x+4]+=1))}}function u(x){a.push(x.x,x.y,x.z)}function f(x,w){const y=x*3;w.x=t[y+0],w.y=t[y+1],w.z=t[y+2]}function _(){const x=new F,w=new F,y=new F,P=new F,A=new tt,b=new tt,E=new tt;for(let S=0,M=0;S<a.length;S+=9,M+=6){x.set(a[S+0],a[S+1],a[S+2]),w.set(a[S+3],a[S+4],a[S+5]),y.set(a[S+6],a[S+7],a[S+8]),A.set(o[M+0],o[M+1]),b.set(o[M+2],o[M+3]),E.set(o[M+4],o[M+5]),P.copy(x).add(w).add(y).divideScalar(3);const L=g(P);v(A,M+0,x,L),v(b,M+2,w,L),v(E,M+4,y,L)}}function v(x,w,y,P){P<0&&x.x===1&&(o[w]=x.x-1),y.x===0&&y.z===0&&(o[w]=P/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pa(t.vertices,t.indices,t.radius,t.details)}}class qr extends Pa{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new qr(t.radius,t.detail)}}class Zl extends Pa{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Zl(t.radius,t.detail)}}class Sa extends Pa{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Sa(t.radius,t.detail)}}class Vn extends Le{constructor(t=1,e=32,i=16,s=0,a=Math.PI*2,o=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:a,thetaStart:o,thetaLength:r},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+r,Math.PI);let c=0;const h=[],d=new F,u=new F,f=[],_=[],v=[],g=[];for(let p=0;p<=i;p++){const x=[],w=p/i;let y=0;p===0&&o===0?y=.5/e:p===i&&l===Math.PI&&(y=-.5/e);for(let P=0;P<=e;P++){const A=P/e;d.x=-t*Math.cos(s+A*a)*Math.sin(o+w*r),d.y=t*Math.cos(o+w*r),d.z=t*Math.sin(s+A*a)*Math.sin(o+w*r),_.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),g.push(A+y,1-w),x.push(c++)}h.push(x)}for(let p=0;p<i;p++)for(let x=0;x<e;x++){const w=h[p][x+1],y=h[p][x],P=h[p+1][x],A=h[p+1][x+1];(p!==0||o>0)&&f.push(w,y,A),(p!==i-1||l<Math.PI)&&f.push(y,P,A)}this.setIndex(f),this.setAttribute("position",new jt(_,3)),this.setAttribute("normal",new jt(v,3)),this.setAttribute("uv",new jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ur extends Le{constructor(t=1,e=.4,i=12,s=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:a},i=Math.floor(i),s=Math.floor(s);const o=[],r=[],l=[],c=[],h=new F,d=new F,u=new F;for(let f=0;f<=i;f++)for(let _=0;_<=s;_++){const v=_/s*a,g=f/i*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(v),d.y=(t+e*Math.cos(g))*Math.sin(v),d.z=e*Math.sin(g),r.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(_/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let _=1;_<=s;_++){const v=(s+1)*f+_-1,g=(s+1)*(f-1)+_-1,p=(s+1)*(f-1)+_,x=(s+1)*f+_;o.push(v,g,x),o.push(g,p,x)}this.setIndex(o),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(l,3)),this.setAttribute("uv",new jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ur(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class wa extends Le{constructor(t=new E0(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,i=1,s=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:a};const o=t.computeFrenetFrames(e,a);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const r=new F,l=new F,c=new tt;let h=new F;const d=[],u=[],f=[],_=[];v(),this.setIndex(_),this.setAttribute("position",new jt(d,3)),this.setAttribute("normal",new jt(u,3)),this.setAttribute("uv",new jt(f,2));function v(){for(let w=0;w<e;w++)g(w);g(a===!1?e:0),x(),p()}function g(w){h=t.getPointAt(w/e,h);const y=o.normals[w],P=o.binormals[w];for(let A=0;A<=s;A++){const b=A/s*Math.PI*2,E=Math.sin(b),S=-Math.cos(b);l.x=S*y.x+E*P.x,l.y=S*y.y+E*P.y,l.z=S*y.z+E*P.z,l.normalize(),u.push(l.x,l.y,l.z),r.x=h.x+i*l.x,r.y=h.y+i*l.y,r.z=h.z+i*l.z,d.push(r.x,r.y,r.z)}}function p(){for(let w=1;w<=e;w++)for(let y=1;y<=s;y++){const P=(s+1)*(w-1)+(y-1),A=(s+1)*w+(y-1),b=(s+1)*w+y,E=(s+1)*(w-1)+y;_.push(P,A,E),_.push(A,b,E)}}function x(){for(let w=0;w<=e;w++)for(let y=0;y<=s;y++)c.x=w/e,c.y=y/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new wa(new Dl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Gn extends Hn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vl,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Do extends Hn{static get type(){return"MeshMatcapMaterial"}constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.color=new dt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vl,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}}const mh={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class yg{constructor(t,e,i){const s=this;let a=!1,o=0,r=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){r++,a===!1&&s.onStart!==void 0&&s.onStart(h,o,r),a=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,r),o===r&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){const f=c[d],_=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null}}}const Mg=new yg;class Jl{constructor(t){this.manager=t!==void 0?t:Mg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,a){i.load(t,s,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Jl.DEFAULT_MATERIAL_NAME="__DEFAULT";class bg extends Jl{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const a=this,o=mh.get(t);if(o!==void 0)return a.manager.itemStart(t),setTimeout(function(){e&&e(o),a.manager.itemEnd(t)},0),o;const r=ba("img");function l(){h(),mh.add(t,this),e&&e(this),a.manager.itemEnd(t)}function c(d){h(),s&&s(d),a.manager.itemError(t),a.manager.itemEnd(t)}function h(){r.removeEventListener("load",l,!1),r.removeEventListener("error",c,!1)}return r.addEventListener("load",l,!1),r.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),a.manager.itemStart(t),r.src=t,r}}class Sg extends Jl{constructor(t){super(t)}load(t,e,i,s){const a=new Je,o=new bg(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(r){a.image=r,a.needsUpdate=!0,e!==void 0&&e(a)},i,s),a}}class Kl extends Ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class T0 extends Kl{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Fo=new Me,gh=new F,vh=new F;class C0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hl,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;gh.setFromMatrixPosition(t.matrixWorld),e.position.copy(gh),vh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vh),e.updateMatrixWorld(),Fo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fo),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Fo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const _h=new Me,ua=new F,ko=new F;class wg extends C0{constructor(){super(new xi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new tt(4,2),this._viewportCount=6,this._viewports=[new Wt(2,1,1,1),new Wt(0,1,1,1),new Wt(3,1,1,1),new Wt(1,1,1,1),new Wt(3,0,1,1),new Wt(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,a=t.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),ua.setFromMatrixPosition(t.matrixWorld),i.position.copy(ua),ko.copy(i.position),ko.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(ko),i.updateMatrixWorld(),s.makeTranslation(-ua.x,-ua.y,-ua.z),_h.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_h)}}class xh extends Kl{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new wg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Eg extends C0{constructor(){super(new Wl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class P0 extends Kl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new Eg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Fl extends Le{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Ag{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=yh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=yh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function yh(){return performance.now()}class Mh{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(qe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Tg extends og{constructor(t=10,e=10,i=4473924,s=8947848){i=new dt(i),s=new dt(s);const a=e/2,o=t/e,r=t/2,l=[],c=[];for(let u=0,f=0,_=-r;u<=e;u++,_+=o){l.push(-r,0,_,r,0,_),l.push(_,0,-r,_,0,r);const v=u===a?i:s;v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3}const h=new Le;h.setAttribute("position",new jt(l,3)),h.setAttribute("color",new jt(c,3));const d=new M0({vertexColors:!0,toneMapped:!1});super(h,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class Cg extends ds{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:kl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=kl);const bh={type:"change"},Ql={type:"start"},R0={type:"end"},cr=new Gl,Sh=new kn,Pg=Math.cos(70*Wd.DEG2RAD),Ne=new F,ui=2*Math.PI,ye={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Io=1e-6;class Rg extends Cg{constructor(t,e=null){super(t,e),this.state=ye.NONE,this.enabled=!0,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Os.ROTATE,MIDDLE:Os.DOLLY,RIGHT:Os.PAN},this.touches={ONE:Is.ROTATE,TWO:Is.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new hs,this._lastTargetPosition=new F,this._quat=new hs().setFromUnitVectors(t.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Mh,this._sphericalDelta=new Mh,this._scale=1,this._panOffset=new F,this._rotateStart=new tt,this._rotateEnd=new tt,this._rotateDelta=new tt,this._panStart=new tt,this._panEnd=new tt,this._panDelta=new tt,this._dollyStart=new tt,this._dollyEnd=new tt,this._dollyDelta=new tt,this._dollyDirection=new F,this._mouse=new tt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Dg.bind(this),this._onPointerDown=Lg.bind(this),this._onPointerUp=Fg.bind(this),this._onContextMenu=Bg.bind(this),this._onMouseWheel=Ug.bind(this),this._onKeyDown=Ng.bind(this),this._onTouchStart=Og.bind(this),this._onTouchMove=zg.bind(this),this._onMouseDown=kg.bind(this),this._onMouseMove=Ig.bind(this),this._interceptControlDown=Vg.bind(this),this._interceptControlUp=Gg.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(bh),this.update(),this.state=ye.NONE}update(t=null){const e=this.object.position;Ne.copy(e).sub(this.target),Ne.applyQuaternion(this._quat),this._spherical.setFromVector3(Ne),this.autoRotate&&this.state===ye.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=ui:i>Math.PI&&(i-=ui),s<-Math.PI?s+=ui:s>Math.PI&&(s-=ui),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=o!=this._spherical.radius}if(Ne.setFromSpherical(this._spherical),Ne.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ne),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const r=Ne.length();o=this._clampDistance(r*this._scale);const l=r-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){const r=new F(this._mouse.x,this._mouse.y,0);r.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;const c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(r),this.object.updateMatrixWorld(),o=Ne.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(cr.origin.copy(this.object.position),cr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(cr.direction))<Pg?this.object.lookAt(this.target):(Sh.setFromNormalAndCoplanarPoint(this.object.up,this.target),cr.intersectPlane(Sh,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Io||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Io||this._lastTargetPosition.distanceToSquared(this.target)>Io?(this.dispatchEvent(bh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ui/60*this.autoRotateSpeed*t:ui/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ne.setFromMatrixColumn(e,0),Ne.multiplyScalar(-t),this._panOffset.add(Ne)}_panUp(t,e){this.screenSpacePanning===!0?Ne.setFromMatrixColumn(e,1):(Ne.setFromMatrixColumn(e,0),Ne.crossVectors(this.object.up,Ne)),Ne.multiplyScalar(t),this._panOffset.add(Ne)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Ne.copy(s).sub(this.target);let a=Ne.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*a/i.clientHeight,this.object.matrix),this._panUp(2*e*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,a=e-i.top,o=i.width,r=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(a/r)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(ui*this._rotateDelta.x/e.clientHeight),this._rotateUp(ui*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(ui*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-ui*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(ui*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-ui*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,a=Math.sqrt(i*i+s*s);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),a=.5*(t.pageY+i.y);this._rotateEnd.set(s,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(ui*this._rotateDelta.x/e.clientHeight),this._rotateUp(ui*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,a=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,r=(t.pageY+e.y)*.5;this._updateZoomParameters(o,r)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new tt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Lg(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function Dg(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Fg(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(R0),this.state=ye.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function kg(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Os.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ye.DOLLY;break;case Os.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ye.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ye.ROTATE}break;case Os.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ye.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ye.PAN}break;default:this.state=ye.NONE}this.state!==ye.NONE&&this.dispatchEvent(Ql)}function Ig(n){switch(this.state){case ye.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ye.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ye.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Ug(n){this.enabled===!1||this.enableZoom===!1||this.state!==ye.NONE||(n.preventDefault(),this.dispatchEvent(Ql),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(R0))}function Ng(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function Og(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Is.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ye.TOUCH_ROTATE;break;case Is.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ye.TOUCH_PAN;break;default:this.state=ye.NONE}break;case 2:switch(this.touches.TWO){case Is.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ye.TOUCH_DOLLY_PAN;break;case Is.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ye.TOUCH_DOLLY_ROTATE;break;default:this.state=ye.NONE}break;default:this.state=ye.NONE}this.state!==ye.NONE&&this.dispatchEvent(Ql)}function zg(n){switch(this._trackPointer(n),this.state){case ye.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ye.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ye.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ye.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ye.NONE}}function Bg(n){this.enabled!==!1&&n.preventDefault()}function Vg(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Gg(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const L0={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Ra{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Hg=new Wl(-1,1,1,-1,0,1);class Wg extends Le{constructor(){super(),this.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new jt([0,2,0,0,2,0],2))}}const Yg=new Wg;class D0{constructor(t){this._mesh=new st(Yg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Hg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class F0 extends Ra{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof be?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Lr.clone(t.uniforms),this.material=new be({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new D0(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class wh extends Ra{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const s=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let o,r;this.inverse?(o=0,r=1):(o=1,r=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),a.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),a.buffers.stencil.setClear(r),a.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(s.EQUAL,1,4294967295),a.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),a.buffers.stencil.setLocked(!0)}}class Xg extends Ra{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class qg{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new tt);this._width=i.width,this._height=i.height,e=new Xi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:yn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new F0(L0),this.copyPass.material.blending=xn,this.clock=new Ag}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let s=0,a=this.passes.length;s<a;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){const r=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}wh!==void 0&&(o instanceof wh?i=!0:o instanceof Xg&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new tt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class $g extends Ra{constructor(t,e,i=null,s=null,a=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new dt}render(t,e,i){const s=t.autoClear;t.autoClear=!1;let a,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const jg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new dt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Qs extends Ra{constructor(t,e,i,s){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new tt(t.x,t.y):new tt(256,256),this.clearColor=new dt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Xi(a,o,{type:yn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const u=new Xi(a,o,{type:yn});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new Xi(a,o,{type:yn});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),a=Math.round(a/2),o=Math.round(o/2)}const r=jg;this.highPassUniforms=Lr.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new be({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new tt(1/a,1/o),a=Math.round(a/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=L0;this.copyUniforms=Lr.clone(h.uniforms),this.blendMaterial=new be({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Ie,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new dt,this.oldClearAlpha=1,this.basic=new bn,this.fsQuad=new D0(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(i,s),this.renderTargetsVertical[a].setSize(i,s),this.separableBlurMaterials[a].uniforms.invSize.value=new tt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,a){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let r=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[l].uniforms.direction.value=Qs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Qs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),r=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new be({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new tt(.5,.5)},direction:{value:new tt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new be({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Qs.BlurDirectionX=new tt(1,0);Qs.BlurDirectionY=new tt(0,1);function hr(n,t,e,i){const s=(n%e+e)%e,a=(t%e+e)%e;let o=Math.imul(s,374761393)+Math.imul(a,668265263)+Math.imul(i,1442695041);return o=(o^o>>>13)*1274126177,((o^o>>>16)>>>0)/4294967295}function Uo(n,t,e,i){const s=n*e,a=t*e,o=Math.floor(s),r=Math.floor(a),l=s-o,c=a-r,h=l*l*(3-2*l),d=c*c*(3-2*c),u=hr(o,r,e,i),f=hr(o+1,r,e,i),_=hr(o,r+1,e,i),v=hr(o+1,r+1,e,i);return(u*(1-h)+f*h)*(1-d)+(_*(1-h)+v*h)*d}function Zg(n=256){const t=document.createElement("canvas");t.width=n,t.height=n;const e=t.getContext("2d"),i=e.createImageData(n,n),s=i.data;for(let o=0;o<n;o++)for(let r=0;r<n;r++){const l=r/n,c=o/n,h=Uo(l,c,4,11)*.52+Uo(l,c,8,29)*.3+Uo(l,c,16,47)*.18,d=Math.max(0,Math.min(255,Math.floor(h*255))),u=(o*n+r)*4;s[u]=d,s[u+1]=d,s[u+2]=d,s[u+3]=255}e.putImageData(i,0,0);const a=new Ei(t);return a.wrapS=Si,a.wrapT=Si,a.needsUpdate=!0,a}function Jg(n=256){const t=document.createElement("canvas");t.width=n,t.height=n;const e=t.getContext("2d");e.fillStyle="#000000",e.fillRect(0,0,n,n),e.strokeStyle="#ffffff",e.lineCap="round";let i=4219;const s=()=>((i=i*16807%2147483647)-1)/2147483646;for(let o=0;o<12;o++){let r=s()*n,l=s()*n;e.lineWidth=1+s()*1.8,e.beginPath(),e.moveTo(r,l);for(let c=0;c<5;c++)r+=(s()-.5)*60,l+=(s()-.5)*60,e.lineTo(r,l);e.stroke()}const a=new Ei(t);return a.wrapS=Si,a.wrapT=Si,a.needsUpdate=!0,a}function Kg(n=7711){const s=document.createElement("canvas");s.width=512,s.height=512;const a=s.getContext("2d");let o=n;const r=()=>((o=o*16807%2147483647)-1)/2147483646,l=[],c=9;for(let f=0;f<c;f++){const _=(r()-.5)*16*Math.PI/180,v=f/c*Math.PI*2+_,g=76*(.6+r()*.8),p=11*(.75+r()*.5);l.push({ang:v,len:g,halfW:p})}const h=[.65,2.75,4.9],d=(f,_)=>{a.save(),a.globalAlpha=_,a.filter=f>0?`blur(${f}px)`:"none",a.strokeStyle="#ffffff",a.lineCap="round";const v=120,g=136;for(let p=0;p<v;p++){const x=p/v*Math.PI*2,w=(p+1.2)/v*Math.PI*2;let y=1;for(const b of h){const E=Math.abs(Math.atan2(Math.sin(x-b),Math.cos(x-b)));E<.24&&(y*=Math.max(0,(E-.08)/.16))}if(y<.05)continue;const A=13*(.55+.45*(.5+.5*Math.sin(x*3+.8)*Math.cos(x*2-.4)))*y;a.lineWidth=Math.max(1.2,A),a.beginPath(),a.arc(256,256,g,x,w),a.stroke()}for(const p of l){a.save(),a.translate(256,256),a.rotate(p.ang);const x=a.createLinearGradient(g-6,0,g+p.len,0);x.addColorStop(0,"rgba(255,255,255,0.95)"),x.addColorStop(.55,"rgba(255,255,255,0.65)"),x.addColorStop(.88,"rgba(255,255,255,0.18)"),x.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=x,a.beginPath(),a.moveTo(g-4,-p.halfW),a.quadraticCurveTo(g+p.len*.45,-p.halfW*.25,g+p.len,0),a.quadraticCurveTo(g+p.len*.45,p.halfW*.25,g-4,p.halfW),a.closePath(),a.fill(),a.restore()}a.restore()};d(7,.36),d(2,.65),d(0,1);const u=new Ei(s);return u.needsUpdate=!0,u}function Qg(n=512,t=7,e=5113){let i=e;const s=()=>((i=i*16807%2147483647)-1)/2147483646,a=[];for(let u=0;u<t;u++)for(let f=0;f<t;f++)a.push([(f+.15+s()*.7)/t,(u+.15+s()*.7)/t]);const o=document.createElement("canvas");o.width=n,o.height=n;const r=o.getContext("2d"),l=r.createImageData(n,n),c=l.data,h=1/t;for(let u=0;u<n;u++)for(let f=0;f<n;f++){const _=(f+.5)/n,v=(u+.5)/n,g=Math.floor(_*t),p=Math.floor(v*t);let x=9,w=9;for(let M=-2;M<=2;M++)for(let L=-2;L<=2;L++){const U=((g+L)%t+t)%t,k=((p+M)%t+t)%t,N=a[k*t+U],Y=N[0]+Math.floor((g+L)/t)*1,W=N[1]+Math.floor((p+M)/t)*1,J=Math.hypot(_-Y,v-W);J<x?(w=x,x=J):J<w&&(w=J)}const y=(w-x)/h,P=Math.exp(-Math.pow(y/.05,2)),A=Math.exp(-Math.pow(y/.14,2))*.25,b=.03+.05*(1-Math.min(1,x/h)),E=Math.min(1,P+A+b),S=(u*n+f)*4;c[S]=255,c[S+1]=255,c[S+2]=255,c[S+3]=Math.floor(E*255)}r.putImageData(l,0,0);const d=new Ei(o);return d.wrapS=Si,d.wrapT=Si,d.needsUpdate=!0,d}function tv(){const e=document.createElement("canvas");e.width=512,e.height=64;const i=e.getContext("2d"),s=i.createImageData(512,64),a=s.data;for(let r=0;r<512;r++){const l=r/511,c=1-Math.pow(Math.max(0,(l-.93)/.07),2),h=Math.pow(l,1.6),d=.18+.82*Math.pow(l,.7);for(let u=0;u<64;u++){const f=(u+.5)/64*2-1,_=Math.exp(-Math.pow(f/(.55*d),2)),v=Math.max(0,Math.min(1,_*h*c)),g=(u*512+r)*4;a[g]=255,a[g+1]=255,a[g+2]=255,a[g+3]=Math.floor(v*255)}}i.putImageData(s,0,0);const o=new Ei(e);return o.wrapS=mn,o.needsUpdate=!0,o}function ev(){const i=document.createElement("canvas");i.width=512,i.height=512;const s=i.getContext("2d"),a=(d,u)=>{s.save(),s.globalAlpha=u,s.filter=d>0?`blur(${d}px)`:"none",s.strokeStyle="#ffffff",s.fillStyle="#ffffff",s.lineCap="round";const f=96;for(let v=0;v<2;v++){const g=v===0?222:178;for(let p=0;p<f;p++){const x=p/f*Math.PI*2,w=(p+1.15)/f*Math.PI*2,y=(v===0?5.5:3.2)*(.35+.65*Math.pow(Math.sin(x*2+v),2));s.lineWidth=y,s.beginPath(),s.arc(256,256,g,x,w),s.stroke()}}for(let v=0;v<6;v++){const g=v/6*Math.PI*2+.12,p=g+Math.PI*.24;s.lineWidth=2.2+v%2*2.4,s.beginPath(),s.arc(256,256,134,g,p),s.stroke()}for(let v=0;v<8;v++){const g=v/8*Math.PI*2,p=(v+3)/8*Math.PI*2,x=256+Math.cos(g)*176,w=256+Math.sin(g)*176,y=256+Math.cos(p)*176,P=256+Math.sin(p)*176,A=(x+y)*.5,b=(w+P)*.5,E=s.createLinearGradient(x,w,y,P);E.addColorStop(0,"rgba(255,255,255,0.25)"),E.addColorStop(.5,"rgba(255,255,255,1)"),E.addColorStop(1,"rgba(255,255,255,0.25)"),s.strokeStyle=E,s.lineWidth=v%2===0?4.2:2.1,s.beginPath(),s.moveTo(x,w),s.quadraticCurveTo(A+(256-A)*.12,b+(256-b)*.12,y,P),s.stroke()}s.strokeStyle="#ffffff",s.lineJoin="round";const _=30;for(let v=0;v<_;v++){const g=v/_*Math.PI*2;s.save(),s.translate(256+Math.cos(g)*200,256+Math.sin(g)*200),s.rotate(g+Math.PI/2);const p=c[v%c.length];for(let x=0;x<p.length;x++){const[w,y,P,A]=p[x];s.lineWidth=x===0?3.2:2,s.beginPath(),s.moveTo(w*9,y*12),s.lineTo(P*9,A*12),s.stroke()}s.restore(),v%5===0&&(s.beginPath(),s.arc(256+Math.cos(g+Math.PI/_)*200,256+Math.sin(g+Math.PI/_)*200,3.2,0,Math.PI*2),s.fill())}s.restore()};let o=9157;const r=()=>((o=o*16807%2147483647)-1)/2147483646,l=()=>[-1,-.5,0,.5,1][Math.floor(r()*5)],c=[];for(let d=0;d<11;d++){const u=[[0,-1,0,1]],f=2+Math.floor(r()*2);for(let _=0;_<f;_++)u.push([l()*.9,l(),l()*.9,l()]);c.push(u)}a(5,.3),a(0,1);const h=new Ei(i);return h.needsUpdate=!0,h}function iv(){const i=document.createElement("canvas");i.width=512,i.height=512;const s=i.getContext("2d");let a=8821;const o=()=>((a=a*16807%2147483647)-1)/2147483646,r=[];for(let h=0;h<11;h++){const d=h/11*Math.PI*2+(o()-.5)*.35,u=[[256,256]];let f=d;for(let _=1;_<=6;_++){f+=(o()-.5)*.38;const v=_/6*(150+o()*88);u.push([256+Math.cos(f)*v,256+Math.sin(f)*v])}r.push({pts:u,w:3.5+o()*4.5})}const l=(h,d)=>{s.save(),s.globalAlpha=d,s.filter=h>0?`blur(${h}px)`:"none",s.strokeStyle="#ffffff",s.lineCap="round",s.lineJoin="miter";for(const u of r)for(let f=0;f<u.pts.length-1;f++){const _=1-f/u.pts.length;s.lineWidth=Math.max(1,u.w*_),s.beginPath(),s.moveTo(u.pts[f][0],u.pts[f][1]),s.lineTo(u.pts[f+1][0],u.pts[f+1][1]),s.stroke()}s.restore()};l(6,.38),l(0,1);const c=new Ei(i);return c.needsUpdate=!0,c}function dr(n="star_asymmetric"){const s=document.createElement("canvas");s.width=256,s.height=256;const a=s.getContext("2d");let o=n==="cross_flare"?1337:n==="diamond_cut"?7331:n==="frost_crystal"?9123:4242;const r=()=>((o=o*16807%2147483647)-1)/2147483646,l=a.createRadialGradient(128,128,2,128,128,56);l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(.38,"rgba(255,255,255,0.42)"),l.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=l,a.fillRect(0,0,256,256),a.fillStyle="#ffffff";const c=(d,u,f)=>{a.save(),a.translate(128,128),a.rotate(d),a.beginPath(),a.moveTo(-f*.5,0),a.lineTo(0,-f),a.lineTo(u,0),a.lineTo(0,f),a.closePath(),a.fill(),a.restore()};if(n==="cross_flare"){c(-Math.PI/2,124,9),c(Math.PI/2,118,9),c(0,108,7),c(Math.PI,108,7);for(let d=0;d<6;d++)c(r()*Math.PI*2,42+r()*58,2.5+r()*2.5)}else if(n==="diamond_cut"){c(-.42,125,10),c(-.42+Math.PI,125,10),c(1.15,76,5),c(1.15+Math.PI,72,5);for(let d=0;d<5;d++)c(r()*Math.PI*2,35+r()*50,2+r()*2)}else if(n==="frost_crystal"){for(let d=0;d<6;d++){const u=d/6*Math.PI*2+(r()-.5)*.14;c(u,78+r()*46,5.5+r()*3.5)}for(let d=0;d<6;d++)c(r()*Math.PI*2,36+r()*44,2.5)}else for(let d=0;d<11;d++){const u=d/11*Math.PI*2+(r()-.5)*.42;c(u,46+r()*78,2.5+r()*6.5)}const h=new Ei(s);return h.needsUpdate=!0,h}function ei(n="soft_orb"){const s=document.createElement("canvas");s.width=256,s.height=256;const a=s.getContext("2d");if(n==="soft_orb"){const r=a.createRadialGradient(128,128,2,128,128,122);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.24,"rgba(255,255,255,0.72)"),r.addColorStop(.58,"rgba(255,255,255,0.18)"),r.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=r,a.fillRect(0,0,256,256)}else if(n==="smoke_puff"){const r=[[0,0,96,.72],[-28,-14,68,.52],[26,12,70,.52],[10,-24,62,.48],[-18,22,60,.45]];for(const[l,c,h,d]of r){const u=a.createRadialGradient(128+l,128+c,4,128+l,128+c,h);u.addColorStop(0,`rgba(255,255,255,${d})`),u.addColorStop(.55,`rgba(255,255,255,${(d*.38).toFixed(2)})`),u.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=u,a.beginPath(),a.arc(128+l,128+c,h,0,Math.PI*2),a.fill()}}else if(n==="ring_thin"){const r=a.createRadialGradient(128,128,98,128,128,124);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.45,"rgba(255,255,255,0.95)"),r.addColorStop(.75,"rgba(255,255,255,0.3)"),r.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=r,a.fillRect(0,0,256,256)}else if(n==="slash_arc")for(let r=0;r<90;r++){const l=r/89,c=-Math.PI*.72+l*Math.PI*1.44,h=Math.sin(l*Math.PI),d=28*Math.pow(h,.8),u=96,f=128+Math.cos(c)*u,_=128+Math.sin(c)*u,v=a.createRadialGradient(f,_,1,f,_,Math.max(2,d));v.addColorStop(0,`rgba(255,255,255,${(.3+h*.7).toFixed(2)})`),v.addColorStop(.5,`rgba(255,255,255,${(h*.28).toFixed(2)})`),v.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=v,a.beginPath(),a.arc(f,_,Math.max(2,d),0,Math.PI*2),a.fill()}else if(n==="spark_streak"){a.save(),a.translate(128,128),a.scale(.52,1);const r=a.createRadialGradient(0,0,4,0,0,118);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.35,"rgba(255,255,255,0.78)"),r.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=r,a.beginPath(),a.arc(0,0,118,0,Math.PI*2),a.fill(),a.restore()}else if(n==="vortex"){a.strokeStyle="#ffffff";for(let r=0;r<5;r++){a.lineWidth=6,a.beginPath();for(let l=0;l<42;l++){const c=l/41,h=r*(Math.PI*2/5)+c*Math.PI*2.4,d=14+c*104,u=128+Math.cos(h)*d,f=128+Math.sin(h)*d;l===0?a.moveTo(u,f):a.lineTo(u,f)}a.stroke()}}else if(n==="note")a.filter="blur(4px)",a.fillStyle="rgba(255,255,255,0.45)",a.font="900 165px serif",a.textAlign="center",a.textBaseline="middle",a.fillText("♪",128,136),a.filter="none",a.fillStyle="#ffffff",a.fillText("♪",128,136);else if(n==="chevron"){const r=(l,c)=>{a.save(),a.filter=l?`blur(${l}px)`:"none",a.globalAlpha=c,a.strokeStyle="#ffffff",a.lineWidth=22,a.lineCap="round",a.lineJoin="round";for(const h of[-30,34])a.beginPath(),a.moveTo(66,128+h+40),a.lineTo(128,128+h-22),a.lineTo(190,128+h+40),a.stroke();a.restore()};r(10,.6),r(0,1)}else if(n==="bubble"){const r=a.createRadialGradient(128,128,40,128,128,110);r.addColorStop(0,"rgba(255,255,255,0.12)"),r.addColorStop(.8,"rgba(255,255,255,0.35)"),r.addColorStop(.93,"rgba(255,255,255,1)"),r.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=r,a.fillRect(0,0,256,256);const l=a.createRadialGradient(88,84,2,88,84,26);l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=l,a.fillRect(0,0,256,256)}else if(n==="cross")for(const[r,l]of[[10,.6],[0,1]])a.save(),a.filter=r?`blur(${r}px)`:"none",a.globalAlpha=l,a.fillStyle="#ffffff",a.fillRect(106,46,44,164),a.fillRect(46,106,164,44),a.restore();else if(n==="disc"){const r=a.createRadialGradient(128,128,0,128,128,124);r.addColorStop(0,"rgba(255,255,255,0.35)"),r.addColorStop(.82,"rgba(255,255,255,0.55)"),r.addColorStop(.95,"rgba(255,255,255,0.95)"),r.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=r,a.fillRect(0,0,256,256)}else if(n==="star4"){const r=a.createRadialGradient(128,128,2,128,128,60);r.addColorStop(0,"rgba(255,255,255,0.9)"),r.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=r,a.fillRect(0,0,256,256),a.fillStyle="#ffffff";for(let l=0;l<4;l++)a.save(),a.translate(128,128),a.rotate(l*Math.PI/2),a.beginPath(),a.moveTo(0,-120),a.quadraticCurveTo(7,-14,0,0),a.quadraticCurveTo(-7,-14,0,-120),a.fill(),a.restore()}else if(n==="petal"){a.save(),a.filter="blur(2px)";const r=a.createLinearGradient(128,18,128,238);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(1,"rgba(255,255,255,0.55)"),a.fillStyle=r,a.beginPath(),a.moveTo(128,240),a.bezierCurveTo(220,158,198,32,144,20),a.lineTo(128,42),a.lineTo(112,20),a.bezierCurveTo(58,32,36,158,128,240),a.fill(),a.restore()}else if(n==="blade"){const r=(l,c)=>{a.save(),a.filter=l?`blur(${l}px)`:"none",a.globalAlpha=c,a.fillStyle="#ffffff",a.beginPath(),a.moveTo(128,252),a.lineTo(141,88),a.lineTo(137,46),a.lineTo(119,46),a.lineTo(115,88),a.closePath(),a.fill(),a.fillRect(82,34,92,13),a.fillRect(122,4,12,32),a.restore()};r(9,.55),r(0,1)}else if(n==="flame_tongues"){const r=a.createImageData(256,256),l=r.data;for(let c=0;c<256;c++){const h=c/256,d=.55+.18*Math.sin(h*Math.PI*2*3+.4)+.12*Math.sin(h*Math.PI*2*7+1.7)+.07*Math.sin(h*Math.PI*2*13+2.9);for(let u=0;u<256;u++){const f=1-u/256,_=1-Math.min(1,Math.max(0,(f-(d-.22))/.22)),v=Math.min(1,f/.06),g=.55+.45*(1-f),p=Math.max(0,Math.min(1,_*v*g)),x=(u*256+c)*4;l[x]=255,l[x+1]=255,l[x+2]=255,l[x+3]=Math.floor(p*255)}}a.putImageData(r,0,0)}else if(n==="beam_grad"){const r=a.createLinearGradient(0,256,0,0);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.08,"rgba(255,255,255,1)"),r.addColorStop(.45,"rgba(255,255,255,0.78)"),r.addColorStop(.8,"rgba(255,255,255,0.22)"),r.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=r,a.fillRect(0,0,256,256)}const o=new Ei(s);return n==="flame_tongues"&&(o.wrapS=Si,o.wrapT=mn),o.needsUpdate=!0,o}const nv=`
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewDir;

  void main() {
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`,sv=`
  uniform sampler2D uMask;
  uniform sampler2D uNoise;
  uniform vec3 uColorMain;
  uniform vec3 uColorCore;
  uniform vec3 uColorGlow;
  uniform float uShellMode;
  uniform float uSlashMode;
  uniform float uRadialFade;
  uniform float uSweep;
  uniform float uArc;
  uniform float uSlashThick;
  uniform vec2 uMaskRepeat;
  uniform vec2 uMaskScroll;
  uniform float uAlpha;
  uniform float uTime;
  uniform vec2 uScroll;
  uniform float uNoiseScale;
  uniform float uNoiseStrength;
  uniform float uErosion;
  uniform float uErosionSoft;
  uniform float uCoreBoost;
  uniform float uUseFresnel;
  uniform float uFresnelPower;
  uniform float uTopTaper;
  uniform float uRingMode;
  uniform float uTipErode;

  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewDir;

  void main() {
    float field = 0.0;
    vec2 noiseUv = vUv * uNoiseScale + uScroll * uTime;
    float n = texture2D(uNoise, noiseUv).r;
    vec2 p = vUv * 2.0 - 1.0;
    float rad = length(p);

    if (uRingMode > 0.5) {
      float ang = atan(p.y, p.x) / 6.2831853 + 0.5;
      float angNoise = texture2D(uNoise, vec2(ang * 3.0 + uTime * 0.25, 0.35 + uTime * 0.12)).r;
      float gapNoise = texture2D(uNoise, vec2(ang * 3.0 - uTime * 0.12, 0.72)).r;

      float halfThick = 0.11 * (0.55 + 0.45 * angNoise);
      float distFromBand = abs(rad - 0.74);
      // Soft feathered ring edges (no hard white line!)
      float edgeMask = 1.0 - smoothstep(halfThick * (1.0 - uErosion * 0.75) * 0.4, halfThick + 0.085, distFromBand);
      float gapMask = smoothstep(0.16 + uErosion * 0.42, 0.38 + uErosion * 0.42, gapNoise);
      field = edgeMask * gapMask * mix(0.65, 1.15, n);
    } else if (uSlashMode > 0.5) {
      // Anime crescent slash: razor-bright outer edge, body fading inward, tapered ends,
      // head sweeps along the arc then the tail retracts behind it (uSweep = 0..1 over life)
      float ang = atan(p.y, p.x);
      float s = (ang + uArc * 3.14159265) / (uArc * 6.2831853); // 0 = tail end, 1 = head end
      if (s < 0.0 || s > 1.0) discard;
      float head = min(1.0, uSweep / 0.2) * 1.06;
      float tail = clamp((uSweep - 0.28) / 0.72, 0.0, 1.0) * 1.15;
      float reveal = (1.0 - smoothstep(head - 0.06, head, s)) * smoothstep(tail, tail + 0.3, s);
      float profile = pow(sin(3.14159265 * s), 0.55) * (0.35 + 0.65 * s);
      float thick = uSlashThick * profile;
      float d = 0.86 - rad; // distance inward from the outer edge
      float outerAA = smoothstep(-0.012, 0.004, d);
      float body = pow(smoothstep(0.0, 1.0, clamp(1.0 - d / max(thick, 0.001), 0.0, 1.0)), 1.15) * step(0.0, d);
      float halo = exp(-pow(max(-d, 0.0) / 0.05, 2.0)) * 0.35 * smoothstep(0.02, 0.2, profile); // soft glow just outside the edge
      float edge = exp(-pow(d / 0.014, 2.0)) * smoothstep(0.02, 0.2, profile);
      float streak = smoothstep(0.62, 0.92, texture2D(uNoise, vec2(rad * 5.0, s * 0.35 - uTime * 0.6)).r) * body * 0.45;
      float breakup = mix(1.0, n * 1.3, 0.55 * clamp(d / max(thick, 0.001), 0.0, 1.0));
      field = (max(body * breakup + streak, edge * 1.1) * outerAA + halo) * reveal;
    } else if (uShellMode > 0.5) {
      vec4 texel = texture2D(uMask, vUv * uMaskRepeat + uMaskScroll * uTime);
      float cracks = texel.a * texel.r;
      float ndv = abs(dot(normalize(vNormalView), normalize(vViewDir)));
      float rim = pow(1.0 - ndv, 2.4);
      // crack lines carry the energy, rim adds the silhouette, interior stays a faint haze
      field = cracks * mix(0.55, 1.05, n) * (0.55 + rim * 0.9) + rim * 0.62 + 0.02;
      // fade the dome foot into the ground ring and keep the cap softer
      field *= smoothstep(0.0, 0.06, vUv.y);
    } else {
      vec4 texel = texture2D(uMask, vUv * uMaskRepeat + uMaskScroll * uTime);
      float mask = texel.a * texel.r;
      if (mask < 0.01) discard;
      field = mask * mix(1.0, 0.4 + n * 0.95, uNoiseStrength);
    }

    if (uRadialFade > 0.5) {
      field *= 1.0 - smoothstep(0.55, 0.98, rad); // tiled ground patches fade out to a soft round edge
    }

    if (uTopTaper > 0.5) {
      float vFade = smoothstep(0.0, 0.1, vUv.y) * (1.0 - smoothstep(0.35, 1.0, vUv.y));
      field *= vFade;
    }

    float fresnelCore = 1.0;
    if (uUseFresnel > 0.5) {
      float ndotv = abs(dot(normalize(vNormalView), normalize(vViewDir)));
      float edgeSoft = pow(ndotv, uFresnelPower);
      field *= edgeSoft;
      fresnelCore = smoothstep(0.68, 0.98, ndotv);
    }

    // Tip-inward erosion for Radiant Spike Halo: outer spike tips dissolve first, moving inward toward ring!
    float localErosion = uErosion;
    if (uTipErode > 0.5) {
      float tipBias = smoothstep(0.52, 0.96, rad) * 0.55;
      localErosion = clamp(uErosion + tipBias * uErosion, 0.0, 1.05);
    }

    float soft = max(0.03, uErosionSoft);
    float dissolved = smoothstep(localErosion - soft, localErosion + soft, field);
    float lifeEnergy = dissolved * uAlpha;
    float finalAlpha = lifeEnergy * pow(clamp(field, 0.0, 1.0), 1.3);
    if (finalAlpha < 0.005) discard;

    // 3-band heat ramp: glow (edges) -> main (body) -> HDR core (hottest centre)
    float heat = clamp(field, 0.0, 1.0);
    float life = clamp(lifeEnergy, 0.0, 1.0);
    vec3 glowCol = uColorGlow * (0.75 + 0.25 * life);
    vec3 bodyCol = mix(glowCol, uColorMain * 1.12, smoothstep(0.05, 0.6, heat));
    float coreMask = smoothstep(0.74, 0.98, heat) * fresnelCore * pow(life, 1.2);
    vec3 hotCore = uColorCore * uCoreBoost;
    vec3 col = mix(bodyCol, hotCore, coreMask) * (0.55 + 0.45 * life);

    gl_FragColor = vec4(col, finalAlpha);
  }
`;function av({maskTex:n,noiseTex:t,colorMain:e="#ffaa33",colorCore:i="#ffffff",alpha:s=1,scrollX:a=0,scrollY:o=-.5,noiseScale:r=2,noiseStrength:l=.55,erosion:c=.08,erosionSoft:h=.16,coreBoost:d=1.45,useFresnel:u=!1,fresnelPower:f=1.6,topTaper:_=!1,ringMode:v=!1,tipErode:g=!1,additive:p=!0,colorGlow:x=null,shellMode:w=!1,slashMode:y=!1,radialFade:P=!1,arc:A=.6,slashThick:b=.24,maskRepeat:E=[1,1],maskScroll:S=[0,0]}){return new be({vertexShader:nv,fragmentShader:sv,uniforms:{uMask:{value:n},uNoise:{value:t},uColorMain:{value:new dt(e)},uColorCore:{value:new dt(i)},uAlpha:{value:s},uTime:{value:0},uScroll:{value:new tt(a,o)},uNoiseScale:{value:r},uNoiseStrength:{value:l},uErosion:{value:c},uErosionSoft:{value:h},uCoreBoost:{value:d},uUseFresnel:{value:u?1:0},uFresnelPower:{value:f},uTopTaper:{value:_?1:0},uRingMode:{value:v?1:0},uTipErode:{value:g?1:0},uColorGlow:{value:new dt(x||e)},uShellMode:{value:w?1:0},uSlashMode:{value:y?1:0},uRadialFade:{value:P?1:0},uSweep:{value:.5},uArc:{value:A},uSlashThick:{value:b},uMaskRepeat:{value:new tt(E[0],E[1])},uMaskScroll:{value:new tt(S[0],S[1])}},transparent:!0,depthWrite:!1,blending:p?Ie:si,side:Be})}function No(n,t){if(!n||n.length===0)return 1;if(n.length===1)return n[0].v;const e=Math.max(0,Math.min(1,t));if(e<=n[0].t)return n[0].v;for(let i=0;i<n.length-1;i++){const s=n[i],a=n[i+1];if(e<=a.t){const o=Math.max(1e-4,a.t-s.t);return s.v+(a.v-s.v)*((e-s.t)/o)}}return n[n.length-1].v}const Eh=new dt,Ah=new dt;function rv(n,t,e){if(!n||n.length===0)return e.set("#ffaa33");if(n.length===1)return e.set(n[0].hex);const i=Math.max(0,Math.min(1,t));if(i<=n[0].t)return e.set(n[0].hex);for(let s=0;s<n.length-1;s++){const a=n[s],o=n[s+1];if(i<=o.t){const r=Math.max(1e-4,o.t-a.t);return Eh.set(a.hex),Ah.set(o.hex),e.copy(Eh).lerp(Ah,(i-a.t)/r)}}return e.set(n[n.length-1].hex)}function ur(n){let t=n%2147483647;return t<=0&&(t+=2147483646),()=>(t=t*16807%2147483647,(t-1)/2147483646)}function Th(n,t){const e=new Zl(n,0),i=e.attributes.position,s=new F,a=new Map;for(let o=0;o<i.count;o++){s.fromBufferAttribute(i,o);const r=`${Math.round(s.x*100)},${Math.round(s.y*100)},${Math.round(s.z*100)}`;a.has(r)||a.set(r,.7+t()*.6);const l=a.get(r);i.setXYZ(o,s.x*l,s.y*l,s.z*l)}return e.computeVertexNormals(),e}function Ch(n,t,e,i=3,s=.6){const a=new Gn({color:new dt(n||"#2a2420"),roughness:.9,metalness:.05,emissive:new dt(t||"#ff5a14"),emissiveMap:e,emissiveIntensity:1.5,blending:si,transparent:!1,depthWrite:!0});return a.onBeforeCompile=o=>{o.uniforms.uRimColor={value:new dt(t||"#ff7b24")},o.uniforms.uRimPower={value:i},o.uniforms.uRimIntensity={value:s},o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
      uniform vec3 uRimColor;
      uniform float uRimPower;
      uniform float uRimIntensity;`),o.fragmentShader=o.fragmentShader.replace("#include <dithering_fragment>",`float rimNdotV = clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);
       float rimFactor = pow(1.0 - rimNdotV, uRimPower) * uRimIntensity;
       gl_FragColor.rgb += uRimColor * rimFactor;
       #include <dithering_fragment>`)},a}const Ri=new dt,ts=new F,Ls=new F;new dt("#ffffff");new dt("#ffe266");new dt("#ff6a14");const Oo=new dt;class ov{constructor(t){this.container=t,this.scene=new sg,this.scene.background=new dt("#14100f"),this.scene.fog=new Xl("#14100f",.05);const e=t.clientWidth||800,i=t.clientHeight||480;this.camera=new xi(44,e/i,.1,120),this.camera.position.set(4.8,3.6,5.8),this.renderer=new ng({antialias:!0,preserveDrawingBuffer:!0}),this.renderer.setSize(e,i),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.toneMapping=Wh,this.renderer.toneMappingExposure=1,t.appendChild(this.renderer.domElement),this.controls=new Rg(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.07,this.controls.target.set(0,.85,0),this.controls.update(),this.composer=new qg(this.renderer),this.composer.addPass(new $g(this.scene,this.camera)),this.bloomPass=new Qs(new tt(e,i),.7,.45,.85),this.composer.addPass(this.bloomPass);const s=new T0("#3a3040","#120c08",.42);this.scene.add(s);const a=new P0("#c8b8a8",.35);a.position.set(5,9,4),this.scene.add(a),this.impactLight=new xh("#ff7b24",0,14,1.7),this.impactLight.position.set(0,1.1,0),this.scene.add(this.impactLight),this.effectLight=new xh("#ff8a2a",0,11,1.5),this.effectLight.position.set(0,1.3,0),this.scene.add(this.effectLight),this._lightCol=new dt,this._layerCol=new dt,this._glowCol=new dt,this._spA=new dt("#ffffff"),this._spB=new dt("#ffe266"),this._spC=new dt("#ff6a14"),this.animeStep=!1;const o=new zt(40,40),r=new Gn({color:"#5a4a40",roughness:.92,metalness:.04});this.floor=new st(o,r),this.floor.rotation.x=-Math.PI/2,this.floor.position.y=-.01,this.scene.add(this.floor),this.grid=new Tg(24,24,"#6a7590","#454e66"),this.grid.material.transparent=!0,this.grid.material.opacity=.15,this.grid.visible=!1,this.scene.add(this.grid),this.texNoise=Zg(256),this.texRune=ev(),this.texGroundCrack=iv(),this.texRockCracks=Jg(256),this.texSpikeHalo=Kg(7711),this.texSoftOrb=ei("soft_orb"),this.texSmokePuff=ei("smoke_puff"),this.texRingThin=ei("ring_thin"),this.texSlashArc=ei("slash_arc"),this.texSparkStreak=ei("spark_streak"),this.texVortex=ei("vortex"),this.texNote=ei("note"),this.texBeamGrad=ei("beam_grad"),this.texVoronoi=Qg(512,7),this.texRibbon=tv(),this.texChevron=ei("chevron"),this.texStar=ei("star4"),this.texPetal=ei("petal"),this.texBlade=ei("blade"),this.texFlame=ei("flame_tongues"),this.texCross=ei("cross"),this.texDisc=ei("disc"),this.texBubble=ei("bubble"),this.flashTextures={star_asymmetric:dr("star_asymmetric"),cross_flare:dr("cross_flare"),diamond_cut:dr("diamond_cut"),frost_crystal:dr("frost_crystal")},this.shakeOffset=new F,this.vfxRoot=new Ht,this.scene.add(this.vfxRoot),this.layerObjects=new Map,this.mirror=!1,this._onResize=()=>this.resize(),window.addEventListener("resize",this._onResize)}resize(){const t=this.container.clientWidth||800,e=this.container.clientHeight||480;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e),this.composer.setSize(t,e)}setGridVisible(t){this.grid.visible=t}setAnimeStep(t){this.animeStep=!!t}setBloomStrength(t){this.bloomPass.strength=Number(t)}setCameraPreset(t){if(t==="front")this.camera.position.set(0,1.8,7.2),this.controls.target.set(0,1,0);else if(t==="top")this.camera.position.set(.01,8.2,.01),this.controls.target.set(0,0,0);else if(t==="game"){const i=50*Math.PI/180;this.camera.position.set(0,.9+9.2*Math.sin(i),9.2*Math.cos(i)),this.controls.target.set(0,.9,0)}else this.camera.position.set(4.8,3.6,5.8),this.controls.target.set(0,.85,0);this.controls.update()}disposeLayerObj(t){t.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material.forEach(i=>i.dispose()):e.material.dispose())}),this.vfxRoot.remove(t)}rebuildLayers(t){for(const e of this.layerObjects.values())this.disposeLayerObj(e);this.layerObjects.clear();for(let e=0;e<t.length;e++){const i=t[e],s=this.buildLayerMesh(i,e+1);this.vfxRoot.add(s),this.layerObjects.set(i.id,s)}}makeShaderMat(t,e,i={}){return av({maskTex:e,noiseTex:this.texNoise,colorMain:t.colorMain||"#ffaa33",colorCore:t.colorCore||"#ffffff",alpha:t.opacity??.95,scrollX:i.scrollX??t.uvScrollX??.15,scrollY:i.scrollY??t.uvScrollY??-.6,noiseScale:i.noiseScale??t.noiseScale??2.2,noiseStrength:i.noiseStrength??t.noiseStrength??.55,erosion:.08,erosionSoft:t.erosionSoft??.16,coreBoost:i.coreBoost??t.coreBoost??1.55,useFresnel:!!i.useFresnel,fresnelPower:i.fresnelPower??1.8,topTaper:!!i.topTaper,ringMode:!!i.ringMode,tipErode:!!i.tipErode,additive:i.additive??t.additive!==!1,colorGlow:t.colorGlow||t.colorMain,shellMode:!!i.shellMode,maskRepeat:i.maskRepeat||[1,1],maskScroll:i.maskScroll||[0,0],slashMode:!!i.slashMode,radialFade:!!i.radialFade,arc:i.arc??.6,slashThick:i.slashThick??.24})}buildSubEmitter(t,e){const i=t.subEmitter;if(!i||!i.enabled)return null;const s=ur(e*3571+97),a=new Ht,o=Math.max(4,Math.min(80,Math.round(i.count||48))),r=i.kind||"sparks",l=r==="inward",c=((i.sizeMin??.1)+(i.sizeMax??.28))*.5,h=((i.speedMin??2)+(i.speedMax??5.5))*.5,d=((i.lifeMin??.35)+(i.lifeMax??.85))*.5,u=[],f=_=>{const v=_==="dust",g=_==="embers",p=v?this.texSmokePuff:g?this.texSoftOrb:this.texSparkStreak,x=new fn({map:p,color:new dt(v?"#6b5a4a":"#ffffff").multiplyScalar(v?1:1.35),transparent:!0,opacity:v?.52:.95,blending:v?si:Ie,depthWrite:!1}),w=new In(x),y=s()*Math.PI*2,P=(v?.62:g?.13:c)*(.5+s()*1),A=(v?2.4:g?1.1:h)*(.5+s()*1),b=(v?.85:g?.95:d)*(.5+s()*1),E=v?.08+s()*.12:l?(s()-.3)*.9:g?.7+s()*.9:.2+s()*1.05;w.userData={vx:Math.cos(y)*A*(v?1.1:.85),vy:E*A,vz:Math.sin(y)*A*(v?1.1:.85),startR:(1.5+s()*1.8)*(t.radius||1.4),ang:y,elev:E,sz:P,life:Math.max(.22,Math.min(1,b)),delay:_==="sparks"?s()*.025:g?.05+s()*.25:v?s()*.05:s()*.18,rot0:s()*Math.PI*2,rotSpd:v?(s()-.5)*1.4:(s()-.5)*4,drag:i.drag??2.4,gravity:i.gravity??3.2,stretch:i.stretch??.08,dustAlpha:.4+s()*.2,kind:_},a.add(w),u.push(w)};for(let _=0;_<o;_++)f(r);if(r==="sparks"){const _=i.emberCount??12;for(let v=0;v<_;v++)f("embers")}return a.userData.subParts=u,a}buildLayerMesh(t,e){const i=new Ht,s=new Ht;i.add(s),i.userData.mainGroup=s;const a=t.radius||1.4,o=Math.max(1,Math.round(t.count||8)),r=ur(e*7919);switch(t.type){case"spike_halo":{const c=new st(new zt(a*2.8,a*2.8),this.makeShaderMat(t,this.texSpikeHalo,{noiseStrength:.45,tipErode:!0}));s.add(c);const h=new st(new zt(a*1.68,a*1.68),this.makeShaderMat(t,this.texSoftOrb,{ringMode:!0,coreBoost:.75,scrollY:.6}));h.position.z=.03,s.add(h),i.userData.counterRing=h;break}case"ring":case"double_ring":{const c=t.type==="double_ring"?2:1;for(let h=0;h<c;h++){const d=h===0?1:.68,u=new st(new zt(a*2.5*d,a*2.5*d),this.makeShaderMat(t,this.texSoftOrb,{ringMode:!0,scrollY:-.75*(h+1)}));u.rotation.x=-Math.PI/2,u.position.y=h*.12,s.add(u)}if(t.phase==="anticipation"){const h=new st(new zt(a*.75,a*.75),this.makeShaderMat(t,this.texSoftOrb,{noiseStrength:.25,coreBoost:1}));h.position.y=.95,i.userData.anticipationCore=h,i.add(h)}break}case"rune":{const c=new st(new zt(a*2.4,a*2.4),this.makeShaderMat(t,this.texRune,{noiseScale:2.4,scrollX:.08,scrollY:-.18}));c.rotation.x=-Math.PI/2,s.add(c);break}case"ground_crack":{const c=new st(new zt(a*2.5,a*2.5),this.makeShaderMat(t,this.texGroundCrack,{noiseScale:2,noiseStrength:.4,scrollX:0,scrollY:-.15}));c.rotation.x=-Math.PI/2,s.add(c);break}case"portal_vortex":{const c=new st(new zt(a*2.6,a*2.6),this.makeShaderMat(t,this.texVortex,{scrollX:.35,scrollY:-.55}));s.add(c);break}case"slash":case"double_slash":case"vertical_slash":case"spin_slash":case"crescent_wave":{const c=t.type==="spin_slash"?.85:Math.max(.15,Math.min(.95,(t.arcDeg||200)/360)),h=(d=1)=>{const u=new st(new zt(a*2.4*d,a*2.4*d),this.makeShaderMat(t,this.texSoftOrb,{slashMode:!0,arc:c,slashThick:t.slashThick??.32,scrollX:.9,scrollY:-.35,noiseStrength:.5,coreBoost:Math.max(1.6,t.coreBoost||1.9)}));return u.rotation.x=-Math.PI/2,u};if(t.type==="double_slash"){const d=h(1);d.rotation.z=.42;const u=h(.96);u.rotation.z=-.42,u.rotation.y=Math.PI*.55,s.add(d,u)}else if(t.type==="vertical_slash"){const d=h(1.1);d.rotation.z=Math.PI/2,s.add(d)}else if(t.type==="spin_slash")for(let d=0;d<2;d++){const u=h(.9+d*.18);u.position.y=(d-.5)*.3,u.rotation.y=d*Math.PI,s.add(u)}else{const d=h(1.05);t.type==="crescent_wave"&&(d.rotation.z=Math.PI/2,i.userData.forwardMove=!0),s.add(d)}break}case"beam":case"pillar_ring":{const c=(h,d)=>{const u=new Ht,f=new st(new ni(h*.18,h*.95,d,28,1,!0),this.makeShaderMat(t,this.texBeamGrad,{useFresnel:!0,fresnelPower:2.2,topTaper:!0,scrollY:-1.45,noiseStrength:.65,coreBoost:.85}));f.position.y=d*.5;const _=new st(new ni(h*.04,h*.24,d,18,1,!0),this.makeShaderMat(t,this.texBeamGrad,{useFresnel:!0,fresnelPower:1.2,topTaper:!0,scrollY:-2.1,noiseStrength:.35,coreBoost:Math.max(1.4,t.coreBoost||1.75)}));_.position.y=d*.5;const v=new st(new zt(h*1.9,h*1.9),this.makeShaderMat(t,this.texSoftOrb,{noiseStrength:.45,coreBoost:.9}));return v.rotation.x=-Math.PI/2,v.position.y=.04,u.add(f,_,v),u};if(t.type==="pillar_ring"){const h=Math.max(3,Math.min(10,o));for(let d=0;d<h;d++){const u=d/h*Math.PI*2,f=c(.32,5.5);f.position.set(Math.cos(u)*a,0,Math.sin(u)*a),s.add(f)}}else s.add(c(a,8.5));break}case"laser_ray":case"spear_thrust":{const h=new st(new ni(a*.14,a*.42,7.5,22,1,!0),this.makeShaderMat(t,this.texBeamGrad,{useFresnel:!0,fresnelPower:2,topTaper:!0,scrollY:-2,coreBoost:.85}));h.rotation.z=-Math.PI/2,h.position.x=7.5*.5;const d=new st(new ni(a*.04,a*.14,7.5,14,1,!0),this.makeShaderMat(t,this.texBeamGrad,{useFresnel:!0,fresnelPower:1.1,topTaper:!0,scrollY:-2.6,coreBoost:1.75}));d.rotation.z=-Math.PI/2,d.position.x=7.5*.5,s.add(h,d),t.type==="spear_thrust"&&(i.userData.forwardMove=!0);break}case"tornado":case"helix_pillar":case"cone_blast":{const h=new st(new ni(a*1.15,a*.25,5.8,28,1,!0),this.makeShaderMat(t,this.texBeamGrad,{useFresnel:!0,fresnelPower:1.6,topTaper:!0,scrollX:1.4,scrollY:-1.8,noiseScale:3.2,noiseStrength:.82}));h.position.y=5.8*.5,s.add(h);break}case"starburst":{const c=this.flashTextures[t.flashStyle]||this.flashTextures.star_asymmetric,h=new st(new zt(a*2.4,a*2.4),this.makeShaderMat(t,c,{noiseStrength:.2,coreBoost:Math.max(1.9,t.coreBoost||2.3)}));i.userData.billboard=!0,s.add(h);const d=new st(new zt(a*2.8,a*2.8),this.makeShaderMat(t,this.texRingThin,{noiseStrength:.25,coreBoost:1.25}));d.rotation.x=-Math.PI/2,d.position.y=-(t.posY||0)+.05;const u=new st(new zt(a*2.2,a*2.2),this.makeShaderMat(t,this.texSoftOrb,{noiseStrength:.2,coreBoost:.85}));u.rotation.x=-Math.PI/2,u.position.y=-(t.posY||0)+.03,i.userData.impactGround=new Ht,i.userData.impactGround.add(d,u),i.add(i.userData.impactGround);break}case"orb":{const c=new st(new zt(a*2.2,a*2.2),this.makeShaderMat(t,this.texSoftOrb,{noiseStrength:.5,scrollY:-.9}));i.userData.billboard=!0,s.add(c);break}case"hex_shield":{const c=new st(new Vn(a,48,24,0,Math.PI*2,0,Math.PI/2),this.makeShaderMat(t,this.texVoronoi,{shellMode:!0,maskRepeat:[4,2],maskScroll:[.015,.03],noiseScale:3,noiseStrength:.5,scrollY:-.25}));s.add(c);const h=new st(new zt(a*2.1/.74,a*2.1/.74),this.makeShaderMat(t,this.texSoftOrb,{ringMode:!0,coreBoost:Math.max(1.6,t.coreBoost||1.8),scrollY:-.5}));h.rotation.x=-Math.PI/2,h.position.y=.03,s.add(h),i.userData.noSpin=!0;break}case"orbit_rings":{i.userData.ribbons=[];const c=Math.max(1,Math.min(4,Math.round(t.count||2)));for(let h=0;h<c;h++){const d=a*(1+h*.12),u=Math.PI*(1.15+r()*.35),f=a*(.07+r()*.03),_=this.makeRibbonGeometry(d,u,f,72),v=new st(_,this.makeShaderMat(t,this.texRibbon,{noiseStrength:.25,coreBoost:Math.max(1.3,t.coreBoost||1.6),scrollX:-.6,scrollY:0})),g=new Ht;g.rotation.set((r()-.5)*.7,r()*Math.PI*2,(r()-.5)*.7),g.position.y=(h-(c-1)/2)*.25*a,g.add(v),s.add(g),i.userData.ribbons.push({mesh:v,speed:(1.6+r()*1.2)*(h%2===0?1:-1),phase:r()*Math.PI*2})}i.userData.noSpin=!0;break}case"music_notes":{const c=Math.max(3,Math.min(20,o));for(let h=0;h<c;h++){const d=h/c*Math.PI*2,u=new In(new fn({map:this.texNote,color:new dt(h%2===0?t.colorMain:t.colorCore).multiplyScalar(1.35),transparent:!0,opacity:.95,blending:Ie,depthWrite:!1})),f=a*(.55+h%3*.22);u.position.set(Math.cos(d)*f,.25+h%4*.45,Math.sin(d)*f),u.scale.set(.55,.55,.55),s.add(u)}break}case"lightning":{i.userData.lightning={bolts:Math.max(1,Math.min(8,o)),key:-1,seed:e},i.userData.noSpin=!0;break}case"sword_rain":{i.userData.swords=[];const c=Math.max(3,Math.min(24,o));for(let h=0;h<c;h++){const d=new Ht,u=a*(.95+r()*.35);for(let g=0;g<2;g++){const p=new st(new zt(u*.42,u),this.makeShaderMat(t,this.texBlade,{noiseStrength:.2,coreBoost:Math.max(1.5,t.coreBoost||1.8)}));p.position.y=u*.5,p.rotation.y=g*(Math.PI/2),d.add(p)}const f=new st(new zt(a*1.1,a*1.1),this.makeShaderMat(t,this.texRingThin,{noiseStrength:.2,coreBoost:1.3}));f.rotation.x=-Math.PI/2,f.position.y=.04,s.add(d,f);const _=r()*Math.PI*2,v=Math.sqrt(r())*a*1.4;i.userData.swords.push({sg:d,ring:f,x:Math.cos(_)*v,z:Math.sin(_)*v,tilt:(r()-.5)*.35,yaw:r()*Math.PI,delay:h/c*.45+r()*.05,sink:u*.32})}i.userData.noSpin=!0;break}case"meteor":{const c=a*.32,h=new st(Th(c,r),Ch("#2a2420",t.colorGlow||"#ff5a14",this.texRockCracks,2.2,1.4));h.material.emissiveIntensity=3;const d=new st(new zt(c*5,c*5),this.makeShaderMat(t,this.texSoftOrb,{noiseStrength:.5,coreBoost:1.4})),u=[];for(let f=0;f<16;f++){const _=new In(new fn({map:this.texSoftOrb,transparent:!0,blending:Ie,depthWrite:!1}));s.add(_),u.push(_)}s.add(h,d),i.userData.meteor={rock:h,shell:d,trail:u,rockR:c},i.userData.noSpin=!0;break}case"flame_wall":{for(let c=0;c<2;c++){const h=a*(c===0?1:1.08),d=a*(c===0?1.05:.8),u=new st(new ni(h,h,d,48,1,!0),this.makeShaderMat(t,this.texFlame,{maskRepeat:[c===0?7:5,1],maskScroll:[c===0?.06:-.09,0],scrollX:.1,scrollY:-1.6,noiseScale:3,noiseStrength:.7,coreBoost:c===0?Math.max(1.4,t.coreBoost||1.6):1}));u.position.y=d*.5,s.add(u)}i.userData.noSpin=!0;break}case"ground_cells":{for(let c=0;c<2;c++){const h=new st(new zt(a*2.2,a*2.2),this.makeShaderMat(t,this.texVoronoi,{radialFade:!0,maskRepeat:c===0?[2.2,2.2]:[3.6,3.6],maskScroll:c===0?[.012,.018]:[-.02,.01],noiseScale:2.4,noiseStrength:.6,scrollX:.05,scrollY:-.12,coreBoost:c===0?Math.max(1.2,t.coreBoost||1.4):.9}));h.rotation.x=-Math.PI/2,h.rotation.z=c*.7,h.position.y=.02+c*.01,s.add(h)}break}case"flame_patch":{const c=Math.max(3,Math.min(24,o));for(let h=0;h<c;h++){const d=r()*Math.PI*2,u=Math.sqrt(r())*a*.85,f=.1+r()*.12,_=.55+r()*.6,v=new st(new ni(f*.25,f,_,16,1,!0),this.makeShaderMat(t,this.texFlame,{maskRepeat:[2+Math.floor(r()*2),1],maskScroll:[(r()-.5)*.4,0],scrollX:r()*.3,scrollY:-1.8-r(),noiseScale:3,noiseStrength:.7,coreBoost:Math.max(1.3,t.coreBoost||1.5)}));v.position.set(Math.cos(d)*u,_*.5,Math.sin(d)*u),s.add(v)}i.userData.noSpin=!0;break}case"crystal_cluster":{i.userData.crystals=[];const c=Math.max(3,Math.min(24,o));for(let h=0;h<c;h++){const d=r()*Math.PI*2,u=Math.sqrt(r())*a,f=.1+r()*.1,_=.3+r()*.45,v=new st(new Sa(1,0),this.makeShaderMat(t,this.texBeamGrad,{useFresnel:!0,fresnelPower:1.1,noiseStrength:.35,coreBoost:Math.max(1.3,t.coreBoost||1.5)})),g=new Ht;g.position.set(Math.cos(d)*u,0,Math.sin(d)*u),g.rotation.set(Math.sin(d)*.45*(u/a),r()*Math.PI,-Math.cos(d)*.45*(u/a)),v.scale.set(f,_,f),v.position.y=_*.55,g.add(v),s.add(g),i.userData.crystals.push({pivot:g,delay:r()*.25})}i.userData.noSpin=!0;break}case"smoke_cloud":case"bubbles":{i.userData.motes=this.buildMotes(s,t,t.type==="smoke_cloud"?"smoke":"bubble",r),i.userData.noSpin=!0;break}case"projectile_fire":case"projectile_ice":case"projectile_arcane":{const c=t.type==="projectile_ice",h=Math.max(1,Math.min(7,t.count&&t.count<8?t.count:1));i.userData.projectiles=[];for(let d=0;d<h;d++){const u=new Ht;if(c){const g=new st(new Sa(1,0),this.makeShaderMat(t,this.texBeamGrad,{useFresnel:!0,fresnelPower:1,noiseStrength:.3,coreBoost:1.8}));g.scale.set(a*.42,a*.11,a*.11),u.add(g)}const f=new st(new zt(a*(c?.8:1.15),a*(c?.8:1.15)),this.makeShaderMat(t,this.texSoftOrb,{noiseStrength:c?.2:.75,scrollY:-2.4,scrollX:.6,coreBoost:Math.max(1.8,t.coreBoost||2)}));u.add(f);const _=[];for(let g=0;g<18;g++){const p=new In(new fn({map:c?this.texStar:this.texSoftOrb,transparent:!0,blending:Ie,depthWrite:!1}));s.add(p),_.push(p)}s.add(u);const v=h===1?0:(d/(h-1)-.5)*2.4;i.userData.projectiles.push({head:u,glow:f,trail:_,spread:v,delay:d*.05,wave:t.projWave||0,phase:r()*6.28})}i.userData.noSpin=!0;break}case"telegraph_circle":{const c=new st(new zt(a*2.24,a*2.24),this.makeShaderMat(t,this.texRingThin,{noiseStrength:.15,coreBoost:1.2}));c.rotation.x=-Math.PI/2;const h=new st(new zt(a*2.06,a*2.06),this.makeShaderMat(t,this.texDisc,{noiseStrength:.25,coreBoost:.9,scrollX:.05,scrollY:-.1}));h.rotation.x=-Math.PI/2,h.position.y=.01,s.add(c,h),i.userData.telegraph={rim:c,fill:h},i.userData.noSpin=!0;break}case"rising_crosses":case"rising_arrows":case"rising_stars":case"snowfall":case"wisps":{const c=t.type==="rising_crosses"?"cross":t.type==="rising_arrows"?"arrow":t.type==="rising_stars"?"star":t.type==="snowfall"?"snow":"wisp";i.userData.motes=this.buildMotes(s,t,c,r),i.userData.noSpin=!0;break}case"debris":{i.userData.debris=[];const c=.22;for(let h=0;h<o;h++){const d=Th(c,r),u=Ch(t.colorMain||"#2a2420",t.colorGlow||"#ff5a14",this.texRockCracks,t.rimPower??3,t.rimIntensity??.6),f=new st(d,u),_=h/o*Math.PI*2+(r()-.5)*.45,v=(1.1+r()*1.9)*a,g=4.6+r()*4.4,p=.5+r()*1;f.userData={x0:Math.cos(_)*(.2+r()*.45),z0:Math.sin(_)*(.2+r()*.45),vx:Math.cos(_)*v,vy:g,vz:Math.sin(_)*v,rx:(r()-.5)*12,ry:(r()-.5)*12,rz:(r()-.5)*12,baseScale:p,halfH:c*p*.65,grav:Math.abs(t.gravity??18)},s.add(f),i.userData.debris.push(f)}break}case"ice_spikes":{for(let c=0;c<o;c++){const h=new st(new Xr(.22,1.35,5),this.makeShaderMat(t,this.texBeamGrad,{useFresnel:!0,fresnelPower:1.5,noiseStrength:.4})),d=c/o*Math.PI*2+r()*.35,u=(.45+r()*.6)*a;h.position.set(Math.cos(d)*u,.55,Math.sin(d)*u),h.rotation.set((r()-.5)*.4,d,(r()-.5)*.4),s.add(h)}break}case"petal_storm":{i.userData.motes=this.buildMotes(s,t,"petal",r),i.userData.noSpin=!0;break}case"sparks":case"fire_plume":case"smoke_ring":{const c=t.type==="smoke_ring"?"dust":t.type==="fire_plume"?"embers":"sparks",h=c==="dust",d=h?this.texSmokePuff:c==="embers"?this.texSoftOrb:this.texSparkStreak,u=[];for(let f=0;f<o;f++){const _=new In(new fn({map:d,color:new dt(h?"#6b5a4a":"#ffffff").multiplyScalar(h?1:1.35),transparent:!0,opacity:h?.52:.95,blending:h?si:Ie,depthWrite:!1})),v=r()*Math.PI*2,g=(1.8+r()*3.6)*a;_.userData={vx:Math.cos(v)*g,vy:(h?.12:1.6)+r()*(h?.15:3.2),vz:Math.sin(v)*g,sz:(h?.62:.18)*(.5+r()*1),life:.45+r()*.55,delay:c==="sparks"?r()*.025:r()*.08,rot0:r()*Math.PI*2,rotSpd:h?(r()-.5)*1.4:(r()-.5)*4,drag:2.4,gravity:3.2,stretch:.08,dustAlpha:.4+r()*.2,kind:c},s.add(_),u.push(_)}i.userData.mainParticles=u;break}default:{const c=new st(new zt(a*2.4,a*2.4),this.makeShaderMat(t,this.texSoftOrb,{ringMode:!0,scrollY:-.9}));s.add(c);break}}const l=this.buildSubEmitter(t,e);return l&&(i.add(l),i.userData.subGroup=l),i}buildMotes(t,e,i,s){const a=e.radius||1.4,o=Math.max(4,Math.min(80,Math.round(e.count||24))),r=i==="smoke"?this.texSmokePuff:i==="bubble"?this.texBubble:i==="cross"?this.texCross:i==="arrow"?this.texChevron:i==="star"?this.texStar:i==="petal"?this.texPetal:this.texSoftOrb,l=[];for(let c=0;c<o;c++){const h=new In(new fn({map:r,transparent:!0,blending:i==="smoke"?si:Ie,depthWrite:!1})),d=s()*Math.PI*2,u=Math.sqrt(s())*a,f=i==="smoke"?1.25:i==="bubble"?.2:i==="cross"?.42:i==="arrow"?.32:i==="star"?.3:i==="petal"?.34:i==="snow"?.1:.2;l.push({sp:h,a:d,rr:u,sz:f*(.6+s()*.8),delay:s()*.62,life:i==="smoke"?.45+s()*.3:.3+s()*.18,h:.2+s()*1,rise:(i==="snow"?-1:1)*(1.4+s()*1.6),sway:.08+s()*.18,swayF:2+s()*4,spin:(s()-.5)*9,tw:s()*Math.PI*2,style:i}),t.add(h)}return l}updateMotes(t,e){for(const i of t){const s=(e-i.delay)/i.life;if(s<0||s>1){i.sp.visible=!1;continue}i.sp.visible=!0;let a,o,r;if(i.style==="smoke"){a=Math.cos(i.a)*(i.rr+s*.35),r=Math.sin(i.a)*(i.rr+s*.35),o=i.h+s*.25,i.sp.material.rotation=i.tw+s*i.spin*.08;const u=i.sz*(.8+s*.7);i.sp.position.set(a,o,r),i.sp.scale.set(u,u*.82,1),i.sp.material.opacity=Math.sin(s*Math.PI)*.55;continue}if(i.style==="bubble"){a=Math.cos(i.a)*i.rr+Math.sin(s*i.swayF+i.tw)*.05,r=Math.sin(i.a)*i.rr,o=.04+s*.35;const u=s>.85?1+(s-.85)*5:.5+s*.6;i.sp.position.set(a,o,r),i.sp.scale.set(i.sz*u,i.sz*u,1),i.sp.material.opacity=Math.min(1,s*8)*(s>.85?1-(s-.85)/.15:1);continue}if(i.style==="petal"){const u=i.a+s*5.5,f=i.rr*.4+s*i.rr*1.1+.3;a=Math.cos(u)*f,r=Math.sin(u)*f,o=.2+s*2.4+Math.sin(s*i.swayF+i.tw)*.15,i.sp.material.rotation=i.tw+s*i.spin}else i.style==="snow"?(a=Math.cos(i.a)*i.rr+Math.sin(s*i.swayF+i.tw)*i.sway,r=Math.sin(i.a)*i.rr+Math.cos(s*i.swayF+i.tw)*i.sway,o=3.4+s*i.rise*1.8):(a=Math.cos(i.a)*i.rr+Math.sin(s*i.swayF+i.tw)*i.sway,r=Math.sin(i.a)*i.rr+Math.cos(s*i.swayF+i.tw)*i.sway,o=.1+s*i.rise*(i.style==="arrow"||i.style==="cross"?1.2:1));i.sp.position.set(a,Math.max(.03,o),r);const l=i.style==="star"?.65+.35*Math.sin(s*18+i.tw):1,c=i.style==="arrow"||i.style==="cross"?Math.min(1,s*5):1,h=i.sz*c*l;i.sp.scale.set(h,h,1);const d=Math.min(1,s*6)*(1-Math.pow(s,2.2));i.sp.material.opacity=d}}rebuildLightning(t,e,i){const s=t.userData.mainGroup;for(const u of[...s.children])s.remove(u),u.geometry&&u.geometry.dispose(),u.material&&u.material.dispose();const a=t.userData.lightning,o=ur(a.seed*977+i*131+7),r=e.radius||1.4,l=5.2,c=new dt(e.colorCore||"#ffffff").multiplyScalar(2.6),h=new dt(e.colorMain||"#8fd3ff").multiplyScalar(1.6),d=(u,f,_,v,g)=>{const p=[];for(let P=0;P<=v;P++){const A=P/v,b=new F().lerpVectors(u,f,A);if(P>0&&P<v){const E=.38*_*4*Math.sin(A*Math.PI);b.x+=(o()-.5)*E*1.8,b.z+=(o()-.5)*E*1.8}p.push(b)}const x=new Ir(p,!1,"catmullrom",0),w=new st(new wa(x,v*3,_*.35,5,!1),new bn({color:c,transparent:!0,blending:Ie,depthWrite:!1})),y=new st(new wa(x,v*3,_,6,!1),new bn({color:h,transparent:!0,opacity:.35,blending:Ie,depthWrite:!1}));if(s.add(w,y),g>0){const P=1+Math.floor(o()*2);for(let A=0;A<P;A++){const b=p[1+Math.floor(o()*(p.length-2))],E=b.clone().add(new F((o()-.5)*1.6,-.6-o()*1.2,(o()-.5)*1.6));d(b,E,_*.55,5,g-1)}}};for(let u=0;u<a.bolts;u++){const f=o()*Math.PI*2,_=a.bolts===1?0:Math.sqrt(o())*r,v=new F(Math.cos(f)*_,0,Math.sin(f)*_),g=new F(v.x+(o()-.5)*1.2,l,v.z+(o()-.5)*1.2);d(g,v,.06,12,1);const p=new st(new zt(1.3,1.3),new bn({map:this.texSoftOrb,color:h,transparent:!0,blending:Ie,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.position.set(v.x,.04,v.z),s.add(p)}a.key=i}makeRibbonGeometry(t,e,i,s){const a=[],o=[],r=[];for(let c=0;c<=s;c++){const h=c/s,d=h*e,u=Math.cos(d)*t,f=Math.sin(d)*t;if(a.push(u,-i,f,u,i,f),o.push(h,0,h,1),c<s){const _=c*2;r.push(_,_+1,_+2,_+1,_+3,_+2)}}const l=new Le;return l.setAttribute("position",new jt(a,3)),l.setAttribute("uv",new jt(o,2)),l.setAttribute("normal",new jt(new Array(a.length).fill(0).map((c,h)=>h%3===1?1:0),3)),l.setIndex(r),l}evalRockBounce(t,e){const i=t.grav,s=t.halfH,a=2*t.vy/i;if(e<=a)return{x:t.x0+t.vx*e,y:Math.max(s,s+t.vy*e-.5*i*e*e),z:t.z0+t.vz*e,spinning:!0};const o=e-a,r=t.vy*.28,l=2*r/i,c=t.x0+t.vx*a,h=t.z0+t.vz*a;return o<=l?{x:c+t.vx*.45*o,y:Math.max(s,s+r*o-.5*i*o*o),z:h+t.vz*.45*o,spinning:!0}:{x:c+t.vx*.45*l,y:s,z:h+t.vz*.45*l,spinning:!1}}updateBillboardParticles(t,e,i,s){for(const a of t){const o=a.userData,r=(i-o.delay)/Math.max(.15,o.life);if(r<0||r>1){a.visible=!1;continue}if(a.visible=!0,o.kind==="inward"){const A=r*r,b=o.startR*(1-A),E=Math.cos(o.ang)*b,S=Math.max(.08,.85+o.elev*b*.65),M=Math.sin(o.ang)*b;a.position.set(E,S,M),ts.set(e.x+E,e.y+S,e.z+M).project(this.camera),Ls.set(e.x,e.y+.85,e.z).project(this.camera),a.material.rotation=Math.atan2(Ls.y-ts.y,Ls.x-ts.x)-Math.PI/2,a.scale.set(o.sz,o.sz*(1.4+A*2.6),1),a.material.opacity=Math.max(0,Math.min(1,Math.sin(r*Math.PI)*.95));continue}if(o.kind==="dust"){const A=1-Math.pow(1-r,3),b=o.vx*A*1.15,E=Math.min(.5,.14+Math.sin(r*Math.PI*.7)*.36),S=o.vz*A*1.15;a.position.set(b,E,S);const M=o.sz*(.75+A*1.45);a.scale.set(M,M*.78,1),a.material.rotation=o.rot0+o.rotSpd*r,a.material.opacity=Math.max(0,Math.min(.6,o.dustAlpha*(1-r*r)));continue}if(o.kind==="embers"){const A=o.vx*r*.55+Math.sin(r*7+o.rot0)*.18,b=.2+o.vy*r*1.35,E=o.vz*r*.55+Math.cos(r*7+o.rot0)*.18;a.position.set(A,b,E);const S=o.sz*(1-r*.55);a.scale.set(S,S,1),a.material.color.copy(this._spB).lerp(this._spC,r).multiplyScalar(1.35*(1-r*.4)),a.material.opacity=Math.max(0,Math.min(1,(1-r*r)*.92));continue}const l=o.drag||2.4,c=o.gravity||3.2,h=r*1.05,d=Math.exp(-l*h),u=(1-d)/l,f=o.vx*u,_=Math.max(.05,o.vy*u-.5*c*h*h),v=o.vz*u;a.position.set(f,_,v);const g=o.vx*d,p=o.vy*d-c*h,x=o.vz*d,w=Math.hypot(g,p,x);ts.set(e.x+f,e.y+_,e.z+v).project(this.camera),Ls.set(e.x+f+g*.08,e.y+_+p*.08,e.z+v+x*.08).project(this.camera),a.material.rotation=Math.atan2(Ls.y-ts.y,Ls.x-ts.x)-Math.PI/2;const y=o.sz*(1-r*.55),P=Math.max(1.35,1.2+w*(o.stretch||.08)*6.5);a.scale.set(y*1.15,y*P,1),r<.3?Oo.copy(this._spA).lerp(this._spB,r/.3):Oo.copy(this._spB).lerp(this._spC,(r-.3)/.7),a.material.color.copy(Oo).multiplyScalar(1.45*(1-r*.45)),a.material.opacity=Math.max(0,Math.min(1,s*(1-r*r)))}}evaluate(t,e){const i=this.animeStep?Math.floor(e/4)*4:e,s=t.some(r=>r.solo);let a=0;this._lightCol.setRGB(0,0,0),this.vfxRoot.scale.x=this.mirror?-1:1;let o=0;for(const r of t){const l=this.layerObjects.get(r.id);if(!l)continue;const c=r.visible!==!1&&(!s||r.solo),h=r.startFrame||0,d=Math.max(h+1,r.endFrame||60),u=r.speed||1,f=(i-h)*u,_=d-h;if(!c||f<0||f>_){l.visible=!1;continue}l.visible=!0;const v=f/_,g=f/60;r.phase==="impact"?o=Math.max(o,14*(1-v*.6)):r.phase==="dissipation"&&(r.type==="spike_halo"||r.type==="beam")?o=Math.max(o,7.5*Math.pow(1-v,1.6)):r.phase==="anticipation"&&(o=Math.max(o,3*v*v));const p=Math.max(.001,No(r.sizeOverLife,v)),x=No(r.alphaOverLife,v),w=No(r.erosionOverLife,v);rv(r.colorOverLife,v,Ri);const y=Math.max(0,Math.min(1,(r.opacity??.95)*x));if(this._glowCol.set(r.colorGlow||r.colorMain||"#ff6611"),this._spA.set(r.colorCore||"#ffffff"),this._spB.set(r.colorMain||"#ffe266"),this._spC.set(r.colorGlow||r.colorMain||"#ff6a14"),r.additive!==!1&&r.type!=="debris"){const b=/slash|crescent_wave/.test(r.type),E=(r.phase==="impact"?1.6:r.phase==="anticipation"?.6:1)*(b?.3:1),S=y*Math.min(2.5,r.coreBoost??1.5)*E;a+=S,this._lightCol.add(this._layerCol.copy(Ri).multiplyScalar(S))}const P=l.userData.forwardMove?v*3.2:0;l.position.set((r.posX||0)+P,r.posY||0,r.posZ||0);const A=l.userData.mainGroup;if(l.userData.billboard?A.quaternion.copy(this.camera.quaternion):l.userData.noSpin?A.rotation.set((r.rotX||0)*Math.PI/180,(r.rotY||0)*Math.PI/180,(r.rotZ||0)*Math.PI/180):r.type==="spike_halo"?(A.rotation.set((r.rotX||0)*Math.PI/180,(r.rotY||0)*Math.PI/180,((r.rotZ||0)+(r.spinY||0)*v*2)*Math.PI/180),l.userData.counterRing&&(l.userData.counterRing.rotation.z=-((r.spinY||22)*v*3.4*Math.PI)/180)):A.rotation.set((r.rotX||0)*Math.PI/180,((r.rotY||0)+(r.spinY||0)*v*2)*Math.PI/180,(r.rotZ||0)*Math.PI/180),l.userData.anticipationCore){const b=l.userData.anticipationCore;b.quaternion.copy(this.camera.quaternion);const E=v>=.78?(v-.78)/.22:0,S=E*E,M=v<.78?.35+v/.78*.65:1+S*.6,L=v<.78?.7+v/.78*.3:1+S*1.5;b.scale.setScalar(M),b.material.uniforms.uCoreBoost.value=L,b.material.uniforms.uAlpha.value=Math.min(1,.15+v*v*.85),b.material.uniforms.uColorMain.value.copy(Ri)}if(l.userData.telegraph){const b=l.userData.telegraph,E=Math.min(1,v/.85);b.fill.scale.setScalar(Math.max(.02,E));const S=v>=.85?1-(v-.85)/.15:0;b.fill.material.uniforms.uCoreBoost.value=.9+S*2.2,b.rim.material.uniforms.uCoreBoost.value=1.2+S*1.5}if(l.userData.ribbons)for(const b of l.userData.ribbons)b.mesh.rotation.y=-(b.phase+g*b.speed);if(l.userData.impactGround){const b=l.userData.impactGround;b.children[0].scale.setScalar(.3+v*1.45),b.children[1].scale.setScalar(.7+v*.65),b.children.forEach(E=>{E.material.uniforms.uAlpha.value=y*.85,E.material.uniforms.uColorMain.value.copy(Ri)})}if(l.userData.lightning){const b=Math.floor(f/3);l.userData.lightning.key!==b&&this.rebuildLightning(l,r,b);const E=.55+.45*ur(b*31+5)();A.scale.setScalar(1),A.traverse(S=>{var M;S.material&&!S.material.uniforms&&(S.material.opacity=y*E*(S.material.map?.8:((M=S.geometry.parameters)==null?void 0:M.radius)>.03?.35:1))})}else if(l.userData.swords){A.scale.setScalar(1);for(const b of l.userData.swords){const E=v-b.delay,S=.09;if(E<0){b.sg.visible=!1,b.ring.visible=!1;continue}b.sg.visible=!0;const M=Math.min(1,E/S),L=(1-M*M)*6.5-(M>=1?b.sink:b.sink*M);b.sg.position.set(b.x,L,b.z),b.sg.rotation.set(b.tilt,b.yaw,b.tilt*.5);const U=Math.max(0,E-S);b.ring.visible=M>=1&&U<.22,b.ring.visible&&(b.ring.position.set(b.x,.04,b.z),b.ring.scale.setScalar(.3+U*5),b.ring.material.uniforms.uAlpha.value=y*(1-U/.22));const k=y*(M<1?1:Math.max(0,1-Math.max(0,U-.25)*3));b.sg.children.forEach(N=>{N.material.uniforms.uAlpha.value=k,N.material.uniforms.uTime.value=g,N.material.uniforms.uColorMain.value.copy(Ri),N.material.uniforms.uColorGlow.value.copy(this._glowCol),N.material.uniforms.uErosion.value=M<1?.04:w}),b.ring.material.uniforms.uColorMain.value.copy(Ri)}r.phase!=="impact"&&(o=Math.max(o,6*y))}else if(l.userData.meteor){const b=l.userData.meteor;A.scale.setScalar(1);const E=.32,S=new F(-1*4.2,5.6,-0*4.2),M=Math.min(1,v/E),L=Math.pow(M,1.6),U=new F().lerpVectors(S,new F(0,b.rockR*.4,0),L),k=v>=E;b.rock.visible=!k||v<E+.06,b.rock.position.copy(U),b.rock.rotation.set(g*4,g*3,0),b.shell.visible=!k,b.shell.position.copy(U),b.shell.quaternion.copy(this.camera.quaternion),b.shell.material.uniforms.uAlpha.value=y,b.shell.material.uniforms.uTime.value=g,b.shell.material.uniforms.uColorMain.value.copy(Ri),b.shell.material.uniforms.uColorGlow.value.copy(this._glowCol);for(let N=0;N<b.trail.length;N++){const Y=b.trail[N],W=(N+1)*.035,J=Math.max(0,L-W*(.6+M));Y.visible=!k||v<E+.1,Y.position.lerpVectors(S,new F(0,b.rockR*.4,0),J);const X=1-N/b.trail.length,nt=b.rockR*(3.2*X+.6);Y.scale.set(nt,nt,1),Y.material.color.copy(N<3?Ri:this._glowCol).multiplyScalar(1.4*X+.2),Y.material.opacity=y*X*(k?Math.max(0,1-(v-E)/.1):1)}k||(o=Math.max(o,5+8*M))}else if(l.userData.crystals){A.scale.setScalar(p);for(const b of l.userData.crystals){const E=Math.max(0,Math.min(1,(v-b.delay)/.07));b.pivot.scale.setScalar(Math.max(.001,E*(2-E)))}}else if(l.userData.projectiles){A.scale.setScalar(1);const b=.45,E=(S,M)=>{const L=Math.max(0,Math.min(1,M)),U=S.spread*(1-L)+Math.sin(L*Math.PI*3+S.phase)*S.wave*(1-L);return[-4.2*(1-L),.9+Math.sin(L*Math.PI)*.35,U]};for(const S of l.userData.projectiles){const M=(v-S.delay)/b,L=M>=0&&M<1;if(S.head.visible=L,L){const[U,k,N]=E(S,M);S.head.position.set(U,k,N);const[Y,W,J]=E(S,M+.02);S.head.lookAt(ts.set(Y,W,J).applyMatrix4(A.matrixWorld)),S.head.rotateY(-Math.PI/2),S.glow.quaternion.copy(S.head.quaternion).invert().multiply(this.camera.quaternion),S.glow.material.uniforms.uAlpha.value=y,S.glow.material.uniforms.uTime.value=g,S.glow.material.uniforms.uColorMain.value.copy(Ri),S.glow.material.uniforms.uColorGlow.value.copy(this._glowCol),S.head.children.forEach(X=>{X!==S.glow&&X.material.uniforms&&(X.material.uniforms.uAlpha.value=y,X.material.uniforms.uTime.value=g,X.material.uniforms.uColorMain.value.copy(Ri),X.material.uniforms.uColorGlow.value.copy(this._glowCol))}),o=Math.max(o,4)}S.trail.forEach((U,k)=>{const N=M-(k+1)*.03,Y=M>=0&&N>=0&&N<1&&M<1.25;if(U.visible=Y,!Y)return;const[W,J,X]=E(S,N);U.position.set(W,J,X);const nt=1-k/S.trail.length,ut=(r.radius||1)*(.75*nt+.12);U.scale.set(ut,ut,1),U.material.color.copy(k<3?this._spA:k<9?this._spB:this._spC).multiplyScalar(1.5*nt+.2),U.material.opacity=y*nt*(M>=1?Math.max(0,1-(M-1)/.25):1),U.material.rotation=k*.7})}}else if(l.userData.motes){A.scale.setScalar(1),this.updateMotes(l.userData.motes,v);for(const b of l.userData.motes)b.style==="smoke"?b.sp.material.color.copy(this._glowCol).multiplyScalar(.7).addScalar(.06):b.sp.material.color.copy(Ri).multiplyScalar(1.6),b.sp.material.opacity*=y}else if(l.userData.debris&&l.userData.debris.length){A.scale.setScalar(1);const b=v*1.45,E=v>.78?Math.max(.01,1-(v-.78)/.22):1;for(const S of l.userData.debris){const M=S.userData,L=this.evalRockBounce(M,b);S.position.set(L.x,L.y,L.z),L.spinning&&S.rotation.set(M.rx*b,M.ry*b,M.rz*b),S.scale.setScalar(M.baseScale*E),S.material.emissiveIntensity=Math.max(0,1.65*(1-v))}}else l.userData.mainParticles?(A.scale.setScalar(1),this.updateBillboardParticles(l.userData.mainParticles,l.position,v,y)):r.type==="beam"||r.type==="tornado"||r.type==="helix_pillar"||r.type==="pillar_ring"?A.scale.set(p,1,p):r.type==="laser_ray"?A.scale.set(1,p,p):A.scale.setScalar(p);!l.userData.swords&&!l.userData.meteor&&!l.userData.projectiles&&A.traverse(b=>{const E=b.material;if(E)if(E.uniforms&&E.uniforms.uTime){E.uniforms.uTime.value=g;const S=b===l.userData.counterRing;E.uniforms.uAlpha.value=S?y*.5:y,E.uniforms.uErosion.value=w,E.uniforms.uColorMain.value.copy(Ri),E.uniforms.uColorGlow&&E.uniforms.uColorGlow.value.copy(this._glowCol),E.uniforms.uSweep&&(E.uniforms.uSweep.value=v)}else"opacity"in E&&!l.userData.mainParticles&&!l.userData.debris&&!l.userData.motes&&!l.userData.lightning&&!l.userData.meteor&&(E.opacity=y)}),l.userData.subGroup&&l.userData.subGroup.userData.subParts&&this.updateBillboardParticles(l.userData.subGroup.userData.subParts,l.position,v,r.opacity??.95)}this.impactLight.intensity=o,a>.001?(this.effectLight.color.copy(this._lightCol.multiplyScalar(1/a)),this.effectLight.intensity=Math.min(32,a*8)):this.effectLight.intensity=0}render(){this.controls.update();const t=this.shakeOffset,e=t.lengthSq()>1e-10;e&&(this.camera.position.add(t),this.camera.updateMatrixWorld()),this.composer.render(),e&&(this.camera.position.sub(t),this.camera.updateMatrixWorld())}}function Er(n){const t=String(n||"#ffffff").replace("#",""),e=t.length===3?t.split("").map(o=>o+o).join(""):t.padEnd(6,"f"),i=parseInt(e.slice(0,2),16)||0,s=parseInt(e.slice(2,4),16)||0,a=parseInt(e.slice(4,6),16)||0;return`Color3.fromRGB(${i}, ${s}, ${a})`}function Qt(n,t=3){return Number((Number(n)||0).toFixed(t))}function Ds(n){return String(n||"").replace(/\\/g,"\\\\").replace(/"/g,'\\"')}function zo(n,t=1,e=!1){const i=[...n||[{t:0,v:1},{t:1,v:0}]].sort((a,o)=>a.t-o.t);return i[0].t>0&&i.unshift({t:0,v:i[0].v}),i[i.length-1].t<1&&i.push({t:1,v:i[i.length-1].v}),`NumberSequence.new({ ${i.map(a=>{const o=e?Math.max(0,Math.min(1,1-a.v)):Math.max(0,a.v*t);return`NumberSequenceKeypoint.new(${Qt(a.t,3)}, ${Qt(o,3)})`}).join(", ")} })`}function lv(n){const t=[...n||[{t:0,hex:"#ffffff"},{t:1,hex:"#ffaa33"}]].sort((i,s)=>i.t-s.t);return t[0].t>0&&t.unshift({t:0,hex:t[0].hex}),t[t.length-1].t<1&&t.push({t:1,hex:t[t.length-1].hex}),`ColorSequence.new({ ${t.map(i=>`ColorSequenceKeypoint.new(${Qt(i.t,3)}, ${Er(i.hex)})`).join(", ")} })`}function k0(n){const t=n.fps||60,e=n.name||"CustomVfx",i=e.replace(/[^a-zA-Z0-9_]/g,"")||"CustomVfx",a=(n.layers||[]).filter(o=>o.visible!==!1).map(o=>{const r=Qt((o.startFrame||0)/t),l=Qt(Math.max(.03,((o.endFrame||60)-(o.startFrame||0))/(t*(o.speed||1)))),c=o.subEmitter||{},h=c.kind==="dust",d=c.kind==="sparks",u=c.kind==="inward",f=[];o.type==="debris"&&(f.push("			-- NOTE (Roblox): Fresnel rim light (rimPower/rimIntensity) has no native MeshPart shader; approximate with orange Highlight OutlineTransparency or PointLight at impact."),f.push("			-- NOTE (Roblox): Crack-only emissive uses a SurfaceAppearance EmissiveMask/ColorMap texture on a MeshPart.")),(o.type==="spike_halo"||o.type==="ring")&&f.push("			-- NOTE (Roblox): Angular-noise ring gaps & tip-inward smoothstep erosion require a Flipbook Texture on ParticleEmitter (FlipbookMode.OneShot) or animated Beam texture."),o.type==="hex_shield"&&f.push("			-- NOTE (Roblox): Voronoi crack dome = hemisphere MeshPart (ForceField material or SurfaceAppearance ColorMap of the crack texture) + Highlight for the fresnel rim; base ring = ground Decal/Beam ring."),o.type==="orbit_rings"&&f.push("			-- NOTE (Roblox): Accent ribbons = Trail on 2 Attachments orbiting the centre (Trail.WidthScale tapers the tail, LightEmission = 1)."),d&&(c.stretch??.08)>0&&f.push("			-- NOTE (Roblox): Velocity-stretch maps to ParticleEmitter.Orientation = Enum.ParticleOrientation.VelocityParallel + ParticleEmitter.Squash (closest native equivalent).");const _=((c.sizeMin??.1)+(c.sizeMax??.28))*.5*3,v=h?1.5:c.kind==="embers"?8:u?0:-(Math.abs(c.gravity??3.2)*3);return`		{
${f.length?f.join(`
`)+`
`:""}			name = "${Ds(o.name)}",
			type = "${Ds(o.type)}",
			phase = "${Ds(o.phase||"dissipation")}",
			delay = ${r},
			duration = ${l},
			colorCore = ${Er(o.colorCore)},
			colorMain = ${Er(o.colorMain)},
			colorGlow = ${Er(o.colorGlow)},
			opacity = ${Qt(o.opacity??.95,2)},
			sizeOverLife = ${zo(o.sizeOverLife,1,!1)},
			transparencyOverLife = ${zo(o.alphaOverLife,1,!0)},
			erosionOverLife = ${zo(o.erosionOverLife,1,!1)}, -- NOTE: map to FlipbookLayout/Transparency in Roblox
			colorOverLife = ${lv(o.colorOverLife)},
			coreBoost = ${Qt(o.coreBoost??1.5,2)}, -- <= 1.0 disables Bloom in Roblox (LightEmission / Brightness)
			additive = ${o.additive!==!1?"true":"false"},
			offset = Vector3.new(${Qt((o.posX||0)*3)}, ${Qt((o.posY||0)*3)}, ${Qt((o.posZ||0)*3)}),
			rotation = Vector3.new(${Qt(o.rotX)}, ${Qt(o.rotY)}, ${Qt(o.rotZ)}),
			spinY = ${Qt(o.spinY)},
			radius = ${Qt((o.radius||1.4)*3)},
			count = ${Math.max(1,Math.round(o.count||8))},
			arcDeg = ${Qt(o.arcDeg??200)},
			slashThick = ${Qt(o.slashThick??.32)},
			projWave = ${Qt((o.projWave||0)*3)},
			flashStyle = "${Ds(o.flashStyle||"star_asymmetric")}",
			noiseStrength = ${Qt(o.noiseStrength??.55)},
			-- Debris / Rim / Physics params (mapped to Workspace gravity & Highlight rim approximation)
			gravity = ${Qt((o.gravity??-18)*3)},
			bounceRestitution = ${o.type==="debris"?.28:0},
			sizeVariance = 0.5, -- ±50% random size variance
			rimPower = ${Qt(o.rimPower??3,2)},
			rimIntensity = ${Qt(o.rimIntensity??.6,2)},
			subEmitter = {
				enabled = ${c.enabled?"true":"false"},
				kind = "${Ds(c.kind||"sparks")}",
				count = ${Math.round(c.count||48)},
				emberCount = ${Math.round(c.emberCount||0)},
				lightEmission = ${h?0:1}, -- 0 = Normal blending (dust), 1 = Additive (sparks/embers)
				orientation = "${d||u?"VelocityParallel":"FacingCamera"}", -- Enum.ParticleOrientation
				squash = ${d?Qt((c.stretch??.08)*10,2):0}, -- ParticleEmitter.Squash (approximates velocity stretch)
				drag = ${Qt(c.drag??(h?4.2:2.4),2)}, -- ParticleEmitter.Drag
				acceleration = Vector3.new(0, ${Qt(v,2)}, 0), -- ParticleEmitter.Acceleration (light gravity / ember rise)
				speed = NumberRange.new(${Qt((c.speedMin??1.6)*3)}, ${Qt((c.speedMax??4.2)*3)}),
				size = NumberRange.new(${Qt(_*.5)}, ${Qt(_*1.5)}), -- ±50% size variance
				lifetime = NumberRange.new(${Qt(c.lifeMin??.4)}, ${Qt(c.lifeMax??.95)}),
				rotSpeed = NumberRange.new(${h?-80:-180}, ${h?80:180}),
			},
		},`});return`--!strict
-- Generated by Ember VFX Studio (AAA Game-VFX Layer Lab)
-- Native Roblox NumberSequence, ColorSequence, ParticleEmitter Drag/Squash/VelocityParallel!
-- Usage in Client:
--   local VfxPlayer = require(script.Parent.VfxPlayer)
--   VfxPlayer.Play("${i}", rootPart.CFrame)

return {
	name = "${Ds(e)}",
	fps = ${t},
	totalDuration = ${Qt((n.totalFrames||120)/t)},${cv(n.baked,n.bakeId,t)}
	layers = {
${a.join(`
`)}
	},
}
`}function cv(n,t,e){if(!n||!t)return"";const i={ground:"g",swing:"s",upright:"u"},s=[];for(const[a,o]of Object.entries(i)){const r=n[a];r&&s.push(`		${a} = { key = "${t}_${o}", size = ${Qt(r.size*3)}, height = ${Qt(r.centerY*3)}, forward = ${Qt((r.forward||0)*3)}, tiltX = ${Qt(r.tiltX||0)}, tiltZ = ${Qt(r.tiltZ||0)}, delay = ${Qt(r.startFrame/e)}, duration = ${Qt(Math.max(1,r.endFrame-r.startFrame)/e)} },`)}return s.length===0?"":`
	-- 4x4 flipbooks baked from the studio render (UploadedAssets.Baked); played when uploaded
	baked = {
${s.join(`
`)}
	},`}const Se=60,Bt=Math.PI*2,fe=.55,Nn=[{id:"star_verdict",name:"Star Verdict",th:"คำพิพากษาดารา",accent:"#ffc35a",note:"วงเวท → เส้นกลุ่มดาว → วงแหวนซ้อนฟ้า → ลำแสงลง"},{id:"lotus_domain",name:"Lotus Domain",th:"อาณาเขตดอกบัว",accent:"#d38bff",note:"รอยแตกลาม → ดอกบัว 3D บาน → ระเบิดเป็นโดม"},{id:"cinder_nova",name:"Cinder Nova",th:"ระเบิดถ่านเพลิง",accent:"#ff7a2a",note:"ถ่านดูดเข้า → วาบ + คลื่น 3 ชั้น + ไอร้อน + ควัน"},{id:"frost_bloom",name:"Frost Bloom",th:"ผลึกน้ำแข็งบาน",accent:"#7fd4ff",note:"ผลึกงอกเป็นวง → แตกกระจาย + หิมะประกาย"},{id:"crimson_waltz",name:"Crimson Waltz",th:"ระบำดาบโลหิต",accent:"#ff4d6d",note:"รอยฟัน 7 ครั้งหมุนรอบตัว → ฟันวงใหญ่ปิดท้าย"},{id:"sanctum_ward",name:"Sanctum Ward",th:"โล่วิหาร",accent:"#ffcf6b",note:"โดมหกเหลี่ยมงอก + คลื่นพลัง → แตกเป็นประกาย"},{id:"knell_thunder",name:"Knell Thunder",th:"ฟ้าผ่าระฆัง",accent:"#9aa4ff",note:"วงเวทบนฟ้า → สายฟ้าผ่าทีละจุด → ผ่าใหญ่"},{id:"astral_vigil",name:"Astral Vigil",th:"ฝนดาวเฝ้ายาม",accent:"#8f7bff",note:"ใหม่ · เนบิวลาบนฟ้า → ฝนแสงตกเป็นสาย → ลำแสงใหญ่"},{id:"moth_requiem",name:"Moth Requiem",th:"บทสวดผีเสื้อกลางคืน",accent:"#ff6fa8",note:"ใหม่ · ตราผีเสื้อ → ฝูงผีเสื้อหมุนเกลียว → แตกฝูง"},{id:"moonwell",name:"Moonwell",th:"บ่อจันทรา",accent:"#6fb8ff",note:"ใหม่ · ดวงจันทร์ดูดแสงเข้า → ยุบ → ระเบิดเป็นเปลือกแสง"},{id:"penitent_maelstrom",name:"Penitent Maelstrom",th:"วังวนผู้บาป",accent:"#ff2a2a",note:"ใหม่ · หมึกดำ-แดงหมุนเป็นกรวย → ระเบิดหมึก"},{id:"choir_mist",name:"Choir Mist",th:"หมอกคณะขับร้อง",accent:"#ff7ad9",tag:"หมอกสี",note:"ใหม่ · หมอกหลากสีไหลออกตามพื้น → เมฆ 3 มิติหมุนวน มีดวงไฟข้างใน → ประสานเสียงดันหมอกออก"},{id:"censer_rite",name:"Censer Rite",th:"พิธีกระถางกำยาน",accent:"#c98bff",tag:"ควัน",note:"ใหม่ · กำยานลุกเป็นถ่าน → ควันม่วงพวยเป็นเกลียว → กระถางสั่นพ่นวงควันแผ่ออก"},{id:"judgement_cut",name:"Judgement Cut",th:"ตัดสินพิพากษา (หยุดเวลา)",accent:"#bcd8ff",tag:"เล่นกับจอ",note:"ใหม่ · หยุดเวลา ภาพซีดเย็น → รอยฟันตรงพาดทั้งจอนับสิบเส้น → เก็บดาบ 'คลิก' → จอแตกเป็นเศษร่วงลง สีกลับมา"},{id:"rift_cleave",name:"Rift Cleave",th:"ฟันผ่ามิติ",accent:"#b48cff",tag:"เล่นกับจอ",note:"ใหม่ · ฟันเฉียงทั้งจอ → หยุดภาพ → จอแยกเป็นสองซีกเห็นมิติอีกฝั่ง → ปิดกลับพร้อมแรงระเบิด"},{id:"rift_maw",name:"Rift Maw",th:"ปากมิติ",accent:"#a070ff",tag:"เล่นกับจอ",note:"ใหม่ · ท่ากลาง (จุดเมาส์) · เส้นผมแสงขีดกลางอากาศ → ฉีกเป็นรูมิติ ดูดประกายเข้าไป → หุบปิดดังปัง"},{id:"rift_snap",name:"Rift Snap",th:"ดีดมิติ",accent:"#c2a2ff",tag:"เล่นกับจอ",note:"ใหม่ · ท่าเล็ก (จุดเมาส์) · รอยแยกสั้นเปิดแวบเดียว → ดีดปิดพร้อมสะเก็ด"},{id:"sky_parting",name:"Sky Parting",th:"หมัดแหวกอากาศ",accent:"#7fe8ff",tag:"เล่นกับจอ",note:"ใหม่ · ดูดลม → พุ่งหมัดแหวกภาพทั้งแนวออกสองข้าง → ปลายทางระเบิด"},{id:"glass_requiem",name:"Glass Requiem",th:"บทเพลงกระจกแตก",accent:"#ff4a5e",tag:"เล่นกับจอ",note:"ใหม่ · ฟันกากบาท → จอแตกเป็นกระจกใยแมงมุมทั้งจอ ภาพหยุดและซีด → เศษร่วงช้าๆ ทีละชิ้น ช่องที่หลุดเห็นฉากจริงสีเดิม"},{id:"vesper_gale",name:"Vesper Gale",th:"ดาบลมสนธยา",accent:"#5fffe0",tag:"ฟันดาบ",note:"ใหม่ · ง้างดาบ → ฟันคลื่นลมจันทร์เสี้ยวพุ่งไปข้างหน้า → ปะทะเป้า"},{id:"penance_slam",name:"Penance Slam",th:"ทุบพื้นไถ่บาป",accent:"#ff9a3c",tag:"กระแทกพื้น",note:"ใหม่ · กระโดดดิ่งลง → หยุดภาพ → พื้นแตก หินกระเด็น ฝุ่นวง → แรงสั่นตาม"},{id:"flash_step",name:"Flash Step",th:"ก้าวสายฟ้า",accent:"#7fb2ff",tag:"พุ่งชน",note:"ใหม่ · พุ่งทะลุเป็นเส้นฟ้าผ่า → ภาพติดตา → รอยฟันโผล่ตามทีหลัง + เฟรมกลับสี"},{id:"ember_volley",name:"Ember Volley",th:"ห่าธนูถ่านเพลิง",accent:"#ff6a1a",tag:"ยิงไกล",note:"ใหม่ · ยิงลูกไฟโค้งเป็นห่า → ตกระเบิดทีละลูก → ลูกใหญ่ปิดท้าย"},{id:"red_verdict",name:"Red Verdict",th:"ตัดสินโลหิต (คริติคอล)",accent:"#ff3048",tag:"คริติคอล",note:"ใหม่ · เส้นความเร็วรวมจุด → ฟันกากบาท → หยุดภาพ + กลับสี + จอร้าว → เศษแตก"},{id:"cmp_oath_cleave",small:1,name:"เทียบ: Oath Cleave",th:"ฟันด้วยโค้ด vs ด้วยรูป",accent:"#ffd27a",tag:"เปรียบเทียบ",note:"ท่าเดียวกัน มุมเดียวกัน ตำแหน่งเดียวกัน · ซ้าย = รอยฟันที่โค้ดสร้าง (เส้นโค้ง 3D) · ขวา = รอยฟันจากรูปวาดซ้อนหลายชั้น (แสงฟุ้ง / ตัวรอยที่สลายตามลาย / แกนขาวร้อน / ฝุ่นประกาย) — ไม่มีเส้นโค้ดปนเลย"},{id:"cmp_twin_flurry",small:1,name:"เทียบ: Twin Flurry",th:"ฟันคู่ โค้ด vs รูป",accent:"#ff6f8f",tag:"เปรียบเทียบ",note:"ฟัน 3 ครั้ง มุมเดียวกัน · ซ้าย = โค้ด · ขวา = รูปวาดซ้อนชั้น"},{id:"cmp_shield_bash",small:1,name:"เทียบ: Shield Bash",th:"กระแทกโล่ โค้ด vs รูป",accent:"#ffcf6b",tag:"เปรียบเทียบ · รูปชุดใหม่",note:"ซ้าย = วงโค้ด · ขวา = แฉกแสง impact_burst + วงคลื่น shock_ring 2 ชั้น + เศษหิน debris_chunks"},{id:"cmp_ember_bolt",small:1,name:"เทียบ: Ember Bolt",th:"ลูกไฟ โค้ด vs รูป",accent:"#ff7a2a",tag:"เปรียบเทียบ · รูปชุดใหม่",note:"จังหวะระเบิด · ขวา = แฉกแสง + ลิ้นไฟ flame_single 3 ลิ้น + ควันเส้น smoke_wisp"},{id:"cmp_parry_flash",small:1,name:"เทียบ: Parry Flash",th:"ปัดป้อง โค้ด vs รูป",accent:"#ffe7a6",tag:"เปรียบเทียบ · รูปชุดใหม่",note:"ขวา = ดาวประกาย light_star + แฉกแสง + วงคลื่น"},{id:"cmp_perfect_dodge",small:1,name:"เทียบ: Perfect Dodge",th:"หลบเฉียด โค้ด vs รูป",accent:"#7fe8ff",tag:"เปรียบเทียบ · รูปชุดใหม่",note:"ขวา = เส้นลม wind_gust 3 ชั้นแทนเส้นความเร็วโค้ด"},{id:"cmp_moth_requiem",small:1,name:"เทียบ: Moth Requiem",th:"ผีเสื้อ โค้ด vs รูป",accent:"#ff6fa8",tag:"เปรียบเทียบ · รูปชุด 3",note:"ขวา = ผีเสื้อกลางคืนวาด (ยังกระพือ/บินแยกตัวเหมือนเดิม)"},{id:"ember_bolt",small:1,name:"Ember Bolt",th:"ลูกไฟ (Pyro Lv.1)",accent:"#ff7a2a",tag:"ท่าเล็ก · ไฟ",note:"ท่าพื้นฐาน · ยิงลูกไฟตรง → ระเบิดเล็ก"},{id:"ember_split",small:1,name:"Ember Split",th:"ลูกไฟแตก 3 ลูก (อัพเกรด)",accent:"#ff7a2a",tag:"ท่าเล็ก · ไฟ",note:"การ์ดอัพเกรด · ลูกไฟเดิม แต่ยิง 3 ลูกเป็นพัด"},{id:"burn_patch",small:1,name:"Burn Patch",th:"วงไฟไหม้พื้น (อัพเกรด)",accent:"#ff7a2a",tag:"ท่าเล็ก · ไฟ",note:"การ์ดอัพเกรด · ลูกไฟตกแล้วทิ้งวงไฟเผาต่อ 2 วิ"},{id:"frost_lance",small:1,name:"Frost Lance",th:"หอกน้ำแข็ง (Cryo)",accent:"#7fd4ff",tag:"ท่าเล็ก · น้ำแข็ง",note:"ท่าพื้นฐาน · หอกน้ำแข็งพุ่งเร็ว → แตกเป็นเศษ"},{id:"chill_nova",small:1,name:"Chill Nova",th:"วงเย็นรอบตัว (Cryo)",accent:"#7fd4ff",tag:"ท่าเล็ก · น้ำแข็ง",note:"สกิลรอบตัว · คลื่นเย็นแผ่ออก ทำให้ช้า"},{id:"oath_cleave",small:1,name:"Oath Cleave",th:"ฟันหนัก (Knight)",accent:"#ffcf6b",tag:"ท่าเล็ก · ดาบ",note:"ตีหนัก · ฟันกว้าง 1 ครั้ง + หยุดภาพสั้น"},{id:"shield_bash",small:1,name:"Shield Bash",th:"กระแทกโล่ (Knight)",accent:"#ffcf6b",tag:"ท่าเล็ก · โล่",note:"กระแทกโล่ → คลื่นทองดันไปข้างหน้า"},{id:"vow_brand",small:1,name:"Vow Brand",th:"ตราคำสาบาน (Knight)",accent:"#ffcf6b",tag:"ท่าเล็ก · ศักดิ์สิทธิ์",note:"ตราใต้ศัตรู → นับถอยหลัง → เสาแสงสั้น"},{id:"twin_flurry",small:1,name:"Twin Flurry",th:"ฟันคู่รัว (Dancer)",accent:"#ff4d6d",tag:"ท่าเล็ก · มีดคู่",note:"คอมโบเบา · ฟันสลับ 3 ครั้งเร็วๆ"},{id:"backstep_knives",small:1,name:"Backstep Knives",th:"ถอยปามีด (Dancer)",accent:"#ff4d6d",tag:"ท่าเล็ก · มีดคู่",note:"ถอยหลัง (ภาพติดตา) → ปามีด 3 เล่ม"},{id:"bleed_mark",small:1,name:"Bleed Mark",th:"แผลเลือดไหล (ติดสถานะ)",accent:"#ff3048",tag:"ท่าเล็ก · เลือด",note:"เอฟเฟคตอนติดสถานะ · รอยฟันกากบาท + เลือดหยด"},{id:"note_shot",small:1,name:"Note Shot",th:"ยิงโน้ต (Bard)",accent:"#ffb45a",tag:"ท่าเล็ก · เสียง",note:"ท่าพื้นฐาน · โน้ตพุ่งเป็นคลื่นเสียง → วงเสียงที่เป้า"},{id:"chord_ring",small:1,name:"Chord Ring",th:"วงคอร์ด 3 จังหวะ (Bard)",accent:"#c98bff",tag:"ท่าเล็ก · เสียง",note:"สกิลรอบตัว · วงเสียงเต้น 3 จังหวะ"},{id:"static_chain",small:1,name:"Static Chain",th:"สายฟ้าลูกโซ่ (augment)",accent:"#7fb2ff",tag:"ท่าเล็ก · proc",note:"ตอนติด proc · ฟ้าผ่ากระโดดต่อกัน 4 เป้า"},{id:"parry_flash",small:1,name:"Parry Flash",th:"ปัดป้องสำเร็จ",accent:"#ffe7a6",tag:"ท่าเล็ก · ระบบ",note:"ทุกคลาส · วาบขาวทอง + ประกายสาด + หยุดภาพ"},{id:"perfect_dodge",small:1,name:"Perfect Dodge",th:"หลบเฉียด",accent:"#7fe8ff",tag:"ท่าเล็ก · ระบบ",note:"ทุกคลาส · ภาพติดตา + เส้นความเร็ว"},{id:"rime_trail",name:"Rime Trail",th:"รอยน้ำค้างแข็ง (Cryo พุ่ง)",accent:"#9fdcff",tag:"จากคลิป · น้ำแข็ง",note:"ใหม่ · พุ่งเป็นเส้นโค้ง ทิ้งรอยน้ำแข็ง+หมอกบนพื้น หนามน้ำแข็งโผล่ตามทาง → ปลายทางผลึกบาน → แตก"},{id:"hoarfrost_field",name:"Hoarfrost Field",th:"ทุ่งหนามน้ำแข็ง",accent:"#7fd4ff",tag:"จากคลิป · น้ำแข็ง",note:"ใหม่ · หอกน้ำแข็งตกปัก → หนามน้ำแข็งงอกเป็นวงลามออกไป + จอค่อยๆ เย็นจนเป็นฝ้าน้ำแข็ง → แตกพร้อมกัน แล้วจอคลายความเย็น"},{id:"snowbloom_field",name:"Snowbloom Field",th:"ทุ่งดอกไม้หิมะ",accent:"#bfe6ff",tag:"จากรูป · น้ำแข็ง",note:"ใหม่ · เคาะไม้เท้า → ดอกไม้น้ำแข็งงอกเป็นวงลามออกไป ไหวตามลม + กลีบหิมะปลิว + ขอบจอมีกิ่งน้ำแข็งงอก → ค่อยๆ สลายเป็นผงหิมะ"},{id:"vesper_clock",name:"Vesper Clock",th:"นาฬิกาสายัณห์ (ดาบ 12 เล่ม)",accent:"#ffcf6b",tag:"จากคลิป · ศักดิ์สิทธิ์",note:"ใหม่ · หน้าปัดเวทบนพื้น ดาบ 12 เล่มลอยเป็นวง → เข็มกวาด ดาบปักทีละเล่ม → ดาบยักษ์ตีบอกเวลาที่ 12"},{id:"storm_legs",name:"Tolling Storm",th:"พายุขาสายฟ้า",accent:"#7fb2ff",tag:"จากคลิป · สายฟ้า",note:"ใหม่ · ลูกพลังลอย มีสายฟ้าเป็นขา 8 ขาไต่บนพื้น เผาเป็นรอย → ทุกขาผ่าลงพร้อมกัน"},{id:"pyre_star",name:"Pyre Star",th:"ดาวกองไฟ",accent:"#ff6a1a",tag:"จากคลิป · ไฟ",note:"ใหม่ · หอกไฟปักกลาง → รอยแตกไฟเป็นรูปดาว 5 แฉก ลุกเป็นเปลวตามรอย + ฟันไฟที่ปลายแฉก + ขอบจอไฟลุก"},{id:"heaven_needle",name:"Heaven's Needle",th:"เข็มสวรรค์",accent:"#ff3048",tag:"จากคลิป · โลหิต",note:"ใหม่ · เป้าล็อก → เส้นแดงเส้นเดียวจากฟ้า → จุดนั้นยุบเป็นหลุมดำขอบแดง ลูกโลหิตลอยขึ้น + ขอบจอเส้นเลือด"},{id:"blood_rosary",name:"Blood Rosary",th:"ลูกประคำโลหิต",accent:"#ff4d6d",tag:"จากคลิป · โลหิต",note:"ใหม่ · ลูกเลือด 7 ลูกโคจรรอบตัว → ยิงออกทีละลูก ตราใต้เป้าเติมทีละช่อง → ระเบิดตอนครบ"},{id:"gem_glacier_lotus",gemini:1,name:"Glacier Lotus",th:"ดอกบัวธารน้ำแข็ง",accent:"#6ee0ff",tag:"Gemini · น้ำแข็ง",note:"จากคลิป 0:28 · วงเวทน้ำแข็ง → เส้นสายฟ้าน้ำแข็งพุ่งเชื่อม → ดอกบัวผลึกน้ำแข็ง 2 ชั้นผุดบาน + หมอกเย็น → แตกเป็นเกล็ด"},{id:"gem_crimson_cleave",gemini:1,name:"Crimson Spear Cleave",th:"หอกเพลิงผ่าปฐพี",accent:"#ff3b4e",tag:"Gemini · ดาบเพลิง",note:"จากคลิป 0:38 · ประกายวาบชาร์จ → ฟันเสี้ยวเพลิงแดง 7 ชั้น + ฟันเสยแนวตั้ง → ทิ้งรอยแยกเพลิงแดงลุกไหม้บนพื้น + ควันดำ"},{id:"gem_violet_cataclysm",gemini:1,name:"Violet Storm Barrage",th:"ฟ้าผ่าวิญญาณม่วง",accent:"#9e7cff",tag:"Gemini · สายฟ้า",note:"จากคลิป 1:28 · รวบรวมลูกสายฟ้าม่วง → ผ่าเสาฟ้าผ่าขาว-ม่วง + รอยแยกสายฟ้า → พื้นหินแตกระเบิดกระเด็น + หมอกม่วง"}];function pe(n){let t=n>>>0||1;const e=()=>{t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296};return{f:e,range:(i,s)=>i+(s-i)*e(),int:(i,s)=>i+Math.floor(e()*(s-i+1))}}const ee=(n,t,e)=>Math.min(e,Math.max(t,n)),$e=(n,t,e)=>n+(t-n)*e,O=n=>1-Math.pow(1-ee(n,0,1),3),ht=(n,t,e)=>ee(n/Math.max(t,.001),0,1)*ee((1-n)/Math.max(e,.001),0,1),ue=(n,t,e)=>Math.max(0,1-Math.abs(n-t)/e),At=(n,t,e)=>{const i=ee((e-n)/(t-n),0,1);return i*i*(3-2*i)};function De(n,t){if(t<=n[0][0])return n[0][1];for(let e=0;e<n.length-1;e++){const i=n[e],s=n[e+1];if(t<=s[0]){const a=ee((t-i[0])/Math.max(.001,s[0]-i[0]),0,1);return $e(i[1],s[1],a*a*(3-2*a))}}return n[n.length-1][1]}const m=(n,t,e)=>new F(n,t,e),R=(n,t,e)=>new dt(n,t,e),Vs={};function hv(n){if(Vs[n])return Vs[n];const t=64,e=new Uint8Array(t*t*4);for(let s=0;s<t;s++)for(let a=0;a<t;a++){const o=(a+.5)/t*2-1,r=(s+.5)/t*2-1,l=Math.hypot(o,r);let c=0;if(n==="dot")c=Math.exp(-l*l*14)+Math.exp(-l*5)*.25;else if(n==="star")c=Math.exp(-l*9)+Math.exp(-Math.abs(r)*40)*Math.exp(-Math.abs(o)*3)+Math.exp(-Math.abs(o)*40)*Math.exp(-Math.abs(r)*3);else if(n==="streak")c=Math.exp(-Math.abs(o)*9)*ee(1-Math.abs(r),0,1)*(.6+.4*(1+r)*.5);else if(n==="petal"){const d=-r,u=.55*Math.pow(Math.max(0,1-d*d),.7)*(1-.35*(d+1)*.5),f=Math.abs(o)-u;c=ee(1-f*30,0,1)*(.55+.45*ee(-f*6,0,1))}else if(n==="moth"){const d=Math.abs(o),u=(w,y,P,A,b)=>{const E=Math.cos(b),S=Math.sin(b),M=d-w,L=r-y,U=(E*M-S*L)/P,k=(S*M+E*L)/A;return Math.hypot(U,k)-1},f=u(.42,-.22,.42,.34,.5),_=u(.3,.36,.26,.22,-.4),v=Math.hypot(o/.05,r/.42)-1,g=Math.min(f,_),p=Math.exp(-Math.pow(g/.08,2)),x=g<0?.45:0;c=Math.max(x+p*.75,v<0?1:0)}c*=1-At(.7,.97,Math.max(Math.abs(o),Math.abs(r)));const h=(s*t+a)*4;e[h]=e[h+1]=e[h+2]=255,e[h+3]=Math.round(ee(c,0,1)*255)}const i=new y0(e,t,t,yi);return i.generateMipmaps=!0,i.minFilter=gn,i.magFilter=Fi,i.needsUpdate=!0,Vs[n]=i,i}const Bo={},dv=new Set(["energy_noise","fire_tongues","frost_crystals","ward_hex"]);function ji(n){if(Bo[n])return Bo[n];const t=new Sg().load(new URL(Object.assign({})[`../textures/gen/${n}.png`],import.meta.url).href);return t.anisotropy=4,dv.has(n)&&(t.wrapS=t.wrapT=Si),Bo[n]=t,t}const uv=`
uniform sampler2D map; uniform vec3 color; uniform float intensity; uniform float alpha; uniform float spin;
uniform float reveal; uniform float dark; uniform float gamma;
varying vec2 vUv;
void main() {
  vec2 p = vUv - 0.5;
  float c = cos(spin), s = sin(spin);
  vec2 q = vec2(c * p.x - s * p.y, s * p.x + c * p.y) + 0.5;
  float a = texture2D(map, q).a;
  a = pow(a, gamma);
  // radial wipe (draws the sigil in clockwise)
  if (reveal < 0.999) {
    float ang = fract(atan(p.x, p.y) / 6.2831853 + 1.0);
    a *= smoothstep(reveal, reveal - 0.04, ang) * step(0.0, reveal - 0.001);
  }
  a *= alpha;
  if (dark > 0.5) gl_FragColor = vec4(color, a);
  else gl_FragColor = vec4(color * intensity * a, 1.0);
}`,Ph=`
uniform sampler2D map; uniform sampler2D noise; uniform vec3 color; uniform float intensity; uniform float alpha;
uniform vec2 root; uniform float span; uniform float grow; uniform float erode; uniform float twinkle;
uniform float time; uniform float phase; uniform float wind; uniform vec2 bendDir;
varying vec2 vUv;
void main() {
  // wind: the piece bends from its root like a stem, more toward the tip, two mixed frequencies + a gust
  float along0 = length(vUv - root) / span;
  float sway = sin(time * 1.15 + phase) + 0.45 * sin(time * 2.6 + phase * 1.7) + 0.25 * sin(time * 0.37 + phase * 0.5);
  vec2 uv = vUv - bendDir * wind * along0 * along0 * sway * 0.06;
  // small flutter of the fine needles
  uv += (texture2D(noise, vUv * 3.0 + vec2(time * 0.05, phase)).a - 0.5) * 0.006 * wind * along0;
  float n = texture2D(noise, uv * 1.7 + vec2(0.13, 0.71)).a;
  float a = texture2D(map, uv).a;
  float d = length(uv - root) / span + (n - 0.5) * 0.08;
  float shown = smoothstep(grow + 0.02, grow - 0.08, d);
  float front = exp(-abs(d - grow) * 28.0) * step(d, grow + 0.05);
  // melt: burns through the noise AND fades as a whole, so nothing is left to vanish at the end
  float melt = smoothstep(erode * 1.2, erode * 1.2 + 0.2, n * 0.8 + a * 0.2) * (1.0 - smoothstep(0.55, 1.0, erode));
  float k = clamp(a * 1.3, 0.0, 1.0) * shown * melt;
  vec3 c = color * (0.75 + 0.5 * a) + vec3(0.9, 0.97, 1.0) * front * a * 1.6;
  c *= 1.0 + twinkle * step(0.985, fract(sin(dot(floor(vUv * 90.0), vec2(12.9, 78.2))) * 43758.5)) * 3.0;
  // normal blending: overlapping pieces cover each other instead of adding up to a white blob
  gl_FragColor = vec4(c * intensity, k * alpha);
}`,fv=`
attribute vec3 iPos; attribute vec4 iData; attribute float iEnd;
uniform float uFrame; uniform float uTime; uniform float uWind;
varying vec2 vUv; varying float vGrow; varying float vOpen; varying float vFade; varying float vSeed; varying float vHue;
void main() {
  float g = clamp((uFrame - iData.x) / 30.0, 0.0, 1.0);
  g = g * g * (3.0 - 2.0 * g);
  float fade = smoothstep(iEnd, iEnd + 40.0, uFrame);
  vGrow = smoothstep(0.0, 0.6, g); vOpen = smoothstep(0.3, 1.0, g); vFade = fade;
  vSeed = iData.z; vHue = iData.w;
  vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  right.y = 0.0; right = normalize(right);
  float s = iData.y * (0.5 + 0.5 * vGrow) * (1.0 - 0.2 * fade);
  float sway = sin(uTime * 1.2 + iPos.x * 1.3 + iPos.z * 0.8 + iData.z * 6.0) * 0.7
             + sin(uTime * 2.7 + iData.z * 11.0) * 0.25 + sin(uTime * 0.4 + iPos.x * 0.5) * 0.35;
  float h = position.y / 1.6;
  vec3 p = iPos + right * (position.x + sway * uWind * 0.16 * h * h) * s + vec3(0.0, 1.0, 0.0) * position.y * s * (1.0 - 0.06 * abs(sway) * h);
  vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,pv=`
uniform float intensity; uniform float uTime;
varying vec2 vUv; varying float vGrow; varying float vOpen; varying float vFade; varying float vSeed; varying float vHue;
float fh(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float fn(vec2 p) { vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(fh(i), fh(i + vec2(1, 0)), f.x), mix(fh(i + vec2(0, 1)), fh(i + vec2(1, 1)), f.x), f.y); }
void main() {
  vec2 p = vec2(vUv.x - 0.5, vUv.y * 1.6);
  float H = 0.25 + 0.95 * vGrow;               // head height
  float curve = 0.04 * sin(p.y * 3.0 + vSeed * 9.0) * (p.y / max(H, 0.01));
  // stem + one leaf
  float stem = smoothstep(0.03, 0.018, abs(p.x - curve)) * step(p.y, H) * step(0.0, p.y);
  vec2 lp = p - vec2(curve + 0.08 * (vSeed > 0.5 ? 1.0 : -1.0), H * 0.32);
  lp.x *= (vSeed > 0.5 ? 1.0 : -1.0);
  float leaf = smoothstep(1.0, 0.85, length(vec2(lp.x / 0.11, (lp.y - lp.x * 0.7) / 0.045))) * vGrow;
  // head: petals seen from above at an angle (squashed), bud first then open
  vec2 hp = p - vec2(curve, H);
  hp.y /= 0.62;
  float R = 0.07 + 0.3 * vOpen;
  float N = vSeed < 0.33 ? 5.0 : (vSeed < 0.7 ? 6.0 : 8.0);
  float a = atan(hp.y, hp.x) + vSeed * 6.2831;
  float r = length(hp);
  float petal = abs(cos(a * N * 0.5));
  float edge = R * (0.38 + 0.62 * pow(petal, 0.55));
  float head = smoothstep(edge + 0.012, edge - 0.012, r);
  // colours: cold set (ice blue / lavender / white / teal), white towards the petal tips, a pale glowing heart
  vec3 tint = vHue < 0.32 ? vec3(0.3, 0.58, 1.0) : (vHue < 0.55 ? vec3(0.58, 0.46, 1.0) : (vHue < 0.78 ? vec3(0.78, 0.88, 1.0) : vec3(0.22, 0.8, 0.9)));
  float rr = r / max(edge, 0.001);
  vec3 pc = mix(tint * 0.8, vec3(0.95, 0.98, 1.0), smoothstep(0.5, 1.0, rr) * 0.55);
  pc *= 0.82 + 0.18 * smoothstep(0.0, 0.25, petal);           // petal seams a touch darker
  pc *= 1.0 - 0.3 * smoothstep(0.82, 1.0, rr);                 // dark rim so each flower reads on the others
  float heart = smoothstep(0.075, 0.02, r) * vOpen;
  pc = mix(pc, vec3(1.0, 0.98, 0.9) * 1.4, heart);
  vec3 sc = vec3(0.36, 0.6, 0.62) * (0.8 + 0.3 * p.y / max(H, 0.01));
  float a0 = max(stem, leaf);
  vec3 col = mix(sc, pc, head);
  float alpha = max(a0, head);
  // frost glints on the petals
  float gl = step(0.992, fh(floor(vUv * vec2(40.0, 64.0)) + floor(uTime * 3.0 + vSeed * 9.0)));
  col += vec3(1.0) * gl * head * 1.2;
  // going: dissolves into frost dust (noise) and pales out, petals first from the rim
  float dn = fn(vUv * vec2(14.0, 22.0) + vSeed * 31.0);
  float keep = smoothstep(vFade * 1.15 - 0.1, vFade * 1.15, dn * 0.85 + (1.0 - rr) * head * 0.15);
  col = mix(col, vec3(0.85, 0.95, 1.0), smoothstep(0.0, 0.6, vFade) * 0.5);
  alpha *= keep * (1.0 - smoothstep(0.7, 1.0, vFade));
  if (alpha < 0.5) discard;
  gl_FragColor = vec4(col * intensity, 1.0);
}`,mv=`
attribute vec3 iPos; attribute vec3 iVel; attribute vec4 iData; // t0, life, size, seed
uniform float uFrame; uniform float uTime; uniform float uAir;
varying vec2 vUv; varying float vA; varying float vSeed;
void main() {
  float age = uFrame - iData.x;
  float k = age / iData.y;
  vA = step(0.0, age) * smoothstep(0.0, 0.12, k) * (1.0 - smoothstep(0.6, 1.0, k));
  vSeed = iData.w;
  float s = iData.z * (0.3 + 0.7 * smoothstep(0.0, 0.15, k));
  float rot = iData.w * 6.28 + uAir * age * (0.05 + 0.06 * fract(iData.w * 7.0));
  vec2 q = vec2(cos(rot) * position.x - sin(rot) * position.y, sin(rot) * position.x + cos(rot) * position.y) * s;
  vec3 wp;
  if (uAir > 0.5) {
    float t = max(age, 0.0);
    vec3 drift = iVel * t + vec3(sin(t * 0.045 + iData.w * 20.0) * 0.35, 0.0, cos(t * 0.038 + iData.w * 13.0) * 0.35);
    vec3 c = iPos + drift;
    vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
    vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
    float flip = 0.35 + 0.65 * abs(sin(t * 0.09 + iData.w * 30.0)); // tumbling: the petal turns edge-on and back
    wp = c + right * q.x * flip + up * q.y;
  } else {
    wp = iPos + vec3(q.x, 0.0, q.y);
  }
  vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}`,gv=`
uniform float intensity; uniform float alpha;
varying vec2 vUv; varying float vA; varying float vSeed;
void main() {
  vec2 p = vUv - 0.5;
  // teardrop petal
  float y = p.y + 0.5;
  float w = 0.42 * sin(clamp(y, 0.0, 1.0) * 3.1416) * (0.6 + 0.4 * y);
  float m = smoothstep(w, w - 0.06, abs(p.x)) * step(0.0, y) * step(y, 1.0);
  vec3 tint = vSeed < 0.3 ? vec3(0.35, 0.62, 1.0) : (vSeed < 0.55 ? vec3(0.6, 0.5, 1.0) : vec3(0.85, 0.93, 1.0));
  vec3 c = mix(tint, vec3(1.0), y * 0.35);
  gl_FragColor = vec4(c * intensity, m * vA * alpha);
}`,vv=`
varying vec2 vUv; varying vec3 vN; varying vec3 vV;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vN = normalize(mat3(modelMatrix) * normal);
  vV = normalize(cameraPosition - wp.xyz);
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,_v=`
uniform sampler2D map; uniform vec3 col; uniform vec3 core; uniform float intensity; uniform float alpha; uniform float t; uniform vec2 tile; uniform float pulseY;
varying vec2 vUv; varying vec3 vN; varying vec3 vV;
void main() {
  float a = texture2D(map, vec2(vUv.x * tile.x, vUv.y * tile.y - t * 0.05)).a;
  float fr = pow(1.0 - abs(dot(vN, vV)), 2.5);
  float band = exp(-pow((vUv.y - pulseY) / 0.05, 2.0));       // a bright band climbing the dome
  float lines = a * (0.35 + 0.65 * fr + 1.2 * band);
  float body = fr * 0.35;
  vec3 c = col * (lines + body) + core * a * band * 0.8;
  gl_FragColor = vec4(c * intensity * alpha, 1.0);
}`,xv=`
uniform sampler2D map; uniform sampler2D noise_tex; uniform vec3 col; uniform float intensity; uniform float alpha; uniform float reveal; uniform float tile; uniform float spin; uniform float erode;
varying vec2 vUv;
void main() {
  vec2 p = vUv - 0.5;
  float r = length(p) * 2.0;
  float cs = cos(spin), sn = sin(spin);
  vec2 q = vec2(cs * p.x - sn * p.y, sn * p.x + cs * p.y);
  float a = texture2D(map, q * tile + 0.5).a;
  float n = texture2D(noise_tex, vUv * 2.3).r;
  float m = smoothstep(reveal, reveal - 0.12, r + (n - 0.5) * 0.25);
  m *= 1.0 - smoothstep(0.82, 1.0, r);
  float keep = smoothstep(erode, erode + 0.15, n * 0.8 + 0.2 * (1.0 - r));
  gl_FragColor = vec4(col * a * m * keep * intensity * alpha, 1.0);
}`,yv=`
uniform float alpha; uniform vec3 color; varying vec2 vUv;
void main() {
  vec2 p = abs(vUv - 0.5) * 2.0;
  float e = max(p.x, p.y);
  gl_FragColor = vec4(color, smoothstep(0.55, 1.0, e) * alpha);
}`,Gi={slash_crescent:{cx:-.065,cy:.009,r:.277,am:-.071,lo:-1.557,hi:1.639},slash_wisp_trail:{cx:.047,cy:0,r:.282,am:-2.69,lo:-1.75,hi:1.583},slash_thin_arc:{cx:0,cy:.5,r:.582,am:-1.564,lo:-.612,hi:.602},slash_spark_arc:{cx:-.041,cy:.023,r:.279,am:-.596,lo:-1.578,hi:1.803}},Mv=`
uniform sampler2D map; uniform float uMix; uniform vec3 uCol2;
varying vec2 vUv; varying vec4 vCol; varying vec3 vMisc;
void main() {
  vec2 uv = vMisc.x > 0.5 ? vec2(1.0 - vUv.x, vUv.y) : vUv;
  float d = texture2D(map, uv).a;
  float tone = smoothstep(0.15, 0.9, d);
  vec3 col = mix(uCol2, vCol.rgb, tone);
  float a = d * vCol.a;
  if (uMix > 0.5) gl_FragColor = vec4(col * (0.55 + 0.7 * tone), a);
  else gl_FragColor = vec4(col * a, 1.0);
}`,bv=`
uniform vec3 core_col; uniform vec3 glow_col; uniform float intensity; uniform float alpha;
uniform float reveal; uniform float spin; uniform float t; uniform float kind; uniform float hand;
varying vec2 vUv;
const float TAU = 6.2831853;
float hs(float n) { return fract(sin(n * 127.13) * 43758.5453); }
vec2 rot(vec2 p, float a) { float c = cos(a), s = sin(a); return vec2(c * p.x - s * p.y, s * p.x + c * p.y); }
float seg(vec2 p, vec2 a, vec2 b) { vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0); return length(pa - ba * h); }
// p in polar cell space: x = radius, y = arc length offset (centre of cell = 0)
vec2 cellOf(vec2 p, float n, float off) {
  float a = atan(p.y, p.x) + off; float s = TAU / n;
  float ai = floor(a / s + 0.5) * s;
  return rot(p, -(ai - off));
}
float cellId(vec2 p, float n, float off) { float a = atan(p.y, p.x) + off; return floor(a / (TAU / n) + 0.5); }
// gothic equilateral arch on [rb, rb + 1.73 hw], pointing outward (dir = 1) or inward (dir = -1)
float arch(vec2 q, float rb, float hw, float dir) {
  vec2 c = vec2(q.x - rb, q.y); c.x *= dir;
  if (c.x < 0.0) return min(abs(abs(c.y) - hw) + (-c.x) * 4.0, 1.0); // jambs below the springing line
  float dl = abs(length(c - vec2(0.0, hw)) - 2.0 * hw);
  float dr = abs(length(c - vec2(0.0, -hw)) - 2.0 * hw);
  float d = c.y < 0.0 ? dl : dr;
  return c.x > 1.732 * hw + 0.002 ? 1.0 : d;
}
// a small rune glyph from 3 random strokes inside a box (w x h) centred at (cx, 0)
float glyph(vec2 q, float cx, float w, float h, float id) {
  vec2 l = vec2((q.x - cx) / h, q.y / w);
  float d = 1e3;
  for (int k = 0; k < 3; k++) {
    float r = hs(id * 7.1 + float(k) * 3.3);
    vec2 a = vec2(hs(id + float(k) * 1.7) - 0.5, hs(id * 2.3 + float(k)) - 0.5) * 1.6;
    vec2 b = r < 0.33 ? vec2(-a.x, a.y) : r < 0.66 ? vec2(a.x, -a.y) : vec2(-a.y, a.x);
    d = min(d, seg(l, a, b));
  }
  float rr = hs(id * 3.9);
  if (rr > 0.6) d = min(d, abs(length(l - vec2(0.0, (rr - 0.8) * 1.2)) - 0.28));
  return d * min(w, h);
}
float vesica(vec2 p, float r, float d) { p = abs(p); float b = sqrt(r * r - d * d);
  return ((p.y - b) * d > p.x * b) ? length(p - vec2(0.0, b)) : length(p - vec2(-d, 0.0)) - r; }
float star(vec2 p, float r, float n, float m) {
  float an = 3.141593 / n; float en = 3.141593 / m; vec2 acs = vec2(cos(an), sin(an)); vec2 ecs = vec2(cos(en), sin(en));
  float bn = mod(atan(p.x, p.y), 2.0 * an) - an; p = length(p) * vec2(cos(bn), abs(sin(bn)));
  p -= r * acs; p += ecs * clamp(-dot(p, ecs), 0.0, r * acs.y / ecs.y); return length(p) * sign(p.x); }
void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  float r = length(p);
  if (r > 1.0) discard;
  float sA = spin, sB = -spin * 1.6 + t * 0.15, sC = spin * 0.6;
  float dm = 1e3;   // fine lines
  float db = 1e3;   // bold lines
  // shared rings
  dm = min(dm, abs(r - 0.965)); db = min(db, abs(r - 0.94)); dm = min(dm, abs(r - 0.79));
  if (kind < 0.5) {
    // ---- cathedral rose window
    vec2 q = cellOf(p, 24.0, sA);
    dm = min(dm, arch(q, 0.80, 0.085, 1.0));
    dm = min(dm, abs(length(q - vec2(0.865, 0.0)) - 0.026));
    dm = min(dm, seg(q, vec2(0.94, 0.0), vec2(0.952, 0.0)));
    db = min(db, abs(r - 0.74)); dm = min(dm, abs(r - 0.62));
    vec2 g = cellOf(p, 40.0, sB);
    dm = min(dm, glyph(g, 0.68, 0.032, 0.035, cellId(p, 40.0, sB)));
    vec2 v = cellOf(p, 12.0, sC);
    dm = min(dm, abs(vesica(vec2(v.y, v.x - 0.46), 0.17, 0.12)));
    dm = min(dm, abs(length(v - vec2(0.46, 0.0)) - 0.035));
    vec2 v2 = cellOf(p, 12.0, sC + TAU / 24.0);
    dm = min(dm, abs(length(v2 - vec2(0.55, 0.0)) - 0.03));
    db = min(db, abs(r - 0.3));
    db = min(db, abs(star(rot(p, -sA * 0.5), 0.29, 8.0, 3.0)));
    vec2 c = cellOf(p, 8.0, -sA);
    dm = min(dm, abs(length(c - vec2(0.12, 0.0)) - 0.045));
    dm = min(dm, abs(r - 0.06));
  } else if (kind < 1.5) {
    // ---- bell sigil: candle-flame ring, rune band, ripples, the bell
    vec2 q = cellOf(p, 44.0, sA);
    vec2 f = vec2(q.y, q.x - 0.865);
    float fl = length(f * vec2(1.0, 0.75) + vec2(0.0, 0.01)) - 0.026;
    fl = max(fl, -0.0);
    dm = min(dm, abs(length(vec2(f.x * 1.6, max(f.y, 0.0) * 0.55 + min(f.y, 0.0))) - 0.026));
    dm = min(dm, seg(q, vec2(0.80, 0.0), vec2(0.83, 0.0)));
    db = min(db, abs(r - 0.74)); dm = min(dm, abs(r - 0.6));
    vec2 g = cellOf(p, 36.0, sB);
    dm = min(dm, glyph(g, 0.67, 0.034, 0.04, cellId(p, 36.0, sB)));
    // ripples on both sides of the bell
    float side = smoothstep(0.25, 0.5, abs(p.x) / max(r, 1e-3));
    float rip = abs(fract(r * 18.0 - t * 1.5) - 0.5) / 18.0;
    dm = min(dm, mix(1.0, rip, side * step(0.34, r) * step(r, 0.57)));
    // bell: flared profile + lip + crown + clapper
    vec2 b = p - vec2(0.0, 0.02);
    float yy = clamp((b.y + 0.28) / 0.5, 0.0, 1.0);
    float w = mix(0.24, 0.085, pow(yy, 0.7)) + 0.03 * sin(yy * 3.14);
    if (b.y > -0.28 && b.y < 0.22) db = min(db, abs(abs(b.x) - w));
    db = min(db, max(abs(b.y + 0.28) - 0.0, abs(b.x) - 0.25));
    db = min(db, seg(b, vec2(-0.085, 0.22), vec2(0.085, 0.22)));
    dm = min(dm, abs(length(b - vec2(0.0, 0.27)) - 0.045));
    dm = min(dm, abs(length(b - vec2(0.0, -0.34)) - 0.035));
    dm = min(dm, seg(b, vec2(-0.17, -0.12), vec2(0.17, -0.12)));
    dm = min(dm, seg(b, vec2(-0.12, 0.05), vec2(0.12, 0.05)));
  } else {
    // ---- clock of blades: filigree arches pointing in, 12 dagger hours, two hands
    vec2 q = cellOf(p, 24.0, sA);
    dm = min(dm, arch(q, 0.92, 0.09, -1.0));
    dm = min(dm, abs(length(q - vec2(0.83, 0.0)) - 0.025));
    db = min(db, abs(r - 0.66));
    vec2 h = cellOf(p, 12.0, 0.0);
    // dagger pointing to the centre: blade, guard, grip, pommel
    dm = min(dm, seg(h, vec2(0.84, 0.0), vec2(0.62, 0.0)) - 0.004);
    db = min(db, abs(abs(h.y) - (0.84 - h.x) * 0.06 - 0.004) + max(0.0, abs(h.x - 0.73) - 0.11) * 4.0);
    db = min(db, seg(h, vec2(0.845, -0.05), vec2(0.845, 0.05)));
    dm = min(dm, seg(h, vec2(0.85, 0.0), vec2(0.92, 0.0)) - 0.006);
    dm = min(dm, abs(length(h - vec2(0.935, 0.0)) - 0.014));
    vec2 hh = rot(p, -hand); vec2 mh = rot(p, -hand * 12.0);
    db = min(db, seg(hh, vec2(0.0), vec2(0.0, 0.38)) - 0.006);
    dm = min(dm, abs(length(hh - vec2(0.0, 0.3)) - 0.03));
    db = min(db, seg(mh, vec2(0.0), vec2(0.0, 0.55)) - 0.004);
    dm = min(dm, abs(r - 0.05)); dm = min(dm, abs(r - 0.025));
  }
  float aa = fwidth(r) * 1.2;
  float ink = max(1.0 - smoothstep(0.0022, 0.0022 + aa, dm), 1.0 - smoothstep(0.0045, 0.0045 + aa, db));
  float halo = exp(-min(dm, db) / 0.012) * 0.18;
  // clockwise reveal wipe
  float ang = fract(atan(p.x, p.y) / TAU + 1.0);
  float wipe = reveal >= 0.999 ? 1.0 : smoothstep(reveal, reveal - 0.03, ang);
  float spark = reveal >= 0.999 ? 0.0 : exp(-abs(ang - reveal) * 60.0) * step(0.0, reveal - 0.001);
  vec3 col = (core_col * ink + glow_col * halo) * wipe + core_col * spark * (ink + halo) * 3.0;
  gl_FragColor = vec4(col * intensity * alpha * 0.6, 1.0);
}`,Sv=`
uniform sampler2D map; uniform sampler2D noise; uniform vec3 color; uniform float intensity; uniform float alpha;
uniform float spin; uniform float gamma; uniform float erode; uniform float distort; uniform vec2 pan; uniform float nscale;
uniform float wipe; uniform float stretch;
// the painted arc's fitted circle (texture space, y up): centre xy, mean angle, start offset; end offset
uniform vec4 arcA; uniform float arcHi;
varying vec2 vUv;
void main() {
  vec2 p = vUv - 0.5;
  float c = cos(spin), s = sin(spin);
  p = vec2(c * p.x - s * p.y, s * p.x + c * p.y);
  p.x /= stretch;
  float n = texture2D(noise, p * nscale + pan).a;
  float n2 = texture2D(noise, p * nscale * 2.3 - pan * 1.7 + 0.37).a;
  vec2 q = p + (vec2(n, n2) - 0.5) * distort + 0.5;
  float a = pow(texture2D(map, q).a, gamma);
  // erosion: the shape burns away through the noise, edges stay hot
  float e = n * 0.6 + n2 * 0.4;
  float keep = smoothstep(erode, erode + 0.12, e + a * 0.25);
  a *= keep;
  // wipe along the crescent (angle around the image centre)
  if (wipe < 0.999) {
    float rel = atan(p.y - arcA.y, p.x - arcA.x) - arcA.z;
    rel = mod(rel + 3.14159265, 6.2831853) - 3.14159265;
    float ang = (rel - arcA.w) / (arcHi - arcA.w);
    a *= smoothstep(wipe + 0.02, wipe - 0.1, ang);
  }
  gl_FragColor = vec4(color * intensity * a * alpha, 1.0);
}`;function Gs(){if(Vs.noise)return Vs.noise;const n=128,t=16,e=pe(1337),i=[];for(let l=0;l<t*t;l++)i.push(e.f());const s=(l,c)=>i[(c%t+t)%t*t+(l%t+t)%t],a=(l,c)=>{const h=Math.floor(l),d=Math.floor(c),u=l-h,f=c-d,_=u*u*(3-2*u),v=f*f*(3-2*f);return $e($e(s(h,d),s(h+1,d),_),$e(s(h,d+1),s(h+1,d+1),_),v)},o=new Uint8Array(n*n*4);for(let l=0;l<n;l++)for(let c=0;c<n;c++){const h=c/n*t,d=l/n*t;let u=a(h,d)*.55+a(h*2,d*2)*.3+a(h*4,d*4)*.15;const f=(l*n+c)*4;o[f]=o[f+1]=o[f+2]=Math.round(u*255),o[f+3]=255}const r=new y0(o,n,n,yi);return r.wrapS=r.wrapT=Si,r.generateMipmaps=!0,r.minFilter=gn,r.magFilter=Fi,r.needsUpdate=!0,Vs.noise=r,r}const tn=`
uniform bool billboard;
varying vec2 vUv;
void main() {
  vUv = uv;
  vec4 mv;
  if (billboard) {
    mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    mv.xy += position.xy * vec2(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz));
  } else {
    mv = modelViewMatrix * vec4(position, 1.0);
  }
  gl_Position = projectionMatrix * mv;
}`,wv=`
uniform vec3 core_col; uniform vec3 glow_col;
uniform float intensity; uniform float alpha; uniform int mode;
uniform float radius; uniform float thick; uniform float glow_w; uniform float reveal;
uniform float spin; uniform float count; uniform float skip; uniform float dash;
varying vec2 vUv;
float seg_d(vec2 p, vec2 a, vec2 b) { vec2 pa = p - a; vec2 ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0); return length(pa - ba * h); }
vec2 lg(float d, float th) { float aa = max(fwidth(d), 1e-4); float line = 1.0 - smoothstep(th - aa, th + aa, d); float g = exp(-max(d - th, 0.0) / glow_w); return vec2(line, g); }
float ell(vec2 p, vec2 c, vec2 r, float rot) { vec2 d = p - c; float cs = cos(rot); float sn = sin(rot); d = vec2(cs * d.x - sn * d.y, sn * d.x + cs * d.y); return (length(d / r) - 1.0) * min(r.x, r.y); }
void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float c = cos(spin); float s = sin(spin);
  p = vec2(c * p.x - s * p.y, s * p.x + c * p.y);
  float r = length(p);
  float a = fract(atan(p.y, p.x) / 6.2831853 + 1.0);
  vec2 v = vec2(0.0);
  if (mode == 0) {
    v = lg(abs(r - radius), thick);
    if (dash > 0.0) { float f = fract(a * dash); v *= smoothstep(0.0, 0.04, f) * (1.0 - smoothstep(0.46, 0.5, f)); }
  } else if (mode == 1) {
    vec2 o = lg(abs(r - radius), thick);
    vec2 i1 = lg(abs(r - radius * 0.86), thick * 0.7);
    vec2 i2 = lg(abs(r - radius * 0.32), thick * 0.8);
    float ta = fract(a * count);
    float tick = min(ta, 1.0 - ta) * 6.2831853 / count * r;
    float band = step(radius * 0.87, r) * step(r, radius * 0.99);
    vec2 tk = lg(tick, thick * 0.55) * band;
    float n = max(3.0, floor(count / 3.0));
    float sd = 10.0;
    for (int k = 0; k < 16; k++) {
      if (float(k) >= n) break;
      float a0 = 6.2831853 * float(k) / n + 1.5707963;
      float a1 = 6.2831853 * (float(k) + skip) / n + 1.5707963;
      sd = min(sd, seg_d(p, vec2(cos(a0), sin(a0)) * radius * 0.86, vec2(cos(a1), sin(a1)) * radius * 0.86));
    }
    vec2 st = lg(sd, thick * 0.55);
    v = max(max(o, i1), max(i2, max(tk, st)));
  } else if (mode == 2) {
    v = vec2(exp(-r * r / (radius * radius * 0.06)), exp(-r / (radius * 0.45)) * 0.8);
  } else if (mode == 3) {
    float fx = exp(-abs(p.y) * 70.0) * exp(-abs(p.x) * 2.6);
    float fy = exp(-abs(p.x) * 70.0) * exp(-abs(p.y) * 2.6);
    vec2 q = vec2(p.x + p.y, p.x - p.y) * 0.7071;
    float fd = (exp(-abs(q.y) * 90.0) * exp(-abs(q.x) * 6.0) + exp(-abs(q.x) * 90.0) * exp(-abs(q.y) * 6.0)) * 0.45;
    v = vec2(exp(-r * 16.0) + (fx + fy) * 0.9 + fd, exp(-r * 4.5) * 0.55);
  } else if (mode == 4) {
    vec2 e = lg(abs(r - radius), thick);
    float aa = max(fwidth(r), 1e-4);
    float fill = (1.0 - smoothstep(radius - aa, radius + aa, r)) * (0.05 + 0.16 * pow(r / radius, 3.0));
    v = vec2(e.x, max(e.y, fill));
  } else if (mode == 6) {
    // anime speed lines: thin rays from the inner radius to the rim, random length/width per ray
    float cell = floor(a * count);
    float h1 = fract(sin(cell * 12.9898) * 43758.5453);
    float h2 = fract(sin(cell * 78.233) * 12543.531);
    float fa = abs(fract(a * count) - 0.5) * 6.2831853 / count * r;
    float w = thick * (0.4 + 1.6 * h1) * (0.3 + r);
    float on = step(h2, 0.75) * smoothstep(radius * (0.8 + 0.5 * h2), radius * (0.8 + 0.5 * h2) + 0.05, r);
    vec2 l = lg(fa, w);
    v = vec2(l.x, l.y * 0.3) * on;
  } else if (mode == 7) {
    // shattered glass: jagged rays + two broken rings
    float sd = 10.0;
    for (int k = 0; k < 13; k++) {
      float fk = float(k);
      float a0 = 6.2831853 * (fk + 0.5 * fract(sin(fk * 3.7) * 99.1)) / 13.0;
      vec2 prev = vec2(0.0);
      for (int j = 1; j < 5; j++) {
        float fj = float(j);
        float rr = radius * fj / 4.0 * (0.85 + 0.3 * fract(sin(fk * 7.1 + fj * 3.3) * 413.7));
        float aj = a0 + (fract(sin(fk * 5.3 + fj * 9.1) * 715.3) - 0.5) * 0.35;
        vec2 cur = vec2(cos(aj), sin(aj)) * rr;
        sd = min(sd, seg_d(p, prev, cur));
        prev = cur;
      }
    }
    for (int k = 0; k < 13; k++) {
      float fk = float(k);
      for (int j = 1; j < 3; j++) {
        float fj = float(j);
        float aa0 = 6.2831853 * fk / 13.0; float aa1 = 6.2831853 * (fk + 1.0) / 13.0;
        float r0 = radius * (0.22 + 0.3 * fj) * (0.9 + 0.2 * fract(sin(fk * 2.3 + fj) * 51.7));
        float r1 = radius * (0.22 + 0.3 * fj) * (0.9 + 0.2 * fract(sin((fk + 1.0) * 2.3 + fj) * 51.7));
        if (fract(sin(fk * 4.1 + fj * 8.3) * 911.0) < 0.7) sd = min(sd, seg_d(p, vec2(cos(aa0), sin(aa0)) * r0, vec2(cos(aa1), sin(aa1)) * r1));
      }
    }
    v = lg(sd, thick);
  } else {
    vec2 q = vec2(abs(p.x), p.y) / radius;
    float up = ell(q, vec2(0.46, 0.2), vec2(0.46, 0.36), -0.45);
    float lo = ell(q, vec2(0.32, -0.36), vec2(0.27, 0.24), 0.45);
    float d = min(up, lo) * radius;
    float body = ell(q, vec2(0.0, 0.0), vec2(0.04, 0.42), 0.0) * radius;
    vec2 o = lg(abs(d), thick);
    vec2 bd = lg(max(body, 0.0), thick);
    // veins: rays from the body into the wings
    float ang = atan(q.y, q.x);
    float vein = (1.0 - smoothstep(0.0, 0.05, abs(fract(ang * 1.4) - 0.5) * 0.6)) * step(d, 0.0) * smoothstep(0.05, 0.3, length(q));
    float aa = max(fwidth(d), 1e-4);
    float fill = (1.0 - smoothstep(-aa, aa, d)) * (0.07 + 0.25 * smoothstep(-0.25, 0.0, d));
    v = vec2(max(o.x, bd.x) + vein * 0.35, max(max(o.y, bd.y), fill));
  }
  if (reveal < 1.0) {
    float on = step(a, reveal);
    float head = exp(-max(reveal - a, 0.0) * 60.0) * on;
    v = v * on;
    v.x += head * (v.x + v.y);
  }
  float rq = length(vUv * 2.0 - 1.0);
  float edge = 1.0 - smoothstep(0.9, 0.99, rq);
  float far = 1.0 - smoothstep(0.45, 0.97, rq);
  if (mode == 2 || mode == 3) v *= far;
  else if (mode == 6) v *= 1.0 - smoothstep(0.85, 0.99, rq);
  else v.y *= 1.0 - smoothstep(max(radius, 0.5), 0.99, rq);
  gl_FragColor = vec4((core_col * v.x + glow_col * v.y * 0.85) * intensity * alpha * edge, 1.0);
}`,Ev=`
attribute float bright;
varying vec2 vUv; varying float vB;
void main() { vUv = uv; vB = bright; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,Av=`
uniform vec3 core_col; uniform vec3 glow_col; uniform float intensity;
varying vec2 vUv; varying float vB;
void main() {
  float d = abs(vUv.y * 2.0 - 1.0);
  float aa = max(fwidth(d), 1e-4);
  float core = 1.0 - smoothstep(0.16 - aa, 0.16 + aa, d);
  float glow = exp(-d * 4.5) * (1.0 - d);
  gl_FragColor = vec4((core_col * core + glow_col * glow * 0.8) * intensity * vB, 1.0);
}`,tc=`
varying vec2 vUv; varying vec3 vN; varying vec3 vV; varying vec3 vObj;
void main() {
  vUv = uv; vObj = position;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vN = normalize(normalMatrix * normal); vV = -mv.xyz;
  gl_Position = projectionMatrix * mv;
}`,Tv=`
uniform vec3 core_col; uniform vec3 glow_col; uniform float intensity; uniform float alpha; uniform float t;
uniform bool rim_mode; uniform float bands; uniform float hex;
varying vec2 vUv; varying vec3 vN; varying vec3 vV;
float hex_edge(vec2 p) {
  vec2 r = vec2(1.0, 1.7320508); vec2 h = r * 0.5;
  vec2 a = mod(p, r) - h; vec2 b = mod(p - h, r) - h;
  vec2 g = dot(a, a) < dot(b, b) ? a : b; vec2 q = abs(g);
  return 0.5 - max(dot(q, normalize(vec2(1.0, 1.7320508))), q.x);
}
void main() {
  float ndv = abs(dot(normalize(vN), normalize(vV)));
  float y = vUv.y;
  float a; float h;
  if (rim_mode) { a = pow(1.0 - ndv, 5.0); h = pow(1.0 - ndv, 2.5) * 0.18; }
  else { a = pow(ndv, 7.0); h = pow(ndv, 1.6); }
  float fade = rim_mode ? 1.0 : smoothstep(0.0, 0.04, y) * (1.0 - smoothstep(0.45, 1.0, y));
  float pl = smoothstep(0.86, 1.0, fract(y * bands + t * 2.2)) * 0.8;
  vec3 col = core_col * a * 1.5 + glow_col * h * 0.55 + core_col * pl * h;
  if (hex > 0.0) {
    float e = hex_edge(vUv * vec2(hex * 2.0, hex));
    float aa = max(fwidth(e), 1e-4);
    float line = 1.0 - smoothstep(0.035 - aa, 0.035 + aa, e);
    col += (core_col * line * (0.35 + 1.2 * a) + glow_col * line * 0.25) * (0.6 + pl);
  }
  gl_FragColor = vec4(col * intensity * alpha * fade, 1.0);
}`,Cv=`
uniform vec3 core_col; uniform vec3 edge_col; uniform vec3 base_col;
uniform float intensity; uniform float alpha; uniform float dissolve; uniform sampler2D noise_tex;
varying vec2 vUv;
void main() {
  float u = vUv.y; float v = abs(vUv.x * 2.0 - 1.0);
  float aa = max(fwidth(v), 1e-4);
  float rim = smoothstep(0.80 - aa, 0.96, v);
  float tip = smoothstep(0.9, 1.0, u);
  float vein = (1.0 - smoothstep(0.0, 0.035 + aa, v)) * smoothstep(0.04, 0.25, u) * (1.0 - u);
  float body = mix(0.30, 0.10, u);
  vec3 col = base_col * body + edge_col * (rim + tip) * 1.3 + core_col * vein * 0.9 + core_col * exp(-u * 7.0) * 0.6;
  float n = texture2D(noise_tex, vUv * vec2(1.5, 2.5)).r;
  float keep = smoothstep(dissolve, dissolve + 0.04, n);
  gl_FragColor = vec4(col * intensity * alpha * keep, 1.0);
}`,Nr=`
uniform vec3 core_col; uniform vec3 glow_col; uniform float intensity; uniform float alpha; uniform float head; uniform float tail_len;
varying vec2 vUv;
void main() {
  float s = vUv.x; float tail = head - tail_len;
  float k = clamp((s - tail) / max(tail_len, 1e-3), 0.0, 1.0);
  float on = step(tail, s) * step(s, head);
  float th = mix(0.12, 1.0, pow(k, 0.6));
  float d = 1.0 - vUv.y;
  float aa = max(fwidth(d), 1e-4);
  float edge = 1.0 - smoothstep(0.12 * th - aa, 0.12 * th + aa, d);
  float body = (1.0 - smoothstep(0.0, th, d)) * 0.9;
  float hg = exp(-max(head - s, 0.0) * 30.0);
  vec3 col = core_col * (edge * (0.6 + 0.4 * k) + hg * body * 1.5) + glow_col * body;
  gl_FragColor = vec4(col * intensity * alpha * on * smoothstep(0.0, 0.15, k), 1.0);
}`,Pv=`
uniform vec3 ink_col; uniform vec3 edge_col; uniform float alpha; uniform float head; uniform float tail_len;
uniform float t; uniform int mode; uniform float spread; uniform sampler2D noise_tex;
varying vec2 vUv;
void main() {
  float m; float e;
  if (mode == 0) {
    float s = vUv.x; float tail = head - tail_len;
    float k = clamp((s - tail) / max(tail_len, 1e-3), 0.0, 1.0);
    float on = step(tail, s) * step(s, head);
    float across = 1.0 - abs(vUv.y * 2.0 - 1.0);
    float n = texture2D(noise_tex, vUv * vec2(7.0, 1.3) + vec2(-t * 0.35, 0.0)).r;
    float body = across * mix(0.35, 1.0, pow(k, 0.5));
    float x = body * 0.8 + n * 0.55;
    m = smoothstep(0.36, 0.44, x) * on;
    e = (smoothstep(0.24, 0.32, x) - smoothstep(0.4, 0.5, x)) * on;
  } else {
    vec2 p = vUv * 2.0 - 1.0; float r = length(p);
    float ang = atan(p.y, p.x);
    float n = texture2D(noise_tex, vec2(ang * 0.6, r * 0.8) + vec2(0.13, 0.31)).r;
    float n2 = texture2D(noise_tex, p * 1.7 + 0.5).r;
    float lim = spread * (0.55 + 0.6 * n);
    m = (1.0 - smoothstep(lim - 0.03, lim + 0.03, r)) * smoothstep(0.25, 0.5, n2 + 0.3);
    e = smoothstep(lim - 0.1, lim - 0.02, r) * (1.0 - smoothstep(lim + 0.01, lim + 0.06, r));
    float lim2 = 1.0 - smoothstep(0.88, 0.99, r);
    m *= lim2; e *= lim2;
  }
  float a = clamp(max(m * 0.92, e * 0.85), 0.0, 1.0) * alpha;
  // glowing ember fringe where the ink thins out, black where it is thick
  gl_FragColor = vec4(mix(ink_col, edge_col, clamp(e * (1.0 - m * 0.7), 0.0, 1.0)), a);
}`,Rv=`
uniform vec3 core_col; uniform vec3 main_col; uniform vec3 glow_col; uniform float intensity; uniform float alpha; uniform float t;
uniform sampler2D noise_tex;
varying vec2 vUv;
float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void main() {
  vec2 p = vUv * 2.0 - 1.0; float r = length(p);
  float sw = t * 0.05 + r * 1.6;
  vec2 q = vec2(cos(sw) * p.x - sin(sw) * p.y, sin(sw) * p.x + cos(sw) * p.y);
  float n = texture2D(noise_tex, q * 0.55 + 0.5).r * 0.6 + texture2D(noise_tex, q * 1.3 + vec2(t * 0.01, 0.3)).r * 0.4;
  float cloud = smoothstep(0.35, 0.85, n) * (1.0 - smoothstep(0.3, 0.98, r));
  float lanes = smoothstep(0.55, 0.75, texture2D(noise_tex, q * 2.2 + 0.7).r) * cloud;
  vec3 col = glow_col * cloud * 0.45 + main_col * pow(cloud, 2.0) * 0.8 + core_col * lanes * 0.5;
  vec2 g = vUv * 70.0; vec2 id = floor(g); vec2 f = fract(g) - 0.5;
  float hs = h21(id);
  float star = step(0.93, hs) * exp(-dot(f, f) * 60.0) * (0.5 + 0.5 * sin(t * (2.0 + hs * 5.0) + hs * 40.0));
  col += core_col * star * 1.6 * (1.0 - smoothstep(0.5, 0.95, r));
  gl_FragColor = vec4(col * intensity * alpha, 1.0);
}`,Lv=`
uniform vec3 core_col; uniform vec3 main_col; uniform vec3 glow_col; uniform float intensity; uniform float alpha; uniform float t;
uniform sampler2D noise_tex;
varying vec2 vUv; varying vec3 vN; varying vec3 vV; varying vec3 vObj;
void main() {
  vec3 n = normalize(vN); float ndv = abs(dot(n, normalize(vV)));
  vec3 o = normalize(vObj);
  vec2 sph = vec2(atan(o.z, o.x) / 6.2831853 + t * 0.01, o.y * 0.5 + 0.5);
  float cr = texture2D(noise_tex, sph * vec2(3.0, 1.5)).r * 0.6 + texture2D(noise_tex, sph * vec2(9.0, 4.5)).r * 0.4;
  float lit = 0.35 + 0.65 * smoothstep(-0.4, 0.9, dot(o, normalize(vec3(-0.5, 0.6, 0.6))));
  float surf = (0.25 + 0.55 * smoothstep(0.3, 0.75, cr)) * lit * pow(ndv, 0.6);
  float rim = pow(1.0 - ndv, 3.0);
  vec3 col = main_col * surf * 0.8 + core_col * pow(surf, 3.0) * 0.6 + glow_col * rim * 1.2 + core_col * pow(1.0 - ndv, 8.0) * 1.5;
  gl_FragColor = vec4(col * intensity * alpha, 1.0);
}`,Dv=`
attribute vec3 iPos; attribute vec4 iCol; attribute vec4 iPar; attribute vec3 iVel;
uniform float uStreak;
varying vec2 vUv; varying vec4 vCol; varying vec3 vMisc;
void main() {
  vUv = uv; vCol = iCol; vMisc = iVel;
  vec4 mv = modelViewMatrix * vec4(iPos, 1.0);
  vec2 p;
  if (uStreak > 0.5) {
    vec2 d = (modelViewMatrix * vec4(iVel, 0.0)).xy;
    float l = length(d);
    vec2 ax = l > 1e-5 ? d / l : vec2(0.0, 1.0);
    vec2 sd = vec2(-ax.y, ax.x);
    p = sd * position.x * iPar.x + ax * position.y * iPar.x * iPar.z;
  } else {
    vec2 q = position.xy * iPar.x * vec2(iPar.w, 1.0);
    float c = cos(iPar.y); float s = sin(iPar.y);
    p = vec2(c * q.x - s * q.y, s * q.x + c * q.y);
  }
  mv.xy += p;
  gl_Position = projectionMatrix * mv;
}`,Fv=`
uniform sampler2D map; uniform float uMix;
varying vec2 vUv; varying vec4 vCol;
void main() {
  float a = texture2D(map, vUv).a * vCol.a;
  if (uMix > 0.5) gl_FragColor = vec4(vCol.rgb, a);
  else gl_FragColor = vec4(vCol.rgb * a, 1.0);
}`,kv=`
uniform sampler2D map; uniform float uMix; uniform vec3 uCol2;
varying vec2 vUv; varying vec4 vCol; varying vec3 vMisc;
void main() {
  vec2 p = vUv * 2.0 - 1.0; float r = length(p);
  float sd = vMisc.x; float age = vMisc.y;
  vec2 q = vUv * 0.6 + vec2(sd * 7.13, sd * 3.71);
  float n = texture2D(map, q + vec2(age * 0.05, -age * 0.08)).r;
  float n2 = texture2D(map, q * 2.1 + n * 0.35 + vec2(-age * 0.06, age * 0.04)).r;
  float n3 = texture2D(map, q * 4.3 + n2 * 0.3).r;
  float fb = n * 0.55 + n2 * 0.3 + n3 * 0.15;
  float d = (1.0 - smoothstep(0.15, 1.0, r)) * smoothstep(0.28, 0.72, fb + 0.3 * (1.0 - r));
  d *= 1.0 - smoothstep(0.82, 0.98, r);
  float tone = smoothstep(0.35, 0.8, fb);
  vec3 col = mix(uCol2, vCol.rgb, tone);
  float a = d * vCol.a;
  if (uMix > 0.5) gl_FragColor = vec4(col * (0.55 + 0.7 * tone), a);
  else gl_FragColor = vec4(col * a, 1.0);
}`,Iv=`
varying vec3 vOrigin; varying vec3 vDir;
void main() {
  vOrigin = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;
  vDir = position - vOrigin;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Uv=`
uniform vec3 colA; uniform vec3 colB; uniform vec3 colC; uniform float intensity; uniform float alpha;
uniform float t; uniform float density; uniform float light; uniform int shape; uniform float swirl; uniform float grow;
varying vec3 vOrigin; varying vec3 vDir;
float h31(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float vn3(vec3 x) {
  vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h31(i), h31(i + vec3(1, 0, 0)), f.x), mix(h31(i + vec3(0, 1, 0)), h31(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(h31(i + vec3(0, 0, 1)), h31(i + vec3(1, 0, 1)), f.x), mix(h31(i + vec3(0, 1, 1)), h31(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
float fbm(vec3 p) { float a = 0.5; float s = 0.0; for (int i = 0; i < 4; i++) { s += a * vn3(p); p = p * 2.03 + 11.7; a *= 0.5; } return s; }
vec2 hitBox(vec3 o, vec3 d) {
  vec3 inv = 1.0 / d; vec3 t0 = (vec3(-0.5) - o) * inv; vec3 t1 = (vec3(0.5) - o) * inv;
  vec3 mn = min(t0, t1); vec3 mx = max(t0, t1);
  return vec2(max(max(mn.x, mn.y), mn.z), min(min(mx.x, mx.y), mx.z));
}
float dens(vec3 p) {
  float a = swirl * (1.0 - length(p.xz) * 1.5) + t * 0.25;
  vec3 q = vec3(cos(a) * p.x - sin(a) * p.z, p.y, sin(a) * p.x + cos(a) * p.z);
  float n = fbm(q * 3.2 + vec3(0.0, -t * 0.35, 0.0));
  float base;
  if (shape == 0) base = 1.0 - smoothstep(0.12, 0.48 * grow, length(p));
  else {
    float rad = mix(0.12, 0.42, p.y + 0.5) * grow;
    base = (1.0 - smoothstep(rad * 0.3, rad, length(p.xz + vec2(sin(p.y * 4.0 + t) * 0.06, 0.0)))) * smoothstep(-0.5, -0.4, p.y) * (1.0 - smoothstep(0.3, 0.5, p.y));
  }
  return clamp((n - 0.42) * 2.6 + base * 1.3 - 0.55, 0.0, 1.0) * base * density;
}
void main() {
  vec3 rd = normalize(vDir);
  vec2 b = hitBox(vOrigin, rd);
  if (b.x > b.y) discard;
  b.x = max(b.x, 0.0);
  const int STEPS = 30;
  float dt = (b.y - b.x) / float(STEPS);
  float tt = b.x + dt * 0.5;
  vec3 acc = vec3(0.0); float A = 0.0;
  for (int i = 0; i < STEPS; i++) {
    vec3 p = vOrigin + rd * tt;
    float d = dens(p);
    if (d > 0.002) {
      float hgt = p.y + 0.5;
      vec3 c = mix(colA, colB, smoothstep(0.1, 0.9, hgt + (d - 0.4) * 0.5));
      c += colC * exp(-length(p) * 5.5) * light;
      float k = d * dt * 9.0;
      acc += (1.0 - A) * k * c;
      A += (1.0 - A) * k;
      if (A > 0.97) break;
    }
    tt += dt;
  }
  gl_FragColor = vec4(acc * intensity * alpha, A * alpha);
}`;function Di(n,t,e=tn,i=!0){return new be({uniforms:t,vertexShader:e,fragmentShader:n,transparent:!0,depthWrite:!1,side:Be,blending:i?Ie:si,toneMapped:!1})}const I=n=>({value:n}),Nv={uniforms:{tDiffuse:I(null),uRes:I(new tt(1,1)),uRingA:I(Array.from({length:8},()=>new Wt)),uRingB:I(Array.from({length:8},()=>new Wt)),uRingN:I(0),uHaze:I(Array.from({length:4},()=>new Wt)),uHazeN:I(0),uTime:I(0),uBright:I(1),uInvert:I(0),uInvTint:I(new dt(1,1,1)),uCutA:I(Array.from({length:4},()=>new Wt)),uCutB:I(Array.from({length:4},()=>new Wt)),uCutN:I(0),uPartA:I(new Wt),uPartB:I(new Wt),uAberr:I(0),uShat:I(new Wt),uRiftCol:I(new dt(.7,.45,1)),uJL:I(Array.from({length:24},()=>new Wt)),uJ:I(new Wt),uPortA:I(new Wt),uPortB:I(new Wt),uPortC:I(new Wt),uShatFall:I(0),uShatAlpha:I(1),uDesat:I(0),uDesatTint:I(new dt(.85,.9,1.05)),uVig:I(new Wt),uVigTex:I(null),uVigCol:I(new dt(1,.4,.1))},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
uniform sampler2D tDiffuse; uniform vec2 uRes;
uniform vec4 uRingA[8]; uniform vec4 uRingB[8]; uniform int uRingN;
uniform vec4 uHaze[4]; uniform int uHazeN; uniform float uTime; uniform float uBright;
uniform float uInvert; uniform vec3 uInvTint;
uniform vec4 uCutA[4]; uniform vec4 uCutB[4]; uniform int uCutN;
uniform vec4 uPartA; uniform vec4 uPartB; uniform float uAberr; uniform vec4 uShat; uniform vec3 uRiftCol;
uniform vec4 uJL[24]; uniform vec4 uJ; // judgement cut: lines (x, y, angle, strength) | (count, fall, shift, desat)
uniform vec4 uPortA; uniform vec4 uPortB; uniform vec4 uPortC; // dimension tear: (x, y, angle, half length) | (width, blob, glow, -) | (-, blob radius, -, -)
uniform float uShatFall; uniform float uShatAlpha; uniform float uDesat; uniform vec3 uDesatTint;
uniform vec4 uVig; uniform vec3 uVigCol; uniform sampler2D uVigTex; // element vignette: (strength, kind 0 fire / 1 frost / 2 veins, -, -)

varying vec2 vUv;
float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec2 p) { vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
vec2 h22(vec2 p) { return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
// the other side of a rift: deep violet void, drifting nebula, stars
vec3 voidCol(vec2 px) {
  vec2 q = px / uRes.y;
  float n = vn(q * 6.0 + vec2(uTime * 0.3, 0.0)) * 0.6 + vn(q * 14.0 - vec2(0.0, uTime * 0.5)) * 0.4;
  vec3 c = mix(vec3(0.004, 0.0, 0.012), uRiftCol * 0.2, smoothstep(0.55, 0.95, n));
  vec2 g = floor(q * 90.0); vec2 f = fract(q * 90.0) - 0.5;
  float st = step(0.94, h21(g)) * exp(-dot(f, f) * 40.0) * (0.6 + 0.4 * sin(uTime * 6.0 + h21(g) * 30.0));
  return c + vec3(1.0, 0.95, 1.0) * st * 1.5;
}
// judgement cut: which glass piece a point belongs to (side of every visible line -> bit pattern -> hash),
// distance to the nearest line and that line's glow
float jRegion(vec2 p, out float dmin, out float glow) {
  float key = 0.0; dmin = 1e5; glow = 0.0;
  for (int i = 0; i < 24; i++) {
    if (float(i) >= uJ.x) break;
    vec4 L = uJL[i];
    if (L.w < 0.01) continue;
    float s = dot(p - L.xy, vec2(-sin(L.z), cos(L.z)));
    key += step(0.0, s) * exp2(float(i));
    float a = abs(s);
    if (a < dmin) { dmin = a; glow = L.w; }
  }
  return fract(sin(key * 0.0137 + 4.1) * 43758.5453);
}
float fbm2(vec2 p) { float a = 0.5; float s = 0.0; for (int i = 0; i < 4; i++) { s += a * vn(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }
// spider-web glass cell of a point (log-polar voronoi around the impact): hash, crack-edge distance, tilt, radius
float shatCell(vec2 p, out float edge, out vec2 tilt, out float r) {
  vec2 d = p - uShat.xy; r = length(d) / uRes.y; float a = atan(d.y, d.x);
  vec2 q = vec2(a / 6.2831853 * 13.0, log(r + 0.012) * 2.6);
  vec2 ip = floor(q); vec2 fp = fract(q);
  float f1 = 8.0; float f2 = 8.0; vec2 cid = vec2(0.0);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 o = vec2(float(x), float(y));
    vec2 key = vec2(mod(ip.x + o.x, 13.0), ip.y + o.y);
    vec2 rr = o + 0.15 + 0.7 * h22(key) - fp; float dd = dot(rr, rr);
    if (dd < f1) { f2 = f1; f1 = dd; cid = key; } else if (dd < f2) f2 = dd;
  }
  edge = sqrt(f2) - sqrt(f1);
  tilt = h22(cid + 3.7) - 0.5;
  return h21(cid + 1.3);
}
vec2 sDisp(float h, float fall) {
  // wide stagger (panes let go one after another) and a gentler drop
  float k = max(0.0, fall * 1.6 - h * 0.9);
  return vec2((fract(h * 7.3) - 0.5) * 0.3 * uRes.y * k, -k * k * 0.9 * uRes.y);
}
vec2 jDisp(float h) {
  float fall = max(0.0, uJ.y * 1.5 - h * 0.5);
  vec2 slip = (vec2(fract(h * 3.1), fract(h * 5.7)) - 0.5) * uJ.z * uRes.y * 0.014;
  return slip + vec2((fract(h * 7.3) - 0.5) * 0.4 * uRes.y * fall, -fall * fall * 1.4 * uRes.y);
}
void main() {
  vec2 px = vUv * uRes;
  vec2 off = vec2(0.0);
  // ---- dimension cuts: the picture is sliced along a line, both lips drift apart, the rift shows a void
  vec2 sp = px; float rift = 0.0; float riftIn = 0.0; vec3 add = vec3(0.0); vec2 fringe = vec2(0.0);
  for (int i = 0; i < 4; i++) {
    if (i >= uCutN) break;
    vec4 A = uCutA[i]; vec4 B = uCutB[i];
    vec2 dir = vec2(cos(A.z), sin(A.z)); vec2 nrm = vec2(-dir.y, dir.x);
    vec2 d = px - A.xy; float t = dot(d, dir); float s = dot(d, nrm);
    float lenM = 1.0 - smoothstep(A.w * B.z * 0.8, A.w * B.z + 1.0, abs(t));
    float taper = sqrt(max(0.0, 1.0 - pow(t / max(A.w, 1.0), 2.0)));
    float g = B.x * taper * lenM;
    float hg = g * 0.5;
    // slightly torn lips (two noise octaves along the cut)
    float tear = (vn(vec2(t / uRes.y * 22.0, float(i) * 9.0)) - 0.5) * (1.5 + g * 0.12) + (vn(vec2(t / uRes.y * 75.0, float(i) * 3.0)) - 0.5) * (0.8 + g * 0.04);
    float s2 = s + tear * smoothstep(0.5, 4.0, hg);
    float side = s >= 0.0 ? 1.0 : -1.0;
    sp -= side * (nrm * hg + dir * B.y * taper * lenM);
    float inside = (1.0 - smoothstep(hg - 1.0, hg + 1.0, abs(s2))) * smoothstep(0.4, 1.2, hg);
    if (inside > rift) { rift = inside; riftIn = clamp((hg - abs(s2)) / max(hg, 1.0), 0.0, 1.0); }
    float de = abs(abs(s2) - hg);
    float core = exp(-pow(de / 0.85, 2.0));
    float soft = exp(-de / (3.0 + g * 0.04));
    add += (vec3(1.0) * core * 0.8 + mix(uRiftCol, vec3(1.0), 0.25) * soft * 0.14) * lenM * B.w * smoothstep(0.3, 2.0, hg);
    // the hairline before it opens
    add += vec3(1.0) * exp(-pow(s / 0.9, 2.0)) * lenM * B.w * (1.0 - smoothstep(0.6, 3.0, hg));
    fringe += side * nrm * soft * lenM * (1.5 + g * 0.04);
  }
  // ---- air parting: everything near the line is shoved away from it
  if (uPartA.w > 0.0) {
    vec2 dir = vec2(cos(uPartA.z), sin(uPartA.z)); vec2 nrm = vec2(-dir.y, dir.x);
    vec2 d = px - uPartA.xy; float t = dot(d, dir); float s = dot(d, nrm);
    float m = 1.0 - smoothstep(uPartB.y * 0.75, uPartB.y, abs(t));
    float push = uPartA.w * exp(-abs(s) / max(uPartB.x, 1.0)) * m;
    sp -= (s >= 0.0 ? 1.0 : -1.0) * nrm * push;
    add += vec3(0.85, 1.0, 1.0) * exp(-pow(s / 2.0, 2.0)) * m * uPartB.z;
    off += vec2(0.0);
  }
  // ---- glass shatter: a real cracked screen — spider-web cracks (voronoi in log-polar space around the
  //      impact), every shard a slightly tilted pane: refraction, chroma split, light streak, dark bevel;
  //      uShatFall drops the panes away (same fixed-point lookup as Judgement Cut)
  float gl = 0.0; float gCore = 0.0; float gRim = 0.0; float gSheen = 0.0; float gDrop = 0.0; vec2 gTilt = vec2(0.0); float gGap = 0.0;
  if (uShat.z > 0.0) {
    float edge; vec2 n; float r;
    vec2 p2 = px;
    if (uShatFall > 0.001) {
      float h0 = shatCell(px, edge, n, r);
      vec2 p1 = px - sDisp(h0, uShatFall);
      float h1 = shatCell(p1, edge, n, r);
      p2 = px - sDisp(h1, uShatFall);
      float h2 = shatCell(p2, edge, n, r);
      if (abs(h2 - h1) > 1e-5) gGap = 1.0;
      if (p2.x < 0.0 || p2.y < 0.0 || p2.x > uRes.x || p2.y > uRes.y) gGap = 1.0;
    }
    float hr = shatCell(p2, edge, n, r);
    float reach = 1.0 - smoothstep(uShat.z * 0.8, uShat.z, r);
    if (r > uShat.z) gGap = 0.0; // outside the cracked area nothing falls
    reach *= uShatAlpha;
    gl = reach * (1.0 - gGap);
    gTilt = n;
    float aa = fwidth(edge) + 1e-4;
    gCore = (1.0 - smoothstep(0.0, aa * 1.1, edge - 0.003)) * gl;
    gRim = (1.0 - smoothstep(0.0, aa * 2.0, edge - 0.012)) * gl;
    sp += (p2 - px) * reach;
    sp -= n * (2.5 + 6.0 * uShat.w) * reach * uRes.y / 360.0;
    float band = dot(p2 / uRes.y, vec2(0.83, 0.55)) * 2.4 + dot(n, vec2(2.4, -1.8)) + uTime * 0.04;
    gSheen = pow(max(0.0, sin(band * 3.14159)), 60.0) * 0.22 * step(0.1, n.x + 0.3 * n.y) * gl;
    gDrop = step(hr, uShat.w * 0.55) * (1.0 - smoothstep(0.08, 0.1 + 0.18 * uShat.w, r)) * gl;
    gCore = max(gCore, (1.0 - smoothstep(0.004, 0.018, r)) * 0.9 * gl);
    // glitter dust along the cracks (Judgement Cut style)
    gSheen += step(0.982, h21(floor(p2 / 2.0))) * (1.0 - smoothstep(0.0, aa * 8.0, edge)) * 0.8 * gl;
  }
  // ---- dimension tear: a slash opens a lens-shaped wound in the air that tears wider into a ragged hole
  float pIn = 0.0; vec3 pCol = vec3(0.0); vec3 pAdd = vec3(0.0);
  if (uPortB.z > 0.0) {
    vec2 dir = vec2(cos(uPortA.z), sin(uPortA.z)); vec2 nrm = vec2(-dir.y, dir.x);
    vec2 d = px - uPortA.xy; float u = dot(d, dir); float v = dot(d, nrm);
    float L = max(uPortA.w, 1.0); float W = uPortB.x; float blob = uPortB.y;
    float lens = abs(v) - 0.5 * W * max(0.0, 1.0 - pow(u / L, 2.0));
    lens = max(lens, abs(u) - L);
    float ang = atan(v, u);
    vec2 cs = vec2(cos(ang), sin(ang)); // angular noise on the circle: no seam
    float R = uPortC.y * (1.0 + 0.24 * (vn(cs * 1.3 + vec2(2.0, uTime * 0.25)) - 0.5) * 2.0 + 0.1 * (vn(cs * 4.0 + vec2(9.0, uTime * 0.5)) - 0.5) * 2.0);
    float blobSD = length(vec2(u * 0.78, v)) - R;
    float sd = mix(lens, blobSD, blob);
    float fray = (fbm2(cs * 3.0 + vec2(0.0, uTime * 0.7) + d / uRes.y * 7.0) - 0.5) * (2.0 + 22.0 * blob + 0.08 * W);
    sd += fray * smoothstep(0.5, 6.0, W + blob * 40.0);
    pIn = (1.0 - smoothstep(-1.0, 1.0, sd)) * step(0.6, W + blob * 40.0);
    // the air around the wound bends away from it
    float push = exp(-max(sd, 0.0) / (10.0 + 30.0 * blob)) * (2.0 + 12.0 * blob + 0.04 * W) * step(0.6, W);
    sp -= normalize(d + 0.001) * push * (1.0 - pIn);
    // the other dimension: deep crimson, a slower parallax layer, red/green/magenta contour lines, motes
    vec2 q = d / uRes.y;
    float n1 = fbm2(q * 3.0 + vec2(uTime * 0.05, -uTime * 0.03));
    float n2 = fbm2(q * 2.4 - vec2(uTime * 0.02, 0.0) + n1 * 0.7);
    vec3 base = mix(vec3(0.05, 0.0, 0.025), vec3(0.3, 0.02, 0.12), smoothstep(0.3, 0.8, n2));
    base += vec3(1.0, 0.35, 0.6) * exp(-length((q - vec2(-0.04, 0.1)) * vec2(1.4, 1.0)) * 9.0) * 0.35;
    // crisp topographic lines (1-2 px, anti-aliased) in drifting patches
    float n3 = fbm2(q * 5.0 + n1 * 0.8 + vec2(0.0, uTime * 0.04));
    float kb = n3 * 26.0; float band = floor(kb); float kf = fract(kb);
    float dl = abs(kf - 0.5) / max(fwidth(kb), 1e-4);
    float cl = (1.0 - smoothstep(0.6, 1.6, dl)) * smoothstep(0.38, 0.6, fbm2(q * 1.7 + 11.0 + vec2(uTime * 0.03, 0.0)));
    float m3 = mod(band, 3.0);
    vec3 lineCol = m3 < 1.0 ? vec3(1.0, 0.1, 0.25) : (m3 < 2.0 ? vec3(0.15, 1.0, 0.45) : vec3(1.0, 0.2, 0.75));
    base += lineCol * cl * 1.6;
    vec2 gq = q * 38.0 + vec2(0.0, uTime * 0.35); vec2 g = floor(gq); vec2 ff = fract(gq) - 0.5; float mh = h21(g);
    base += (mh > 0.992 ? vec3(0.3, 1.0, 0.5) : (mh > 0.984 ? vec3(1.0, 0.4, 0.8) : vec3(0.0))) * exp(-dot(ff, ff) * 28.0) * 1.6;
    base *= 0.5 + 0.5 * smoothstep(0.0, 22.0, -sd);
    pCol = base;
    // the lips: white-violet core, crackling filaments, violet wisps blowing outward
    float de = abs(sd);
    float core = exp(-pow(de / 1.5, 2.0));
    float crack = pow(fbm2(cs * 12.0 + vec2(uTime * 3.0, de * 0.07 + uTime)), 3.0) * exp(-de / 6.0) * 4.0 * smoothstep(-8.0, 0.0, sd);
    float wisp = exp(-max(sd, 0.0) / (8.0 + 0.06 * W + 28.0 * blob)) * (0.4 + fbm2(q * 9.0 + vec2(uTime * 0.6, -uTime * 0.4))) * smoothstep(-3.0, 3.0, sd);
    pAdd = (vec3(0.97, 0.88, 1.0) * core * 1.1 + vec3(0.78, 0.45, 1.0) * crack + vec3(0.55, 0.25, 0.95) * wisp * 0.5) * uPortB.z * step(0.6, W + blob * 40.0);
    // hairline before it opens
    pAdd += vec3(1.0) * exp(-pow(v / 0.9, 2.0)) * (1.0 - smoothstep(L * 0.9, L, abs(u))) * (1.0 - smoothstep(0.5, 4.0, W)) * uPortC.x;
    // violet haze over the world around it
    pAdd += vec3(0.5, 0.25, 0.7) * exp(-max(sd, 0.0) / (uRes.y * 0.22)) * 0.16 * uPortB.z * (1.0 - pIn);
  }
  for (int i = 0; i < 8; i++) {
    if (i >= uRingN) break;
    vec4 A = uRingA[i]; vec4 B = uRingB[i];
    // ellipse = centre + a cos + b sin (a, b = projected ground axes)
    vec2 d = px - A.xy;
    vec2 a = A.zw; vec2 b = B.xy;
    float det = a.x * b.y - a.y * b.x;
    if (abs(det) < 1.0) continue;
    vec2 uv = vec2(d.x * b.y - d.y * b.x, a.x * d.y - a.y * d.x) / det;
    float rr = length(uv);
    float k = exp(-pow((rr - 1.0) / B.z, 2.0));
    vec2 dir = length(d) > 0.5 ? normalize(d) : vec2(0.0);
    off += dir * k * B.w;
  }
  for (int i = 0; i < 4; i++) {
    if (i >= uHazeN) break;
    vec4 H = uHaze[i];
    vec2 d = (px - H.xy) / max(H.z, 1.0);
    float m = 1.0 - smoothstep(0.2, 1.0, length(d * vec2(1.0, 0.8)));
    vec2 q = px / max(H.z, 1.0) * 3.0;
    vec2 n = vec2(vn(q + vec2(0.0, uTime * 2.2)), vn(q * 1.3 + vec2(4.1, uTime * 3.1))) - 0.5;
    off += n * m * H.w;
  }
  // ---- judgement cut: find which (moved) glass piece covers this pixel, by two fixed-point steps
  float jGap = 0.0; float jRim = 0.0; float jSpark = 0.0; float jGlow = 0.0;
  if (uJ.x > 0.0) {
    float dm; float gw;
    float h0 = jRegion(px, dm, gw);
    vec2 p1 = px - jDisp(h0);
    float h1 = jRegion(p1, dm, gw);
    vec2 p2 = px - jDisp(h1);
    float h2 = jRegion(p2, dm, gw);
    if (abs(h2 - h1) > 1e-5 && uJ.y > 0.002) jGap = 1.0;
    // a piece whose source lies off-screen does not exist: that is a hole too
    if (uJ.y > 0.002 && (p2.x < 0.0 || p2.y < 0.0 || p2.x > uRes.x || p2.y > uRes.y)) jGap = 1.0;
    sp += p2 - px;
    jGlow = gw * (1.0 - jGap);
    float px1 = uRes.y / 700.0;
    jRim = exp(-pow(dm / (0.8 * px1), 2.0)) + exp(-dm / (3.0 * px1)) * 0.07;
    jSpark = (step(0.985, h21(floor(p2 / 2.0))) * exp(-dm / (6.0 * px1)) + step(0.998, h21(floor(p2 / 2.0) + 7.0)) * 0.6) * (1.0 - jGap);
  }
  vec2 suv = sp / uRes + off;
  vec4 c = texture2D(tDiffuse, suv);
  vec2 ad = (vUv - 0.5) * uAberr + fringe / uRes + gTilt * 2.5 * gl / uRes;
  if (dot(ad, ad) > 1e-12) {
    c.r = texture2D(tDiffuse, suv + ad).r;
    c.b = texture2D(tDiffuse, suv - ad).b;
  }
  // the void, lit by the lips around it
  vec3 vc = voidCol(px) + mix(uRiftCol, vec3(1.0), 0.3) * exp(-riftIn * 16.0) * 0.45;
  c.rgb = mix(c.rgb, vc, rift);
  // world drains to a cold/hazy tint (time-stop look used by the screen moves)
  if (uDesat > 0.0) {
    float lm = dot(c.rgb, vec3(0.3, 0.59, 0.11));
    c.rgb = mix(c.rgb, vec3(lm) * uDesatTint * 1.3 + uDesatTint * 0.05, uDesat);
  }
  // holes left by fallen panes show the real world (full colour) behind the glass; only a soft flash right as they open
  if (gGap > 0.0) { vec3 wc = texture2D(tDiffuse, vUv).rgb; c.rgb = wc + vec3(0.9, 0.95, 1.05) * 0.35 * (1.0 - smoothstep(0.0, 0.3, uShatFall)); }
  c.rgb = mix(c.rgb, pCol, pIn);
  c.rgb += pAdd;
  if (gl > 0.0) {
    c.rgb *= 1.0 - 0.03 * gl + gTilt.x * 0.1 * gl; // each pane a touch lighter/darker
    c.rgb = mix(c.rgb, c.rgb * 0.35, gRim * 0.4);
    c.rgb += vec3(0.95, 0.97, 1.0) * gCore * 0.6;
    c.rgb += vec3(0.85, 0.9, 1.0) * gSheen;
    c.rgb = mix(c.rgb, vec3(0.0), gDrop * 0.9);
  }
  if (uJ.x > 0.0) {
    // time stops: the picture drains to cold grey-blue, crack lines are glass edges with glitter dust
    float lum = dot(c.rgb, vec3(0.3, 0.59, 0.11));
    c.rgb = mix(c.rgb, vec3(lum) * vec3(0.8, 0.9, 1.05) * 1.35 + vec3(0.07, 0.085, 0.11), uJ.w);
    c.rgb += vec3(0.88, 0.95, 1.0) * jRim * min(jGlow, 3.0) * 0.75;
    c.rgb += vec3(1.0) * jSpark * 0.7 * min(1.0, jGlow);
    // behind the falling glass: blinding light first, then the real (coloured) world
    vec3 behind = mix(vec3(0.9, 0.95, 1.05) * 1.4, texture2D(tDiffuse, vUv).rgb, smoothstep(0.35, 0.9, uJ.y));
    c.rgb = mix(c.rgb, behind, jGap);
  }
  c.rgb += add;
  // element vignette on the screen edges: fire tongues licking in, frost crust, or dark veins
  if (uVig.x > 0.001) {
    vec2 q = px / uRes.y; vec2 Q = uRes / uRes.y;
    float e = min(min(q.x, Q.x - q.x), min(q.y, Q.y - q.y));
    float along = q.x * 1.3 + q.y * 1.7;
    float reach = 0.11 * uVig.x;
    c.rgb *= 1.0 - 0.45 * uVig.x * (1.0 - smoothstep(0.0, reach * 2.4, e));
    if (uVig.y < 0.5) {
      float n = fbm2(vec2(along * 7.0, e * 9.0 - uTime * 2.2));
      float d = n * reach * 1.9 - e;
      // burning-paper edge: charred band, a glowing orange rim where it burns, flickering embers in the char
      float px1 = 1.0 / uRes.y;
      float tongue = smoothstep(-px1, px1, d);
      float ember = step(0.86, vn(vec2(along * 60.0, e * 60.0 - uTime * 3.0))) * smoothstep(0.0, 0.02, d);
      vec3 charr = vec3(0.045, 0.01, 0.004) + uVigCol * ember * 0.5;
      c.rgb = mix(c.rgb, charr, tongue * uVig.x);
      float rim = exp(-abs(d) / 0.008);
      float core = exp(-abs(d) / 0.0025);
      c.rgb += (uVigCol * rim * 0.75 + vec3(1.0, 0.75, 0.3) * core * 0.55) * uVig.x;
    } else if (uVig.y < 1.5) {
      // frosted window: a thin ragged rime creeps in from the edges (longer icy fingers here and there), mostly see-through,
      // fine crystal veins inside it, a faint bright growth front and a few glints
      float k = min(1.0, uVig.x);
      float n = fbm2(vec2(along * 5.0, e * 4.0) + 1.7);
      float fing = pow(vn(vec2(along * 2.6, 0.5) + 9.0), 3.0);
      float d = ((0.5 + 0.9 * n) * 0.065 + fing * 0.07) * min(uVig.x, 1.1) - e;
      float m = smoothstep(-0.004, 0.025, d);
      float deep = smoothstep(0.0, 0.06, d); // nearer the frame = thicker rime
      vec3 rime = mix(c.rgb, c.rgb * 0.5 + uVigCol * 0.38, 0.6);
      c.rgb = mix(c.rgb, rime, m * (0.28 + 0.3 * deep) * k);
      float r1 = 1.0 - abs(fbm2(q * 34.0 + 2.0) * 2.0 - 1.0);
      float r2 = 1.0 - abs(fbm2(q * 61.0 - 5.0) * 2.0 - 1.0);
      float veins = smoothstep(0.93, 0.99, r1) + smoothstep(0.95, 0.995, r2) * 0.6;
      c.rgb += uVigCol * veins * m * 0.5 * k;
      c.rgb += vec3(0.85, 0.95, 1.0) * exp(-abs(d) / 0.003) * smoothstep(-0.01, 0.0, d) * 0.25 * k;
      float gl = step(0.988, h21(floor(q * 200.0))) * (0.5 + 0.5 * sin(uTime * 5.0 + h21(floor(q * 200.0) + 3.0) * 40.0));
      c.rgb += vec3(0.9, 0.97, 1.0) * gl * m * 0.7 * k;
    } else if (uVig.y > 2.5) {
      // painted border (e.g. frost ferns): grows in from the edges as the strength rises
      float a = texture2D(uVigTex, vUv).a;
      float grow = smoothstep(0.0, 0.1, uVig.x * 0.42 - e + a * 0.14);
      float m = a * grow;
      c.rgb = mix(c.rgb, uVigCol * (0.12 + 0.6 * a), m * 0.6);
      c.rgb += uVigCol * smoothstep(0.6, 1.0, a) * grow * 0.18;
    } else {
      float n = fbm2(vec2(along * 4.0, e * 4.0) + 3.0);
      float vein = 1.0 - abs(fbm2(vec2(along * 9.0, e * 9.0)) * 2.0 - 1.0);
      float m = smoothstep(0.0, 0.04, n * reach * 2.0 - e);
      float line = smoothstep(0.93, 0.99, vein) * smoothstep(0.0, 0.1, n * reach * 2.6 - e);
      c.rgb = mix(c.rgb, c.rgb * 0.15, m * uVig.x);
      c.rgb += uVigCol * line * 0.6 * uVig.x;
    }
  }
  vec3 col = c.rgb * uBright;
  // anime impact frame: bright shapes turn ink-black on a white (tinted) page
  float lum = dot(c.rgb, vec3(0.3, 0.59, 0.11));
  vec3 inv = uInvTint * (1.0 - smoothstep(0.04, 0.35, lum)) * 1.1;
  col = mix(col, inv, uInvert);
  gl_FragColor = vec4(col, c.a);
}`};class wi{constructor(t,e){this.kind=t,this.camera=e,this.root=new Ht,this.total=240,this.items=[],this.paths=[],this.petals=[],this.lotus=null,this.dark=[],this.shakes=[],this.rings=[],this.hazes=[],this.light=[],this.holds=[],this.inverts=[],this.cuts=[],this.parts=[],this.shatter=null,this.jcut=null,this.portal=null,this.desat=null,this.desatTint=R(.85,.9,1.05),this.vig=null,this.aberr=[],this.core=R(1,1,1),this.main=R(1,1,1),this.glow=R(1,1,1);const i={star_verdict:()=>this.buildStar(),lotus_domain:()=>this.buildLotus(),cinder_nova:()=>this.buildCinder(),frost_bloom:()=>this.buildFrost(),crimson_waltz:()=>this.buildWaltz(),sanctum_ward:()=>this.buildWard(),knell_thunder:()=>this.buildThunder(),astral_vigil:()=>this.buildAstral(),moth_requiem:()=>this.buildMoth(),moonwell:()=>this.buildMoonwell(),penitent_maelstrom:()=>this.buildMaelstrom(),vesper_gale:()=>this.buildGale(),rift_cleave:()=>this.buildRift(),rift_maw:()=>this.buildRiftMaw(),rift_snap:()=>this.buildRiftSnap(),judgement_cut:()=>this.buildJudgement(),sky_parting:()=>this.buildParting(),glass_requiem:()=>this.buildGlass(),choir_mist:()=>this.buildChoirMist(),censer_rite:()=>this.buildCenser(),penance_slam:()=>this.buildSlam(),flash_step:()=>this.buildFlashStep(),ember_volley:()=>this.buildVolley(),red_verdict:()=>this.buildRedVerdict(),ember_bolt:()=>this.buildEmberBolt(),ember_split:()=>this.buildEmberSplit(),burn_patch:()=>this.buildBurnPatch(),frost_lance:()=>this.buildFrostLance(),chill_nova:()=>this.buildChillNova(),oath_cleave:()=>this.buildOathCleave(),cmp_oath_cleave:()=>this.buildCompare(this.buildOathCleave),cmp_twin_flurry:()=>this.buildCompare(this.buildTwinFlurry),cmp_shield_bash:()=>this.buildCompare(this.buildShieldBash),cmp_ember_bolt:()=>this.buildCompare(this.buildEmberBolt,{at:[-7.4,.4]}),cmp_frost_lance:()=>this.buildCompare(this.buildFrostLance,{at:[-7.4,.4]}),cmp_static_chain:()=>this.buildCompare(this.buildStaticChain,{at:[-8.2,.2]}),cmp_parry_flash:()=>this.buildCompare(this.buildParryFlash),cmp_bleed_mark:()=>this.buildCompare(this.buildBleedMark),cmp_perfect_dodge:()=>this.buildCompare(this.buildPerfectDodge),cmp_vow_brand:()=>this.buildCompare(this.buildVowBrand),cmp_note_shot:()=>this.buildCompare(this.buildNoteShot,{at:[-7.4,.4]}),cmp_sanctum_ward:()=>this.buildCompare(this.buildWard,{at:[-4.6,4.2]}),cmp_frost_bloom:()=>this.buildCompare(this.buildFrost,{at:[-4.6,4.2]}),cmp_moonwell:()=>this.buildCompare(this.buildMoonwell,{at:[-5.2,4.6]}),cmp_moth_requiem:()=>this.buildCompare(this.buildMoth,{at:[-5.6,5]}),cmp_lotus_domain:()=>this.buildCompare(this.buildLotus,{at:[-5.2,4.6]}),cmp_astral_vigil:()=>this.buildCompare(this.buildAstral,{at:[-5.2,4.6]}),cmp_penitent_maelstrom:()=>this.buildCompare(this.buildMaelstrom,{at:[-5.2,4.6]}),try_penitent_maelstrom:()=>this.buildMaelstrom("image"),shield_bash:()=>this.buildShieldBash(),vow_brand:()=>this.buildVowBrand(),twin_flurry:()=>this.buildTwinFlurry(),backstep_knives:()=>this.buildBackstepKnives(),bleed_mark:()=>this.buildBleedMark(),note_shot:()=>this.buildNoteShot(),chord_ring:()=>this.buildChordRing(),static_chain:()=>this.buildStaticChain(),parry_flash:()=>this.buildParryFlash(),perfect_dodge:()=>this.buildPerfectDodge(),rime_trail:()=>this.buildRimeTrail(),hoarfrost_field:()=>this.buildHoarfrostField(),snowbloom_field:()=>this.buildSnowbloomField(),vesper_clock:()=>this.buildVesperClock(),storm_legs:()=>this.buildStormLegs(),pyre_star:()=>this.buildPyreStar(),heaven_needle:()=>this.buildHeavenNeedle(),blood_rosary:()=>this.buildBloodRosary(),gem_glacier_lotus:()=>this.buildGemGlacierLotus(),gem_crimson_cleave:()=>this.buildGemCrimsonCleave(),gem_violet_cataclysm:()=>this.buildGemVioletCataclysm()}[t]||(t.startsWith("hit:")?()=>this.buildHit(t.slice(4)):null);if(!i)throw new Error("unknown sequence "+t);i();let s=this.total;for(const o of this.items)s=Math.max(s,o.tail?o.t0+40:o.t1+4);for(const o of this.paths)s=Math.max(s,o.f1+4);this.total=s,this.holdLen=this.holds.reduce((o,r)=>o+r.len,0),this.lineCap=24e3;const a=new Le;a.setAttribute("position",new hi(new Float32Array(this.lineCap*3),3).setUsage(Ua)),a.setAttribute("uv",new hi(new Float32Array(this.lineCap*2),2).setUsage(Ua)),a.setAttribute("bright",new hi(new Float32Array(this.lineCap),1).setUsage(Ua)),a.setDrawRange(0,0),this.lineMat=Di(Av,{core_col:I(this.core.clone()),glow_col:I(this.glow.clone()),intensity:I(3*.7*fe)},Ev),this.lines=new st(a,this.lineMat),this.lines.frustumCulled=!1,this.root.add(this.lines),this.tick(0)}dispose(){this.root.traverse(t=>{t.geometry&&!t.geometry.userData.shared&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(e=>{e.isSpriteMaterial&&e.map&&e.map.dispose(),e.dispose()})}),this.root.removeFromParent()}at(t,e,i,s){return t.t0=e,t.t1=i,t.fn=s,this.items.push(t),t}P(t,e,i){const s=t.mat&&t.mat.uniforms[e];s&&(e==="intensity"&&(i*=fe),s.value&&s.value.isColor?s.value.copy(i):s.value=i)}S(t,e,i,s){i===void 0?t.node.scale.setScalar(Math.max(1e-4,e)):t.node.scale.set(Math.max(1e-4,e),Math.max(1e-4,i),Math.max(1e-4,s))}tick(t){for(const e of this.items){if(t<e.t0||t>e.t1){e.node.visible=!1;continue}e.node.visible=!0,e.fn(e,(t-e.t0)/Math.max(1,e.t1-e.t0),t)}this.drawLines(t),this.lotus&&this.updateLotus(t)}warp(t){let e=t;for(const i of this.holds)e-=ee(t-i.at,0,i.len);return e}hold(t,e){const i=this.holds.reduce((s,a)=>s+a.len,0);this.holds.push({at:t+i,len:e})}invert(t,e,i=R(1,1,1)){this.inverts.push({t0:t,t1:e,tint:i})}screenCut(t,e,i,s){this.cuts.push({pos:t.clone(),ang:e*Math.PI/180,half:i,...s})}postState(t){let e=this.dark.length?De(this.dark,t):1;const i=e;e=e<1?1-(1-e)*.45:1+(e-1)*.2;let s=0;for(const r of this.shakes){const l=t-r.t;r.hold>0?l>=0&&l<=r.hold&&(s+=r.amount*(1-l/r.hold)*.6):l>=0&&l<24&&(s+=r.amount*Math.exp(-l/5))}let a=0,o=null;for(const r of this.inverts)t>=r.t0-.01&&t<=r.t1+.6&&(a=1,o=r.tint);return{bright:e,flash:Math.max(0,i-1),shake:s,invert:a,tint:o}}shape(t,e,i,s,a={}){const o=a.radius??.85;let r=a.intensity??2.5;(t===3||t===2)&&e>=2&&(e*=.42,r*=.5);const l=Di(wv,{core_col:I((a.core||this.core).clone()),glow_col:I((a.glow||this.glow).clone()),intensity:I(r*fe),alpha:I(1),mode:I(t),radius:I(o),thick:I(a.thick??.006),glow_w:I(a.glow_w??.05),reveal:I(1),spin:I(0),count:I(a.count??24),skip:I(a.skip??3),dash:I(a.dash??0),billboard:I(!s)});(a.noDepth||t===6)&&(l.depthTest=!1);const c=e/o*2,h=new st(new zt(c,c),l);return h.frustumCulled=!1,s&&(h.rotation.x=-Math.PI/2),h.position.copy(i),(a.parent||this.root).add(h),{node:h,mat:l}}beamMat(t){return Di(Tv,{core_col:I(this.core.clone()),glow_col:I(this.glow.clone()),intensity:I(2.5*fe),alpha:I(1),t:I(0),rim_mode:I(t),bands:I(3),hex:I(0)},tc)}cyl(t,e,i,s,a=!1){let o;a?o=new Vn(e,64,24,0,Bt,0,Math.PI/2):(o=new ni(t,e,i,48,1,!0),o.translate(0,i*.5,0));const r=new st(o,s);return r.frustumCulled=!1,r}sprites(t,e,i={}){const s=new zt(1,1),a=new Fl;a.index=s.index,a.setAttribute("position",s.getAttribute("position")),a.setAttribute("uv",s.getAttribute("uv")),a.instanceCount=t;const o=c=>new is(new Float32Array(t*c),c).setUsage(Ua);a.setAttribute("iPos",o(3)),a.setAttribute("iCol",o(4)),a.setAttribute("iPar",o(4)),a.setAttribute("iVel",o(3));const r=new be({uniforms:{map:I(i.img?ji(i.img):i.smoke?Gs():hv(e)),uStreak:I(i.streak?1:0),uMix:I(i.mix?1:0),uCol2:I((i.col2||R(0,0,0)).clone())},vertexShader:Dv,fragmentShader:i.img&&i.smoke?Mv:i.smoke?kv:Fv,transparent:!0,depthWrite:!1,blending:i.mix?si:Ie,toneMapped:!1});i.smoke&&(r.depthTest=!1);const l=new st(a,r);return l.frustumCulled=!1,i.mix&&(l.renderOrder=-1),this.root.add(l),{node:l,mat:r,n:t,pos:a.getAttribute("iPos"),col:a.getAttribute("iCol"),par:a.getAttribute("iPar"),vel:a.getAttribute("iVel")}}sparksAt(t,e,i,s,a={}){const o=pe(Math.floor(t*131+i*17+e.x*97+e.z*53+s*7)+this.items.length*31),r=!!a.streak,l=!!a.smoke,c=this.sprites(i,r?"streak":a.tex||"star",{streak:r,mix:a.mix,smoke:l,col2:a.col2,img:a.img}),h=a.burst??.9,d=a.emit_r??.3,u=(a.dir||m(0,1,0)).clone().normalize(),f=(a.spread??180)*Math.PI/180,_=a.gravity||m(0,-6,0),v=a.v0??3,g=a.v1??8,x=(a.damp??3)/Math.max(1,(v+g)*.5),w=a.radial??0,y=(a.size??.09)*1.9,P=a.c0||this.core.clone().multiplyScalar(1.8),A=a.c1||this.main.clone().multiplyScalar(1.3),b=a.c2||this.glow.clone().multiplyScalar(1.2),E=a.a0??1,S=a.a1??1,M=(a.spin??0)*Math.PI/180,L=a.lifeRand??0,U=Math.abs(u.y)<.95?m(0,1,0):m(1,0,0),k=new F().crossVectors(u,U).normalize(),N=new F().crossVectors(u,k).normalize(),Y=[];for(let se=0;se<i;se++){let K;if(a.shape==="ring"){const It=o.f()*Bt,ae=$e(d*.9,d,o.f());K=m(Math.cos(It)*ae,o.range(-.025,.025),Math.sin(It)*ae)}else{const It=o.f()*Bt,ae=o.range(-1,1),Zt=d*Math.cbrt(o.f()),Re=Math.sqrt(1-ae*ae);K=m(Math.cos(It)*Re*Zt,ae*Zt,Math.sin(It)*Re*Zt)}const rt=$e(Math.cos(f),1,o.f()),Et=Math.sqrt(Math.max(0,1-rt*rt)),ct=o.f()*Bt,Dt=u.clone().multiplyScalar(rt).addScaledVector(k,Math.cos(ct)*Et).addScaledVector(N,Math.sin(ct)*Et).multiplyScalar(o.range(v,g));if(w!==0){const It=m(K.x,0,K.z);It.lengthSq()>1e-6&&Dt.addScaledVector(It.normalize(),w)}Y.push({p0:K.add(e),v:Dt,delay:o.f()*(1-h)*s*(a.jitter??1),life:s*(1-L*o.f()),rot:o.range(-Math.PI,Math.PI),spin:o.range(-M,M),s:o.range(a.s0??.6,a.s1??1.4),seed:o.f()})}const W=a.scaleCurve||(se=>se<.12?$e(.2,1,se/.12):1-(se-.12)/.88),J=x>1e-4?_.clone().divideScalar(x):m(0,0,0),X=new F,nt=new F,ut=new dt,Lt=(se,K,rt)=>{const Et=(rt-t)/Se;for(let ct=0;ct<Y.length;ct++){const bt=Y[ct],Dt=Et-bt.delay;if(Dt<0||Dt>bt.life){c.par.setX(ct,0);continue}const It=Dt/bt.life;if(x>1e-4){const Zt=Math.exp(-x*Dt);X.copy(_).multiplyScalar(Dt/x).add(bt.p0),nt.copy(bt.v).sub(J),X.addScaledVector(nt,(1-Zt)/x),nt.multiplyScalar(Zt).addScaledVector(_,1/x)}else X.copy(bt.p0).addScaledVector(bt.v,Dt).addScaledVector(_,.5*Dt*Dt),nt.copy(bt.v).addScaledVector(_,Dt);let ae;It<.35?(ut.copy(P).lerp(A,It/.35),ae=$e(E,S,It/.35)):(ut.copy(A).lerp(b,(It-.35)/.65),ae=l?S*(1-At(.35,1,It)):S*(1-(It-.35)/.65)),c.pos.setXYZ(ct,X.x,X.y,X.z),l?c.vel.setXYZ(ct,bt.seed,Dt+bt.seed*10,0):c.vel.setXYZ(ct,nt.x,nt.y,nt.z),a.palette&&ut.lerp(a.palette[Math.floor(bt.seed*a.palette.length)],.75),c.col.setXYZW(ct,ut.r,ut.g,ut.b,ae),c.par.setXYZW(ct,y*bt.s*W(It),bt.rot+bt.spin*Dt,a.stretch??7,1)}c.pos.needsUpdate=c.vel.needsUpdate=c.col.needsUpdate=c.par.needsUpdate=!0},Yt=this.at({node:c.node,mat:c.mat},t,t+s*Se*(1+(1-h)*(a.jitter??1))+6,Lt);return Yt.tail=!l,c}sprayAt(t,e,i,s={}){const a=s.life??.55;this.sparksAt(t,e,i,a,{streak:!0,emit_r:s.emit_r??.25,dir:s.dir||m(0,1,0),spread:s.spread??75,v0:s.v0??4,v1:s.v1??11,gravity:m(0,s.g??-14,0),damp:2,burst:.85,lifeRand:.6,s0:.5,s1:1.3,size:(s.w??.05)/1.9,stretch:s.stretch??7,scaleCurve:o=>1-o,c0:s.c0||this.core.clone().multiplyScalar(1.8),c1:s.c0||this.core.clone().multiplyScalar(1.5),c2:s.c2||this.main.clone().multiplyScalar(1.2)})}smokeAt(t,e,i,s,a,o=.8,r={}){this.sparksAt(t,e,i,s,{smoke:!0,img:r.img??"smoke_puff",col2:r.col2||a.clone().multiplyScalar(2.2),emit_r:o,v0:.8,v1:2.6,gravity:m(0,.6,0),damp:1.5,size:1.4,s0:.6,s1:1.3,tex:"dot",burst:.85,spin:40,mix:!0,c0:a,c1:a,c2:a,a0:0,a1:r.alpha??.7,s0:.8,s1:1.6,scaleCurve:l=>.45+.85*l})}mistAt(t,e,i,s,a={}){return this.sparksAt(t,e,i,s,{smoke:!0,mix:!!a.dense,shape:a.shape,emit_r:a.emit_r??1,radial:a.radial??0,dir:a.dir||m(0,1,0),spread:a.spread??60,v0:a.v0??.2,v1:a.v1??.8,gravity:a.gravity||m(0,.15,0),damp:a.damp??.8,size:a.size??1.2,s0:.8,s1:1.6,burst:a.burst??.5,spin:a.spin??25,col2:a.col2||this.glow.clone().multiplyScalar(.6),palette:a.palette,c0:a.c||this.main.clone(),c1:a.c||this.main.clone(),c2:a.c||this.main.clone(),a0:0,a1:a.alpha??.5,jitter:a.jitter??1,scaleCurve:o=>.6+.6*o})}cloud(t,e,i={}){const s=new be({uniforms:{colA:I((i.colA||this.glow).clone()),colB:I((i.colB||this.main).clone()),colC:I((i.colC||this.core).clone()),intensity:I((i.intensity??1.6)*fe),alpha:I(0),t:I(0),density:I(i.density??1),light:I(i.light??1),shape:I(i.shape??0),swirl:I(i.swirl??2),grow:I(1)},vertexShader:Iv,fragmentShader:Uv,transparent:!0,depthWrite:!1,side:ci,blending:Vh,blendSrc:Gh,blendDst:Pr,depthTest:!1,toneMapped:!1}),a=new st(new Wn(1,1,1),s);return a.scale.setScalar(e),a.position.copy(t),a.frustumCulled=!1,a.renderOrder=-1,this.root.add(a),{node:a,mat:s}}shakeAt(t,e,i=0){this.shakes.push({t,amount:e,hold:i})}distortRing(t,e,i,s,a=.03){this.rings.push({t,pos:e.clone(),maxR:i,dur:s,strength:a})}heatHaze(t,e,i,s,a=.02){this.hazes.push({t0:t,t1:e,pos:i.clone(),size:s,strength:a})}impactAt(t,e,i){this.shakeAt(t,4*i),this.distortRing(t,e,2.2+2*i,26+8*i,.012+.008*i),this.sprayAt(t,e.clone().add(m(0,.2,0)),Math.floor(18+22*i),{v1:7+5*i})}addPath(t,e,i,s,a,o,r=!1){const l={pts:t,t0:e,t1:i,f0:s,f1:a,w:o,flat:r,off:this.root.userData.cmpOffset||null};return this.paths.push(l),l}drawLines(t){const e=this.lines.geometry,i=e.getAttribute("position"),s=e.getAttribute("uv"),a=e.getAttribute("bright"),o=this.camera?this.camera.position:m(0,20,10);let r=0;const l=new F,c=new F,h=new F,d=new F,u=(f,_,v)=>{r>=this.lineCap||(i.setXYZ(r,f.x,f.y,f.z),s.setXY(r,.5,_),a.setX(r,v),r++)};for(const f of this.paths){if(t<f.t0||t>f.f1||!f.pts.length)continue;const _=f.off?f.pts.map(x=>x.clone().add(f.off)):f.pts,v=f.instant?1:O((t-f.t0)/Math.max(1,f.t1-f.t0)),g=(1-ee((t-f.f0)/Math.max(1,f.f1-f.f0),0,1))*(f.gain??1),p=v*(_.length-1);for(let x=0;x<_.length-1&&!(x>=p);x++){l.copy(_[x]);const w=Math.min(1,p-x);c.copy(l).lerp(_[x+1],w);const y=f.w*(f.taper===!1?1:1-x/_.length*.55);if(d.subVectors(c,l),f.flat?h.crossVectors(d,m(0,1,0)):h.crossVectors(d,o.clone().sub(l)),h.lengthSq()<1e-10)continue;h.normalize().multiplyScalar(y);const P=g,A=g*(w<1&&!f.noHead?3:1),b=l.clone().sub(h),E=l.clone().add(h),S=c.clone().sub(h),M=c.clone().add(h);u(b,0,P),u(E,1,P),u(M,1,A),u(b,0,P),u(M,1,A),u(S,0,A)}}i.needsUpdate=s.needsUpdate=a.needsUpdate=!0,e.setDrawRange(0,r)}bolt(t,e,i,s=7,a=.07,o=1){const r=this.addPath([],e,e+2,i-6,i,a),l=new Ht;this.root.add(l);const c=(h,d,u)=>{const f=Math.floor(u/3);if(h.step===f)return;h.step=f;const _=pe(o*977+f*131),v=t.clone().add(m(_.range(-1.2,1.2),s,_.range(-1.2,1.2))),g=[],p=14;for(let x=0;x<=p;x++){const w=x/p,y=v.clone().lerp(t,w);if(x>0&&x<p){const P=.55*Math.sin(w*Math.PI);y.add(m(_.range(-P,P),0,_.range(-P,P)))}g.push(y)}r.pts=g};this.at({node:l},e,i,c)}crack(t,e,i,s,a,o,r=6,l=80,c=215,h=250){const d=[m(e.x,.03,e.z)],u=8,f=e.clone();for(let v=0;v<u;v++)if(i+=t.range(-.5,.5),f.add(m(Math.cos(i),0,Math.sin(i)).multiplyScalar(s/u*t.range(.7,1.2))),d.push(m(f.x,.03,f.z)),o>0&&v>=1&&v<u-1&&t.f()<.32){const g=a+(v+1)*(l/u)*(s/5.6);this.crack(t,f.clone(),i+t.range(.5,1.1)*(t.f()<.5?1:-1),s*.45,g,o-1,r,l,c,h)}const _=r+a;this.addPath(d,_,_+l*(s/5.6),c,h,o===2?.07:.045,!0)}burnCracks(t,e,i,s,a,o=.5,r=.05,l=m(0,0,0)){const c=pe(t);for(let h=0;h<e;h++){const d=h/e*Bt+c.range(-.2,.2),u=[m(l.x,.03,l.z)],f=m(l.x,0,l.z);let _=d;for(let v=0;v<6;v++)_+=c.range(-.5,.5),f.add(m(Math.cos(_),0,Math.sin(_)).multiplyScalar(c.range(o*.7,o*1.2))),u.push(m(f.x,.03,f.z));this.addPath(u,i,i+14,s,a,r,!0)}}static arcGeo(t,e,i,s=64){const a=[],o=[],r=[];for(let c=0;c<=s;c++){const h=c/s,d=h*i,u=Math.cos(d),f=Math.sin(d);if(a.push(u*(t-e),0,f*(t-e),u*t,0,f*t),o.push(h,0,h,1),c<s){const _=c*2;r.push(_,_+1,_+2,_+1,_+3,_+2)}}const l=new Le;return l.setAttribute("position",new jt(a,3)),l.setAttribute("uv",new jt(o,2)),l.setIndex(r),l}slashArc(t,e,i,s,a,o,r,l,c,h,d=3.2){const u=Di(Nr,{core_col:I(c.clone()),glow_col:I(h.clone()),intensity:I(d*fe),alpha:I(1),head:I(0),tail_len:I(.55)},tn.replace("uniform bool billboard;","const bool billboard = false;")),f=new st(wi.arcGeo(t,e,i*Math.PI/180),u);f.frustumCulled=!1;const _=new Ht;_.position.y=s,_.rotation.set(o,a,0,"YXZ"),_.add(f),this.root.add(_),this.at({node:_,mat:u},r,l,(v,g)=>{this.P(v,"head",O(g/.55)*1.15),this.P(v,"tail_len",.55),this.P(v,"alpha",ee((1-g)/.35,0,1))})}shards(t,e,i,s,a,o,r,l,c,h=4){const d=this.beamMat(!0);d.uniforms.core_col.value.copy(l),d.uniforms.glow_col.value.copy(c),d.uniforms.intensity.value=3*fe;const u=new Ht;u.position.copy(t),this.root.add(u);const f=pe(Math.floor(o*13)+e*7),_=Ea(),v=[];for(let g=0;g<e;g++){const p=new st(_,d);p.frustumCulled=!1,u.add(p);const x=f.f()*Bt,w=f.range(i,s);v.push({mesh:p,v:m(Math.cos(x)*w,f.range(h*.4,h),Math.sin(x)*w),rot:m(f.range(-9,9),f.range(-9,9),f.range(-9,9)),s:a*f.range(.5,1.3)})}this.at({node:u,mat:d},o,o+r,(g,p)=>{const x=p*r/Se;for(const w of v){const y=w.v.clone().multiplyScalar(x*(1-x*.35)).add(m(0,-6*x*x,0));y.y=Math.max(.05-t.y,y.y),w.mesh.position.copy(y),w.mesh.rotation.set(w.rot.x*x,w.rot.y*x,w.rot.z*x);const P=w.s*1.8*(1-Math.pow(p,3));w.mesh.scale.set(P*.45,P,P*.45)}this.P(g,"alpha",1-Math.pow(p,2))})}rocks(t,e,i,s,a,o,r,l={}){const c=pe(Math.floor(o*17)+e*11+5),h=new Ht;h.position.copy(t),this.root.add(h);const d=l.hot||R(1,.4,.08),u=[];for(let _=0;_<e;_++){const v=new Gn({color:l.color||"#3b3129",roughness:.92,metalness:.02,emissive:d,emissiveIntensity:1.5,flatShading:!0,transparent:!0}),g=new qr(1,0),p=new st(g,v);p.frustumCulled=!1,h.add(p);const x=c.f()*Bt,w=c.range(i,s);u.push({mesh:p,m:v,v:m(Math.cos(x)*w,c.range(l.up0??3,l.up1??8),Math.sin(x)*w),rot:m(c.range(-8,8),c.range(-8,8),c.range(-8,8)),s:m(c.range(.6,1.2),c.range(.5,1),c.range(.6,1.2)).multiplyScalar(a*c.range(.5,1.4)),p0:m(Math.cos(x)*c.f()*.6,.1,Math.sin(x)*c.f()*.6)})}const f=16;this.at({node:h},o,o+r,(_,v)=>{const g=v*r/Se;for(const p of u){const x=2*p.v.y/f;let w,y,P=g;if(g<x)w=g,y=p.v.y*g-.5*f*g*g;else{const A=p.v.y*.3,b=g-x,E=2*A/f;w=x+Math.min(b,E)*.4+Math.max(0,b-E)*0,y=b<E?A*b-.5*f*b*b:0,P=x+Math.min(b,E)*.4}p.mesh.position.set(p.p0.x+p.v.x*w,p.p0.y+Math.max(0,y)+p.s.y*.4-t.y*0,p.p0.z+p.v.z*w),p.mesh.rotation.set(p.rot.x*P,p.rot.y*P,p.rot.z*P),p.mesh.scale.copy(p.s).multiplyScalar(1-At(.75,1,v)),p.m.emissiveIntensity=1.6*Math.exp(-g*2.2)}})}fireBolt(t,e,i,s,a,o,r={}){const l=t.clone().lerp(e,.5).add(m(0,a,0)).add(o),c=v=>t.clone().lerp(l,v).lerp(l.clone().lerp(e,v),v),h=this.addPath([],i,i+1,i+s,i+s+10,r.w??.07);h.instant=!0,h.noHead=!0;const d=this.shape(3,r.head??.55,t.clone(),!1,{intensity:3.4}),u=this.shape(2,r.head?r.head*1.6:.9,t.clone(),!1,{intensity:2.2}),f=(v,g,p)=>{const x=ee((p-i)/s,0,1),w=c(x);v.node.position.copy(w);const y=[];for(let P=10;P>=0;P--)y.push(c(Math.max(0,x-P*.025)));v===_&&(h.pts=x<1?y:[]),this.P(v,"alpha",x<1?1:0),this.P(v,"spin",p*.2)},_=this.at(d,i,i+s,f);return this.at(u,i,i+s,f),this.sparksAt(i+s*.5,c(.5),14,.6,{v0:.3,v1:1,gravity:m(0,-2,0),damp:1,tex:"dot",size:.06,burst:.1}),i+s}burstAt(t,e,i=1,s={}){this.at(this.shape(3,1.4*i,e.clone().add(m(0,.35,0)),!1,{intensity:3.6}),t,t+16,(a,o)=>{this.S(a,.4+1.2*O(o/.25)),this.P(a,"alpha",Math.pow(1-o,1.4)),this.P(a,"spin",o*.6)}),this.at(this.shape(0,1,m(e.x,.06,e.z),!0,{thick:.012,glow_w:.08,intensity:3}),t,t+26,(a,o)=>{this.S(a,.3+1.8*i*O(o)),this.P(a,"alpha",Math.pow(1-o,1.6))}),this.sparksAt(t,e.clone().add(m(0,.3,0)),Math.floor(26*i),.8,{v0:2,v1:6*i,gravity:m(0,-7,0),damp:2,size:.07}),this.sprayAt(t,e.clone().add(m(0,.1,0)),Math.floor(9*i),{v0:3,v1:7*i,spread:60,life:.45}),this.shakeAt(t,(s.shake??1.4)*i)}cutLine(t,e,i,s,a=.07){const o=this.addPath([t,e],i,i+3,i+4,i+s,a);return o.taper=!1,o}dustRing(t,e,i,s,a,o={}){this.sparksAt(t,e,i,o.life??1.6,{shape:"ring",emit_r:s,radial:o.radial??4,spread:20,v0:.3,v1:1.2,gravity:m(0,.5,0),damp:3,tex:"dot",smoke:!0,img:"smoke_puff",col2:a.clone().multiplyScalar(.6),size:o.size??1,s0:.7,s1:1.4,burst:.95,spin:30,mix:!0,c0:a,c1:a,c2:a,a0:.2,a1:o.alpha??.6})}ink(t={}){return Di(Pv,{ink_col:I((t.col||R(.02,.01,.012)).clone()),edge_col:I((t.edge||R(1.8,.22,.12)).clone()),alpha:I(1),head:I(1),tail_len:I(1),t:I(0),mode:I(t.mode??0),spread:I(t.spread??.6),noise_tex:I(Gs())},tn.replace("uniform bool billboard;","const bool billboard = false;"),!1)}}let fr=null;function Ea(){return fr||(fr=new Sa(1,0),fr.userData.shared=!0),fr}function Ov(n,t,e){const a=[],o=[],r=[];for(let c=0;c<=14;c++){const h=c/14,d=n*.5*Math.pow(Math.sin(Math.PI*Math.pow(h,.8)),.75)*(1-.25*h)+.02*(1-h),u=h*h*.35*t;for(let f=0;f<=8;f++){const _=f/8*2-1;a.push(_*d,h*t,-.2*_*_*(d/(n*.5))+u),o.push(f/8,h)}}for(let c=0;c<14;c++)for(let h=0;h<8;h++){const d=c*9+h,u=d+1,f=d+8+1,_=f+1;r.push(d,f,u,u,f,_)}const l=new Le;return l.setAttribute("position",new jt(a,3)),l.setAttribute("uv",new jt(o,2)),l.setIndex(r),l}function Vo(n,t,e,i,s,a,o,r=160){const l=[],c=[],h=[];for(let u=0;u<=r;u++){const f=u/r,_=o+f*n*Bt,v=$e(t,e,f),g=f*i,p=$e(s,a,f),x=Math.cos(_),w=Math.sin(_);if(l.push(x*(v-p*.3),g-p*.95,w*(v-p*.3),x*v,g,w*v),c.push(f,0,f,1),u<r){const y=u*2;h.push(y,y+1,y+2,y+1,y+3,y+2)}}const d=new Le;return d.setAttribute("position",new jt(l,3)),d.setAttribute("uv",new jt(c,2)),d.setIndex(h),d}Object.assign(wi.prototype,{buildStar(){this.core=R(1,.9,.6),this.main=R(1,.75,.3),this.glow=R(1,.55,.12),this.total=260;const n=3.6;this.at(this.sigil(0,5.6,m(0,.04,0),{intensity:2.4}),0,210,(o,r,l)=>{this.P(o,"reveal",O(r/.18)),this.P(o,"spin",l*.004),this.P(o,"alpha",ht(r,.02,.2)*(1+.8*ue(l,102,10)))}),this.at(this.shape(0,2.9,m(0,.05,0),!0,{thick:.004,dash:48,intensity:1.8}),8,210,(o,r,l)=>{this.P(o,"reveal",O(r/.15)),this.P(o,"spin",-l*.006),this.P(o,"alpha",ht(r,.02,.2))}),this.sparksAt(2,m(0,.6,0),90,1.1,{shape:"ring",emit_r:3.2,radial:-3.2,v0:0,v1:.3,gravity:m(0,.6,0),damp:.5,burst:.2,tex:"dot",size:.08}),this.at(this.shape(3,1.6,m(0,n,0),!1,{intensity:3}),14,200,(o,r,l)=>{this.P(o,"alpha",ht(r,.08,.2)*(.85+.15*Math.sin(l*.3))),this.P(o,"spin",l*.01)});const t=pe(7711),e=7;for(let o=0;o<e;o++){const r=o/e*Bt+t.range(-.2,.2),l=[m(0,n,0)],c=t.int(3,5);for(let d=0;d<c;d++){const u=5*(d+1)/c*t.range(.85,1.05),f=r+t.range(-.38,.38);l.push(m(Math.cos(f)*u,n+t.range(-.7,.5),Math.sin(f)*u))}const h=20+o*3.5;this.addPath(l,h,h+50,180,220,.09);for(let d=1;d<l.length;d++){const u=h+50*(d/(l.length-1))*.6,f=.35+t.f()*.3,_=t.f()*Bt;this.at(this.shape(3,f,l[d],!1,{intensity:3.2}),u,225,(v,g,p)=>{const x=ee((p-v.t0)/8,0,1),w=1+2*Math.max(0,1-(p-v.t0)/10);this.S(v,x*(2-x)*w*(.8+.2*Math.sin(p*.25+_))),this.P(v,"alpha",ee((v.t1-p)/30,0,1))})}}[.9,1.9,2.9,3.9].forEach((o,r)=>{const l=40+r*12,c=2.5-r*.35,h=r%2===0?1:-1;this.at(this.shape(0,c,m(0,o,0),!0,{thick:.007,intensity:3}),l,l+140,(d,u,f)=>{this.P(d,"reveal",O(u/.12)),this.P(d,"spin",f*.02*h),this.S(d,(.6+.4*O(u/.2))*(1+.25*ue(f,102,14))),this.P(d,"alpha",ht(u,.02,.25))}),this.at(this.shape(0,c*1.12,m(0,o+.04,0),!0,{thick:.005,dash:20+r*6,intensity:2}),l+4,l+140,(d,u,f)=>{this.P(d,"reveal",O(u/.12)),this.P(d,"spin",-f*.03*h),this.P(d,"alpha",ht(u,.02,.25))})});const s=this.beamMat(!1),a=this.cyl(.7,1.1,10,s);this.root.add(a),this.at({node:a,mat:s},98,175,(o,r,l)=>{const c=(.2+1.3*O(r/.08)-.6*ee((r-.15)/.85,0,1))*.5;this.S(o,c,1,c),this.P(o,"t",l/Se),this.P(o,"intensity",1.7),this.P(o,"alpha",ht(r,.03,.4))}),this.at(this.shape(3,4,m(0,1,0),!1,{intensity:4}),100,128,(o,r)=>{this.S(o,.4+1.2*O(r/.25)),this.P(o,"alpha",1-r),this.P(o,"spin",r*.3)});for(let o=0;o<2;o++)this.at(this.shape(0,1,m(0,.07,0),!0,{thick:.012-o*.005,glow_w:.08,intensity:3}),100+o*8,150+o*10,(r,l)=>{this.S(r,.4+5.5*O(l)),this.P(r,"alpha",Math.pow(1-l,1.5))});this.sparksAt(100,m(0,.5,0),260,1.2,{v0:4,v1:11,gravity:m(0,-7,0),damp:2.5,size:.1}),this.sparksAt(104,m(0,.2,0),120,2.6,{emit_r:3.2,spread:15,v0:.6,v1:1.6,gravity:m(0,.4,0),damp:.2,burst:.6,tex:"star",size:.16}),this.sparksAt(106,m(0,6,0),140,2.4,{emit_r:4,dir:m(0,-1,0),spread:20,v0:1,v1:2.5,gravity:m(0,-1.2,0),damp:.3,burst:.4,tex:"dot",size:.07}),this.impactAt(100,m(0,0,0),1.6),this.shakeAt(102,3,55),this.sprayAt(104,m(0,.3,0),30,{v0:6,v1:14,spread:50,life:.7}),this.dark=[[0,1],[40,.5],[98,.45],[102,1.45],[130,.85],[210,1]]},buildLotus(n="image"){this.core=R(1,.75,1),this.main=R(.85,.4,1),this.glow=R(.45,.1,1),this.total=280;const t=R(1,.45,.85),e=pe(4242);for(let a=0;a<10;a++)this.crack(e,m(0,0,0),a/10*Bt+e.range(-.2,.2),5.6,0,2);this.at(this.shape(4,5.4,m(0,.03,0),!0,{thick:.004,intensity:1.8}),15,250,(a,o)=>{this.S(a,.3+.7*O(o/.25)),this.P(a,"alpha",ht(o,.05,.15))}),this.at(this.shape(1,3,m(0,.05,0),!0,{count:30,skip:3,thick:.005,intensity:2.4,glow:t}),30,240,(a,o,r)=>{this.P(a,"reveal",O(o/.2)),this.P(a,"spin",-r*.005),this.P(a,"alpha",ht(o,.02,.15)*(1+ue(r,165,12)))}),this.at(this.shape(0,5.6,m(0,.06,0),!0,{thick:.004,dash:64,intensity:1.8}),25,245,(a,o,r)=>{this.P(a,"reveal",O(o/.15)),this.P(a,"spin",r*.004),this.P(a,"alpha",ht(o,.02,.15))}),this.sparksAt(40,m(0,.4,0),120,1.6,{shape:"ring",emit_r:5,radial:-2.8,v0:0,v1:.4,gravity:m(0,.5,0),damp:.3,burst:.15,tex:"dot",size:.08}),this.at(this.shape(3,.9,m(0,.7,0),!1,{intensity:3.2}),45,185,(a,o,r)=>{this.S(a,(.4+.6*O(o/.4))*(1+.15*Math.sin(r*.3))*(1+1.5*ue(r,160,10))),this.P(a,"alpha",ht(o,.1,.15))}),this.lotus=new Ht,this.lotus.position.y=.12,this.root.add(this.lotus);for(let a=0;a<2;a++){const o=a===0?9:7,r=a===0?1.7:1.2,l=Ov(r*.48,r);for(let c=0;c<o;c++){const h=new Ht;h.rotation.y=c/o*Bt+(a===0?0:Math.PI/o),this.lotus.add(h);const d=new Ht;d.position.z=a===0?.06:.03,h.add(d);const u=Di(Cv,{core_col:I(R(1,.8,1)),edge_col:I(a===0?t.clone():R(1,.7,.95)),base_col:I(this.glow.clone()),intensity:I(2),alpha:I(1),dissolve:I(0),noise_tex:I(Gs())},tn.replace("uniform bool billboard;","const bool billboard = false;")),f=new st(l,u);f.frustumCulled=!1,d.add(f),this.petals.push({hinge:d,mat:u,ring:a,i:c})}}this.at(this.shape(3,5,m(0,1,0),!1,{intensity:4}),160,190,(a,o)=>{this.S(a,.4+1.2*O(o/.25)),this.P(a,"alpha",1-o),this.P(a,"spin",-o*.4)});const i=this.beamMat(!0),s=this.cyl(0,1,1,i,!0);this.root.add(s),this.at({node:s,mat:i},160,215,(a,o,r)=>{this.S(a,.5+4.2*O(o/.7)),this.P(a,"t",r/Se),this.P(a,"intensity",1.3),this.P(a,"alpha",Math.pow(1-o,1.4))});for(let a=0;a<2;a++)this.at(this.shape(0,1,m(0,.08,0),!0,{thick:.012-a*.005,glow_w:.09,intensity:3,glow:a===1?t:this.glow}),160+a*7,215+a*8,(o,r)=>{this.S(o,.5+6*O(r)),this.P(o,"alpha",Math.pow(1-r,1.5))});this.sparksAt(160,m(0,.8,0),280,1.3,{v0:4,v1:12,gravity:m(0,-5,0),damp:2.2,size:.1,c0:R(1.6,1.1,1.7),c1:R(1.3,.45,1.3),c2:this.glow}),this.sparksAt(161,m(0,.6,0),90,2.6,{img:n==="image"?"lotus_petal":void 0,v0:2,v1:6,gravity:m(0,-.8,0),damp:1.2,spin:360,tex:"petal",size:.34,s0:.7,s1:1.3,c0:R(1.4,.6,1.4),c1:R(1,.3,1.1),c2:this.glow}),this.sparksAt(175,m(0,.3,0),80,2.6,{emit_r:3,spread:25,v0:.4,v1:1.2,gravity:m(0,.3,0),damp:.2,burst:.3,tex:"dot",size:.07}),this.shakeAt(45,1,110),this.impactAt(160,m(0,0,0),1.5),this.dark=[[0,1],[40,.5],[158,.42],[162,1.5],[190,.85],[260,1]]},updateLotus(n){const t=O((n-45)/25);let e=t;if(n>=158){const a=ee((n-158)/6,0,1),o=O((n-166)/24);e=$e($e(1,1.3,a),.45,o)}this.lotus.scale.setScalar(Math.max(.001,e)),this.lotus.rotation.y=n*.003,this.lotus.visible=n>=45;const i=ee((this.total-n)/20,0,1),s=1+2*ue(n,160,10);for(const a of this.petals){const o=a.ring===1,r=(o?25:0)+a.i*2;let l=ee((n-55-r)/80,0,1);l=l*l*(3-2*l),a.hinge.rotation.x=$e(o?.12:.2,o?.85:1.2,l)+.03*Math.sin(n*.08+a.i),a.mat.uniforms.intensity.value=2.2*s*fe*1.3,a.mat.uniforms.alpha.value=t*i,a.mat.uniforms.dissolve.value=ee((n-240)/35,0,1)}},buildCinder(){this.core=R(1,.85,.55),this.main=R(1,.55,.15),this.glow=R(1,.28,.05),this.total=170;const n=32;this.at(this.shape(1,2.2,m(0,.04,0),!0,{count:24,skip:5,thick:.006,intensity:2.6}),0,120,(t,e,i)=>{this.P(t,"reveal",O(e/.25)),this.P(t,"spin",i*.012),this.P(t,"alpha",ht(e,.02,.4)*(1+1.5*ue(i,n,8)))}),this.sparksAt(0,m(0,.5,0),70,.55,{shape:"ring",emit_r:2.6,radial:-4.5,v0:0,v1:.2,gravity:m(0,0,0),damp:.2,burst:.3,tex:"dot",size:.08}),this.at(this.shape(3,1,m(0,.9,0),!1,{intensity:3}),4,n,(t,e)=>{this.S(t,.3+.7*e*e),this.P(t,"alpha",.6+.4*e)}),this.at(this.shape(3,4.2,m(0,.9,0),!1,{intensity:4.5}),n,n+26,(t,e)=>{this.S(t,.4+1.4*O(e/.2)),this.P(t,"alpha",Math.pow(1-e,1.5)),this.P(t,"spin",e*.5)}),this.at(this.shape(2,3,m(0,.9,0),!1,{intensity:2.5}),n,n+30,(t,e)=>{this.S(t,.5+.8*O(e)),this.P(t,"alpha",Math.pow(1-e,2))});for(let t=0;t<3;t++)this.at(this.shape(0,1,m(0,.06+t*.01,0),!0,{thick:.014-t*.004,glow_w:.09,intensity:3.2}),n+t*5,n+45+t*8,(e,i)=>{this.S(e,.3+5*O(i)),this.P(e,"alpha",Math.pow(1-i,1.6))});this.at(this.shape(4,2.8,m(0,.03,0),!0,{thick:.004,intensity:2.2}),n,n+120,(t,e)=>{this.S(t,.4+.6*O(e/.1)),this.P(t,"alpha",Math.pow(1-e,1.2))}),this.burnCracks(99,12,n,n+70,n+120),this.shards(m(0,.5,0),26,3,8,.32,n,70,this.core,this.main),this.sparksAt(n,m(0,.6,0),320,1.1,{v0:5,v1:14,gravity:m(0,-9,0),damp:2.6,size:.09}),this.sparksAt(n+4,m(0,.3,0),120,2.4,{emit_r:1.6,spread:30,v0:.6,v1:2,gravity:m(0,.8,0),damp:.4,burst:.5,tex:"dot",size:.07}),this.smokeAt(n+2,m(0,.4,0),36,2.2,R(.08,.05,.045),.8),this.heatHaze(4,n,m(0,.9,0),2.6,.006),this.impactAt(n,m(0,0,0),1.8),this.heatHaze(n,n+120,m(0,1.3,0),5,.01),this.dark=[[0,1],[25,.6],[n,.55],[n+2,1.5],[n+25,.9],[150,1]]},buildFrost(n="image"){this.core=R(.75,.95,1),this.main=R(.45,.8,1),this.glow=R(.15,.5,1),this.total=200;const t=105;this.at(this.shape(1,3.2,m(0,.04,0),!0,{count:42,skip:5,thick:.005,intensity:2.4}),0,160,(o,r,l)=>{this.P(o,"reveal",O(r/.2)),this.P(o,"spin",-l*.006),this.P(o,"alpha",ht(r,.02,.25)*(1+1.2*ue(l,t,10)))});const e=pe(314);if(n==="image"){const o=this.groundTex("frost_crystals",7.2,m(0,.03,0),{tile:1.6,intensity:1.7,color:this.main});this.at(o,8,t+50,(r,l,c)=>{this.P(r,"reveal",.05+1*O((c-8)/70)),this.P(r,"alpha",1+.8*ue(c,t,10)),this.P(r,"erode",At(t,t+50,c))})}else for(let o=0;o<8;o++){let r=o/8*Bt+.2;const l=[m(0,.03,0)],c=m(0,0,0);for(let h=0;h<8;h++)r+=e.range(-.3,.3),c.add(m(Math.cos(r),0,Math.sin(r)).multiplyScalar(.5)),l.push(m(c.x,.03,c.z));this.addPath(l,8,70,t,t+40,.045,!0)}const i=this.beamMat(!0);i.uniforms.intensity.value=2.8*fe;const s=new Ht;this.root.add(s);const a=[];for(let o=0;o<34;o++){const r=e.f()*Bt,l=Math.sqrt(e.f())*3+.4,c=new st(Ea(),i);c.frustumCulled=!1;const h=new Ht;h.position.set(Math.cos(r)*l,0,Math.sin(r)*l),h.rotation.set(Math.sin(r)*.5*l/3.4,e.f()*Math.PI,-Math.cos(r)*.5*l/3.4),h.add(c),s.add(h);const d=e.range(.9,2.2)*(1.25-l/4.2);a.push({mesh:c,h:d,w:d*e.range(.18,.28),t:15+l*18+e.f()*6})}this.at({node:s,mat:i},0,t+10,(o,r,l)=>{for(const h of a){let d=ee((l-h.t)/8,0,1);d=d*(2-d);const u=h.h*Math.max(.001,d);h.mesh.scale.set(h.w*Math.max(.001,d),u,h.w*Math.max(.001,d)),h.mesh.position.y=u*.55}const c=ee((l-t)/10,0,1);this.S(o,1+.15*c),this.P(o,"alpha",(1+1.5*ue(l,t-4,8))*(1-c))}),this.sparksAt(10,m(0,.5,0),80,1.4,{shape:"ring",emit_r:3.6,radial:-2.4,v0:0,v1:.3,gravity:m(0,0,0),damp:.2,burst:.2,tex:"star",size:.1}),this.at(this.shape(3,4.5,m(0,.8,0),!1,{intensity:4}),t,t+26,(o,r)=>{this.S(o,.4+1.3*O(r/.2)),this.P(o,"alpha",Math.pow(1-r,1.5)),this.P(o,"spin",-r*.4)});for(let o=0;o<2;o++)this.at(this.shape(0,1,m(0,.06,0),!0,{thick:.012-o*.005,glow_w:.08,intensity:3}),t+o*6,t+45+o*8,(r,l)=>{this.S(r,.6+5.5*O(l)),this.P(r,"alpha",Math.pow(1-l,1.6))});this.shards(m(0,.4,0),40,2,7,.38,t,75,this.core,this.main,5),this.sparksAt(t,m(0,.6,0),240,1.2,{v0:4,v1:10,gravity:m(0,-6,0),damp:2.4,size:.09}),this.sparksAt(t+5,m(0,4.5,0),160,2.6,{emit_r:3.5,dir:m(0,-1,0),spread:25,v0:.5,v1:1.4,gravity:m(0,-.9,0),damp:.3,burst:.5,tex:"dot",size:.06}),this.smokeAt(t,m(0,.3,0),18,1.6,R(.12,.18,.26),1.6),this.shakeAt(15,.8,85),this.impactAt(t,m(0,0,0),1.3),this.dark=[[0,1],[30,.6],[t-2,.55],[t+2,1.45],[t+25,.9],[185,1]]},buildWaltz(){this.core=R(1,.7,.75),this.main=R(1,.25,.4),this.glow=R(.85,.05,.25),this.total=150;const n=R(1,.5,.7);this.at(this.shape(0,2.6,m(0,.05,0),!0,{thick:.004,dash:40,intensity:2}),0,130,(i,s,a)=>{this.P(i,"reveal",O(s/.15)),this.P(i,"spin",a*.03),this.P(i,"alpha",ht(s,.02,.3))});const t=[.25,-.35,.5,-.15,.4,-.5,.1];for(let i=0;i<7;i++){const s=6+i*9;this.slashArc(2.6+i%3*.3,1.25,230,.7+i%3*.35,i*2.2,t[i],s,s+26,this.core,i%2===0?this.main:n,3.6),this.sparksAt(s+6,m(0,.8,0),40,.6,{v0:3,v1:7,gravity:m(0,-4,0),damp:3,size:.07});const a=i*2.2+1.2;this.sprayAt(s+8,m(Math.cos(a)*2.4,.7,Math.sin(a)*2.4),14,{v0:3,v1:8,spread:60,life:.45}),this.shakeAt(s+8,1.6)}const e=76;this.slashArc(4,1.6,340,.6,0,0,e,e+34,this.core,this.main,4),this.at(this.shape(3,3.5,m(0,.9,0),!1,{intensity:4}),e+10,e+34,(i,s)=>{this.S(i,.4+1.2*O(s/.2)),this.P(i,"alpha",Math.pow(1-s,1.5))}),this.at(this.shape(0,1,m(0,.06,0),!0,{thick:.012,glow_w:.08,intensity:3}),e+10,e+55,(i,s)=>{this.S(i,.6+5*O(s)),this.P(i,"alpha",Math.pow(1-s,1.6))}),this.sparksAt(e+10,m(0,.7,0),260,1.1,{v0:5,v1:12,gravity:m(0,-7,0),damp:2.4,size:.09}),this.sparksAt(e+10,m(0,.6,0),80,2.2,{v0:2,v1:6,gravity:m(0,-.8,0),damp:1.2,spin:360,tex:"petal",size:.3,c0:R(1.5,.5,.6),c1:R(1.2,.2,.35),c2:this.glow}),this.impactAt(e+10,m(0,0,0),1.4),this.dark=[[0,1],[20,.65],[e+8,.6],[e+11,1.4],[e+35,.9],[140,1]]},buildWard(n="image"){this.core=R(1,.9,.6),this.main=R(1,.75,.35),this.glow=R(.95,.5,.12),this.total=240,this.at(this.shape(1,3.4,m(0,.04,0),!0,{count:48,skip:7,thick:.005,intensity:2.4}),0,230,(i,s,a)=>{this.P(i,"reveal",O(s/.12)),this.P(i,"spin",a*.005),this.P(i,"alpha",ht(s,.02,.15))});let t=this.beamMat(!0);t.uniforms.hex.value=9,t.uniforms.bands.value=2,n==="image"&&(t=new be({uniforms:{map:I(ji("ward_hex")),col:I(this.main.clone()),core:I(this.core.clone()),intensity:I(3*fe),alpha:I(1),t:I(0),tile:I(new tt(2,.5)),pulseY:I(-1)},vertexShader:vv,fragmentShader:_v,transparent:!0,depthWrite:!1,blending:Ie,side:Be,toneMapped:!1}));const e=this.cyl(0,1,1,t,!0);this.root.add(e),this.at({node:e,mat:t},10,228,(i,s,a)=>{const o=O(s/.12),r=1+.03*Math.sin(a*.12);this.S(i,3.2*(.9+.1*o)*r,3.2*o*r,3.2*(.9+.1*o)*r),this.P(i,"t",a/Se);const l=ee((a-203)/24,0,1);l>0&&this.S(i,3.2*(1+.18*O(l))),this.P(i,"intensity",1+1.5*ue(a,200,10)),this.P(i,"alpha",O(s/.02)*Math.pow(1-l,1.6)),t.uniforms.pulseY&&(t.uniforms.pulseY.value=(a-10)/45%1.4-.2)});for(let i=0;i<4;i++)this.at(this.shape(0,1,m(0,.08,0),!0,{thick:.01,glow_w:.07,intensity:3}),12+i*30,60+i*30,(s,a)=>{this.S(s,.2+3.4*O(a)),this.P(s,"alpha",Math.pow(1-a,1.3))});this.sparksAt(20,m(0,.2,0),120,3,{emit_r:3,spread:10,v0:.6,v1:1.4,gravity:m(0,.3,0),damp:.1,burst:.1,tex:"star",size:.14}),this.at(this.shape(3,4,m(0,1.6,0),!1,{intensity:3.5}),205,230,(i,s)=>{this.S(i,.4+1.2*O(s/.2)),this.P(i,"alpha",Math.pow(1-s,1.5))}),this.shards(m(0,1.6,0),34,2.5,6,.3,205,34,this.core,this.main,2),this.sparksAt(205,m(0,1.6,0),260,1,{emit_r:2.8,v0:2,v1:6,gravity:m(0,-5,0),damp:2,size:.08}),this.shakeAt(10,3),this.distortRing(10,m(0,0,0),4.5,30,.02),this.impactAt(205,m(0,.6,0),1.2),this.dark=[[0,1],[20,.7],[200,.7],[205,1.35],[225,1]]},buildThunder(){this.core=R(.85,.9,1),this.main=R(.55,.65,1),this.glow=R(.35,.35,1),this.total=220,this.at(this.sigil(1,8.6,m(0,4.2,0),{intensity:2}),0,200,(s,a,o)=>{this.P(s,"reveal",O(a/.2)),this.P(s,"spin",o*.006),this.P(s,"alpha",ht(a,.03,.2))});const n=pe(2024),t=(s,a)=>{this.S(s,.4+1.2*O(a/.25)),this.P(s,"alpha",Math.pow(1-a,1.4))},e=(s,a)=>{this.S(s,.3+2.6*O(a)),this.P(s,"alpha",Math.pow(1-a,1.6))};[40,54,64,80,92,104].forEach((s,a)=>{const o=n.f()*Bt,r=n.range(1.8,4),l=m(Math.cos(o)*r,0,Math.sin(o)*r);this.bolt(l,s,s+14,6.5,.07,a+3),this.at(this.shape(3,2,l.clone().add(m(0,.4,0)),!1,{intensity:4}),s,s+16,t),this.at(this.shape(0,1,l.clone().add(m(0,.06,0)),!0,{thick:.012,glow_w:.08,intensity:3}),s,s+30,e),this.sparksAt(s,l.clone().add(m(0,.3,0)),50,.8,{v0:3,v1:8,gravity:m(0,-8,0),damp:2.5,size:.07}),this.impactAt(s,l,1)});const i=130;for(let s=0;s<3;s++)this.bolt(m(0,0,0),i+s*2,i+26,7.5,.12,50+s);this.at(this.shape(3,5,m(0,.8,0),!1,{intensity:4.5}),i,i+28,t);for(let s=0;s<2;s++)this.at(this.shape(0,1,m(0,.06,0),!0,{thick:.014-s*.005,glow_w:.09,intensity:3.2}),i+s*6,i+50+s*8,(a,o)=>{this.S(a,.5+6*O(o)),this.P(a,"alpha",Math.pow(1-o,1.5))});this.burnCracks(77,10,i,i+40,i+80,.55,.045),this.sparksAt(i,m(0,.6,0),300,1.1,{v0:5,v1:13,gravity:m(0,-8,0),damp:2.6,size:.09}),this.smokeAt(i+2,m(0,.3,0),30,2,R(.06,.06,.1),.9),this.shakeAt(30,.7,95),this.impactAt(i,m(0,0,0),2.2),this.shakeAt(i+2,5,30),this.dark=[[0,1],[30,.45],[i-2,.42],[i+1,1.6],[i+6,.6],[i+9,1.3],[i+30,.85],[210,1]]},buildAstral(){this.core=R(.88,.9,1),this.main=R(.6,.55,1),this.glow=R(.4,.22,1),this.total=270;const n=4.9,t=200;this.at(this.shape(1,3.6,m(0,.04,0),!0,{count:40,skip:7,thick:.005,intensity:2.3}),0,250,(l,c,h)=>{this.P(l,"reveal",O(c/.15)),this.P(l,"spin",-h*.004),this.P(l,"alpha",ht(c,.02,.15)*(1+ue(h,t,12)))}),this.at(this.shape(4,4.6,m(0,.03,0),!0,{thick:.004,intensity:1.6}),40,250,(l,c,h)=>{this.S(l,.4+.6*O(c/.3)),this.P(l,"alpha",ht(c,.05,.2)*(.6+.6*At(60,180,h)))}),this.sparksAt(4,m(0,.3,0),110,2.2,{shape:"ring",emit_r:3.8,spread:12,v0:.4,v1:1.2,gravity:m(0,.7,0),damp:.2,burst:.2,tex:"dot",size:.06});const e=Di(Rv,{core_col:I(this.core.clone()),main_col:I(this.main.clone()),glow_col:I(this.glow.clone()),intensity:I(2.2*fe),alpha:I(0),t:I(0),noise_tex:I(Gs()),billboard:I(!1)}),i=new st(new zt(11.5,11.5),e);i.rotation.x=-Math.PI/2,i.position.y=n,i.frustumCulled=!1,this.root.add(i),this.at({node:i,mat:e},8,255,(l,c,h)=>{this.S(l,.55+.45*O(c/.25)),this.P(l,"t",h/Se),this.P(l,"alpha",ht(c,.18,.22)*(1+.6*ue(h,t,14))),l.node.rotation.z=h*.002});const s=pe(9001),a=(l,c)=>{this.S(l,.15+.9*O(c)),this.P(l,"alpha",Math.pow(1-c,1.6))};for(let l=0;l<48;l++){const c=s.f()*Bt,h=Math.sqrt(s.f())*4.4,d=m(Math.cos(c)*h,0,Math.sin(c)*h),u=50+s.f()*135,f=m(d.x+s.range(-.3,.3),n-.2,d.z+s.range(-.3,.3)),_=this.addPath([f,d.clone().add(m(0,.02,0))],u,u+5,u+7,u+22,.03+s.f()*.02);_.taper=!1,_.gain=.9,this.at(this.shape(0,.6,d.clone().add(m(0,.05,0)),!0,{thick:.012,glow_w:.07,intensity:3}),u+5,u+28,a),this.at(this.shape(3,.45,d.clone().add(m(0,.15,0)),!1,{intensity:3}),u+5,u+18,(v,g)=>{this.S(v,.5+.8*O(g/.3)),this.P(v,"alpha",Math.pow(1-g,1.4))}),l%3===0&&this.sprayAt(u+5,d.clone().add(m(0,.05,0)),6,{v0:2,v1:5,spread:55,life:.4,w:.035}),l%4===0&&this.shakeAt(u+5,.5)}for(let l=0;l<5;l++)this.sparksAt(70+l*24,m(0,.1,0),40,2,{emit_r:4.2,spread:15,v0:.1,v1:.5,gravity:m(0,.15,0),damp:.1,burst:.3,tex:"star",size:.12});const o=this.beamMat(!1);o.uniforms.bands.value=4;const r=this.cyl(.55,.9,n,o);this.root.add(r),this.at({node:r,mat:o},t-4,t+60,(l,c,h)=>{const d=.25+1.1*O(c/.1)-.7*ee((c-.2)/.8,0,1);this.S(l,d,1,d),this.P(l,"t",h/Se),this.P(l,"intensity",1.8),this.P(l,"alpha",ht(c,.04,.45))}),this.at(this.shape(3,4.6,m(0,.9,0),!1,{intensity:4.2}),t,t+28,(l,c)=>{this.S(l,.4+1.3*O(c/.2)),this.P(l,"alpha",Math.pow(1-c,1.5)),this.P(l,"spin",c*.4)});for(let l=0;l<3;l++)this.at(this.shape(0,1,m(0,.06+l*.01,0),!0,{thick:.013-l*.004,glow_w:.09,intensity:3.1}),t+l*6,t+48+l*8,(c,h)=>{this.S(c,.4+5.6*O(h)),this.P(c,"alpha",Math.pow(1-h,1.5))});this.sparksAt(t,m(0,.5,0),280,1.2,{v0:4,v1:12,gravity:m(0,-7,0),damp:2.4,size:.09}),this.sparksAt(t+4,m(0,.2,0),140,2.6,{emit_r:3.6,spread:18,v0:.5,v1:1.6,gravity:m(0,.4,0),damp:.2,burst:.5,tex:"star",size:.15}),this.impactAt(t,m(0,0,0),1.9),this.shakeAt(t+2,2.5,40),this.dark=[[0,1],[30,.5],[t-3,.45],[t+1,1.5],[t+30,.85],[255,1]]},buildMoth(n="code"){this.core=R(1,.86,.92),this.main=R(1,.42,.68),this.glow=R(.9,.12,.45),this.total=280;const t=165;this.at(this.shape(1,3,m(0,.04,0),!0,{count:30,skip:4,thick:.005,intensity:2.3}),0,250,(r,l,c)=>{this.P(r,"reveal",O(l/.18)),this.P(r,"spin",c*.005),this.P(r,"alpha",ht(l,.02,.15)*(1+ue(c,t,12)))}),this.at(this.shape(5,2.8,m(0,2.1,-.6),!1,{radius:.85,thick:.006,glow_w:.06,intensity:2.8}),4,84,(r,l,c)=>{this.P(r,"reveal",O(l/.35));const h=.72+.28*Math.cos(c*.09),d=1+.5*O((c-62)/20);this.S(r,h*d,d,1),this.P(r,"alpha",ht(l,.05,.28)*(1+1.2*ue(c,64,8)))}),this.at(this.shape(2,1.8,m(0,1.9,-.6),!1,{intensity:2}),20,90,(r,l)=>{this.P(r,"alpha",ht(l,.3,.3)*.8)});for(let r=0;r<4;r++){const l=this.addPath([],40,46,215,245,.06);l.instant=!0,l.noHead=!0;const c=new Ht;this.root.add(c),this.at({node:c},40,245,(h,d,u)=>{const f=[],v=O((u-40)/45),g=1+1.4*O((u-t)/40);for(let p=0;p<=34;p++){const x=p/34;if(x>v)break;const w=r*(Bt/4)+x*1.6*Bt+u*.05,y=(2.6-x*1.2)*g;f.push(m(Math.cos(w)*y,.2+x*3.2+.15*Math.sin(u*.07+r),Math.sin(w)*y))}l.pts=f})}const e=130,i=this.sprites(e,"moth",n==="image"?{img:"moth_single"}:{}),s=pe(808),a=[];for(let r=0;r<e;r++)a.push({t0:58+s.f()*50,a0:s.f()*Bt,w:s.range(.035,.06)*(s.f()<.5?1:-1),r0:s.range(1.1,2.8),y0:s.range(.3,1.2),vy:s.range(.012,.028),s:s.range(.2,.42),ph:s.f()*Bt,out:s.range(2.5,6),up:s.range(-.5,2.5),hue:s.f()});const o=new dt;this.at({node:i.node,mat:i.mat},58,262,(r,l,c)=>{for(let h=0;h<e;h++){const d=a[h],u=c-d.t0;if(u<0){i.par.setX(h,0);continue}const f=O(u/14),_=O((c-t)/45),v=d.a0+d.w*u+_*d.w*18,g=d.r0*(1+.15*Math.sin(u*.05+d.ph))+_*d.out,p=d.y0+d.vy*Math.min(u,t-d.t0)+.18*Math.sin(u*.11+d.ph)+_*d.up;i.pos.setXYZ(h,Math.cos(v)*g,p,Math.sin(v)*g);const x=1-ee((c-(t+50+d.hue*40))/30,0,1);o.copy(this.core).lerp(this.main,.3+.6*d.hue).multiplyScalar(1.6+1.5*ue(c,t,10)),i.col.setXYZW(h,o.r,o.g,o.b,f*x);const w=.25+.75*Math.abs(Math.cos(c*.45+d.ph));i.par.setXYZW(h,d.s*f,Math.sin(u*.07+d.ph)*.4,1,w)}i.pos.needsUpdate=i.col.needsUpdate=i.par.needsUpdate=!0}),this.sparksAt(70,m(0,1.2,0),26,3.2,{emit_r:2.4,v0:.2,v1:.6,gravity:m(0,.15,0),damp:.3,burst:.4,tex:"dot",size:1.1,s0:.8,s1:1.4,c0:R(.22,.04,.12),c1:R(.3,.06,.16),c2:R(.15,.02,.1)}),this.at(this.shape(3,4.4,m(0,1.2,0),!1,{intensity:4}),t,t+26,(r,l)=>{this.S(r,.4+1.3*O(l/.2)),this.P(r,"alpha",Math.pow(1-l,1.5)),this.P(r,"spin",-l*.4)});for(let r=0;r<2;r++)this.at(this.shape(0,1,m(0,.07,0),!0,{thick:.012-r*.005,glow_w:.09,intensity:3}),t+r*7,t+50+r*8,(l,c)=>{this.S(l,.5+5.8*O(c)),this.P(l,"alpha",Math.pow(1-c,1.5))});this.sparksAt(t,m(0,1.2,0),220,1.3,{v0:3,v1:10,gravity:m(0,-4,0),damp:2,size:.09}),this.sparksAt(t+2,m(0,1.2,0),60,2.6,{img:n==="image"?"moth_single":void 0,v0:2,v1:5,gravity:m(0,.4,0),damp:1,spin:200,tex:"moth",size:.26,s0:.7,s1:1.3,c0:R(1.6,.9,1.2),c1:R(1.3,.45,.8),c2:this.glow}),this.impactAt(t,m(0,0,0),1.5),this.dark=[[0,1],[30,.55],[t-3,.5],[t+1,1.45],[t+30,.85],[265,1]]},buildMoonwell(n="image"){this.core=R(.86,.95,1),this.main=R(.45,.75,1),this.glow=R(.18,.42,1),this.total=240;const t=1.6,e=118,i=132;if(this.at(this.shape(1,3,m(0,.04,0),!0,{count:36,skip:5,thick:.005,intensity:2.2}),0,220,(g,p,x)=>{this.P(g,"reveal",O(p/.2)),this.P(g,"spin",x*.006),this.P(g,"alpha",ht(p,.02,.2)*(1+ue(x,i,10)))}),n==="image"){const g=this.groundTex("water_ripple",6,m(0,.035,0),{intensity:1.3,color:this.main});this.at(g,12,i+40,(p,x,w)=>{this.S(p,.85+.1*Math.sin(w*.05)+.25*O((w-e)/(i-e))),this.P(p,"reveal",.1+1*O((w-12)/50)),this.P(p,"spin",w*.002),this.P(p,"alpha",(1+1.5*At(e,i,w))*(1-At(i,i+40,w)))})}const s=Di(Lv,{core_col:I(this.core.clone()),main_col:I(this.main.clone()),glow_col:I(this.glow.clone()),intensity:I(2*fe),alpha:I(1),t:I(0),noise_tex:I(Gs())},tc),a=new st(new Vn(1,48,32),s);a.position.y=t,a.frustumCulled=!1,this.root.add(a),this.at({node:a,mat:s},8,i+2,(g,p,x)=>{let w=.95*O((x-8)/60)*(1+.03*Math.sin(x*.2));w*=1-.7*O((x-e)/(i-e)),this.S(g,w),this.P(g,"t",x/Se),this.P(g,"intensity",2+3*At(e,i,x)),g.node.rotation.y=x*.004}),this.at(this.shape(2,2.4,m(0,t,0),!1,{intensity:1.6}),10,i+2,(g,p,x)=>{this.S(g,.6+.4*O(p/.4)),this.P(g,"alpha",ht(p,.2,.02)*(1+1.5*At(e,i,x)))}),[[.5,.2],[-.35,1.3],[.2,2.4]].forEach(([g,p],x)=>{const w=new Ht;w.position.y=t,w.rotation.set(g,p,0,"YXZ"),this.root.add(w),this.at(this.shape(0,1.7+x*.35,m(0,0,0),!0,{thick:.005,dash:x===1?36:0,intensity:2.4,parent:w}),20+x*8,i+2,(y,P,A)=>{this.P(y,"reveal",O(P/.2)),this.P(y,"spin",A*(.02+x*.008)*(x%2?-1:1)),this.S(y,1-.75*O((A-e)/(i-e))),this.P(y,"alpha",ht(P,.05,.02))})});const r=170,l=this.sprites(r,"dot"),c=pe(4422),h=[];for(let g=0;g<r;g++)h.push({ph:c.f(),a0:c.f()*Bt,R:c.range(2.4,5),per:c.range(70,110),s:c.range(.05,.12),y:c.range(-.6,.6)});const d=new Me().makeRotationX(.35),u=new F,f=new dt;this.at({node:l.node,mat:l.mat},10,i+2,(g,p,x)=>{const w=At(10,40,x);for(let y=0;y<r;y++){const P=h[y],A=((x/P.per+P.ph)%1+1)%1,b=P.R*Math.pow(1-A,1.4)+.9,E=P.a0+(1-b/(P.R+.9))*6;u.set(Math.cos(E)*b,P.y*(1-A),Math.sin(E)*b).applyMatrix4(d),l.pos.setXYZ(y,u.x,u.y+t,u.z),f.copy(this.main).lerp(this.core,A).multiplyScalar(1.4+1.6*A),l.col.setXYZW(y,f.r,f.g,f.b,w*Math.sin(Math.PI*Math.min(1,A*1.15))),l.par.setXYZW(y,P.s*1.9*(1+A),0,1,1)}l.pos.needsUpdate=l.col.needsUpdate=l.par.needsUpdate=!0}),this.at(this.shape(3,1.5,m(0,t,0),!1,{intensity:3.2}),e,i+1,(g,p)=>{this.S(g,.5+.9*p*p),this.P(g,"alpha",.5+.5*p)}),this.shakeAt(e,1.2,i-e),this.at(this.shape(3,5,m(0,t,0),!1,{intensity:4.5}),i,i+30,(g,p)=>{this.S(g,.4+1.4*O(p/.2)),this.P(g,"alpha",Math.pow(1-p,1.5)),this.P(g,"spin",p*.5)});const _=this.beamMat(!0),v=new st(new Vn(1,64,32),_);if(v.position.y=t,v.frustumCulled=!1,this.root.add(v),this.at({node:v,mat:_},i,i+60,(g,p,x)=>{this.S(g,.3+4.6*O(p/.75)),this.P(g,"t",x/Se),this.P(g,"intensity",1.6),this.P(g,"alpha",Math.pow(1-p,1.3))}),n==="image")for(let g=0;g<2;g++){const p=this.groundTex("water_ripple",4,m(0,.05+g*.01,0),{intensity:2.6-g,color:g?this.main:this.core});this.at(p,i+g*8,i+60+g*8,(x,w)=>{this.S(x,.4+3.2*O(w)),this.P(x,"alpha",Math.pow(1-w,1.4)),this.P(x,"erode",At(.5,1,w)*.8)})}else for(let g=0;g<3;g++)this.at(this.shape(0,1,m(0,.06+g*.01,0),!0,{thick:.013-g*.004,glow_w:.09,intensity:3}),i+g*6,i+50+g*8,(p,x)=>{this.S(p,.4+6*O(x)),this.P(p,"alpha",Math.pow(1-x,1.5))});this.shards(m(0,t,0),30,3,8,.3,i,70,this.core,this.main,3),this.sparksAt(i,m(0,t,0),320,1.3,{v0:4,v1:13,gravity:m(0,-4,0),damp:2.2,size:.09}),this.sparksAt(i+6,m(0,t,0),160,2.8,{emit_r:2.5,v0:.3,v1:1.2,gravity:m(0,.15,0),damp:.2,burst:.5,tex:"star",size:.13}),this.sprayAt(i,m(0,t,0),60,{v0:6,v1:15,spread:180,life:.6,g:-6}),this.shakeAt(i,9),this.distortRing(i,m(0,0,0),7,40,.035),this.distortRing(i+6,m(0,0,0),4.5,34,.02),this.dark=[[0,1],[20,.6],[e,.5],[i-1,.35],[i+1,1.6],[i+30,.85],[225,1]]},buildMaelstrom(n="image"){this.core=R(1,.72,.62),this.main=R(1,.18,.12),this.glow=R(.85,.02,.04),this.total=250;const t=168,e=this.ink({mode:1,spread:.1}),i=new st(new zt(9,9),e);i.rotation.x=-Math.PI/2,i.position.y=.015,i.renderOrder=-2,i.frustumCulled=!1,this.root.add(i),this.at({node:i,mat:e},0,245,(o,r,l)=>{this.P(o,"spread",.12+.5*O(l/60)+.3*O((l-t)/20)),this.P(o,"alpha",.85*ee((245-l)/40,0,1))}),this.at(this.shape(1,2.8,m(0,.05,0),!0,{count:27,skip:4,thick:.006,intensity:2.6}),0,230,(o,r,l)=>{this.P(o,"reveal",O(r/.15)),this.P(o,"spin",-l*.01),this.P(o,"alpha",ht(r,.02,.15)*(1+1.2*ue(l,t,10)))});const s=new Ht;this.root.add(s);const a=[];for(let o=0;o<3;o++){const r=o/3*Bt,l=Vo(.85,3.4,.9+o*.05,3.6,1.25,.5,r),c=this.ink(),h=new st(l,c);h.renderOrder=-1,h.frustumCulled=!1;const d=Di(Nr,{core_col:I(this.core.clone()),glow_col:I((o%2?this.glow:this.main).clone()),intensity:I(3.2*fe),alpha:I(1),head:I(0),tail_len:I(1)},tn.replace("uniform bool billboard;","const bool billboard = false;")),u=new st(Vo(.85,3.42,.92+o*.05,3.6,.3,.12,r),d);u.position.y=.02,u.frustumCulled=!1;const f=Di(Nr,{core_col:I(this.main.clone()),glow_col:I(this.glow.clone()),intensity:I(2.4*fe),alpha:I(1),head:I(0),tail_len:I(1)},tn.replace("uniform bool billboard;","const bool billboard = false;")),_=new st(Vo(.85,3.5,1+o*.05,3.6,1.6,.65,r),f);_.renderOrder=-3,_.position.y=-.04,_.frustumCulled=!1,s.add(_,h,u),a.push({im:c,em:d,gm:f,i:o})}this.at({node:s},14,t+34,(o,r,l)=>{const c=O((l-14-0)/70);s.rotation.y=-(l*.03+Math.pow(Math.max(0,l-100)/60,2)*2.5);const h=O((l-t)/30);s.scale.set(1+h*1.2,(.4+.6*c)*(1-.4*h),1+h*1.2);for(const d of a){const u=ee(c*1.3-d.i*.06,0,1.15);d.im.uniforms.head.value=u,d.im.uniforms.tail_len.value=1.2,d.im.uniforms.t.value=l/Se,d.im.uniforms.alpha.value=1-h,d.em.uniforms.head.value=u,d.em.uniforms.tail_len.value=1,d.em.uniforms.alpha.value=(1-h)*(1+1.2*ue(l,t,8)),d.gm.uniforms.head.value=u,d.gm.uniforms.alpha.value=(1-h)*(.8+.6*At(60,t,l))}}),this.sparksAt(40,m(0,.4,0),120,2.2,{shape:"ring",emit_r:2.6,radial:-.8,spread:20,v0:1.2,v1:2.6,gravity:m(0,.4,0),damp:.4,burst:.1,tex:"dot",size:.07,jitter:2.5}),this.heatHaze(60,t,m(0,1.6,0),4.5,.006),this.shakeAt(80,1,t-80),this.at(this.shape(3,4.6,m(0,1,0),!1,{intensity:4.3}),t,t+26,(o,r)=>{this.S(o,.4+1.3*O(r/.2)),this.P(o,"alpha",Math.pow(1-r,1.5)),this.P(o,"spin",r*.6)});for(let o=0;o<2;o++)this.at(this.shape(0,1,m(0,.06,0),!0,{thick:.013-o*.005,glow_w:.09,intensity:3.1}),t+o*6,t+48+o*8,(r,l)=>{this.S(r,.5+6*O(l)),this.P(r,"alpha",Math.pow(1-l,1.5))});if(this.shards(m(0,.8,0),34,3,9,.3,t,70,this.core,this.main,4),this.sparksAt(t,m(0,.8,0),300,1.2,{v0:5,v1:14,gravity:m(0,-8,0),damp:2.5,size:.09}),this.smokeAt(t+1,m(0,.6,0),40,2.4,R(.05,.012,.015),1.2),this.burnCracks(66,11,t,t+50,t+95,.6,.05),this.impactAt(t,m(0,0,0),2),n==="image"){const o=this.groundTex("energy_swirl",6.5,m(0,.03,0),{intensity:1.4,color:this.main});this.at(o,20,t+30,(r,l,c)=>{this.P(r,"reveal",.1+O((c-20)/60)),this.P(r,"spin",-c*.02-2*O((c-t)/30)),this.P(r,"alpha",(1+1.5*ue(c,t,8))*(1-At(t,t+30,c)))});for(let r=0;r<6;r++){const l=r/6*Bt+.3;this.imgFx("thorn_vine",m(Math.cos(l)*2.4,1.1,Math.sin(l)*2.4),50+r*8,t+20-(50+r*8),{size:2.6,s0:.2,s1:1,grow:.35,intensity:2,color:R(1,.3,.22),fin:.05,fout:.15,erode:.95,erodeAt:.7,spin0:r%2?.12:-.12})}this.inCompare||this.vignette(3,R(.5,.03,.04),[[0,0],[60,0],[140,1.2],[t+4,1.6],[t+50,0]],"thorn_border")}this.dark=[[0,1],[30,.55],[t-2,.45],[t+1,1.45],[t+28,.85],[235,1]]}});Object.assign(wi.prototype,{buildGale(){this.core=R(.85,1,.97),this.main=R(.35,.95,.85),this.glow=R(.03,.55,.65),this.total=150;const n=16,t=n+26,e=m(6.2,0,0);this.slashArc(1.3,.35,200,1,0,.2,0,14,this.core,this.glow,2.4),this.slashArc(1.6,.3,220,.6,2,-.3,3,17,this.core,this.main,2.2),this.sparksAt(0,m(0,1,0),50,.35,{shape:"ring",emit_r:2.2,radial:-6,v0:0,v1:.2,gravity:m(0,0,0),damp:.1,burst:.3,tex:"dot",size:.06});for(let s=0;s<3;s++){const a=Di(Nr,{core_col:I(this.core.clone()),glow_col:I((s?this.glow:this.main).clone()),intensity:I((s?2.2:3.6)*fe),alpha:I(1),head:I(0),tail_len:I(1)},tn.replace("uniform bool billboard;","const bool billboard = false;")),o=new st(wi.arcGeo(2.3-s*.25,.95-s*.25,150*Math.PI/180),a);o.frustumCulled=!1;const r=new Ht;r.position.y=.9+s*.08,r.rotation.set(.12-s*.1,75*Math.PI/180,0,"YXZ"),r.add(o),this.root.add(r),this.at({node:r,mat:a},n+s*2,n+44,(l,c)=>{r.position.x=-2+7*(1-Math.pow(1-c,1.7))-s*.35,r.scale.setScalar(1+.35*c),this.P(l,"head",O(c/.12)*1.1),this.P(l,"tail_len",1),this.P(l,"alpha",(1-At(.62,1,c))*(s?.75:1))})}const i=this.addPath([m(.4,.03,0),m(6.8,.03,0)],n,n+26,n+40,n+110,.035,!0);i.taper=!1;for(const s of[-.45,.5]){const a=this.addPath([m(1.2,.03,s),m(5.8,.03,s*1.4)],n+3,n+26,n+30,n+80,.018,!0);a.taper=!1}this.sprayAt(n,m(.6,.9,0),28,{dir:m(1,.12,0),spread:14,v0:10,v1:20,life:.5,g:-2}),this.sparksAt(n+6,m(2.5,1,0),32,1.2,{dir:m(1,.3,0),spread:30,v0:3,v1:7,gravity:m(0,-1,0),damp:1.5,spin:420,tex:"petal",size:.16,burst:.4});for(let s=1;s<=6;s++)this.sparksAt(n+s/7*24,m(s,.15,0),5,1.3,{emit_r:.4,dir:m(.4,1,0),spread:30,v0:.6,v1:1.6,gravity:m(0,.3,0),damp:2,tex:"dot",size:.8,mix:!0,c0:R(.2,.26,.28),c1:R(.2,.26,.28),c2:R(.2,.26,.28),a0:.1,a1:.45,burst:.8});this.shakeAt(n,2),this.distortRing(n,m(.5,0,0),3,22,.015),this.burstAt(t,e,1.4,{shake:2.2}),this.shards(e.clone().add(m(0,.8,0)),14,2,6,.22,t,50,this.core,this.main,3),this.distortRing(t,e,3.5,26,.02),this.hold(t+1,4),this.dark=[[0,1],[10,.7],[n,.6],[n+2,1.3],[t,1.2],[t+30,.9],[140,1]]},buildSlam(){this.core=R(1,.86,.6),this.main=R(1,.52,.16),this.glow=R(.85,.25,.04),this.total=190;const n=34;this.at(this.shape(0,3,m(0,.05,0),!0,{thick:.005,dash:36,intensity:2.2}),0,n+2,(s,a,o)=>{this.S(s,1.25-.3*O(a)),this.P(s,"spin",o*.03),this.P(s,"alpha",ht(a,.1,.02))}),this.sparksAt(12,m(0,.1,0),18,1,{emit_r:1.4,spread:30,v0:.5,v1:1.5,gravity:m(0,.2,0),damp:2,tex:"dot",size:.8,mix:!0,c0:R(.2,.17,.14),c1:R(.2,.17,.14),c2:R(.2,.17,.14),a0:0,a1:.4,burst:.4});const t=this.addPath([m(.4,7.5,.2),m(0,.4,0)],22,n,n+1,n+10,.16);t.taper=!1,this.at(this.shape(3,.9,m(0,.4,0),!1,{intensity:3}),26,n,(s,a)=>{s.node.position.set(.4*(1-a),7.5-7.1*a*a,.2*(1-a)),this.P(s,"alpha",a)}),this.hold(n+2,7),this.at(this.shape(3,3.6,m(0,.7,0),!1,{intensity:4.4}),n,n+24,(s,a)=>{this.S(s,.4+1.3*O(a/.2)),this.P(s,"alpha",Math.pow(1-a,1.5))});for(let s=0;s<3;s++)this.at(this.shape(0,1,m(0,.06+s*.01,0),!0,{thick:.014-s*.004,glow_w:.09,intensity:3}),n+s*5,n+44+s*8,(a,o)=>{this.S(a,.3+5.2*O(o)),this.P(a,"alpha",Math.pow(1-o,1.6))});const e=this.ink({mode:1,spread:.1,col:R(.045,.03,.024),edge:R(1.6,.5,.1)}),i=new st(new zt(5,5),e);i.rotation.x=-Math.PI/2,i.position.y=.014,i.renderOrder=-2,i.frustumCulled=!1,this.root.add(i),this.at({node:i,mat:e},n,185,(s,a,o)=>{this.P(s,"spread",.2+.4*O((o-n)/8)),this.P(s,"alpha",ee((185-o)/40,0,1))}),this.burnCracks(4242,8,n,n+50,n+150,.75,.05),this.at(this.decal("ground_cracks",6.5,m(0,.02,0),{intensity:2.4,spin:.7}),n,n+150,(s,a,o)=>{this.S(s,.55+.45*O((o-n)/6)),this.P(s,"intensity",1+3*Math.exp(-(o-n)/18)),this.P(s,"alpha",1-At(.6,1,a))}),this.rocks(m(0,0,0),22,1.5,6,.22,n,110),this.dustRing(n+1,m(0,.25,0),44,.8,R(.24,.2,.17),{radial:6,size:1.3,life:1.9}),this.sparksAt(n,m(0,.4,0),200,1.1,{v0:4,v1:11,gravity:m(0,-9,0),damp:2.5,size:.08}),this.impactAt(n,m(0,0,0),2.4),this.shakeAt(n,6,24),this.smokeAt(n+4,m(0,.3,0),22,2.2,R(.1,.08,.07),1.2);for(const[s,a]of[[n+28,3.2],[n+54,4.4]])this.at(this.shape(0,1,m(0,.06,0),!0,{thick:.008,glow_w:.07,intensity:2.2}),s,s+36,(o,r)=>{this.S(o,.6+a*O(r)),this.P(o,"alpha",Math.pow(1-r,1.6))}),this.dustRing(s,m(0,.15,0),20,1.4,R(.22,.18,.15),{radial:3,size:.9,life:1.2,alpha:.4}),this.shakeAt(s,2.5);this.dark=[[0,1],[20,.7],[n-1,.6],[n+1,1.4],[n+25,.9],[170,1]]},buildFlashStep(){this.core=R(.9,.95,1),this.main=R(.5,.72,1),this.glow=R(.2,.35,1),this.total=170;const n=m(-4.6,.9,0),t=m(4.6,.9,0),e=14,i=19;for(let d=0;d<3;d++){const u=this.addPath([],0,1,e-2,e+2,.03);u.instant=!0,u.noHead=!0;const f=new Ht;this.root.add(f),this.at({node:f},0,e+2,(_,v,g)=>{const p=Math.floor(g/2);if(_.step===p)return;_.step=p;const x=pe(p*37+d*101),w=[],y=n.clone().add(m(x.range(-.3,.3),x.range(-.6,.4),x.range(-.3,.3)));for(let P=0;P<6;P++)w.push(y.clone().add(m(x.range(-.7,.7),x.range(-.7,.7),x.range(-.4,.4))));u.pts=w})}this.sparksAt(0,n,40,.5,{shape:"ring",emit_r:1.6,radial:-3,v0:0,v1:.3,gravity:m(0,0,0),damp:.2,burst:.2,tex:"dot",size:.05});const s=this.addPath([n.clone(),t.clone()],e,i,i+2,i+26,.16);s.taper=!1;const a=this.addPath([n.clone().add(m(0,.02,0)),t.clone().add(m(0,.02,0))],e,i,i+10,i+40,.05);a.taper=!1;const o=this.addPath([],e,e+1,i+6,i+22,.045);o.instant=!0,o.noHead=!0;const r=new Ht;this.root.add(r),this.at({node:r},e,i+22,(d,u,f)=>{const _=Math.floor(f/2);if(d.step===_)return;d.step=_;const v=pe(_*53+9),g=ee((f-e)/(i-e),0,1),p=[];for(let x=0;x<=18;x++){const w=x/18;if(w>g)break;p.push(n.clone().lerp(t,w).add(m(0,v.range(-.35,.35),v.range(-.35,.35))))}o.pts=p});const l=this.addPath([m(n.x,.03,0),m(t.x,.03,0)],e,i,i+30,i+110,.05,!0);l.taper=!1;for(let d=0;d<6;d++){const u=d/5,f=e+u*(i-e);this.at(this.shape(2,.7,n.clone().lerp(t,u),!1,{intensity:2.2,glow:this.main}),f,f+34,(_,v)=>{this.S(_,.55*(1+.3*v),1.6,1),this.P(_,"alpha",Math.pow(1-v,1.5)*.8)})}this.sprayAt(i,t,26,{dir:m(1,.15,0),spread:25,v0:6,v1:14,life:.5,g:-4}),this.dustRing(i,m(t.x,.15,0),12,.6,R(.16,.18,.24),{radial:3,size:.8,life:1,alpha:.4}),this.shakeAt(e,1.5),this.distortRing(i,m(t.x,0,0),2.5,20,.015);const c=[-2.3,.2,2.6];let h=0;c.forEach((d,u)=>{const f=i+18+u*6;h=f;const _=m(d,1,0),v=1.2;this.cutLine(_.clone().add(m(-v,v*.8,0)),_.clone().add(m(v,-v*.8,0)),f,22,.07),this.cutLine(_.clone().add(m(-v,-v*.7,.2)),_.clone().add(m(v,v*.7,-.2)),f+2,22,.06),this.burstAt(f+1,m(d,0,0),.9,{shake:2.4}),this.at(this.shape(3,1.3,_,!1,{intensity:3.8}),f+1,f+14,(g,p)=>{this.S(g,.5+1.2*O(p/.25)),this.P(g,"alpha",Math.pow(1-p,1.3))}),u===0&&this.hold(f+2,4)}),this.invert(h+3,h+5,R(.92,.95,1)),this.hold(h+3,3),this.at(this.shape(6,6,m(.2,1,0),!1,{radius:.85,count:90,thick:.0018,glow_w:.014,intensity:2}),h+3,h+22,(d,u)=>{this.P(d,"radius",.25+.5*O(u)),this.P(d,"alpha",Math.pow(1-u,1.3))}),this.sparksAt(h+3,m(.2,1,0),140,1,{emit_r:2.6,v0:2,v1:8,gravity:m(0,-5,0),damp:2,size:.07}),this.shakeAt(h+3,7),this.dark=[[0,1],[e-1,.6],[e+1,1.25],[i+10,.8],[h+2,.5],[h+4,1.4],[h+30,.95],[160,1]]},buildVolley(){this.core=R(1,.86,.55),this.main=R(1,.5,.12),this.glow=R(1,.25,.04),this.total=210;const n=m(3.6,0,0),t=pe(5150);this.at(this.shape(1,1.6,m(0,.04,0),!0,{count:21,skip:5,thick:.006,intensity:2.4}),0,120,(i,s,a)=>{this.P(i,"reveal",O(s/.2)),this.P(i,"spin",a*.02),this.P(i,"alpha",ht(s,.02,.25))}),this.at(this.shape(0,2.6,m(n.x,.05,0),!0,{thick:.005,dash:40,intensity:1.9}),10,170,(i,s,a)=>{this.P(i,"reveal",O(s/.15)),this.P(i,"spin",-a*.01),this.P(i,"alpha",ht(s,.03,.2))}),this.sparksAt(0,m(0,1.2,0),50,.5,{emit_r:1.4,radial:-3,v0:0,v1:.4,gravity:m(0,0,0),damp:.2,burst:.2,tex:"dot",size:.06});for(let i=0;i<14;i++){const s=22+i*4,a=t.f()*Bt,o=Math.sqrt(t.f())*2.4,r=n.clone().add(m(Math.cos(a)*o,.05,Math.sin(a)*o)),l=m(.3,1.3+t.range(-.15,.15),t.range(-.2,.2)),c=this.fireBolt(l,r,s,t.range(28,36),t.range(2.6,4.2),m(0,0,t.range(-1.6,1.6)));this.at(this.shape(3,.6,l.clone(),!1,{intensity:3}),s,s+8,(h,d)=>this.P(h,"alpha",1-d)),this.burstAt(c,r,.8,{shake:1.1}),i%3===0&&this.burnCracks(70+i,5,c,c+30,c+70,.3,.035,r)}const e=this.fireBolt(m(.3,1.5,0),n.clone().add(m(0,.05,0)),98,40,5.5,m(0,0,0),{w:.13,head:1});this.at(this.shape(3,1.1,m(.3,1.5,0),!1,{intensity:3.4}),98,110,(i,s)=>this.P(i,"alpha",1-s)),this.at(this.shape(3,4.2,n.clone().add(m(0,.9,0)),!1,{intensity:4.4}),e,e+26,(i,s)=>{this.S(i,.4+1.3*O(s/.2)),this.P(i,"alpha",Math.pow(1-s,1.5))});for(let i=0;i<2;i++)this.at(this.shape(0,1,m(n.x,.06,0),!0,{thick:.013-i*.005,glow_w:.09,intensity:3}),e+i*6,e+44+i*8,(s,a)=>{this.S(s,.4+4.6*O(a)),this.P(s,"alpha",Math.pow(1-a,1.5))});this.burnCracks(321,12,e,e+40,e+90,.5,.05,n),this.sparksAt(e,n.clone().add(m(0,.5,0)),220,1.1,{v0:4,v1:12,gravity:m(0,-9,0),damp:2.4,size:.09}),this.smokeAt(e+2,n.clone().add(m(0,.4,0)),26,2,R(.09,.06,.05),1),this.impactAt(e,n,1.8),this.heatHaze(50,e+60,n.clone().add(m(0,1,0)),5,.008),this.dark=[[0,1],[20,.75],[e-2,.6],[e+1,1.4],[e+28,.9],[200,1]]},buildRedVerdict(){this.core=R(1,.86,.86),this.main=R(1,.18,.25),this.glow=R(.8,.02,.1),this.total=170;const n=40,t=m(0,1.2,0);this.at(this.shape(6,7,t,!1,{count:120,thick:.0014,glow_w:.012,intensity:1.3}),0,n,(e,i)=>{this.P(e,"radius",.8-.55*O(i)),this.P(e,"alpha",ht(i,.25,.02)*.8)}),this.at(this.shape(1,2.2,m(0,.04,0),!0,{count:24,skip:7,thick:.006,intensity:2.2}),0,150,(e,i,s)=>{this.P(e,"reveal",O(i/.2)),this.P(e,"spin",-s*.01),this.P(e,"alpha",ht(i,.02,.2)*(1+1.5*ue(s,n,8)))}),this.smokeAt(6,m(0,.3,0),18,2.2,R(.06,.01,.015),2),this.slashArc(1.8,.5,150,1.1,.5,.9,n-16,n-2,this.core,this.main,3),this.slashArc(1.9,.5,150,1.3,3.6,-.9,n-10,n+2,this.core,this.glow,3),this.slashArc(3.2,1,130,1.2,.3,1.25,n-4,n+26,this.core,this.main,4),this.slashArc(3.2,1,130,1.2,3.4,-1.25,n-2,n+28,this.core,this.main,4),this.hold(n+1,6),this.invert(n+1,n+1,R(1,.88,.88)),this.at(this.shape(7,2.6,t.clone().add(m(0,0,.3)),!1,{thick:.005,glow_w:.04,intensity:3.2,noDepth:!0}),n,n+42,(e,i,s)=>{this.P(e,"alpha",(1-At(.6,1,i))*(.8+.2*Math.sin(s*1.7)))}),this.shards(t,40,.8,4,.26,n+40,60,this.core,this.main,1.5),this.at(this.shape(6,7,t,!1,{count:100,thick:.0018,glow_w:.014,intensity:2}),n,n+26,(e,i)=>{this.P(e,"radius",.15+.75*O(i)),this.P(e,"alpha",Math.pow(1-i,1.2))}),this.at(this.shape(3,4.4,t,!1,{intensity:4.6}),n,n+26,(e,i)=>{this.S(e,.4+1.3*O(i/.2)),this.P(e,"alpha",Math.pow(1-i,1.5)),this.P(e,"spin",i*.3)});for(let e=0;e<2;e++)this.at(this.shape(0,1,m(0,.06,0),!0,{thick:.013-e*.005,glow_w:.09,intensity:3}),n+e*6,n+46+e*8,(i,s)=>{this.S(i,.4+5.4*O(s)),this.P(i,"alpha",Math.pow(1-s,1.5))});this.sparksAt(n,t,260,1.1,{v0:4,v1:13,gravity:m(0,-6,0),damp:2.2,size:.09}),this.sparksAt(n+2,t,60,2.2,{v0:2,v1:6,gravity:m(0,-1,0),damp:1.2,spin:360,tex:"petal",size:.24,c0:R(1.5,.4,.5),c1:R(1.2,.15,.25),c2:this.glow}),this.sprayAt(n,t,50,{v0:6,v1:15,spread:180,life:.55,g:-6}),this.shakeAt(n,10),this.shakeAt(n+2,4,30),this.distortRing(n,m(0,0,0),6,34,.03),this.dark=[[0,1],[10,.55],[n-1,.4],[n+1,1.5],[n+30,.85],[150,1]]}});Object.assign(wi.prototype,{buildChoirMist(){this.core=R(1,.92,1),this.main=R(1,.45,.85),this.glow=R(.45,.3,1),this.total=270;const n=150,t=[R(1,.35,.8),R(.55,.35,1),R(.25,.85,1),R(1,.55,.45)];for(let l=0;l<4;l++)this.mistAt(4+l*14,m(0,.25,0),22,3.4,{dense:!0,shape:"ring",emit_r:.6,radial:1.6,spread:15,v0:.05,v1:.2,gravity:m(0,.02,0),damp:.35,size:1.6,alpha:.38,palette:t,burst:.3,col2:R(.12,.06,.2)});this.at(this.shape(1,3.2,m(0,.04,0),!0,{count:36,skip:5,thick:.004,intensity:1.6}),10,250,(l,c,h)=>{this.P(l,"reveal",O(c/.2)),this.P(l,"spin",h*.004),this.P(l,"alpha",ht(c,.03,.2)*(1+ue(h,n,12)))});const e=this.cloud(m(0,1.7,0),4.6,{colA:R(.9,.2,.75),colB:R(.25,.7,1),colC:R(1,.85,1),intensity:.75,light:.6,swirl:2.5,density:.85});this.at(e,20,258,(l,c,h)=>{this.P(l,"t",h/Se),this.P(l,"alpha",ht(c,.25,.3)),this.P(l,"grow",.55+.45*O((h-20)/90)+.35*O((h-n)/30)),this.P(l,"light",.6+2.2*ue(h,n,14)+.2*Math.sin(h*.15))});const i=9,s=this.sprites(i,"dot"),a=pe(1212),o=[];for(let l=0;l<i;l++)o.push({a:a.f()*Bt,r:a.range(.4,1.4),y:a.range(.9,2.6),w:a.range(.008,.02),c:t[l%t.length],s:a.range(.35,.6),ph:a.f()*Bt});const r=new dt;this.at({node:s.node,mat:s.mat},40,250,(l,c,h)=>{for(let d=0;d<i;d++){const u=o[d],f=u.a+h*u.w,_=1+1.2*O((h-n)/40);s.pos.setXYZ(d,Math.cos(f)*u.r*_,u.y+.25*Math.sin(h*.04+u.ph),Math.sin(f)*u.r*_),r.copy(u.c).multiplyScalar(2.2+2*ue(h,n,10)),s.col.setXYZW(d,r.r,r.g,r.b,ht(c,.15,.25)*(.75+.25*Math.sin(h*.2+u.ph))),s.par.setXYZW(d,u.s,0,1,1)}s.pos.needsUpdate=s.col.needsUpdate=s.par.needsUpdate=!0}),this.sparksAt(50,m(0,1.4,0),120,3,{emit_r:2.2,v0:.1,v1:.4,gravity:m(0,.12,0),damp:.2,burst:.1,tex:"star",size:.08,jitter:2}),this.at(this.shape(2,3.6,m(0,1.7,0),!1,{intensity:1.4}),n-6,n+40,(l,c)=>{this.S(l,.6+.8*O(c/.3)),this.P(l,"alpha",Math.sin(Math.PI*ee(c,0,1)))});for(let l=0;l<3;l++)this.at(this.shape(0,1,m(0,.08,0),!0,{thick:.01,glow_w:.09,intensity:2.6,glow:t[l]}),n+l*8,n+60+l*8,(c,h)=>{this.S(c,.5+6*O(h)),this.P(c,"alpha",Math.pow(1-h,1.5))});this.mistAt(n,m(0,.4,0),36,2.8,{dense:!0,shape:"ring",emit_r:1.2,radial:4.5,spread:25,v0:.2,v1:.6,damp:1.4,size:1.5,alpha:.45,palette:t,burst:.9,col2:R(.15,.08,.25)}),this.sparksAt(n,m(0,1.6,0),160,1.8,{v0:2,v1:6,gravity:m(0,-.6,0),damp:1.2,tex:"star",size:.1,palette:t}),this.shakeAt(n,2.5),this.distortRing(n,m(0,0,0),5,36,.02),this.dark=[[0,1],[30,.7],[n-2,.6],[n+4,1.3],[n+40,.9],[260,1]]},buildCenser(){this.core=R(1,.82,.55),this.main=R(1,.45,.12),this.glow=R(.55,.25,.85),this.total=250;const n=140,t=m(0,.9,0);this.at(this.shape(2,1.3,t,!1,{intensity:2.6}),0,235,(i,s,a)=>{this.S(i,.8+.12*Math.sin(a*.37)+.08*Math.sin(a*.91)+.6*ue(a,n,10)),this.P(i,"alpha",ht(s,.06,.12))}),this.at(this.shape(1,1.4,m(0,.04,0),!0,{count:21,skip:4,thick:.005,intensity:2}),0,235,(i,s,a)=>{this.P(i,"reveal",O(s/.2)),this.P(i,"spin",-a*.008),this.P(i,"alpha",ht(s,.03,.15))});const e=this.cloud(m(0,2.9,0),4.4,{shape:1,colA:R(.75,.3,.12),colB:R(.45,.22,.85),colC:R(1,.55,.2),intensity:1.5,light:.9,swirl:1.5,density:1.1});this.at(e,10,240,(i,s,a)=>{this.P(i,"t",a/Se),this.P(i,"alpha",ht(s,.2,.25)*(1-.6*O((a-n)/20)*(1-O((a-n-30)/60)))),this.P(i,"grow",.6+.4*O((a-10)/80)),i.node.rotation.y=a*.004});for(let i=0;i<6;i++)this.smokeAt(8+i*18,m(0,1.1,0),10,3.4,R(.26,.16,.34),.25,{col2:R(.9,.45,.25),alpha:.55});this.mistAt(20,m(0,1.1,0),30,3.6,{emit_r:.3,spread:18,v0:.6,v1:1.1,gravity:m(0,.1,0),damp:.25,size:.8,alpha:.35,c:R(1,.5,.18),col2:R(.5,.2,.9),burst:.05,jitter:1.5}),this.sparksAt(12,t,90,2.6,{emit_r:.3,spread:25,v0:.6,v1:1.6,gravity:m(0,.4,0),damp:.3,burst:.05,tex:"dot",size:.05,jitter:2.5}),this.at(this.shape(3,2.6,t,!1,{intensity:4}),n,n+22,(i,s)=>{this.S(i,.4+1.2*O(s/.2)),this.P(i,"alpha",Math.pow(1-s,1.5))}),this.sparksAt(n,m(0,.45,0),44,2.6,{smoke:!0,mix:!0,shape:"ring",emit_r:.7,radial:5.5,spread:8,v0:0,v1:.2,gravity:m(0,.25,0),damp:2,size:1.3,s0:.8,s1:1.4,burst:.97,spin:30,col2:R(.95,.5,.25),c0:R(.3,.17,.4),c1:R(.3,.17,.4),c2:R(.2,.12,.3),a0:.3,a1:.75,scaleCurve:i=>.7+.9*i}),this.mistAt(n+2,m(0,.5,0),24,2.2,{shape:"ring",emit_r:.8,radial:5,spread:10,damp:2,size:1.1,alpha:.4,c:R(1,.5,.15),col2:R(.55,.2,.9),burst:.95});for(let i=0;i<2;i++)this.at(this.shape(0,1,m(0,.06,0),!0,{thick:.011-i*.004,glow_w:.09,intensity:2.6,glow:i?this.glow:this.main}),n+i*6,n+50+i*8,(s,a)=>{this.S(s,.4+5*O(a)),this.P(s,"alpha",Math.pow(1-a,1.5))});this.sparksAt(n,t,120,1.4,{v0:2,v1:6,gravity:m(0,-2,0),damp:1.4,size:.07}),this.heatHaze(20,n+60,m(0,2.2,0),3,.006),this.shakeAt(n,2.2),this.dark=[[0,1],[30,.7],[n-2,.62],[n+2,1.3],[n+30,.9],[240,1]]}});Object.assign(wi.prototype,{buildRift(){this.core=R(.97,.9,1),this.main=R(.72,.4,1),this.glow=R(.4,.12,.9),this.total=250;const n=m(.4,1.5,0),t=22,e=64,i=176;this.at(this.shape(3,.8,m(-.9,1.4,.3),!1,{intensity:3.4}),6,20,(s,a)=>{this.S(s,.3+1.2*Math.sin(Math.PI*a)),this.P(s,"alpha",Math.sin(Math.PI*a)),this.P(s,"spin",a*1.4)}),this.sparksAt(0,n,50,.4,{emit_r:2.2,radial:-5,v0:0,v1:.2,gravity:m(0,0,0),damp:.1,burst:.3,tex:"dot",size:.05}),this.slashArc(2.2,.55,120,1.5,.4,-.95,t-4,t+14,this.core,this.main,3.6),this.hold(t+1,4),this.shakeAt(t,4),this.portal={pos:n,ang:-38,half:[[0,0],[t-1,0],[t+3,.3],[e,.34],[i,.36],[i+10,.3],[i+11,0]],hair:[[0,0],[t,1.6],[t+10,.6],[i+6,.6],[i+9,2.5],[i+14,0]],width:[[0,0],[t+2,0],[t+14,.09],[e-6,.12],[i-6,.12],[i+8,0],[i+14,0]],blob:[[0,0],[e,0],[e+30,1],[i-14,1],[i+2,0],[i+14,0]],radius:[[0,.06],[e,.08],[e+30,.36],[i-14,.38],[i+2,.04]],glow:[[0,0],[t,0],[t+1,1.6],[t+14,1],[e+10,1.3],[i,1.5],[i+10,0]]},this.desatTint=R(1.02,.92,1.05),this.desat=[[0,0],[8,0],[t+10,.45],[i+10,.45],[i+40,0]],this.sparksAt(t+6,n,40,1.6,{emit_r:1.2,v0:.2,v1:.8,gravity:m(0,.1,0),damp:.4,burst:.2,tex:"star",size:.08,jitter:2}),this.mistAt(e,n.clone().add(m(0,-.6,0)),18,3,{emit_r:1.6,v0:.1,v1:.4,damp:.5,size:1.3,alpha:.25,c:R(.6,.3,.95),col2:R(.3,.1,.5),burst:.3}),this.sparksAt(e+6,n,60,3,{emit_r:1.8,v0:.1,v1:.5,gravity:m(0,.15,0),damp:.3,burst:.1,tex:"dot",size:.06,palette:[R(.3,1,.5),R(1,.35,.75),R(.75,.5,1)],jitter:2}),this.shakeAt(e,1,30),this.distortRing(e,m(n.x,0,0),4,34,.015),this.at(this.shape(3,4.4,n,!1,{intensity:3.6}),i+8,i+32,(s,a)=>{this.S(s,.4+1.4*O(a/.2)),this.P(s,"alpha",Math.pow(1-a,1.5)),this.P(s,"spin",a*.5)}),this.shards(n,26,1.5,6,.22,i+8,60,this.core,this.main,2.5),this.sparksAt(i+8,n,220,1.2,{v0:4,v1:11,gravity:m(0,-5,0),damp:2.2,size:.08}),this.impactAt(i+8,m(n.x,0,0),1.8),this.aberr=[[0,0],[t,0],[t+2,.02],[t+14,.005],[i+6,.005],[i+9,.035],[i+30,0]],this.dark=[[0,1],[12,.75],[t+1,1.2],[t+12,.85],[i+8,1.35],[i+30,1]]},buildRiftMaw(){this.core=R(.97,.9,1),this.main=R(.68,.42,1),this.glow=R(.38,.12,.9),this.total=165;const n=m(0,1.3,0),t=14,e=36,i=112;this.at(this.shape(3,.7,n,!1,{intensity:3}),0,t+4,(s,a)=>{this.S(s,.3+1*Math.sin(Math.PI*a)),this.P(s,"alpha",Math.sin(Math.PI*a)),this.P(s,"spin",a*1.2)}),this.at(this.shape(0,2.4,m(0,.05,0),!0,{thick:.005,dash:30,intensity:2}),2,i+4,(s,a,o)=>{this.S(s,1.15-.15*O(a/.3)),this.P(s,"spin",-o*.01),this.P(s,"alpha",ht(a,.08,.04))}),this.sparksAt(0,n,40,.5,{emit_r:2,radial:-5,v0:0,v1:.2,gravity:m(0,0,0),damp:.1,burst:.3,tex:"dot",size:.05}),this.portal={pos:n,ang:-72,half:[[0,0],[t-2,0],[t+4,.15],[e,.16],[i-4,.17],[i+2,.19],[i+3,0]],hair:[[0,0],[t,1.8],[t+10,.6],[i-6,.6],[i+1,2.6],[i+7,0]],width:[[0,0],[t+6,0],[e,.08],[i-10,.09],[i+1,0],[i+7,0]],blob:[[0,0],[e,0],[e+26,1],[i-12,1],[i,0],[i+7,0]],radius:[[0,.04],[e,.05],[e+26,.12],[i-12,.13],[i,.02]],glow:[[0,0],[t,1.4],[t+12,1],[e+10,1.3],[i-4,1.6],[i+8,0]]},this.desatTint=R(1.02,.92,1.05),this.desat=[[0,0],[t,0],[e,.35],[i+6,.35],[i+34,0]],this.sparksAt(e,n,90,1.5,{emit_r:2.6,radial:-4.5,v0:0,v1:.3,gravity:m(0,0,0),damp:.2,burst:.15,tex:"dot",size:.06,jitter:3,palette:[R(.75,.5,1),R(1,.4,.8),R(.45,.9,1)]}),this.mistAt(e+4,n.clone().add(m(0,-.4,0)),16,2.4,{emit_r:2.2,radial:-1.2,v0:0,v1:.2,damp:.4,size:1.1,alpha:.22,c:R(.55,.28,.9),burst:.3}),this.shakeAt(e,1,i-e),this.distortRing(e+4,m(0,0,0),3.2,30,.014),this.sparksAt(i-10,n,70,.4,{emit_r:2.4,radial:-14,v0:0,v1:.2,gravity:m(0,0,0),damp:.1,burst:.9,tex:"streak",size:.07}),this.hold(i+1,3),this.at(this.shape(3,3.2,n,!1,{intensity:3.4}),i+1,i+22,(s,a)=>{this.S(s,.4+1.3*O(a/.2)),this.P(s,"alpha",Math.pow(1-a,1.5)),this.P(s,"spin",a*.6)}),this.at(this.shape(0,1,m(0,.06,0),!0,{thick:.012,glow_w:.08,intensity:2.6}),i+2,i+34,(s,a)=>{this.S(s,.4+3*O(a)),this.P(s,"alpha",Math.pow(1-a,1.5))}),this.shards(n,20,1.5,5.5,.2,i+1,50,this.core,this.main,2.2),this.sparksAt(i+1,n,160,1.1,{v0:3.5,v1:9,gravity:m(0,-5,0),damp:2.2,size:.07}),this.impactAt(i+2,m(0,0,0),1.4),this.aberr=[[0,0],[t,0],[t+2,.012],[t+12,.004],[i-2,.004],[i+2,.03],[i+24,0]],this.dark=[[0,1],[10,.8],[e,.75],[i,.7],[i+2,1.25],[i+24,1]]},buildRiftSnap(){this.core=R(.98,.93,1),this.main=R(.76,.58,1),this.glow=R(.42,.18,.92),this.total=80;const n=m(0,1.1,0),t=8,e=30;this.at(this.shape(3,.5,n,!1,{intensity:3}),0,t+2,(i,s)=>{this.S(i,.3+.9*Math.sin(Math.PI*s)),this.P(i,"alpha",Math.sin(Math.PI*s))}),this.portal={pos:n,ang:-24,half:[[0,0],[t-1,0],[t+2,.12],[e,.13],[e+1,.14],[e+2,0]],hair:[[0,0],[t-1,1.4],[t+4,.5],[e-3,.5],[e,2.2],[e+6,0]],width:[[0,0],[t,0],[t+7,.045],[e-4,.05],[e,0],[e+6,0]],blob:[[0,0]],radius:[[0,.04]],glow:[[0,0],[t,1.4],[t+8,1],[e,1.5],[e+7,0]]},this.sparksAt(t+2,n,26,.9,{emit_r:.5,v0:.2,v1:.8,gravity:m(0,.2,0),damp:.5,burst:.3,tex:"star",size:.06}),this.at(this.shape(3,1.6,n,!1,{intensity:3.2}),e,e+14,(i,s)=>{this.S(i,.4+1.1*O(s/.2)),this.P(i,"alpha",Math.pow(1-s,1.6))}),this.shards(n,9,1.4,4.5,.16,e,36,this.core,this.main,1.8),this.sparksAt(e,n,70,.8,{v0:2.5,v1:7,gravity:m(0,-5,0),damp:2.4,size:.06}),this.impactAt(e+1,m(0,0,0),.6),this.aberr=[[0,0],[t,0],[t+1,.01],[t+8,0],[e,0],[e+1,.018],[e+12,0]],this.dark=[[0,1],[t,.9],[e,.88],[e+1,1.12],[e+14,1]]},buildParting(){this.core=R(.9,1,1),this.main=R(.5,.9,1),this.glow=R(.15,.55,.9),this.total=200;const n=20,t=m(4.4,1.1,0);this.sparksAt(0,m(0,1,0),70,.45,{emit_r:2.8,radial:-7,v0:0,v1:.2,gravity:m(0,0,0),damp:.1,burst:.2,tex:"dot",size:.05}),this.at(this.shape(2,1.2,m(.4,1,0),!1,{intensity:2.2}),4,n+2,(s,a)=>{this.S(s,.4+.8*a*a),this.P(s,"alpha",a)}),this.distortRing(2,m(0,0,0),2.5,18,-.012),this.parts.push({from:m(.3,1,0),to:t,width:.07,str:[[n,0],[n+5,.06],[n+18,.075],[n+50,.03],[n+90,0]],glow:[[n,0],[n+3,2.5],[n+20,1.2],[n+90,0]]});for(let s=0;s<7;s++){const a=.55+s*.17,o=(s%2?1:-1)*(.15+s*.05),r=this.addPath([m(.3,a,o),m(t.x,a,o)],n+s*.6,n+6,n+10,n+34,.025+(s===3?.03:0));r.taper=!1}for(const s of[-1,1])this.sparksAt(n+2,m(3,.5,0),40,1.2,{emit_r:2.6,dir:m(.3,.2,s),spread:25,v0:3,v1:8,gravity:m(0,-1,0),damp:2,tex:"dot",size:.8,mix:!0,c0:R(.18,.22,.24),c1:R(.18,.22,.24),c2:R(.18,.22,.24),a0:.1,a1:.45,burst:.8});const e=this.addPath([m(.5,.03,0),m(t.x,.03,0)],n,n+8,n+20,n+100,.04,!0);e.taper=!1,this.sprayAt(n,m(.6,1,0),30,{dir:m(1,.1,0),spread:12,v0:12,v1:22,life:.45,g:-1}),this.shakeAt(n,5),this.hold(n+2,4);const i=n+10;this.burstAt(i,m(t.x,0,0),1.6,{shake:3}),this.distortRing(i,m(t.x,0,0),4,30,.03),this.at(this.shape(0,1,t,!1,{thick:.012,glow_w:.09,intensity:3}),i,i+26,(s,a)=>{this.S(s,.4+2.8*O(a)),this.P(s,"alpha",Math.pow(1-a,1.5))}),this.shatter={pos:t.clone(),edge:[[0,0],[i-1,0],[i,.06],[i+4,.3],[i+10,.34]],prog:[[0,0],[i,0],[i+2,1],[i+20,.45]],alpha:[[0,0],[i-1,0],[i,1],[i+26,1],[i+95,0]]},this.hold(i+1,5),this.aberr=[[0,0],[n,0],[n+2,.035],[n+20,.01],[i+30,0]],this.dark=[[0,1],[12,.65],[n-1,.55],[n+1,1.35],[n+30,.9],[170,1]]},buildGlass(){this.core=R(1,.86,.86),this.main=R(1,.2,.28),this.glow=R(.8,.03,.1),this.total=280;const n=m(0,1.2,0),t=34,e=100;this.at(this.shape(6,7,n,!1,{count:110,thick:.0016,glow_w:.012,intensity:1.4}),0,t,(i,s)=>{this.P(i,"radius",.8-.55*O(s)),this.P(i,"alpha",ht(s,.25,.02)*.8)}),this.slashArc(3,1,130,1.2,.3,1.25,t-4,t+24,this.core,this.main,4),this.slashArc(3,1,130,1.2,3.4,-1.25,t-2,t+26,this.core,this.main,4),this.shatter={pos:n,edge:[[0,0],[t-16,0],[t-2,.1],[t+4,1.4],[e+146,1.4],[e+150,0]],prog:[[0,0],[t,0],[t+4,1],[t+30,.55],[e+150,.55]],fall:[[0,0],[e,0],[e+40,.3],[e+115,1.2],[e+150,1.85]]},this.desat=[[0,0],[t-2,0],[t+2,.85],[e+20,.85],[e+110,0]],this.desatTint=R(1.05,.88,.9),this.hold(t+1,6),this.invert(t+1,t+1,R(1,.9,.9)),this.shakeAt(t,9),this.shakeAt(t+2,1.2,e-t),this.sparksAt(t,n,240,1.2,{v0:4,v1:12,gravity:m(0,-5,0),damp:2.2,size:.08}),this.sparksAt(t+2,n,60,2.2,{v0:2,v1:6,gravity:m(0,-1,0),damp:1.2,spin:360,tex:"petal",size:.24,c0:R(1.5,.4,.5),c1:R(1.2,.15,.25),c2:this.glow}),this.at(this.shape(3,4.4,n,!1,{intensity:4.4}),e+6,e+30,(i,s)=>{this.S(i,.4+1.3*O(s/.2)),this.P(i,"alpha",Math.pow(1-s,1.5))}),this.at(this.shape(0,1,m(0,.06,0),!0,{thick:.012,glow_w:.09,intensity:3}),e+6,e+50,(i,s)=>{this.S(i,.4+5.5*O(s)),this.P(i,"alpha",Math.pow(1-s,1.5))}),this.impactAt(e+6,m(0,0,0),1.8),this.aberr=[[0,0],[t,0],[t+2,.03],[t+30,.01],[e,.01],[e+6,.04],[e+24,0]],this.dark=[[0,1],[10,.55],[t-1,.45],[t+1,1.4],[t+30,.8],[e+6,1.35],[e+40,1]]}});Object.assign(wi.prototype,{buildJudgement(){this.core=R(.9,.95,1),this.main=R(.55,.75,1),this.glow=R(.25,.45,1),this.total=220;const n=m(0,1.2,0),t=22,e=22,i=96,s=pe(2019);this.at(this.shape(3,1,m(-.8,1.3,.3),!1,{intensity:3.6}),8,20,(l,c)=>{this.S(l,.3+1.3*Math.sin(Math.PI*c)),this.P(l,"alpha",Math.sin(Math.PI*c)),this.P(l,"spin",c*1.2)}),this.sparksAt(0,n,60,.4,{emit_r:2.6,radial:-6,v0:0,v1:.2,gravity:m(0,0,0),damp:.1,burst:.3,tex:"dot",size:.05});const a=[];let o=t;for(let l=0;l<e;l++){const c=s.f()*Math.PI;a.push({x:s.range(-.32,.32),y:s.range(-.22,.22),ang:c,t:o}),this.slashArc(s.range(1.2,2.4),.35,s.range(90,160),s.range(.6,2),s.f()*Bt,s.range(-1.3,1.3),o-1,o+6,this.core,this.main,3.2),l%2===0&&this.sprayAt(o,n.clone().add(m(s.range(-1,1),s.range(-.6,.8),s.range(-1,1))),6,{v0:3,v1:8,spread:180,life:.35,g:-3}),this.shakeAt(o,.9),o+=Math.max(1.2,3.4-l*.12)}const r=o;this.jcut={lines:a,fade0:i+46,fade1:i+60,fall:[[0,0],[i,0],[i+50,1.15],[i+60,1.4]],shift:[[0,0],[t,0],[r,1],[i,1.2],[i+60,1.2]],desat:[[0,0],[10,0],[t,1],[i+8,1],[i+50,0]]},this.sparksAt(r,n,140,(i-r+20)/Se,{emit_r:3.2,v0:.02,v1:.12,gravity:m(0,-.05,0),damp:.2,burst:1,tex:"star",size:.06,c0:R(1.6,1.7,1.9),c1:R(1.2,1.3,1.6),c2:R(.6,.7,1)}),this.at(this.shape(3,5,n,!1,{intensity:3}),i,i+28,(l,c)=>{this.S(l,.4+1.4*O(c/.2)),this.P(l,"alpha",Math.pow(1-c,1.5)),this.P(l,"spin",c*.4)});for(let l=0;l<3;l++)this.at(this.shape(0,1,m(0,.06+l*.01,0),!0,{thick:.012-l*.003,glow_w:.09,intensity:3}),i+l*5,i+50+l*8,(c,h)=>{this.S(c,.4+6*O(h)),this.P(c,"alpha",Math.pow(1-h,1.5))});this.shards(n,44,1.5,7,.28,i,80,this.core,this.main,3),this.sparksAt(i,n,320,1.4,{v0:4,v1:13,gravity:m(0,-6,0),damp:2,size:.08}),this.sparksAt(i+4,m(0,4,0),160,2.2,{emit_r:4,dir:m(0,-1,0),spread:25,v0:.5,v1:2,gravity:m(0,-3,0),damp:.3,burst:.4,tex:"star",size:.08}),this.impactAt(i,m(0,0,0),2.4),this.shakeAt(i+2,4,40),this.aberr=[[0,0],[t,0],[t+2,.012],[i-1,.006],[i,.04],[i+30,.01],[i+60,0]],this.dark=[[0,1],[t-2,.85],[i-1,.8],[i+1,1.15],[i+30,.95],[210,1]]}});const Ar=[R(1,.86,.55),R(1,.5,.12),R(1,.25,.04)],Ns=[R(.9,.97,1),R(.5,.85,1),R(.15,.45,1)],Tr=[R(1,.94,.78),R(1,.76,.35),R(.85,.45,.1)],Cr=[R(1,.88,.9),R(1,.3,.42),R(.75,.04,.2)],Rh=[R(1,.95,.85),R(1,.72,.4),R(.7,.35,1)],I0=[R(.9,.95,1),R(.55,.72,1),R(.3,.35,1)];Object.assign(wi.prototype,{pal(n){this.core=n[0].clone(),this.main=n[1].clone(),this.glow=n[2].clone()},pop(n,t,e,i=10,s=3){this.at(this.shape(3,e,t.clone(),!1,{intensity:s}),n,n+i,(a,o)=>{this.S(a,.5+.7*O(o/.3)),this.P(a,"alpha",Math.pow(1-o,1.4)),this.P(a,"spin",o*.5)})},groundRing(n,t,e,i=26,s={}){this.at(this.shape(0,1,m(t.x,.05+(s.y??0),t.z),!0,{thick:s.thick??.012,glow_w:.08,intensity:s.intensity??2.4,glow:s.glow}),n,n+i,(a,o)=>{this.S(a,.2+e*O(o)),this.P(a,"alpha",Math.pow(1-o,1.5))})},shot(n,t,e,i,s={}){return this.fireBolt(n,t,e,i,s.lift??0,s.side||m(0,0,0),{w:s.w??.05,head:s.head??.4})},zap(n,t,e,i,s,a=.04,o=.35){const r=pe(s),l=[],c=9;for(let d=0;d<=c;d++){const u=n.clone().lerp(t,d/c);d>0&&d<c&&u.add(m(r.range(-o,o)*.4,r.range(-o,o),r.range(-o,o))),l.push(u)}const h=this.addPath(l,e,e+2,e+4,e+i,a);return h.taper=!1,h},buildEmberBolt(n="code"){this.pal(Ar),this.total=80;const t=m(.5,1.1,0),e=m(5,.9,0);this.sparksAt(0,t,18,.3,{emit_r:.7,radial:-3,v0:0,v1:.2,gravity:m(0,0,0),damp:.1,burst:.4,tex:"dot",size:.05}),this.pop(5,t,.55,8);const i=this.shot(t,e,6,14,{w:.06,head:.45});n==="image"?(this.imgFx("impact_burst",m(e.x,.8,0),i,12,{size:1.8,s0:.3,s1:1.1,grow:.3,intensity:2.6,color:this.core,erodeAt:.2}),[[-.25,-.25,0],[.2,.3,2],[0,0,4]].forEach(([s,a,o])=>this.imgFx("flame_single",m(e.x+s,.75,0),i+o,26,{size:1.5,s0:.4,s1:1,grow:.4,intensity:2.2,spin0:a,vel:m(0,.012,0),erodeAt:.3})),this.imgFx("smoke_wisp",m(e.x,1.5,0),i+8,50,{size:2.2,s0:.6,s1:1.1,intensity:.45,color:R(.55,.5,.48),vel:m(0,.01,0),fin:.25,fout:.6,erode:.8,erodeAt:.3}),this.sparksAt(i,m(e.x,.8,0),22,.8,{v0:2,v1:5,gravity:m(0,-7,0),damp:2,size:.07}),this.shakeAt(i,.8)):(this.burstAt(i,m(e.x,.55,0),.7,{shake:.8}),this.smokeAt(i+2,e,6,1,R(.08,.05,.04),.3,{alpha:.45})),this.dark=[[0,1],[i,1.08],[i+16,1]]},buildEmberSplit(){this.pal(Ar),this.total=90;const n=m(.5,1.1,0);this.pop(4,n,.7,10),[-1.4,0,1.4].forEach((t,e)=>{const i=m(4.6-Math.abs(t)*.3,.8,t),s=this.shot(n,i,6+e*2,15,{w:.05,head:.38,lift:.6,side:m(0,0,t*.4)});this.burstAt(s,m(i.x,.5,i.z),.55,{shake:.6})}),this.dark=[[0,1],[24,1.08],[40,1]]},buildBurnPatch(){this.pal(Ar),this.total=150;const n=m(3,0,0),t=this.shot(m(.5,1.1,0),m(3,.1,0),0,18,{lift:1.6,w:.05,head:.4});this.pop(t,m(3,.4,0),.9,12),this.groundRing(t,n,1.7,22),this.at(this.shape(1,1.5,m(3,.04,0),!0,{count:18,skip:4,thick:.006,intensity:1.8}),t,140,(e,i,s)=>{this.P(e,"reveal",O(i/.15)),this.P(e,"spin",s*.01),this.P(e,"alpha",ht(i,.05,.2)*(.8+.2*Math.sin(s*.3)))});for(let e=0;e<4;e++)this.sparksAt(t+4+e*24,m(3,.1,0),26,.7,{emit_r:1.2,dir:m(0,1,0),spread:15,v0:.6,v1:1.6,gravity:m(0,1.2,0),damp:.5,burst:.05,tex:"dot",size:.11});this.burnCracks(91,6,t,t+30,140,.25,.03,n),this.mistAt(t+2,m(3,.4,0),10,1.6,{emit_r:1,v0:.1,v1:.4,gravity:m(0,.4,0),damp:.3,size:.8,alpha:.3,c:R(1,.45,.12),burst:.2}),this.heatHaze(t,140,m(3,.9,0),2.6,.01),this.dark=[[0,1],[t,1.06],[t+20,1]]},buildFrostLance(n="code"){this.pal(Ns),this.total=90;const t=m(.5,1.1,0),e=m(5,1,0);this.sparksAt(0,t,14,.4,{emit_r:.6,radial:-2,v0:0,v1:.2,gravity:m(0,0,0),damp:.1,burst:.4,tex:"star",size:.05});const i=this.shot(t,e,6,9,{w:.08,head:.5});this.pop(i,e,.8,10),n==="image"?(this.imgFx("ice_glass_cracks",e.clone(),i,26,{size:1.8,s0:.25,s1:1,grow:.15,intensity:2.2,color:this.core,erodeAt:.35}),this.imgFx("glass_shards",e.clone(),i+2,32,{size:2.2,s0:.4,s1:1.7,intensity:1.6,spinV:.01,grav:8e-4,vel:m(0,0,0),erodeAt:.4}),this.imgFx("snowflake_single",e.clone().add(m(.2,.3,0)),i+4,46,{size:.45,s0:.5,s1:1,intensity:1.8,spinV:.03,vel:m(.004,.006,0),fin:.15,fout:.5,erode:.6})):this.shards(e,10,1.5,4,.15,i,40,this.core,this.main,2.5),this.mistAt(i,e,8,1.2,{emit_r:.4,v0:.3,v1:.8,gravity:m(0,-.1,0),damp:1,size:.6,alpha:.35,c:R(.7,.85,1),burst:.8}),this.sparksAt(i,e,30,1.2,{v0:.5,v1:2,gravity:m(0,-1.5,0),damp:1.5,tex:"star",size:.06}),this.shakeAt(i,.8),this.dark=[[0,1],[i,1.08],[i+16,1]]},buildChillNova(){this.pal(Ns),this.total=110;const n=8;this.pop(n,m(0,1,0),1,12),this.groundRing(n,m(0,0,0),3.2,30,{thick:.016}),this.groundRing(n+5,m(0,0,0),2.4,30,{thick:.008}),this.at(this.shape(1,1.6,m(0,.04,0),!0,{count:24,skip:5,thick:.005,intensity:1.8}),0,70,(t,e,i)=>{this.P(t,"reveal",O(e/.15)),this.P(t,"spin",-i*.01),this.P(t,"alpha",ht(e,.05,.4))}),this.mistAt(n,m(0,.3,0),22,1.6,{dense:!0,shape:"ring",emit_r:.5,radial:3.5,spread:15,v0:0,v1:.2,damp:1.6,size:.8,alpha:.35,c:R(.75,.88,1),burst:.95}),this.sparksAt(n,m(0,.4,0),50,.9,{shape:"ring",emit_r:.5,radial:5,spread:25,v0:.2,v1:1,gravity:m(0,-1,0),damp:1.5,tex:"star",size:.07}),this.shards(m(0,.2,0),8,2,4,.12,n,36,this.core,this.main,2),this.shakeAt(n,1),this.dark=[[0,1],[n,1.1],[n+20,1]]},buildOathCleave(n="image"){this.pal(Tr),this.total=90,this.cut(n,2.3,.75,170,1,-.4,.55,6,22,this.core,this.main,3.8),n==="code"&&this.slashArc(2,.4,150,1.05,-.2,.55,8,24,this.core,this.glow,2.6),this.sprayAt(12,m(1.5,1,0),16,{dir:m(1,.2,0),spread:40,v0:4,v1:9,life:.4}),this.dustRing(12,m(1.6,.15,0),10,.4,R(.2,.17,.14),{radial:2.5,size:.7,life:.9,alpha:.4}),this.shakeAt(12,1.6),this.hold(12,3),this.dark=[[0,1],[12,1.08],[30,1]]},buildCompare(n,t={}){this.inCompare=!0;const e=this.root,i=m(.84,0,-.54),s=(r,l,c)=>{const h=new Ht;h.position.copy(i).multiplyScalar(r),h.userData.cmpOffset=h.position.clone(),e.add(h),this.root=h,n.call(this,l?"code":"image"),this.root=e;const d=document.createElement("canvas");d.width=256,d.height=96;const u=d.getContext("2d");u.font='800 54px "Noto Sans Thai", Inter, system-ui, sans-serif',u.textAlign="center",u.textBaseline="middle",u.fillStyle=l?"#d8d8e4":"#ffd27a",u.fillText(c,128,50);const f=new Ei(d),_=new bn({map:f,transparent:!0,depthWrite:!1,toneMapped:!1}),v=new st(new zt(2.2,.82),_);v.rotation.x=-Math.PI/2,v.position.copy(i).multiplyScalar(r).add(m(.6,.03,2.4)),e.add(v)},[a,o]=t.at||[-3.3,2.6];s(a,!0,"โค้ด"),s(o,!1,"รูปภาพ"),this.lightPos=m(0,2.2,1)},buildShieldBash(n="code"){this.pal(Tr),this.total=80;const t=m(.9,1,0);if(this.pop(6,t,.9,10,3.4),n==="image")this.imgFx("impact_burst",t.clone().add(m(.3,0,0)),6,14,{size:2.2,s0:.35,s1:1.1,grow:.3,intensity:2.4,color:this.core,erodeAt:.2,spin0:.3}),this.imgFx("shock_ring",t.clone().add(m(.5,0,0)),6,22,{size:3.4,s0:.2,s1:1.6,intensity:2.2,vel:m(.05,0,0)}),this.imgFx("shock_ring",t.clone().add(m(.8,0,0)),9,22,{size:3,s0:.2,s1:1.4,intensity:1.3,color:this.glow,vel:m(.06,0,0),spin0:1.2}),this.imgFx("debris_chunks",m(1.6,.6,0),7,30,{size:2.2,s0:.3,s1:1.4,intensity:.9,color:R(.75,.68,.6),vel:m(.02,.01,0),grav:.0012,erode:.7,erodeAt:.5});else for(let e=0;e<2;e++)this.at(this.shape(0,1,t.clone().add(m(e*.3,0,0)),!1,{thick:.02-e*.008,glow_w:.1,intensity:2.6,noDepth:!0}),6+e*3,28+e*3,(i,s)=>{this.S(i,.2+1.5*O(s)),i.node.position.x=t.x+e*.3+1.4*O(s),this.P(i,"alpha",Math.pow(1-s,1.5))});this.sprayAt(6,t,18,{dir:m(1,.15,0),spread:35,v0:5,v1:10,life:.35}),this.dustRing(7,m(1.6,.1,0),10,.4,R(.2,.17,.14),{radial:3,size:.7,life:.8,alpha:.4}),this.distortRing(6,m(1.4,0,0),2,18,.012),this.shakeAt(6,2),this.hold(7,4),this.dark=[[0,1],[6,1.1],[24,1]]},buildVowBrand(n="code"){this.pal(Tr),this.total=120;const t=m(3,0,0),e=34;this.at(this.shape(1,1.1,m(3,.04,0),!0,{count:12,skip:3,thick:.007,intensity:2.4}),0,e+30,(a,o,r)=>{this.P(a,"reveal",O(o/.35)),this.P(a,"spin",r*.02),this.P(a,"alpha",ht(o,.05,.3)*(1+1.5*ue(r,e,6)))}),this.groundRing(0,t,1.2,e,{thick:.006,intensity:1.6}),n==="image"&&(this.imgFx("light_rays",m(3,1.55,0),e-3,30,{size:3,s0:.85,s1:1,intensity:1.5,fin:.12,fout:.55,erode:.6,erodeAt:.5,distort:.01}),this.imgFx("light_star",m(3,.5,0),e,18,{size:1.8,s0:.3,s1:1,grow:.3,intensity:2.6,color:this.core,erode:.4}));const i=this.beamMat(!1);i.uniforms.intensity.value=1.3*fe;const s=this.cyl(.14,.26,3.2,i);s.position.x=3,n!=="image"&&this.root.add(s),this.at({node:s,mat:i},e-2,e+22,(a,o,r)=>{const l=.3+.9*O(o/.15)-.8*o;this.S(a,l,1,l),this.P(a,"t",r/Se),this.P(a,"intensity",1.3),this.P(a,"alpha",ht(o,.05,.5)*.8)}),this.pop(e,m(3,.6,0),1,14),this.sparksAt(e,m(3,.2,0),40,1,{emit_r:.4,dir:m(0,1,0),spread:20,v0:2,v1:5,gravity:m(0,-1,0),damp:1,tex:"star",size:.07}),this.groundRing(e,t,2,24),this.shakeAt(e,1.2),this.dark=[[0,1],[e,1.1],[e+20,1]]},buildTwinFlurry(n="image"){this.pal(Cr),this.total=80,[[4,.3,.5],[10,3.3,-.6],[16,.9,.05]].forEach(([e,i,s],a)=>{this.cut(n,1.8+a*.15,.5,150,1,i,s*1.4+.25,e,e+12,this.core,a%2?this.glow:this.main,3.6),this.sprayAt(e+3,m(1.3,1,0),8,{dir:m(1,.2,0),spread:50,v0:3,v1:7,life:.3}),this.shakeAt(e+3,.6)}),this.sparksAt(20,m(1.3,1,0),18,.8,{v0:1,v1:4,gravity:m(0,-2,0),damp:1.5,spin:360,tex:"petal",size:.12}),this.dark=[[0,1],[10,1.05],[30,1]]},buildBackstepKnives(){this.pal(Cr),this.total=90;const n=this.addPath([m(0,.05,0),m(-1.6,.05,0)],0,6,8,30,.05,!0);n.taper=!1;for(let t=0;t<4;t++)this.at(this.shape(2,.6,m(-t*.45,1,0),!1,{intensity:1.4,glow:this.main}),t*1.5,20+t*2,(e,i)=>{this.S(e,.6,1.7,1),this.P(e,"alpha",Math.pow(1-i,1.5)*.7)});this.dustRing(0,m(0,.1,0),8,.3,R(.18,.15,.14),{radial:2,size:.6,life:.7,alpha:.35}),[-.7,0,.7].forEach((t,e)=>{const i=m(-1.4,1.05,0),s=m(4.2,1,t*1.6),a=this.shot(i,s,10+e*3,9,{w:.03,head:.22});this.burstAt(a,m(s.x,.6,s.z),.4,{shake:.5})}),this.dark=[[0,1],[20,1.05],[40,1]]},buildBleedMark(n="code"){this.pal(Cr),this.total=100;const t=m(2.2,1.1,0);this.cutLine(t.clone().add(m(-.5,.5,.2)),t.clone().add(m(.5,-.5,-.2)),4,22,.05),this.cutLine(t.clone().add(m(-.5,-.45,-.2)),t.clone().add(m(.5,.45,.2)),7,22,.05),this.pop(6,t,.5,8);const e=R(.55,.02,.06);if(n==="image"){this.imgFx("blood_droplets",t.clone(),7,26,{size:2.4,s0:.3,s1:1.3,grow:.5,intensity:1.8,color:R(1,.12,.16),grav:.0016,vel:m(0,.01,0),erodeAt:.4});const i=this.decal("blood_splatter",2,m(2.3,.02,0),{dark:!0,color:R(.22,0,.02)});this.at(i,14,96,(s,a)=>{this.S(s,.3+.7*O(a/.15)),this.P(s,"alpha",.85*ht(a,.05,.35))}),this.at(this.decal("blood_splatter",2,m(2.3,.025,0),{intensity:.5,color:R(.8,.05,.1)}),14,96,(s,a)=>{this.S(s,.3+.7*O(a/.15)),this.P(s,"alpha",ht(a,.05,.35)*.6)})}else this.sparksAt(7,t,36,.9,{dir:m(.3,1,0),spread:70,v0:1.5,v1:4,gravity:m(0,-10,0),damp:.5,tex:"dot",size:.06,c0:R(1.4,.2,.25),c1:e,c2:e}),this.at(this.shape(2,.9,m(2.4,.02,0),!0,{intensity:.8,glow:e,core:R(.6,.05,.08)}),18,96,(i,s)=>{this.S(i,.4+.6*O(s/.2)),this.P(i,"alpha",ht(s,.1,.4))});this.shakeAt(6,.7),this.dark=[[0,1],[100,1]]},buildNoteShot(n="image"){this.pal(Rh),this.total=90;const t=m(.5,1.1,0),e=m(5,1,0),i=4,s=18,a=this.shot(t,e,i,s,{w:.035,head:.35});if(n==="image")for(let o=0;o<4;o++){const r=this.layer("note_"+o,.8,t.clone(),{intensity:2.2,color:o%2?this.main:this.core,distort:.01});this.at(r,i+o*3,i+s+o*3,(l,c,h)=>{r.node.position.copy(t).lerp(e,Math.min(1,c*1.05)),r.node.position.y+=.14*Math.sin(c*9+o),this.S(r,.7+.4*Math.sin(c*Math.PI)),this.P(r,"spin",.25*Math.sin(h*.25+o)),this.P(r,"alpha",.95*At(0,.1,c)*(1-At(.7,1,c)))})}else for(let o=0;o<4;o++)this.at(this.shape(0,.35,t.clone(),!1,{thick:.02,glow_w:.1,intensity:2.2}),i+o*3,i+s+o*3,(r,l)=>{r.node.position.copy(t).lerp(e,Math.min(1,l*1.05)),r.node.position.y+=.12*Math.sin(l*9+o),this.S(r,.6+.5*Math.sin(l*Math.PI)),this.P(r,"alpha",.9*(1-l))});this.pop(a,e,.7,10);for(let o=0;o<3;o++)this.at(this.shape(0,1,e.clone(),!1,{thick:.012,glow_w:.08,intensity:2.2,glow:o===1?this.main:this.glow,noDepth:!0}),a+o*4,a+24+o*4,(r,l)=>{this.S(r,.2+1.3*O(l)),this.P(r,"alpha",Math.pow(1-l,1.5))});this.sparksAt(a,e,14,1.1,{v0:.5,v1:1.6,gravity:m(0,.4,0),damp:1,tex:"star",size:.08,palette:[this.main,this.glow]}),n==="image"&&[0,2,4].forEach((o,r)=>this.imgFx("note_"+o,e.clone().add(m(-.3+r*.3,.2,0)),a+r*3,50,{size:.7,s0:.6,s1:1,intensity:1.8,color:r===1?this.core:this.main,vel:m(.002*(r-1),.014,0),spin0:.3*(r-1),fin:.15,fout:.5,erode:.7,erodeAt:.5})),this.shakeAt(a,.5),this.dark=[[0,1],[90,1]]},buildChordRing(){this.pal(Rh),this.total=110,this.at(this.sigil(1,3.2,m(0,.04,0),{intensity:1.8}),0,80,(n,t,e)=>{this.P(n,"reveal",O(t/.15)),this.P(n,"spin",e*.015),this.P(n,"alpha",ht(t,.05,.3)*(1+.8*(ue(e,8,4)+ue(e,22,4)+ue(e,36,4))))}),[8,22,36].forEach((n,t)=>{this.groundRing(n,m(0,0,0),2.2+t*.5,30,{thick:.012,glow:t===2?this.glow:this.main}),this.sparksAt(n,m(0,.3,0),14,1.2,{shape:"ring",emit_r:.6,radial:2,spread:20,v0:.5,v1:1.2,gravity:m(0,.6,0),damp:.6,tex:"star",size:.07}),this.shakeAt(n,.4)}),this.dark=[[0,1],[110,1]]},buildStaticChain(n="code"){this.pal(I0),this.total=90;const t=[m(.6,1.1,0),m(2.6,1,-.8),m(3.8,1,.9),m(5.2,1,-.3),m(6.2,1,1.1)];for(let e=0;e<t.length-1;e++){const i=4+e*4;n==="image"?(this.boltTex(t[e],t[e+1],i,14,{w:.8,intensity:4}),this.boltTex(t[e],t[e+1],i+1,10,{w:.5,intensity:2.2,color:this.glow}),this.imgFx("lightning_small",t[e+1].clone(),i+2,16,{size:1.1,s0:.5,s1:1,intensity:2.2,flicker:!0,spin0:e,erodeAt:.3})):(this.zap(t[e],t[e+1],i,12,77+e*13,.045),this.zap(t[e],t[e+1],i+1,9,191+e*7,.02,.5)),this.pop(i+2,t[e+1],.6,10),this.sparksAt(i+2,t[e+1],14,.4,{v0:2,v1:5,gravity:m(0,-4,0),damp:2,tex:"dot",size:.05})}this.shakeAt(6,.6),this.dark=[[0,1],[8,1.08],[30,1]]},buildParryFlash(n="code"){this.core=R(1,.98,.9),this.main=R(1,.86,.5),this.glow=R(.95,.65,.2),this.total=80;const t=m(.7,1.2,0);this.pop(2,t,1.3,14,4),n==="image"?(this.imgFx("light_star",t.clone(),2,22,{size:2.6,s0:.3,s1:1,grow:.25,intensity:3.2,color:this.core,spin0:.12,spinV:.004,noDepth:!0,erode:.5,erodeAt:.5}),this.imgFx("impact_burst",t.clone(),2,14,{size:1.6,s0:.3,s1:1.2,grow:.3,intensity:2.2,color:this.main,noDepth:!0,erodeAt:.2}),this.imgFx("shock_ring",t.clone(),3,22,{size:3.6,s0:.2,s1:1.4,intensity:1.8,color:this.glow,noDepth:!0})):(this.at(this.shape(0,1,t.clone(),!1,{thick:.016,glow_w:.1,intensity:3,noDepth:!0}),2,24,(e,i)=>{this.S(e,.2+1.6*O(i)),this.P(e,"alpha",Math.pow(1-i,1.5))}),this.cutLine(t.clone().add(m(0,.9,-.3)),t.clone().add(m(0,-.9,.3)),2,14,.04)),this.sprayAt(2,t,30,{spread:90,dir:m(1,.3,0),v0:5,v1:12,life:.4}),this.hold(3,7),this.shakeAt(3,2.2),this.distortRing(3,m(.7,0,0),2.4,20,.015),this.dark=[[0,1],[2,1.15],[20,1]]},buildPerfectDodge(n="code"){this.core=R(.88,1,1),this.main=R(.45,.9,1),this.glow=R(.2,.55,1),this.total=80;for(let t=0;t<6;t++)this.at(this.shape(2,.65,m(-t*.35,1,t*.12),!1,{intensity:1.3,glow:this.main}),t*1.5,26+t,(e,i)=>{this.S(e,.55,1.75,1),this.P(e,"alpha",Math.pow(1-i,1.6)*(.75-t*.08))});n==="image"?[[m(.2,1.25,.1),0,1],[m(-.4,.8,-.1),2,.6],[m(-.9,1.5,.2),4,.45]].forEach(([t,e,i])=>this.imgFx("wind_gust",t,e,24,{size:2.6,s0:.7,s1:1.1,intensity:1.6,alpha:i,vel:m(-.05,0,0),spin0:3.1416,fin:.1,fout:.6,erodeAt:.25})):this.at(this.shape(6,3,m(0,1,0),!1,{radius:.85,count:60,thick:.0016,glow_w:.012,intensity:1.4}),0,18,(t,e)=>{this.P(t,"radius",.45+.35*O(e)),this.P(t,"alpha",Math.pow(1-e,1.3)*.8)}),this.groundRing(2,m(0,0,0),1.6,22,{thick:.01}),this.sparksAt(2,m(0,1,0),20,.7,{emit_r:.5,v0:.3,v1:1.2,gravity:m(0,.3,0),damp:1,tex:"star",size:.06}),this.dark=[[0,1],[80,1]]}});const Go={};function Ho(n){if(Go[n])return Go[n];const t=128,e=document.createElement("canvas");e.width=e.height=t;const i=e.getContext("2d"),s=i.createImageData(t,t),a={steel:{dark:[18,20,26],mid:[112,118,130],hi:[235,240,248],rim:[150,170,205],warm:[255,190,110]},gold:{dark:[40,22,6],mid:[170,110,35],hi:[255,236,170],rim:[255,170,70],warm:[255,210,120]},leather:{dark:[14,8,6],mid:[60,36,26],hi:[130,90,70],rim:[90,50,40],warm:[150,90,60]}}[n],o=(l,c,h)=>l.map((d,u)=>d+(c[u]-d)*h);for(let l=0;l<t;l++)for(let c=0;c<t;c++){const h=(c+.5)/t*2-1,d=1-(l+.5)/t*2,u=h*h+d*d,f=(l*t+c)*4;if(u>1){s.data[f+3]=255;continue}const _=Math.sqrt(1-u),v=Math.max(0,d*.8+_*.25);let g=o(a.dark,a.mid,Math.min(1,v*1.1));const p=Math.exp(-Math.pow((d+.05)/.06,2))*.5;g=o(g,a.hi,p);const x=Math.pow(Math.max(0,-h*.45+d*.55+_*.7),40);g=o(g,a.hi,Math.min(1,x*1.4));const w=Math.pow(Math.max(0,h*.7-d*.5+_*.5),18);g=o(g,a.warm,Math.min(1,w*.8));const y=Math.pow(1-_,3);g=o(g,a.rim,y*.7),s.data[f]=g[0],s.data[f+1]=g[1],s.data[f+2]=g[2],s.data[f+3]=255}i.putImageData(s,0,0);const r=new Ei(e);return r.colorSpace=li,Go[n]=r,r}let fa=null;function zv(){return fa||(fa=new Xr(1,1,5,1),fa.translate(0,.5,0),fa.userData.shared=!0),fa}Object.assign(wi.prototype,{vignette(n,t,e,i=null){this.vig={kind:n,col:t.clone(),keys:e,tex:i}},sigil(n,t,e,i={}){const s=Di(bv,{core_col:I((i.core||this.core).clone()),glow_col:I((i.glow||this.main).clone()),intensity:I((i.intensity??2)*fe),alpha:I(1),reveal:I(1),spin:I(0),t:I(0),kind:I(n),hand:I(i.hand??.6)},"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }");s.extensions={derivatives:!0};const a=new st(new zt(t,t),s);return a.rotation.x=-Math.PI/2,a.position.copy(e),a.frustumCulled=!1,(i.parent||this.root).add(a),{node:a,mat:s}},groundTex(n,t,e,i={}){const s=new be({uniforms:{map:I(ji(n)),noise_tex:I(Gs()),col:I((i.color||this.main).clone()),intensity:I((i.intensity??1.5)*fe),alpha:I(1),reveal:I(1.2),tile:I(i.tile??1),spin:I(i.spin??0),erode:I(0)},vertexShader:tc,fragmentShader:xv,transparent:!0,depthWrite:!1,blending:Ie,toneMapped:!1}),a=new st(new zt(t,t),s);return a.rotation.x=-Math.PI/2,a.position.copy(e),a.frustumCulled=!1,this.root.add(a),{node:a,mat:s}},imgFx(n,t,e,i,s={}){const a=this.layer(n,s.size??1,t,{color:s.color,intensity:s.intensity??2,flat:s.flat,noDepth:s.noDepth,gamma:s.gamma,distort:s.distort??.02,spin:s.spin0??0,parent:s.parent}),o=s.s0??.3,r=s.s1??1,l=s.fin??.08,c=s.fout??.45,h=t.clone();return this.at(a,e,e+i,(d,u,f)=>{const _=Math.min(1,u/(s.grow??1));if(this.S(a,o+(r-o)*O(_)),s.spinV&&this.P(a,"spin",(s.spin0??0)+s.spinV*(f-e)),s.vel){const g=f-e;a.node.position.copy(h).addScaledVector(s.vel,g),s.grav&&(a.node.position.y-=.5*s.grav*g*g)}const v=s.flicker?.65+.35*Math.sin(f*2.9+h.x*7):1;this.P(a,"alpha",At(0,l,u)*(1-At(1-c,1,u))*(s.alpha??1)*v),this.P(a,"erode",(s.erode??.9)*At(s.erodeAt??.45,1,u))}),a},boltTex(n,t,e,i,s={}){const a=n.clone().lerp(t,.5),o=this.layer(s.key||"lightning_branch",1,a,{flat:!0,color:s.color,intensity:s.intensity??3,distort:.01,spin:Math.PI/2,noDepth:!0}),r=t.clone().sub(n),l=r.length();r.normalize();const c=this.camera?this.camera.position.clone().sub(a).normalize():m(.5,.8,1).normalize(),h=new F().crossVectors(c,r).normalize(),d=new F().crossVectors(r,h);o.node.quaternion.setFromRotationMatrix(new Me().makeBasis(r,h,d));const u=s.w??.5;return this.at(o,e,e+i,(f,_,v)=>{const g=Math.floor(v/3)%2?-1:1;o.node.scale.set(l*1.05,l*u*g,1);const p=.7+.3*Math.sin(v*4.1+l);this.P(o,"alpha",At(0,.06,_)*(1-At(.4,1,_))*p),this.P(o,"erode",.8*At(.5,1,_))}),o},layer(n,t,e,i={}){const s=new be({uniforms:{map:I(ji(n)),noise:I(ji("energy_noise")),color:I((i.color||this.main).clone()),intensity:I((i.intensity??2)*fe),alpha:I(1),spin:I(i.spin??0),gamma:I(i.gamma??1),erode:I(0),distort:I(i.distort??.04),pan:I(new tt),nscale:I(i.nscale??1.2),wipe:I(1),stretch:I(i.stretch??1),arcA:I(new Wt((Gi[n]||Gi.slash_crescent).cx,(Gi[n]||Gi.slash_crescent).cy,(Gi[n]||Gi.slash_crescent).am,(Gi[n]||Gi.slash_crescent).lo)),arcHi:I((Gi[n]||Gi.slash_crescent).hi)},vertexShader:i.flat?"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }":tn.replace("uniform bool billboard;","const bool billboard = true;"),fragmentShader:Sv,transparent:!0,depthWrite:!1,depthTest:!i.noDepth,blending:Ie,side:Be,toneMapped:!1}),a=new st(new zt(t*(i.stretch??1),t),s);return i.flat&&(a.rotation.x=-Math.PI/2),a.position.copy(e),a.frustumCulled=!1,(i.parent||this.root).add(a),{node:a,mat:s}},slashFX(n,t,e,i,s={}){if(s.arc)return this.slashFXArc(s.arc,i,s);const a=s.len??18,o=s.color||this.main,r=s.core||this.core,l=s.glow||this.glow;this.at(this.layer("slash_crescent",t*1.35,n,{spin:e,gamma:.55,color:l,intensity:1.1,distort:.06,noDepth:!0}),i,i+a*.7,(c,h)=>{this.S(c,.85+.25*O(h)),this.P(c,"alpha",Math.pow(1-h,1.3))}),this.at(this.layer("slash_crescent",t,n,{spin:e,gamma:1,color:o,intensity:2.6,distort:.07,nscale:1.6,noDepth:!0}),i,i+a*1.4,(c,h,d)=>{this.S(c,.9+.2*O(h)),this.P(c,"wipe",Math.min(1,O(h/.18))),this.P(c,"erode",At(.25,1,h)*.95),c.mat.uniforms.pan.value.set(d*.02,d*-.013),this.P(c,"alpha",1)}),this.at(this.layer("slash_crescent",t*.96,n,{spin:e,gamma:3.2,color:r,intensity:4,distort:.015,noDepth:!0}),i,i+a*.55,(c,h)=>{this.S(c,.92+.15*O(h)),this.P(c,"wipe",Math.min(1,O(h/.3))),this.P(c,"alpha",Math.pow(1-h,1.8))}),s.streak!==!1&&this.at(this.layer("slash_streaks",t*.55,n,{spin:e+(s.streakAng??.35),stretch:2.2,gamma:1.2,color:r,intensity:2,distort:.03,noDepth:!0}),i+1,i+a*.5,(c,h,d)=>{this.S(c,.7+.6*O(h),1-.5*h,1),c.mat.uniforms.pan.value.set(d*.05,0),this.P(c,"erode",h*.8),this.P(c,"alpha",Math.pow(1-h,1.4))}),this.at(this.layer("ember_sparks",t*.9,n,{spin:e*.5,gamma:.8,color:o,intensity:2.2,distort:.02,noDepth:!0}),i+2,i+a*1.8,(c,h)=>{this.S(c,.7+.5*O(h)),this.P(c,"erode",h*.9),this.P(c,"alpha",ht(h,.1,.6))})},slashFXArc(n,t,e={}){const i=e.len??18,s=new Ht;s.position.y=n.y,s.rotation.set(n.tilt,n.yaw0,0,"YXZ"),this.root.add(s);const a=n.arcDeg*Math.PI/180,o=n.r-n.w*.5,r=e.color||this.main,l=e.core||this.core,c=e.glow||this.glow,h=(u,f,_)=>{const v=Gi[u],g=f/v.r,p=new Ht;p.rotation.y=-(a*.5-(v.am+(v.lo+v.hi)*.5)),s.add(p);const x=new Ht;x.scale.z=-1,p.add(x);const w=this.layer(u,g,m(-v.cx*g,0,-v.cy*g),{..._,flat:!0,parent:x,noDepth:!0});return w.turn=p,w.baseTurn=p.rotation.y,w};this.at(h("slash_wisp_trail",o*1.06,{gamma:.9,color:c,intensity:1.2,distort:.06,nscale:1.3}),t,t+i*1.7,(u,f,_)=>{this.P(u,"wipe",Math.min(1,O(f/.3))),this.P(u,"erode",At(.2,1,f)*.9),u.mat.uniforms.pan.value.set(_*.012,_*.008),this.P(u,"alpha",.9)}),this.at(h("slash_crescent",o*1.04,{gamma:.55,color:c,intensity:1,distort:.05}),t,t+i*.7,(u,f)=>{this.P(u,"wipe",Math.min(1,O(f/.25)*1.05)),this.P(u,"alpha",Math.pow(1-f,1.3))}),this.at(h("slash_crescent",o,{gamma:1,color:r,intensity:2.4,distort:.06,nscale:1.6}),t,t+i*1.4,(u,f,_)=>{this.P(u,"wipe",Math.min(1,O(f/.18))),this.P(u,"erode",At(.25,1,f)*.95),u.mat.uniforms.pan.value.set(_*.02,_*-.013)}),this.at(h("slash_spark_arc",o*1.02,{gamma:.8,color:l,intensity:2.6,distort:.03,nscale:2}),t+2,t+i*1.3,(u,f,_)=>{this.P(u,"wipe",Math.min(1,O(f/.22))),this.P(u,"erode",At(.3,1,f)*.95),u.mat.uniforms.pan.value.set(_*.03,0),u.node.scale.setScalar(1+.12*O(f))}),this.at(h("slash_thin_arc",n.r*.98,{gamma:1.4,color:l,intensity:4.5,distort:.004}),t,t+i*.6,(u,f)=>{const _=O(Math.min(1,f/.55));u.turn.rotation.y=u.baseTurn-(_-.5)*a*.85,this.P(u,"alpha",(1-At(.55,1,f))*Math.min(1,f*6))}),this.at(h("slash_crescent",o*.99,{gamma:3.2,color:l,intensity:3.2,distort:.012}),t,t+i*.5,(u,f)=>{this.P(u,"wipe",Math.min(1,O(f/.3))),this.P(u,"alpha",Math.pow(1-f,1.8))});const d=this.layer("ember_sparks",o*1.4,m(o*Math.cos(a*.5),0,o*Math.sin(a*.5)),{flat:!0,parent:s,gamma:.8,color:r,intensity:2,distort:.02,noDepth:!0});this.at(d,t+2,t+i*1.8,(u,f)=>{this.S(u,.8+.4*O(f)),this.P(u,"erode",f*.9),this.P(u,"alpha",ht(f,.1,.6))})},frostScreen(n,t,e={}){const i=this.camera;if(!i)return;const s=pe(e.seed??4321),a=e.color||R(.62,.82,1),o=1,r=new Ht;this.root.add(r);const l=ji("energy_noise"),c=(y,P,A,b)=>new be({uniforms:{map:I(ji(y)),noise:I(l),color:I(a.clone()),intensity:I(b*fe),alpha:I(1),root:I(new tt(P[0],P[1])),span:I(A),grow:I(0),erode:I(0),twinkle:I(0),time:I(0),phase:I(s.f()*6.283),wind:I(e.wind??1),bendDir:I(P[1]<.1&&P[0]<.1?new tt(.707,-.707):new tt(1,0))},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Ph,transparent:!0,depthWrite:!1,depthTest:!1,blending:si,side:Be,toneMapped:!1}),h=new be({uniforms:{alpha:I(0),color:I(R(.01,.025,.05))},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:yv,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1}),d=new st(new zt(1,1),h);d.renderOrder=9990,d.frustumCulled=!1,r.add(d);const u=[],f=(y,P,A,b,E)=>{const S=E==="frost_corner",U=c(E,S?[.02,.02]:[.5,0],S?1.25:.98,b===0?1.1:.75);U.uniforms.alpha.value=b===0?.92:.6;const k=new st(new zt(1,1),U);k.renderOrder=9992+(b===0?2:0),k.frustumCulled=!1,r.add(k);const N=[0,Math.PI,-Math.PI/2,Math.PI/2][y],Y=S?0:s.range(-.45,.45),W=s.f()<.5?-1:1,J=1-Math.abs(P),X=n+(b===0?0:16)+J*30+s.range(0,6),nt=s.range(26,44)*(b===0?.85:1.15);u.push({mesh:k,m:U,edge:y,s:P,size:A,rot:N+Y,mirror:W,corner:S,start:X,dur:nt,ring:b})};[[0,-1],[0,1],[1,-1],[1,1]].forEach(([y,P],A)=>{f(y,P,s.range(.32,.38),0,"frost_corner");const b=u[u.length-1];b.cornerFlip=[P>0?-1:1,y===1?-1:1],b.rot=0,b.mirror=1});const _=["frost_sprig_a","frost_sprig_b","frost_sprig_c"];for(const[y,P,A,b]of[[0,.17,.08,.14],[1,.34,.13,.22]])for(let E=0;E<4;E++){const S=Math.round(2/P);for(let M=0;M<=S;M++){const L=-1+(M+(y?.5:0))/S*2+s.range(-P*.15,P*.15);if(Math.abs(L)>(E>=2?.62:.72))continue;const U=y===0&&s.f()<.35?"frost_sprig_c":_[Math.floor(s.f()*2.999)];f(E,L,s.range(A,b)*(E>=2?.9:1),y,U)}}const v=[];for(let y=0;y<9;y++){const P=new be({uniforms:{map:I(ji("ice_crystal_star")),noise:I(l),color:I(R(.85,.95,1)),intensity:I(1.8*fe),alpha:I(1),root:I(new tt(.5,.5)),span:I(.75),grow:I(0),erode:I(0),twinkle:I(0),time:I(0),phase:I(0),wind:I(0),bendDir:I(new tt(1,0))},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Ph,transparent:!0,depthWrite:!1,depthTest:!1,blending:si,side:Be,toneMapped:!1}),A=new st(new zt(1,1),P);A.renderOrder=9998,A.frustumCulled=!1,r.add(A);const b=Math.floor(s.f()*3.999);v.push({mesh:A,m:P,e:b,s:s.range(-.9,.9),depth:s.range(.04,.16),size:s.range(.025,.05),start:n+s.range(24,60),spin:s.range(-.02,.02)})}const g=new F,p=new F,x=t+u.length*.6+34,w=(y,P,A,b)=>[[P*A,-b],[P*A,b],[-A,P*b],[A,P*b]][y];this.at({node:r},n,x,(y,P,A)=>{i.getWorldDirection(g),r.position.copy(i.position).addScaledVector(g,o),r.quaternion.copy(i.quaternion);const b=o*Math.tan((i.fov||50)*Math.PI/360),E=b*(i.aspect||1.6);d.scale.set(E*2,b*2,1),h.uniforms.alpha.value=.45*At(n,n+30,A)*(1-At(t,t+u.length*.6+30,A));const S=[...u].sort((M,L)=>L.start-M.start);for(const M of u){const L=M.size*b*2,U=A-M.start,k=ee(U/M.dur,0,1),N=t+S.indexOf(M)*.6,Y=ee((A-N)/26,0,1);M.m.uniforms.grow.value=k*k*(3-2*k)*1.05,M.m.uniforms.erode.value=Y,M.m.uniforms.time.value=A/Se,M.m.uniforms.twinkle.value=k>=1?.6:0,M.mesh.visible=U>0&&Y<1;const W=L*(.55+.45*O(k))*(1+.04*Math.sin(Math.min(1,k*1.2)*Math.PI)),[J,X]=w(M.edge,M.s,E,b);if(M.corner){const[nt,ut]=M.cornerFlip;M.mesh.scale.set(W*nt,W*ut,1),M.mesh.rotation.z=0;const Lt=(nt>0?-E:E)+nt*W*.48,Yt=(ut>0?-b:b)+ut*W*.48;M.mesh.position.set(Lt,Yt,0)}else M.mesh.scale.set(W*M.mirror,W,1),M.mesh.rotation.z=M.rot,p.set(0,W*.5-W*.04,0).applyAxisAngle(m(0,0,1),M.rot),M.mesh.position.set(J+p.x,X+p.y,0)}for(const M of v){const L=A-M.start,U=ee(L/14,0,1),k=At(t,t+28,A);M.mesh.visible=L>0&&k<1;const[N,Y]=w(M.e,M.s,E,b),W=[[0,1],[0,-1],[1,0],[-1,0]][M.e];M.mesh.position.set(N+W[0]*M.depth*b,Y+W[1]*M.depth*b,.001);const J=M.size*b*2*(.2+.8*O(U))*(1+.15*Math.sin(A*.3+M.s*9));M.mesh.scale.set(J,J,1),M.mesh.rotation.z=A*M.spin,M.m.uniforms.grow.value=1.2,M.m.uniforms.erode.value=k,M.m.uniforms.alpha.value=O(U)*(1-k),M.m.uniforms.intensity.value=(1.4+1.2*Math.max(0,Math.sin(A*.25+M.s*13)))*fe}})},cut(n,t,e,i,s,a,o,r,l,c,h,d){n==="code"?this.slashArc(t,e,i,s,a,o,r,l,c,h,d):this.slashFX(null,0,0,r,{arc:{r:t,w:e,arcDeg:i,y:s,yaw0:a,tilt:o},len:(l-r)*1.1,core:c,glow:this.glow,color:h})},decal(n,t,e,i={}){const s=new be({uniforms:{map:I(ji(n)),color:I((i.color||this.main).clone()),intensity:I((i.intensity??2)*fe),alpha:I(1),spin:I(i.spin??0),reveal:I(1),dark:I(i.dark?1:0),gamma:I(i.gamma??1)},vertexShader:i.flat===!1?tn.replace("uniform bool billboard;","const bool billboard = true;"):"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:uv,transparent:!0,depthWrite:!1,depthTest:!i.noDepth,blending:i.dark?si:Ie,side:Be,toneMapped:!1}),a=new st(new zt(t,t),s);return i.flat!==!1&&(a.rotation.x=-Math.PI/2),a.position.copy(e),a.frustumCulled=!1,i.dark&&(a.renderOrder=-2),(i.parent||this.root).add(a),{node:a,mat:s}},spikes(n,t,e={}){const i=this.beamMat(!0);i.uniforms.core_col.value.copy(e.core||this.core),i.uniforms.glow_col.value.copy(e.glow||this.main),i.uniforms.intensity.value=(e.intensity??1.8)*.7*fe;const s=new Gn({color:e.solid||"#9fc4dd",metalness:.1,roughness:.15,emissive:(e.glow||this.main).clone(),emissiveIntensity:.25,flatShading:!0,transparent:!0,opacity:.88}),a=new Ht;this.root.add(a);const o=zv();for(const h of n){const d=new st(o,s);d.frustumCulled=!1,d.position.copy(h.p),d.rotation.copy(h.tilt),d.scale.set(.001,.001,.001);const u=new st(o,i);u.frustumCulled=!1,u.scale.set(1.12,1.03,1.12),d.add(u),a.add(d),h.mesh=d}const r=Math.min(...n.map(h=>h.t)),l=t+24;this.at({node:a,mat:i},r,l,(h,d,u)=>{const f=1-At(t+2,t+22,u);s.opacity=.88*f,i.uniforms.alpha.value=f;for(const _ of n){const v=u-_.t;if(v<0){_.mesh.visible=!1;continue}_.mesh.visible=!0;const g=v<5?O(v/5)*1.18:1.18-.18*At(5,11,v),p=1-At(t-1,t+18,u+_.h*1.5);_.mesh.scale.set(_.r*(.6+.4*g)*p,_.h*g*p,_.r*(.6+.4*g)*p)}});const c=[...n].sort((h,d)=>d.h-h.h).slice(0,e.breakN??6);for(const h of c){const d=h.p.clone().add(m(0,h.h*.6,0));this.shards(d,5,1.5,3.5,.1+h.h*.04,t+2,34,this.core,this.main,2.5)}},blade(n=1.5,t={}){const e=new Ht,i=new Do({matcap:Ho("steel"),transparent:!0,flatShading:!0}),s=new Do({matcap:Ho("gold"),transparent:!0,flatShading:!0}),a=new Do({matcap:Ho("leather"),transparent:!0}),o=(t.glow||this.main).clone(),r=new bn({color:o.clone(),transparent:!0,blending:Ie,depthWrite:!1,toneMapped:!1,side:Be}),l=.085*Math.sqrt(n/1.4),c=l*.24,h=16,d=[],u=[],f=k=>{const N=k/n,Y=l*(1-.22*N);return N<.8?Y:Y*Math.pow(1-(N-.8)/.2,.75)};for(let k=0;k<=h;k++){const N=k/h*n,Y=Math.max(5e-4,f(N)),W=c*(Y/l),J=[[Y,0],[Y*.42,W],[-Y*.42,W],[-Y,0],[-Y*.42,-W],[Y*.42,-W]];for(const[X,nt]of J)d.push(X,-N,nt)}for(let k=0;k<h;k++)for(let N=0;N<6;N++){const Y=(N+1)%6,W=k*6+N,J=k*6+Y,X=(k+1)*6+N,nt=(k+1)*6+Y;u.push(W,X,J,J,X,nt)}for(let k=1;k<5;k++)u.push(0,k+1,k);const _=new Le;_.setAttribute("position",new jt(d,3)),_.setIndex(u),_.computeVertexNormals();const v=new st(_,i),g=n*.62,p=new zt(l*.16,g);p.translate(0,-.12-g/2,0);const x=new st(p,r);x.position.z=c*1.02;const w=new st(p,r);w.position.z=-c*1.02;const y=new Ir([m(-l*4.2,-.09,0),m(-l*2.6,0,0),m(-l*.8,.02,0),m(l*.8,.02,0),m(l*2.6,0,0),m(l*4.2,-.09,0)]),P=new st(new wa(y,24,l*.3,6,!1),s),A=new st(new Wn(l*1.9,l*1.1,c*3.2),s);A.position.y=0;const b=new st(Ea(),r);b.scale.set(l*.45,l*.55,c*2.2),b.position.y=0;for(const k of[-1,1]){const N=new st(Ea(),s);N.scale.setScalar(l*.42),N.position.set(k*l*4.25,-.1,0),e.add(N)}const E=n*.2,S=[];for(let k=0;k<=12;k++)S.push(new tt(l*(.34+.06*(k%2)),k/12*E));const M=new st(new Yr(S,8),a);M.position.y=l*.5;const L=new st(new Vn(l*.62,6,4),s);L.scale.set(1,1.25,.8),L.position.y=l*.5+E+l*.55;for(const k of[v,x,w,P,A,b,M,L])e.add(k);e.traverse(k=>k.frustumCulled=!1),this.root.add(e);const U=[i,s,a];return{node:e,setFade:k=>{for(const N of U)N.opacity=k;r.opacity=k,e.visible=k>.01},setGlow:k=>r.color.copy(o).multiplyScalar(.5+k)}},crawlZap(n,t,e,i,s,a=.04,o=.35,r=2){const l=this.addPath([],e,e+1,i-4,i,a);l.instant=!0,l.noHead=!0,l.taper=!1;const c=new Ht;return this.root.add(c),this.at({node:c},e,i,(h,d,u)=>{const f=n(u),_=t(u),v=pe(s+Math.floor(u/r)*7919),g=[],p=10,x=f.distanceTo(_);for(let w=0;w<=p;w++){const y=f.clone().lerp(_,w/p);if(w>0&&w<p){const P=Math.sin(w/p*Math.PI)*o*Math.min(1,x/3);y.add(m(v.range(-P,P),v.range(-P,P)*.6,v.range(-P,P)))}g.push(y)}l.pts=g}),l},buildRimeTrail(){this.pal(Ns),this.total=170;const n=new Ir([m(-3.5,0,2.2),m(-1.2,0,1.6),m(.8,0,-.4),m(2.2,0,-1.6),m(4.2,0,-.6)]),t=4,e=34,i=46,s=pe(2468);for(let c=0;c<i;c++){const h=c/(i-1),d=n.getPoint(h),u=$e(t,e,h);this.at(this.shape(2,s.range(.55,.9),m(d.x+s.range(-.15,.15),.02,d.z+s.range(-.15,.15)),!0,{intensity:.9,glow:this.main,core:R(.7,.85,1)}),u,150,(f,_)=>{this.S(f,.6+.4*O(_/.06)),this.P(f,"alpha",ht(_,.04,.35)*.8)})}const a=[];for(let c=0;c<26;c++){const h=s.range(.05,1),d=n.getPoint(h),u=n.getTangent(h),f=s.range(-.5,.5);a.push({p:m(d.x-u.z*f,0,d.z+u.x*f),h:s.range(.25,.7),r:s.range(.06,.13),tilt:new Xe(s.range(-.5,.5),0,s.range(-.5,.5)),t:$e(t,e,h)+2})}this.spikes(a,128,{intensity:1.4,breakN:4});const o=this.shape(3,.8,n.getPoint(0).add(m(0,.5,0)),!1,{intensity:3});this.at(o,t,e,(c,h)=>{c.node.position.copy(n.getPoint(h)).add(m(0,.5,0)),this.P(c,"alpha",1-At(.85,1,h)),this.P(c,"spin",h*3)});for(let c=0;c<8;c++){const h=c/7,d=n.getPoint(h);this.mistAt($e(t,e,h),m(d.x,.15,d.z),6,1.8,{dense:!0,emit_r:.4,v0:.05,v1:.3,gravity:m(0,.05,0),damp:.8,size:.7,alpha:.2,c:R(.5,.62,.76),burst:.6}),this.sparksAt($e(t,e,h),m(d.x,.4,d.z),14,1.4,{emit_r:.4,v0:.2,v1:1,gravity:m(0,-.4,0),damp:1,tex:"star",size:.06,burst:.4})}const r=n.getPoint(1);this.pop(e,r.clone().add(m(0,.8,0)),1.3,18),this.groundRing(e,r,2.6,30,{thick:.014});const l=[];for(let c=0;c<9;c++){const h=c/9*Bt;l.push({p:m(r.x+Math.cos(h)*.25,0,r.z+Math.sin(h)*.25),h:s.range(.9,1.6),r:s.range(.12,.2),tilt:new Xe(Math.sin(h)*.55,0,-Math.cos(h)*.55),t:e+1+c*.4})}l.push({p:r.clone(),h:2,r:.22,tilt:new Xe(0,0,0),t:e}),this.spikes(l,128,{intensity:2,breakN:6}),this.shakeAt(e,2.2),this.sparksAt(e,r.clone().add(m(0,.6,0)),60,1.3,{v0:1,v1:4,gravity:m(0,-1.5,0),damp:1.4,tex:"star",size:.07}),this.shakeAt(130,1.2),this.lightPos=r.clone().add(m(0,1.4,0)),this.dark=[[0,1],[6,.8],[e,1.25],[e+20,.9],[160,1]]},buildHoarfrostField(){this.pal(Ns),this.total=245;const n=m(.8,0,0),t=30,e=pe(1357),i=this.addPath([n.clone().add(m(.3,7,0)),n.clone().add(m(0,.3,0))],16,t,t+1,t+12,.12);i.taper=!1,this.at(this.shape(1,1.8,m(n.x,.04,n.z),!0,{count:24,skip:5,thick:.005,intensity:1.6}),0,t+8,(r,l,c)=>{this.P(r,"reveal",O(l/.3)),this.P(r,"spin",c*.01),this.P(r,"alpha",ht(l,.1,.05))}),this.hold(t+1,6),this.pop(t,n.clone().add(m(0,.7,0)),2.4,20,4),this.at(this.shape(2,5,m(n.x,.02,n.z),!0,{intensity:.7,glow:this.main,core:R(.75,.88,1)}),t,200,(r,l)=>{this.S(r,.15+.85*O(l/.2)),this.P(r,"alpha",ht(l,.02,.3))});for(let r=0;r<3;r++)this.groundRing(t+r*6,n,5.6-r,40,{thick:.014-r*.004});const s=[];[[.6,7,2.2],[1.3,12,1.7],[2.1,17,1.25],[2.9,22,.9],[3.7,26,.6]].forEach(([r,l,c],h)=>{for(let d=0;d<l;d++){const u=d/l*Bt+e.range(-.15,.15)+h*.4,f=r+e.range(-.25,.25),_=.25+h*.12;s.push({p:m(n.x+Math.cos(u)*f,0,n.z+Math.sin(u)*f),h:c*e.range(.7,1.2),r:.1+c*.06,tilt:new Xe(Math.sin(u)*_,0,-Math.cos(u)*_),t:t+2+h*4+e.range(0,2)})}}),s.push({p:n.clone(),h:3,r:.3,tilt:new Xe(0,0,0),t:t+1});const o=178;this.spikes(s,o,{intensity:1.7,breakN:10}),this.mistAt(t+2,m(n.x,.3,n.z),34,2.6,{dense:!0,shape:"ring",emit_r:.8,radial:4.5,spread:15,v0:0,v1:.2,damp:1.3,size:1.3,alpha:.35,c:R(.6,.72,.86),burst:.9}),this.sparksAt(t,n.clone().add(m(0,.6,0)),160,1.6,{v0:2,v1:8,gravity:m(0,-3,0),damp:1.6,tex:"star",size:.07}),this.sparksAt(t+10,n.clone().add(m(0,1.4,0)),90,3,{emit_r:3.5,v0:0,v1:.3,gravity:m(0,-.15,0),damp:.3,burst:.3,tex:"star",size:.05}),this.shakeAt(t,7),this.shakeAt(t+6,2,20),this.distortRing(t,n,6,34,.03),this.pop(o+2,n.clone().add(m(0,1.2,0)),3,18,3),this.sparksAt(o+2,n.clone().add(m(0,.8,0)),200,1.4,{emit_r:2.5,v0:1,v1:5,gravity:m(0,-4,0),damp:1.2,tex:"star",size:.07}),this.shakeAt(o+2,4),this.desatTint=R(.8,.92,1.12),this.desat=[[0,0],[t,0],[t+50,.42],[o,.5],[o+55,0]],this.vignette(1,R(.72,.9,1),[[0,0],[t,0],[t+20,.35],[t+90,1],[o,1.1],[o+50,0]]),this.at(this.decal("ground_cracks",10,m(n.x,.025,n.z),{intensity:2,color:R(.6,.85,1)}),t,o+30,(r,l,c)=>{this.S(r,.3+.7*O((c-t)/14)),this.P(r,"alpha",1-At(o,o+30,c))}),this.lightPos=n.clone().add(m(0,2,0)),this.dark=[[0,1],[10,.6],[t-1,.5],[t+1,1.45],[t+30,.9],[o+2,1.3],[o+30,1]]},buildSnowbloomField(){this.pal(Ns),this.total=340;const n=16,t=3.7,e=pe(2468),i=228;this.sparksAt(2,m(0,1.3,0),30,.5,{emit_r:.9,v0:0,v1:.1,gravity:m(0,0,0),damp:.5,tex:"star",size:.05,burst:.3}),this.pop(n,m(0,.25,0),1,14,2),this.groundRing(n,m(0,0,0),t+.4,48,{thick:.01}),this.groundRing(n+8,m(0,0,0),t-.6,48,{thick:.006}),this.at(this.shape(2,t*2.2,m(0,.015,0),!0,{intensity:.22,glow:this.main,core:R(.75,.88,1)}),n,300,(_,v,g)=>{this.S(_,.1+.9*O((g-n)/60)),this.P(_,"alpha",(1-At(i,300,g))*At(n,n+10,g))});const s=460,a=new zt(1,1.6,1,6);a.translate(0,.8,0);const o=new Fl;o.index=a.index,o.setAttribute("position",a.getAttribute("position")),o.setAttribute("uv",a.getAttribute("uv"));const r=new Float32Array(s*3),l=new Float32Array(s*4),c=new Float32Array(s),h=[];for(let _=0;_<s;_++){const v=.35+(t-.35)*Math.pow(e.f(),.75),g=e.f()*Bt;h.push({x:Math.cos(g)*v,z:Math.sin(g)*v,r:v})}h.forEach((_,v)=>{const g=_.r/t;r.set([_.x,0,_.z],v*3),l.set([n+4+g*52+e.range(0,10),e.range(.2,.32)*(1.15-.35*g),e.f(),e.f()],v*4),c[v]=i+g*34+e.range(0,12)}),o.setAttribute("iPos",new is(r,3)),o.setAttribute("iData",new is(l,4)),o.setAttribute("iEnd",new is(c,1)),o.instanceCount=s;const d=new be({uniforms:{uFrame:I(0),uTime:I(0),uWind:I(1),intensity:I(.8*fe*2)},vertexShader:fv,fragmentShader:pv,side:Be,toneMapped:!1}),u=new st(o,d);u.frustumCulled=!1,this.root.add(u),this.at({node:u,mat:d},n,330,(_,v,g)=>{d.uniforms.uFrame.value=g,d.uniforms.uTime.value=g/Se,d.uniforms.uWind.value=1+.8*At(i-20,i+40,g)});const f=(_,v,g)=>{const p=new Fl,x=new zt(1,1);p.index=x.index,p.setAttribute("position",x.getAttribute("position")),p.setAttribute("uv",x.getAttribute("uv"));const w=new Float32Array(_*3),y=new Float32Array(_*3),P=new Float32Array(_*4);for(let E=0;E<_;E++){const S=g(E);w.set(S.p,E*3),y.set(S.v,E*3),P.set(S.d,E*4)}p.setAttribute("iPos",new is(w,3)),p.setAttribute("iVel",new is(y,3)),p.setAttribute("iData",new is(P,4)),p.instanceCount=_;const A=new be({uniforms:{uFrame:I(0),uTime:I(0),uAir:I(v?1:0),intensity:I((v?1.1:.7)*fe*2),alpha:I(v?.9:.7)},vertexShader:mv,fragmentShader:gv,transparent:!0,depthWrite:!1,side:Be,toneMapped:!1}),b=new st(p,A);b.frustumCulled=!1,b.renderOrder=v?30:1,this.root.add(b),this.at({node:b,mat:A},0,this.total,(E,S,M)=>{A.uniforms.uFrame.value=M,A.uniforms.uTime.value=M/Se})};f(520,!1,()=>{const _=t*(.25+.95*Math.sqrt(e.f())),v=e.f()*Bt,g=n+8+_/t*50+e.range(0,10),p=i+40+_/t*30-g+e.range(0,10);return{p:[Math.cos(v)*_,.012+e.f()*.004,Math.sin(v)*_],v:[0,0,0],d:[g,p,e.range(.05,.085),e.f()]}}),f(170,!0,_=>{const v=_>60,g=t*Math.sqrt(e.f()),p=e.f()*Bt,x=v?e.range(i-10,i+50):e.range(n+20,i-20),w=Math.min(v?e.range(50,80):e.range(70,120),328-x),y=v?[e.range(.012,.03),e.range(.012,.026),e.range(-.012,.006)]:[e.range(.002,.01),e.range(.004,.012),e.range(-.006,.006)];return{p:[Math.cos(p)*g,e.range(.15,v?.4:1.2),Math.sin(p)*g],v:y,d:[x,w,e.range(.07,.11),e.f()]}}),this.sparksAt(n+30,m(0,.6,0),80,3.4,{emit_r:t*.9,v0:0,v1:.15,gravity:m(0,.05,0),damp:.3,burst:.25,tex:"star",size:.05}),this.sparksAt(i,m(0,.5,0),70,1.6,{emit_r:t*.9,v0:.1,v1:.6,gravity:m(.2,.25,0),damp:.5,burst:.5,tex:"star",size:.045}),this.mistAt(n+4,m(0,.1,0),26,4,{dense:!0,shape:"ring",emit_r:1.2,radial:2.2,spread:25,v0:0,v1:.1,damp:1.2,size:1.4,alpha:.07,c:R(.6,.72,.88),burst:.8}),this.frostScreen(n+10,i+10),this.lightPos=m(0,1.6,0),this.dark=[[0,1],[10,.8],[n+30,.7],[i+40,.7],[320,1]]},buildVesperClock(){this.pal(Tr),this.total=230;const n=m(2.2,0,0),t=2.5,e=12;this.at(this.sigil(2,6.4,m(n.x,.04,n.z),{intensity:1.7}),0,200,(r,l,c)=>{this.P(r,"reveal",O(l/.12)),this.P(r,"spin",-c*.002),this.P(r,"intensity",1.7+2.5*ue(c,160,10)),this.P(r,"t",c/Se),this.P(r,"hand",-(c<70?0:Math.min(1,(c-70)/84))*(Math.PI*2)/12*11-0),this.P(r,"alpha",ht(l,.03,.15))}),this.at(this.shape(0,3,m(n.x,.045,n.z),!0,{thick:.004,intensity:1.6}),6,200,(r,l)=>this.P(r,"alpha",ht(l,.05,.15)));const i=70,s=7;for(let r=0;r<e;r++){const l=this.blade(1.5),c=-Math.PI/2+r/e*Bt,h=m(n.x+Math.cos(c)*2.2,t,n.z+Math.sin(c)*2.2),d=m(n.x+Math.cos(c)*1.1,0,n.z+Math.sin(c)*1.1),u=14+r*2.5,f=i+r*s;this.at(l,u,f+40,(v,g,p)=>{const x=O((p-u)/18),w=Math.sin(p*.08+r)*.08,y=m(n.x+Math.cos(c)*2.2*x,.2+(t-.2)*x+w,n.z+Math.sin(c)*2.2*x);if(p>=f){const P=Math.min(1,(p-f)/5);y.lerpVectors(h,d.clone().add(m(0,.75,0)),P*P)}v.node.position.copy(y),v.node.rotation.set(0,-c,p<f?Math.sin(p*.05+r)*.06:0),v.node.scale.setScalar(.4+.6*x),l.setFade(1-At(f+20,f+40,p)),l.setGlow(.6*At(f-14,f,p)+2.5*ue(p,f+5,6))});const _=this.addPath([h.clone(),d.clone().add(m(0,.2,0))],f,f+5,f+6,f+16,.05);_.taper=!1,this.pop(f+5,d.clone().add(m(0,.3,0)),.7,10),this.groundRing(f+5,d,.9,18,{thick:.012}),this.sprayAt(f+5,d.clone().add(m(0,.1,0)),8,{v0:2,v1:5,spread:55,life:.35}),this.shakeAt(f+5,.9)}const a=i+e*s+6,o=this.blade(3.4);this.at(o,a-14,a+50,(r,l,c)=>{const h=ee((c-(a-14))/14,0,1);r.node.position.set(n.x,9-7.4*h*h*h,n.z),r.node.scale.setScalar(1.3),o.setFade(1-At(a+30,a+50,c)),o.setGlow(1+3*ue(c,a,8))}),this.hold(a+1,6),this.pop(a,n.clone().add(m(0,.8,0)),3.6,24,4.2);for(let r=0;r<3;r++)this.groundRing(a+r*5,n,5.4-r*.8,44,{thick:.014-r*.003});this.sparksAt(a,n.clone().add(m(0,.5,0)),220,1.3,{v0:3,v1:10,gravity:m(0,-6,0),damp:2.2,size:.08}),this.sparksAt(a+2,n.clone().add(m(0,.2,0)),80,2.4,{emit_r:2.6,dir:m(0,1,0),spread:20,v0:.5,v1:1.6,gravity:m(0,.4,0),damp:.4,burst:.4,tex:"star",size:.1}),this.impactAt(a,n,2),this.dustRing(a+1,m(n.x,.2,n.z),30,1,R(.22,.19,.15),{radial:6,size:1.1,life:1.6,alpha:.45}),this.lightPos=n.clone().add(m(0,2.4,0)),this.dark=[[0,1],[12,.6],[a-1,.5],[a+1,1.45],[a+30,.9],[220,1]]},buildStormLegs(){this.pal(I0),this.total=200;const n=m(1.6,0,0),t=r=>m(n.x+Math.sin(r*.03)*.3,3+Math.sin(r*.11)*.12,n.z+Math.cos(r*.025)*.2),e=132;this.at(this.shape(3,1.4,t(0),!1,{intensity:3.4}),6,e+4,(r,l,c)=>{r.node.position.copy(t(c)),this.S(r,.4+.6*O(l/.2)+.12*Math.sin(c*.9)),this.P(r,"spin",c*.05),this.P(r,"alpha",1)}),this.at(this.shape(2,2.4,t(0),!1,{intensity:1.8}),6,e+4,(r,l,c)=>{r.node.position.copy(t(c)),this.S(r,.5+.5*O(l/.3)+.4*At(e-30,e,c)),this.P(r,"alpha",.8)}),this.sparksAt(4,m(n.x,3,n.z),60,.6,{emit_r:2.2,radial:-6,v0:0,v1:.2,gravity:m(0,0,0),damp:.1,burst:.3,tex:"dot",size:.05});const i=pe(9090),s=8;for(let r=0;r<s;r++){const l=r/s*Bt+i.range(-.2,.2),c=i.range(1.6,2.8),h=i.f()*Bt,d=18+r*3,u=f=>{const _=l+Math.sin(f*.035+h)*.45,v=c+Math.sin(f*.05+h*2)*.5;return m(n.x+Math.cos(_)*v,.02,n.z+Math.sin(_)*v)};this.crawlZap(t,u,d,e+2,300+r*17,.04,.5,2),this.crawlZap(t,u,d+1,e+2,900+r*31,.018,.8,3),this.at(this.shape(2,.9,u(d),!0,{intensity:1.6}),d,e+2,(f,_,v)=>{const g=u(v);f.node.position.set(g.x,.03,g.z),this.S(f,.7+.3*Math.sin(v*1.3+r)),this.P(f,"alpha",ht(_,.05,.02))});for(let f=0;f<4;f++){const _=d+8+f*26+i.range(0,8);if(_>e-4)break;const v=u(_);this.sparksAt(_,m(v.x,.1,v.z),10,.4,{v0:2,v1:5,gravity:m(0,-6,0),damp:2,tex:"dot",size:.05}),this.burnCracks(500+r*9+f,4,_,_+20,_+60,.18,.025,v)}}this.hold(e+1,5);const a=this.beamMat(!1);a.uniforms.intensity.value=2.2*fe;const o=this.cyl(.35,.6,3.2,a);o.position.x=n.x,o.position.z=n.z,this.root.add(o),this.at({node:o,mat:a},e,e+26,(r,l,c)=>{const h=.3+1.4*O(l/.1)-1.2*l;this.S(r,h,1,h),this.P(r,"t",c/Se),this.P(r,"alpha",Math.pow(1-l,1.4))});for(let r=0;r<10;r++){const l=r/10*Bt;this.zap(m(n.x,.05,n.z),m(n.x+Math.cos(l)*3.4,.05,n.z+Math.sin(l)*3.4),e+1,22,4e3+r,.045,.5)}this.pop(e,m(n.x,.6,n.z),3.4,22,4);for(let r=0;r<2;r++)this.groundRing(e+r*5,n,4.8-r,40,{thick:.014-r*.004});this.sparksAt(e,m(n.x,.4,n.z),220,1,{v0:4,v1:12,gravity:m(0,-8,0),damp:2.4,size:.07}),this.impactAt(e,n,2),this.burnCracks(777,12,e,e+40,e+70,.5,.04,n),this.lightPos=m(n.x,2.6,n.z),this.dark=[[0,1],[10,.5],[e-1,.45],[e+1,1.5],[e+30,.9],[190,1]]},buildPyreStar(){this.pal(Ar),this.total=230;const n=m(1.8,0,0),t=40,e=4.4;this.sparksAt(0,m(n.x,.8,n.z),70,.6,{emit_r:2.6,radial:-6,v0:0,v1:.2,gravity:m(0,0,0),damp:.1,burst:.2,tex:"dot",size:.06});const i=this.addPath([m(n.x+.4,6.5,n.z),m(n.x,.2,n.z)],26,t,t+1,t+12,.11);i.taper=!1,this.hold(t+1,5),this.pop(t,m(n.x,.6,n.z),2.6,18,4);const s=pe(5555),a=[];for(let l=0;l<5;l++){const c=l/5*Bt-Math.PI/2;a.push(m(n.x+Math.cos(c)*e,.03,n.z+Math.sin(c)*e))}const o=(l,c,h,d)=>{const u=[];for(let f=0;f<=h;f++){const _=l.clone().lerp(c,f/h);f>0&&f<h&&_.add(m(s.range(-d,d),0,s.range(-d,d))),u.push(_)}return u},r=[];for(let l=0;l<5;l++)r.push({pts:o(m(n.x,.03,n.z),a[l],12,.12),t0:t,t1:t+12});for(let l=0;l<5;l++)r.push({pts:o(a[l],a[(l+2)%5],18,.1),t0:t+10,t1:t+30});for(const l of r){this.addPath(l.pts,l.t0,l.t1,175,215,.075,!0),this.addPath(l.pts.map(h=>h.clone().add(m(0,.005,0))),l.t0,l.t1,120,200,.32,!0).gain=.5;const c=6;for(let h=0;h<c;h++){const d=(h+.5)/c,u=Math.min(l.pts.length-1,Math.floor(d*(l.pts.length-1))),f=l.pts[u],_=$e(l.t0,l.t1,d);this.sparksAt(_,m(f.x,.05,f.z),22,.6,{streak:!0,emit_r:.3,dir:m(0,1,0),spread:12,v0:1.6,v1:3.6,gravity:m(0,1.5,0),damp:.4,burst:.05,jitter:6,size:.085,stretch:7,c0:R(1.8,1.2,.5),c1:R(1.6,.55,.1),c2:R(.9,.18,.02)}),h%2===0&&this.sparksAt(_+2,m(f.x,.1,f.z),10,1,{emit_r:.3,dir:m(0,1,0),spread:35,v0:1,v1:3,gravity:m(0,.8,0),damp:.6,burst:.1,jitter:4,tex:"dot",size:.06})}}this.at(this.decal("scorch_mark",e*2.3,m(n.x,.012,n.z),{dark:!0,color:R(.02,.01,.006)}),t,225,(l,c,h)=>{this.S(l,.4+.6*O((h-t)/12)),this.P(l,"alpha",.9*(1-At(190,225,h)))}),this.at(this.decal("scorch_mark",e*2.3,m(n.x,.016,n.z),{intensity:2.2,gamma:3,color:R(1,.42,.08)}),t,225,(l,c,h)=>{this.S(l,.4+.6*O((h-t)/12)),this.P(l,"alpha",(.7+.3*Math.sin(h*.4))*(1-At(170,225,h)))}),a.forEach((l,c)=>{const h=Math.atan2(-(l.z-n.z),l.x-n.x);this.slashArc(1.1,.4,150,.25,h-1.2,1.35,t+12+c,t+30+c,this.core,this.main,3),this.burstAt(t+12+c,m(l.x,.3,l.z),.6,{shake:.6})}),this.groundRing(t,n,5.5,40,{thick:.016}),this.rocks(n,16,1.5,5,.18,t,90),this.sparksAt(t,m(n.x,.4,n.z),220,1.2,{v0:4,v1:12,gravity:m(0,-8,0),damp:2.2,size:.08}),this.smokeAt(t+14,m(n.x,.4,n.z),30,2.6,R(.08,.05,.04),2.6,{alpha:.55}),this.heatHaze(t,200,m(n.x,1,n.z),7,.012),this.impactAt(t,n,2),this.shakeAt(t+2,2,50),this.vignette(0,R(1,.38,.08),[[0,0],[t,0],[t+6,1],[150,.7],[210,0]]),this.lightPos=m(n.x,1.6,n.z),this.dark=[[0,1],[10,.6],[t-1,.5],[t+1,1.45],[t+40,.95],[220,1]]},buildHeavenNeedle(){this.core=R(1,.82,.8),this.main=R(1,.15,.18),this.glow=R(.75,.02,.06),this.total=230;const n=m(2.4,0,0),t=54,e=96;this.at(this.shape(0,1.6,m(n.x,.05,n.z),!0,{thick:.01,dash:24,intensity:2.2}),0,e+6,(r,l,c)=>{this.S(r,1.8-.8*O(c/t)),this.P(r,"spin",c*.02),this.P(r,"alpha",ht(l,.05,.05))});const i=this.beamMat(!1);i.uniforms.intensity.value=2.4*fe;const s=this.cyl(.04,.04,14,i);s.position.set(n.x,0,n.z),this.root.add(s),this.at({node:s,mat:i},16,e+4,(r,l,c)=>{const h=c<t?.4+.6*At(16,t,c):1+3.5*Math.exp(-(c-t)/6)+1.2*At(t+10,e,c);this.S(r,h,1,h),this.P(r,"t",c/Se),this.P(r,"alpha",(c<22?(c-16)/6:1)*(1-At(e,e+4,c)))}),this.pop(t,m(n.x,.3,n.z),1.6,14,4),this.sprayAt(t,m(n.x,.1,n.z),30,{v0:4,v1:10,spread:70,life:.4}),this.burnCracks(321,8,t,t+20,e+10,.3,.035,n),this.shakeAt(t,2.5),this.shakeAt(t+2,.8,e-t);const a=this.ink({mode:1,spread:.1,col:R(.004,0,.004),edge:R(2.2,.15,.18)}),o=new st(new zt(4.4,4.4),a);o.rotation.x=-Math.PI/2,o.position.set(n.x,.015,n.z),o.frustumCulled=!1,this.root.add(o),this.at({node:o,mat:a},e,220,(r,l,c)=>{this.P(r,"spread",.12+.48*O((c-e)/10)-.5*At(180,215,c)),this.P(r,"alpha",1-At(200,220,c))}),this.at(this.shape(0,1,m(n.x,.06,n.z),!0,{thick:.02,glow_w:.14,intensity:3}),e,210,(r,l,c)=>{this.S(r,1.6+.6*O((c-e)/10)-1.8*At(180,210,c)+.05*Math.sin(c*.5)),this.P(r,"alpha",1-At(196,210,c))}),this.hold(e+1,5),this.pop(e,m(n.x,.4,n.z),2.8,18,4),this.distortRing(e,n,5,30,-.035),this.shakeAt(e,6),this.at(this.shape(3,1,m(n.x,.4,n.z),!1,{intensity:3.2}),e+6,205,(r,l,c)=>{r.node.position.y=.4+1.6*O((c-e-6)/40),this.S(r,.6+.1*Math.sin(c*.6)),this.P(r,"spin",c*.05),this.P(r,"alpha",1-At(190,205,c))}),this.mistAt(e+4,m(n.x,.3,n.z),14,1.5,{dense:!0,emit_r:1.2,v0:0,v1:.3,gravity:m(0,.4,0),damp:.5,size:.8,alpha:.3,c:R(.25,.01,.04),burst:.7}),this.sparksAt(e+4,m(n.x,.2,n.z),120,2.2,{shape:"ring",emit_r:1.8,radial:-.8,v0:.5,v1:1.6,gravity:m(0,1.2,0),damp:.4,burst:.2,tex:"dot",size:.06}),this.vignette(2,R(.9,.05,.1),[[0,0],[e,0],[e+4,1],[180,.8],[215,0]]),this.lightPos=m(n.x,1.5,n.z),this.dark=[[0,1],[10,.55],[t-1,.5],[t+1,1.3],[e-1,.6],[e+1,1.35],[e+20,.6],[215,1]]},buildBloodRosary(){this.pal(Cr),this.total=170,m(0,1.2,0);const n=m(5,1,.3),t=7,e=50;this.at(this.shape(1,1.3,m(n.x,.04,n.z),!0,{count:14,skip:2,thick:.007,intensity:2.2}),30,150,(s,a,o)=>{this.P(s,"reveal",O(a/.15)),this.P(s,"spin",-o*.02),this.P(s,"alpha",ht(a,.05,.2)*(.35+.65*ee((o-e)/(t*6+10),0,1)))});for(let s=0;s<t;s++){const a=s/t*Bt,o=4+s*3,r=e+s*6,l=u=>{const f=a+u*.08;return m(Math.cos(f)*1.1,1.2+Math.sin(f*2)*.15,Math.sin(f)*1.1)};this.at(this.shape(3,.45,l(o),!1,{intensity:3}),o,r,(u,f,_)=>{u.node.position.copy(l(_)),this.S(u,O((_-o)/8)*(.9+.1*Math.sin(_*.7+s))),this.P(u,"spin",_*.1),this.P(u,"alpha",1)});const c=this.addPath([],o,o+1,r,r+2,.03);c.instant=!0,c.noHead=!0;const h=new Ht;this.root.add(h),this.at({node:h},o,r,(u,f,_)=>{const v=[];for(let g=8;g>=0;g--)v.push(l(_-g*1.2));c.pts=v});const d=this.shot(l(r),n.clone().add(m(0,.1*Math.sin(s),.15*Math.cos(s*2))),r,9,{w:.045,head:.38,lift:.5,side:m(0,0,(s%2?1:-1)*.8)});this.pop(d,n,.7,10),this.sparksAt(d,n,14,.7,{v0:1,v1:4,gravity:m(0,-8,0),damp:.8,tex:"dot",size:.06,c0:R(1.4,.2,.25),c1:R(.6,.02,.06),c2:R(.4,.01,.04)}),this.shakeAt(d,.8)}const i=e+(t-1)*6+9;this.pop(i+2,n.clone().add(m(0,.2,0)),1.8,18,4),this.groundRing(i+2,n,2.2,30,{thick:.014}),this.sparksAt(i+2,n,80,1.2,{v0:2,v1:7,gravity:m(0,-6,0),damp:1.5,size:.07}),this.mistAt(i+3,m(n.x,.4,n.z),8,1.1,{dense:!0,emit_r:.5,v0:.2,v1:.6,damp:.8,size:.6,alpha:.28,c:R(.25,.01,.04),burst:.8}),this.hold(i+3,4),this.shakeAt(i+2,3),this.lightPos=m(2.5,1.6,0),this.dark=[[0,1],[10,.7],[i+1,.6],[i+3,1.3],[i+25,1]]},buildGemGlacierLotus(){this.pal(Ns),this.total=176;const n=m(-3,.28,0),t=m(1.6,.03,0),e=44,i=122;this.sparksAt(2,m(n.x,.9,n.z),55,.55,{emit_r:1.8,radial:-5.5,v0:0,v1:.25,gravity:m(0,0,0),damp:.12,burst:.25,tex:"dot",size:.055}),this.at(this.shape(3,.85,m(n.x,.9,n.z),!1,{intensity:2.6}),4,e+6,(l,c,h)=>{this.S(l,(.35+.65*O(c/.25))*(.9+.1*Math.sin(h*.8))),this.P(l,"spin",h*.07),this.P(l,"alpha",ht(c,.1,.22))}),this.at(this.shape(1,2.9,t,!0,{count:12,skip:2,thick:.007,intensity:1.85}),4,i+26,(l,c,h)=>{this.P(l,"reveal",O(c/.2)),this.P(l,"spin",h*.015),this.P(l,"alpha",ht(c,.08,.24)*.85)}),this.at(this.shape(1,1.75,m(t.x,.04,t.z),!0,{count:8,skip:3,thick:.008,intensity:2.1}),10,i+18,(l,c,h)=>{this.P(l,"reveal",O(c/.18)),this.P(l,"spin",-h*.025),this.P(l,"alpha",ht(c,.08,.26)*.9)});const s=()=>m(n.x,.9,n.z),a=()=>m(t.x,.35,t.z);this.crawlZap(s,a,24,e+5,6101,.05,.42,2),this.crawlZap(s,a,26,e+5,6209,.022,.72,3),this.addPath([m(n.x,.9,n.z),m((n.x+t.x)*.5,.75,.12),m(t.x,.35,t.z)],25,34,e,e+8,.065),this.imgFx("impact_burst",m(t.x,.45,t.z),e-1,14,{size:2.3,s0:.3,s1:1.25,grow:.25,intensity:2.4,color:this.core,erodeAt:.25}),this.hold(e+1,4),this.shakeAt(e,3.2),this.distortRing(e+1,t,4.6,26,-.025),this.pop(e,m(t.x,.7,t.z),2.8,18,3.2),this.groundRing(e+1,t,4.1,34,{thick:.013}),this.groundRing(e+6,t,2.7,28,{thick:.008}),this.at(this.decal("ice_crystal_star",5.2,m(t.x,.025,t.z),{intensity:1.45,spin:.35}),e,i+34,(l,c)=>{this.S(l,.25+.75*O(c/.1)),this.P(l,"alpha",ht(c,.04,.28))}),this.at(this.decal("ground_cracks",5.8,m(t.x,.02,t.z),{intensity:1.7,color:R(.42,.85,1),spin:1.1}),e+1,i+38,(l,c)=>{this.S(l,.35+.65*O(c/.08)),this.P(l,"alpha",ht(c,.03,.32))});const o=pe(7301),r=[];r.push({p:m(t.x,0,t.z),h:3.35,r:.52,tilt:new Xe(.04,.2,-.03),t:e});for(let l=0;l<8;l++){const c=l/8*Bt+o.range(-.08,.08),h=.88+o.range(-.1,.12),d=.52+o.range(-.08,.08),u=m(t.x+Math.cos(c)*h,0,t.z+Math.sin(c)*h),f=new Xe(Math.sin(c)*d,-c,-Math.cos(c)*d);r.push({p:u,h:o.range(2.25,2.95),r:o.range(.34,.44),tilt:f,t:e+1+l%3})}for(let l=0;l<12;l++){const c=l/12*Bt+Math.PI/12+o.range(-.07,.07),h=1.78+o.range(-.14,.18),d=.96+o.range(-.1,.1),u=m(t.x+Math.cos(c)*h,0,t.z+Math.sin(c)*h),f=new Xe(Math.sin(c)*d,-c,-Math.cos(c)*d);r.push({p:u,h:o.range(1.65,2.3),r:o.range(.3,.42),tilt:f,t:e+4+l%4})}this.spikes(r,i,{solid:"#8ad4f5",core:R(.95,.99,1),glow:R(.28,.78,1),intensity:1.65,breakN:9}),this.at(this.shape(2,2.2,m(t.x,.95,t.z),!1,{intensity:1.55}),e+2,i+12,(l,c,h)=>{this.S(l,(.4+.6*O(c/.12))*(.95+.08*Math.sin(h*.25))),this.P(l,"alpha",ht(c,.06,.24)*.75)}),this.mistAt(e+3,m(t.x,.28,t.z),16,1.6,{dense:!0,emit_r:2.2,v0:.15,v1:.65,gravity:m(0,.18,0),damp:.65,size:1.05,alpha:.34,c:R(.52,.82,1),burst:.6}),this.sparksAt(e+2,m(t.x,.5,t.z),90,1.35,{shape:"ring",emit_r:2,radial:1.6,v0:.8,v1:2.8,gravity:m(0,.9,0),damp:.75,burst:.35,tex:"dot",size:.06});for(let l=0;l<6;l++){const c=l/6*Bt+.3;this.imgFx("snowflake_single",m(t.x+Math.cos(c)*1.4,.7+l%3*.45,t.z+Math.sin(c)*1.4),e+8+l*5,58,{size:.42,s0:.5,s1:1,intensity:1.5,spinV:.025,vel:m(0,.012,0),fin:.15,fout:.45,erode:.6})}this.shakeAt(i,2.2),this.imgFx("ice_glass_cracks",m(t.x,1,t.z),i,24,{size:3.1,s0:.35,s1:1.15,grow:.2,intensity:2,color:this.core,erodeAt:.35}),this.imgFx("glass_shards",m(t.x,1.1,t.z),i+1,30,{size:3.4,s0:.45,s1:1.85,intensity:1.55,spinV:.015,grav:.001,erodeAt:.45}),this.sparksAt(i,m(t.x,.9,t.z),110,.75,{emit_r:1.2,v0:2.5,v1:8,gravity:m(0,-7,0),damp:1.6,size:.065}),this.lightPos=m(t.x,2,t.z),this.dark=[[0,1],[10,.65],[e-1,.55],[e+1,1.35],[e+24,.72],[i,1.15],[168,1]]},buildGemCrimsonCleave(){this.pal([R(1,.92,.78),R(1,.24,.12),R(.68,.03,.06)]),this.total=172;const n=m(-2,1.15,0),t=24,e=28,i=m(.9,.03,0);this.sparksAt(0,n,55,.38,{emit_r:2,radial:-6.5,v0:0,v1:.2,gravity:m(0,0,0),damp:.1,burst:.3,tex:"dot",size:.055}),this.imgFx("light_star",n.clone(),4,22,{size:2.2,s0:.2,s1:1.1,grow:.65,intensity:2.5,color:this.core,spin0:0,fin:.2,fout:.25,erode:.35}),this.at(this.shape(3,.75,n,!1,{intensity:2.8}),4,t+4,(o,r,l)=>{this.S(o,(.3+.95*(r*r))*(.92+.08*Math.sin(l*1.1))),this.P(o,"spin",l*.08),this.P(o,"alpha",ht(r,.1,.18))}),this.cut("image",3.15,1.45,220,1.18,-.55,.42,t,t+18,this.core,this.main,3.8),this.cut("code",3.1,.62,215,1.2,-.55,.42,t+1,t+15,this.core,this.main,3.6),this.cut("image",3.45,1.1,200,1.22,-.35,-.32,t+5,t+23,this.main,this.glow,3.4),this.cut("image",2.75,1.15,175,1.38,.25,1.15,t+10,t+28,this.core,this.main,3.8),this.hold(e,4),this.shakeAt(e,3.6),this.distortRing(e,m(.8,.9,0),4.6,24,-.03),this.pop(e,m(.9,1.05,0),2.4,16,3),this.imgFx("impact_burst",m(.9,1.05,0),e,14,{size:2.6,s0:.3,s1:1.25,grow:.25,intensity:2.6,color:this.core,erodeAt:.25}),this.sparksAt(e,m(.8,1,0),130,.85,{emit_r:.5,v0:3.5,v1:11.5,gravity:m(0,-8.5,0),damp:1.8,size:.07}),this.sparksAt(t+12,m(1.3,1.2,0),75,.75,{emit_r:.4,v0:2.5,v1:8.5,gravity:m(0,-7,0),damp:1.6,size:.06});const s=pe(8421),a=[];for(let o=0;o<=14;o++){const r=o/14;a.push(m(-1.7+r*5.2,.035,o>0&&o<14?s.range(-.22,.22):0))}this.addPath(a,e,e+10,118,152,.11,!0),this.addPath(a.map(o=>o.clone().add(m(0,.006,0))),e,e+10,102,146,.42,!0).gain=.55,this.burnCracks(8450,10,e+2,105,148,.45,.038,i),this.at(this.decal("scorch_mark",5.4,m(.9,.018,0),{dark:!0,color:R(.08,.02,.02),spin:.2}),e+1,160,(o,r)=>{this.S(o,.45+.55*O(r/.08)),this.P(o,"alpha",ht(r,.04,.34)*.85)}),this.at(this.decal("scorch_mark",5.1,m(.9,.024,0),{intensity:1.35,color:R(1,.18,.08),spin:.2}),e+1,148,(o,r)=>{this.S(o,.45+.55*O(r/.08)),this.P(o,"alpha",ht(r,.04,.38))}),this.at(this.decal("ground_cracks",5.8,m(.9,.028,0),{intensity:1.85,color:R(1,.28,.1),spin:.5}),e+1,152,(o,r)=>{this.S(o,.4+.6*O(r/.08)),this.P(o,"alpha",ht(r,.03,.34))});for(let o=0;o<6;o++){const r=-1.1+o*.82,l=s.range(-.28,.28);this.imgFx("flame_single",m(r,.65,l),e+4+o*3,42,{size:1.45,s0:.35,s1:1.05,grow:.3,intensity:1.75,color:R(1,.26,.1),vel:m(0,.015,0),spin0:s.range(-.2,.2),fin:.12,fout:.48,erode:.75,erodeAt:.35})}this.sparksAt(e+6,m(.9,.25,0),70,1.35,{shape:"ring",emit_r:2.1,radial:.4,v0:.4,v1:1.6,gravity:m(0,1.8,0),damp:.45,burst:.25,tex:"dot",size:.055}),this.mistAt(e+8,m(.9,.45,0),14,1.5,{dense:!0,emit_r:2,v0:.1,v1:.55,gravity:m(0,.45,0),damp:.55,size:1.15,alpha:.38,c:R(.14,.05,.05),burst:.55}),this.lightPos=m(.9,1.8,0),this.dark=[[0,1],[8,.65],[e-1,.52],[e+1,1.42],[e+24,.78],[164,1]]},buildGemVioletCataclysm(){this.pal([R(.96,.88,1),R(.62,.28,1),R(.32,.06,.85)]),this.total=172;const n=m(-2.2,2.7,0),t=m(1.5,.03,0),e=38;this.sparksAt(2,n,65,.52,{emit_r:2.1,radial:-6.2,v0:0,v1:.25,gravity:m(0,0,0),damp:.1,burst:.28,tex:"dot",size:.055}),this.at(this.shape(3,1.15,n,!1,{intensity:2.8}),4,e+6,(l,c,h)=>{this.S(l,(.35+.75*O(c/.25))*(.9+.12*Math.sin(h*1.1))),this.P(l,"spin",h*.09),this.P(l,"alpha",ht(c,.08,.18))}),this.at(this.shape(2,2.1,n,!1,{intensity:1.65}),4,e+6,(l,c)=>{this.S(l,.45+.65*O(c/.3)),this.P(l,"alpha",ht(c,.1,.2)*.8)});for(let l=0;l<4;l++)this.imgFx("lightning_small",n.clone().add(m((l-1.5)*.35,l%2?.3:-.3,0)),8+l*7,14,{size:1.25,s0:.55,s1:1.05,intensity:2.1,flicker:!0,spin0:l*1.1,erodeAt:.3});this.at(this.shape(1,2.4,t,!0,{count:10,skip:3,thick:.008,intensity:1.9}),6,e+14,(l,c,h)=>{this.P(l,"reveal",O(c/.22)),this.P(l,"spin",h*.03),this.P(l,"alpha",ht(c,.1,.25))}),this.crawlZap(()=>n,()=>m(t.x,.2,t.z),e-10,e+4,9101,.045,.55,2),this.hold(e+1,5),this.shakeAt(e,4.2),this.distortRing(e+1,t,5.2,28,-.035);const i=this.beamMat(!1);i.uniforms.intensity.value=1.95*fe;const s=this.cyl(.42,.82,7.6,i);s.position.set(t.x,0,t.z),this.root.add(s),this.at({node:s,mat:i},e,e+30,(l,c,h)=>{const d=.35+1.45*O(c/.12)-1.35*c;this.S(l,Math.max(.05,d),1,Math.max(.05,d)),this.P(l,"t",h/Se),this.P(l,"alpha",Math.pow(1-c,1.35))});const a=this.beamMat(!1);a.uniforms.core_col.value.set(1,.97,1),a.uniforms.glow_col.value.set(.82,.55,1),a.uniforms.intensity.value=2.6*fe;const o=this.cyl(.15,.28,7.6,a);o.position.set(t.x,0,t.z),this.root.add(o),this.at({node:o,mat:a},e,e+22,(l,c,h)=>{const d=.4+1.15*O(c/.08)-1.1*c;this.S(l,Math.max(.03,d),1,Math.max(.03,d)),this.P(l,"t",h/Se*1.4),this.P(l,"alpha",Math.pow(1-c,1.6))});for(let l=0;l<5;l++){const c=(l-2)*.36,h=(l%2?1:-1)*.28;this.zap(m(t.x+c*.6,7.4,t.z+h*.6),m(t.x+c,.06,t.z+h),e+l%3,22,9200+l*19,.048,.62)}for(let l=0;l<8;l++){const c=l/8*Bt+.18;this.zap(m(t.x,.08,t.z),m(t.x+Math.cos(c)*3.6,.06,t.z+Math.sin(c)*3.6),e+1,24,9300+l*23,.042,.55)}this.imgFx("lightning_branch",m(t.x,2.5,t.z),e,20,{size:4.8,s0:.75,s1:1.05,intensity:2.2,flicker:!0,erodeAt:.3}),this.pop(e,m(t.x,.7,t.z),3.3,20,3.6),this.impactAt(e,t,2.2),this.groundRing(e+1,t,4.9,36,{thick:.014}),this.groundRing(e+6,t,3.2,30,{thick:.009}),this.rocks(t,22,2.2,7.2,.24,e+1,88,{color:"#282230",hot:R(.75,.35,1),up0:3.5,up1:9}),this.burnCracks(9400,12,e+1,110,152,.52,.04,t),this.at(this.decal("scorch_mark",5.4,m(t.x,.018,t.z),{dark:!0,color:R(.06,.03,.1)}),e+1,158,(l,c)=>{this.S(l,.4+.6*O(c/.08)),this.P(l,"alpha",ht(c,.04,.34)*.82)}),this.at(this.decal("ground_cracks",5.8,m(t.x,.025,t.z),{intensity:1.8,color:R(.65,.32,1),spin:.9}),e+1,154,(l,c)=>{this.S(l,.4+.6*O(c/.08)),this.P(l,"alpha",ht(c,.03,.32))}),this.sparksAt(e+1,m(t.x,.5,t.z),170,.95,{v0:3.5,v1:11.5,gravity:m(0,-8,0),damp:2,size:.07}),this.dustRing(e+2,m(t.x,.22,t.z),26,.9,R(.24,.18,.32),{radial:5.2,size:1.05,life:1.45,alpha:.42}),this.mistAt(e+5,m(t.x,.35,t.z),12,1.35,{dense:!0,emit_r:1.8,v0:.15,v1:.5,gravity:m(0,.3,0),damp:.6,size:1,alpha:.32,c:R(.32,.18,.52),burst:.65});const r=[60,76,94,112];for(let l=0;l<r.length;l++){const c=l*1.7+.4,h=m(t.x+Math.cos(c)*.4,.08,t.z+Math.sin(c)*.4),d=m(t.x+Math.cos(c+.9)*2.5,.1,t.z+Math.sin(c+.9)*2.5);this.zap(h,d,r[l],14,9600+l*41,.026,.45)}this.lightPos=m(t.x,2.5,t.z),this.dark=[[0,1],[8,.58],[e-1,.46],[e+1,1.5],[e+26,.82],[164,1]]}});const U0={cmp_oath_cleave:{type:"slash",hits:[12],cue:"slashes"},cmp_twin_flurry:{type:"slash",hits:[7,13,19],cue:"slashes"},cmp_note_shot:{type:"arcane",hits:[22],cue:"mist"},cmp_sanctum_ward:{type:"blunt",hits:[40],cue:"holypush"},cmp_frost_bloom:{type:"frost",hits:[40],cue:"icewave"},cmp_moonwell:{type:"frost",hits:[44],cue:"orb"},cmp_moth_requiem:{type:"arcane",hits:[44],cue:"moths"},cmp_lotus_domain:{type:"arcane",hits:[44],cue:"petals"},cmp_astral_vigil:{type:"holy",hits:[30,38,47,55,64,90],cue:"rain"},cmp_penitent_maelstrom:{type:"ink",hits:[40],cue:"ink"},try_penitent_maelstrom:{type:"ink",hits:[40],cue:"ink"},cmp_shield_bash:{type:"blunt",hits:[8],cue:"holypush"},cmp_ember_bolt:{type:"fire",hits:[20],cue:"fireball"},cmp_frost_lance:{type:"frost",hits:[16],cue:"icewave"},cmp_static_chain:{type:"shock",hits:[10],cue:"bolt"},cmp_parry_flash:{type:"blunt",hits:[3],cue:"dash"},cmp_bleed_mark:{type:"slash",hits:[6],cue:"slashes"},cmp_perfect_dodge:{type:"slash",hits:[10],cue:"dash"},cmp_vow_brand:{type:"holy",hits:[34],cue:"beam"},rime_trail:{type:"frost",hits:[34],cue:"icewave"},hoarfrost_field:{type:"frost",hits:[32],cue:"icewave"},snowbloom_field:{type:"frost",hits:[16],cue:"icewave"},vesper_clock:{type:"holy",hits:[75,96,117,160],cue:"beam"},storm_legs:{type:"shock",hits:[60,100,133],cue:"bolt"},pyre_star:{type:"fire",hits:[40],cue:"fireball"},heaven_needle:{type:"crit",hits:[54,96],cue:"speed"},blood_rosary:{type:"slash",hits:[59,65,71,77,83,89,95],cue:"arrows"},gem_glacier_lotus:{type:"frost",hits:[44,122],cue:"icewave"},gem_crimson_cleave:{type:"fire",hits:[28,38],cue:"slashes"},gem_violet_cataclysm:{type:"shock",hits:[38,60,76],cue:"bolt"},ember_bolt:{type:"fire",hits:[20],cue:"fireball"},ember_split:{type:"fire",hits:[22],cue:"fireball"},burn_patch:{type:"fire",hits:[20],cue:"fireball"},frost_lance:{type:"frost",hits:[16],cue:"icewave"},chill_nova:{type:"frost",hits:[12],cue:"icewave"},oath_cleave:{type:"slash",hits:[12],cue:"slashes"},shield_bash:{type:"blunt",hits:[8],cue:"holypush"},vow_brand:{type:"holy",hits:[34],cue:"beam"},twin_flurry:{type:"slash",hits:[7,13,19],cue:"slashes"},backstep_knives:{type:"pierce",hits:[20,23,26],cue:"arrows"},bleed_mark:{type:"slash",hits:[6],cue:"slashes"},note_shot:{type:"arcane",hits:[22],cue:"mist"},chord_ring:{type:"arcane",hits:[8,22,36],cue:"mist"},static_chain:{type:"shock",hits:[10],cue:"bolt"},parry_flash:{type:"blunt",hits:[3],cue:"dash"},perfect_dodge:{type:"slash",hits:[10],cue:"dash"},star_verdict:{type:"holy",hits:[44],cue:"beam"},lotus_domain:{type:"arcane",hits:[44],cue:"petals"},cinder_nova:{type:"fire",hits:[36],cue:"fireball"},frost_bloom:{type:"frost",hits:[40],cue:"icewave"},crimson_waltz:{type:"slash",hits:[22,31,40,49,58,67,80],cue:"slashes"},sanctum_ward:{type:"blunt",hits:[40],cue:"holypush"},knell_thunder:{type:"shock",hits:[30,54,78],cue:"bolt"},astral_vigil:{type:"holy",hits:[30,38,47,55,64,90],cue:"rain"},moth_requiem:{type:"arcane",hits:[44],cue:"moths"},moonwell:{type:"frost",hits:[44],cue:"orb"},penitent_maelstrom:{type:"ink",hits:[40],cue:"ink"},vesper_gale:{type:"slash",hits:[30],cue:"wave"},penance_slam:{type:"blunt",hits:[36],cue:"fall"},flash_step:{type:"shock",hits:[24,44,50,56],cue:"dash",cuts:!0},ember_volley:{type:"pierce",hits:[32,38,44,50],cue:"arrows"},red_verdict:{type:"crit",hits:[40],cue:"speed"},choir_mist:{type:"arcane",hits:[44],cue:"mist"},censer_rite:{type:"smoke",hits:[36],cue:"smoke"},rift_cleave:{type:"slash",hits:[30],cue:"slashes"},rift_maw:{type:"arcane",hits:[116],cue:"orb"},rift_snap:{type:"slash",hits:[31],cue:"slashes"},judgement_cut:{type:"slash",hits:[24,30,35,40,44,48,52,70],cue:"slashes"},sky_parting:{type:"blunt",hits:[30],cue:"dash"},glass_requiem:{type:"crit",hits:[40],cue:"speed"}},Bv={slash:"รอยฟัน",blunt:"กระแทก",pierce:"ปักทะลุ + ติดไฟ",fire:"ติดไฟ (เผาต่อเนื่อง)",frost:"แช่แข็ง → แตก",shock:"ช็อตไฟฟ้า (กระตุก)",holy:"ตราศักดิ์สิทธิ์",arcane:"ตราเวท + กลีบลอยวน",ink:"คำสาปหมึก",crit:"คริติคอล",smoke:"ควันพิษ (ดาเมจต่อเนื่อง)"},Vv=n=>{var t;return Bv[(t=U0[n])==null?void 0:t.type]||""};function Lh(n,t,e){const i=document.createElement("canvas");i.width=256,i.height=128;const s=i.getContext("2d");s.font=`900 ${e?74:58}px "Noto Sans Thai", Inter, system-ui, sans-serif`,s.textAlign="center",s.textBaseline="middle",s.lineWidth=e?12:9,s.strokeStyle="rgba(10,6,8,0.95)",s.strokeText(n,128,66),s.fillStyle=t,s.fillText(n,128,66);const a=new Ei(i);return a.colorSpace=li,a}Object.assign(wi.prototype,{buildHit(n){const t=U0[n]||{type:"slash",hits:[30],cue:"slashes"},e=new wi(n,null);this.core=e.core.clone(),this.main=e.main.clone(),this.glow=e.glow.clone(),e.dispose();const i=t.type,s=t.hits,a=s[0],o=s[s.length-1];this.total=o+150;const r=pe(n.length*977+13),l=m(0,1.35,0),c=m(-.36,1.35,.05),h=m(-4.2,1.2,0);this.lightPos=m(-1.4,2.2,1.4);const d=new Ht;this.root.add(d);const u=new Gn({color:"#4a3426",roughness:.85}),f=new Gn({color:"#8f7a58",roughness:.95,emissive:new dt(0,0,0)}),_=(b,E,S,M,L,U=0,k=0)=>{const N=new st(b,E);return N.position.set(S,M,L),N.rotation.set(U,0,k),d.add(N),N};_(new ni(.5,.56,.12,24),u,0,.06,0),_(new ni(.07,.08,1,10),u,0,.6,0),_(new jl(.33,.62,6,16),f,0,1.38,0),_(new Vn(.25,20,14),f,0,2.08,0),_(new ni(.05,.05,1.45,8),u,0,1.62,0,Math.PI/2),_(new Ur(.335,.025,6,24),u,0,1.12,0,Math.PI/2),_(new Ur(.31,.025,6,24),u,0,1.66,0,Math.PI/2);const v=f.color.clone(),g={fire:R(.16,.1,.07),frost:R(.32,.5,.75),ink:R(.12,.08,.1),smoke:R(.35,.3,.42),shock:v,holy:v,arcane:v,slash:v,blunt:v,pierce:R(.3,.2,.14),crit:v}[i]||v,p=i==="frost",x=this.core.clone(),w=new dt;this.at({node:d},0,this.total,(b,E,S)=>{let M=0,L=0;for(const k of s){const N=S-k;if(N<0)continue;const Y=i==="crit"?2.2:i==="blunt"?2:1;p&&S>a+4||(M+=Y*Math.exp(-N/8)*Math.cos(N*.45)),L+=Math.exp(-N/3)}i==="shock"&&S>a&&S<o+70&&(M+=(Math.sin(S*3.1)*.5+Math.sin(S*5.7)*.5)*.35*(1-(S-a)/(o+70-a))),d.position.x=Math.max(0,M)*.16,d.rotation.z=-M*.14;const U=At(a,a+25,S)*(1-At(this.total-50,this.total-10,S));w.copy(v).lerp(g,U),f.color.copy(w),f.emissive.copy(x).multiplyScalar(Math.min(2.5,L*1.6)),(i==="fire"||i==="pierce")&&f.emissive.add(w.setRGB(1,.35,.05).multiplyScalar(U*(.25+.12*Math.sin(S*.6)))),i==="shock"&&f.emissive.add(w.setRGB(.3,.45,1).multiplyScalar(U*(Math.sin(S*2.3)>.4?.8:.05))),i==="frost"&&f.emissive.add(w.setRGB(.04,.1,.2).multiplyScalar(U))}),this.at(this.shape(0,1.1,m(0,.04,0),!0,{thick:.004,dash:24,intensity:1.2}),0,this.total,(b,E,S)=>{this.P(b,"spin",S*.01),this.P(b,"alpha",ht(E,.05,.1)*.7)});const y=t.cue;if(y==="slashes"||y==="wave")s.forEach((b,E)=>{const S=E===s.length-1&&s.length>1;this.slashArc(S?1.6:1.1,S?.6:.42,160,1+E%3*.3,E*2.1+2.4,(E%2*2-1)*.5,b-5,b+16,this.core,this.main,3.4)}),y==="wave"&&this.sprayAt(a-6,h.clone().add(m(2,0,0)),16,{dir:m(1,.1,0),spread:10,v0:12,v1:18,life:.35,g:-1});else if(y==="fireball")this.fireBolt(h.clone(),c.clone(),a-18,18,1.2,m(0,0,.4),{head:.7,w:.1});else if(y==="arrows")s.forEach((b,E)=>this.fireBolt(h.clone().add(m(0,.2*E,0)),c.clone().add(m(0,(E-1.5)*.18,E%2*.12)),b-14,14,1.6,m(0,0,0),{head:.4,w:.05}));else if(y==="bolt")s.forEach((b,E)=>this.bolt(m(0,.4,0),b-1,b+12,6,.08,7+E));else if(y==="beam"||y==="rain")if(y==="beam"){const b=this.beamMat(!1),E=this.cyl(.35,.6,7,b);this.root.add(E),this.at({node:E,mat:b},a-4,a+46,(S,M,L)=>{const U=.3+1.1*O(M/.1)-.8*ee((M-.2)/.8,0,1);this.S(S,U,1,U),this.P(S,"t",L/Se),this.P(S,"intensity",1.6),this.P(S,"alpha",ht(M,.05,.4))})}else s.forEach(b=>{const E=this.addPath([m(r.range(-.3,.3),6,r.range(-.3,.3)),m(0,1.6,0)],b-4,b,b+2,b+14,.04);E.taper=!1});else if(y==="icewave"||y==="orb")this.at(this.shape(0,1,m(0,.06,0),!0,{thick:.012,glow_w:.08,intensity:3}),a-20,a+2,(b,E)=>{this.S(b,5-4.3*O(E)),this.P(b,"alpha",E)}),y==="orb"&&this.sparksAt(a-24,l,70,.45,{emit_r:2.6,radial:-5.5,v0:0,v1:.2,gravity:m(0,0,0),damp:.1,burst:.3,tex:"dot",size:.06});else if(y==="holypush"||y==="fall"){const b=this.addPath([m(-.6,6.5,0),m(-.6,.5,0)],a-10,a,a+1,a+10,.14);if(b.taper=!1,y==="holypush"){const E=this.beamMat(!0);E.uniforms.hex.value=7;const S=this.cyl(0,1,1,E,!0);S.position.x=-1.6,this.root.add(S),this.at({node:S,mat:E},a-16,a+30,(M,L,U)=>{this.S(M,1.8*O(L/.3)),this.P(M,"t",U/Se),this.P(M,"alpha",ht(L,.05,.5))})}}else if(y==="ink"||y==="petals"||y==="moths"||y==="mist"||y==="smoke"){const b=y==="moths"?"moth":y==="petals"?"petal":"dot";y==="ink"||y==="smoke"||y==="mist"?this.mistAt(a-24,l,18,1.4,{dense:y!=="mist",emit_r:2.4,radial:-2,v0:0,v1:.2,gravity:m(0,0,0),damp:.2,size:1.1,alpha:.5,c:y==="ink"?R(.08,.02,.03):this.main,col2:this.glow.clone().multiplyScalar(.5),burst:.4}):this.sparksAt(a-24,l,50,.5,{emit_r:2.4,radial:-5,v0:0,v1:.3,gravity:m(0,0,0),damp:.2,burst:.3,tex:b,size:.22,spin:300})}else if(y==="dash"){const b=this.addPath([m(-4.5,1.1,.4),m(3.5,1.1,.4)],a-4,a,a+2,a+20,.1);b.taper=!1,this.bolt(m(0,.2,0),a-3,a+6,3,.05,9)}else y==="speed"&&(this.at(this.shape(6,6,l,!1,{count:110,thick:.0016,glow_w:.012,intensity:1.4}),0,a,(b,E)=>{this.P(b,"radius",.8-.55*O(E)),this.P(b,"alpha",ht(E,.25,.02)*.8)}),this.slashArc(1.8,.7,130,1.3,.3,1.25,a-4,a+20,this.core,this.main,4),this.slashArc(1.8,.7,130,1.3,3.4,-1.25,a-2,a+22,this.core,this.main,4));const P={fire:"#ffb347",pierce:"#ffb347",frost:"#9fe3ff",shock:"#b9c8ff",holy:"#ffe28a",arcane:"#f0a8ff",ink:"#ff5a5a",crit:"#ff2f4b",smoke:"#d4a8ff",slash:"#ffffff",blunt:"#ffffff"}[i];s.forEach((b,E)=>{const S=i==="crit"||t.cuts&&E===s.length-1||s.length>3&&E===s.length-1,M=c.clone().add(m(0,r.range(-.25,.3),r.range(-.15,.15)));this.at(this.shape(3,S?1.6:.9,M,!1,{intensity:S?4:3.4}),b,b+12,(W,J)=>{this.S(W,.5+1.2*O(J/.25)),this.P(W,"alpha",Math.pow(1-J,1.4)),this.P(W,"spin",J*.6)}),this.sprayAt(b,M,S?26:12,{dir:m(-1,.4,0),spread:55,v0:3,v1:S?10:7,life:.45}),this.shakeAt(b,S?5:i==="blunt"?4:1.6);const L=Math.round((S?2.6:1)*r.range(180,260)*(i==="blunt"?1.8:1)),U=(S?"!":"")+L.toLocaleString("en-US"),k=new fn({map:Lh(U,S?"#ff2f4b":P,S),transparent:!0,depthTest:!1,depthWrite:!1}),N=new In(k);N.renderOrder=10,this.root.add(N);const Y=r.range(-.5,.5);this.at({node:N},b+1,b+60,(W,J)=>{const X=J<.08?1.6-.6*(J/.08):1,nt=(S?1.25:.8)*X;N.scale.set(nt*1.4,nt*.7,1),N.position.set(-.2+Y*.4,2+.5*O(J)+E%3*.12,.3+Y),k.opacity=1-At(.6,1,J)}),S&&(this.hold(b+1,5),this.invert(b+1,b+1,R(1,.9,.9)))});const A=o+110;if((i==="slash"||i==="crit"||t.cuts)&&((t.cuts?s.slice(1):s).forEach((E,S)=>{const M=r.range(-.9,.9),L=i==="crit"?.75:.5,U=c.clone().add(m(-.04,r.range(-.25,.3),r.range(-.1,.1))),k=m(0,Math.sin(M)*L,Math.cos(M)*L);this.cutLine(U.clone().sub(k),U.clone().add(k),E,20,i==="crit"?.06:.045);const N=this.addPath([U.clone().sub(k.clone().multiplyScalar(.8)),U.clone().add(k.clone().multiplyScalar(.8))],E+2,E+4,E+20,A,.016);N.taper=!1,N.gain=.55,i==="crit"&&this.cutLine(U.clone().sub(m(0,k.z,-k.y)),U.clone().add(m(0,k.z,-k.y)),E+2,22,.06),this.sparksAt(E,U,16,.9,{dir:m(-.6,.6,0),spread:50,v0:1,v1:3,gravity:m(0,-6,0),damp:1,tex:"dot",size:.05,c0:R(.5,.05,.06),c1:R(.35,.03,.04),c2:R(.15,.01,.02)})}),i==="crit"&&(this.at(this.shape(7,1.3,c.clone().add(m(-.1,0,0)),!1,{thick:.006,glow_w:.04,intensity:3,noDepth:!0}),a,a+50,(E,S)=>this.P(E,"alpha",1-At(.6,1,S))),this.shards(c,22,.6,3,.18,a+50,50,this.core,this.main,1.5))),i==="blunt"&&(this.at(this.shape(0,1,c,!1,{thick:.012,glow_w:.09,intensity:3}),a,a+22,(b,E)=>{this.S(b,.3+2.2*O(E)),this.P(b,"alpha",Math.pow(1-E,1.5))}),this.dustRing(a,m(0,.2,0),18,.5,R(.24,.2,.17),{radial:4,size:.9,life:1.4,alpha:.5}),this.rocks(m(.1,1.2,0),9,1.5,4,.08,a,70,{color:"#6b5a44",hot:R(.2,.12,.05),up0:1,up1:4}),this.at(this.shape(3,.5,m(0,2.5,0),!1,{intensity:2.4}),a+6,a+80,(b,E,S)=>{b.node.position.set(Math.cos(S*.15)*.35,2.45,Math.sin(S*.15)*.35),this.P(b,"alpha",ht(E,.1,.3))}),this.at(this.shape(3,.45,m(0,2.5,0),!1,{intensity:2.4}),a+6,a+80,(b,E,S)=>{b.node.position.set(Math.cos(S*.15+Math.PI)*.35,2.5,Math.sin(S*.15+Math.PI)*.35),this.P(b,"alpha",ht(E,.1,.3))})),i==="pierce"&&s.forEach((b,E)=>{const S=new bn({color:R(1.6,.7,.2),transparent:!0}),M=new st(new ni(.018,.018,.6,6),S);M.rotation.z=Math.PI/2+(E-1.5)*.12,M.position.copy(c).add(m(-.22,(E-1.5)*.18,E%2*.12)),this.root.add(M),this.at({node:M},b,A,(L,U)=>S.opacity=1-At(.7,1,U))}),i==="fire"||i==="pierce"){for(let b=0;b<5;b++)this.mistAt(a+4+b*18,l.clone().add(m(0,-.2,0)),9,1.1,{emit_r:.32,spread:15,v0:.8,v1:1.6,gravity:m(0,1,0),damp:.4,size:.42,alpha:.22,c:R(.9,.28,.04),col2:R(1,.62,.15),burst:.2});this.sparksAt(a+2,l,60,2,{emit_r:.35,spread:25,v0:.6,v1:1.6,gravity:m(0,.6,0),damp:.3,burst:.05,tex:"dot",size:.05,jitter:1.5}),this.smokeAt(a+30,m(0,2.1,0),10,2.4,R(.12,.09,.08),.3,{alpha:.5}),this.heatHaze(a,A,m(0,1.8,0),1.8,.006)}if(i==="frost"){const b=this.beamMat(!0);b.uniforms.intensity.value=1.5*fe;const E=new Ht;this.root.add(E);const S=[];for(let L=0;L<22;L++){const U=r.range(.25,2.05),k=r.range(Math.PI*.5,Math.PI*1.5)+r.range(-.6,.6),N=U>1.85?.22:U<.9?.1:.32,Y=new st(Ea(),b);Y.position.set(Math.cos(k)*N,U,Math.sin(k)*N),Y.lookAt(m(Math.cos(k)*3,U+r.range(-.5,1),Math.sin(k)*3)),Y.rotateX(Math.PI/2),E.add(Y),S.push({mesh:Y,h:r.range(.15,.38),t:a+2+r.f()*14})}const M=A-30;this.at({node:E,mat:b},a,M+8,(L,U,k)=>{for(const Y of S){const W=O((k-Y.t)/8);Y.mesh.scale.set(Y.h*.35*Math.max(.001,W),Y.h*Math.max(.001,W),Y.h*.35*Math.max(.001,W))}const N=ee((k-M)/8,0,1);this.P(L,"alpha",(1+1.2*ue(k,a+6,8))*(1-N))}),this.mistAt(a+4,l,12,2.4,{dense:!0,emit_r:.5,spread:40,v0:.1,v1:.3,gravity:m(0,-.05,0),damp:.5,size:.8,alpha:.3,c:R(.6,.8,.95),col2:R(.25,.4,.6),burst:.3}),this.shards(l,26,1,4,.12,M,50,this.core,this.main,2.5),this.sparksAt(M,l,80,1,{v0:2,v1:5,gravity:m(0,-5,0),damp:1.5,size:.06}),this.shakeAt(M,2)}if(i==="shock"){for(let b=0;b<3;b++){const E=this.addPath([],a,a+1,A-30,A-10,.025);E.instant=!0,E.noHead=!0;const S=new Ht;this.root.add(S),this.at({node:S},a,A-10,(M,L,U)=>{const k=Math.floor(U/2);if(M.step===k)return;M.step=k;const N=pe(k*41+b*7),Y=[];let W=N.range(.6,2),J=N.f()*Bt;for(let X=0;X<7;X++){J+=N.range(.3,.8),W+=N.range(-.25,.25);const nt=W>1.85?.28:.37;Y.push(m(Math.cos(J)*nt+d.position.x,ee(W,.3,2.3),Math.sin(J)*nt))}E.pts=N.f()<.75?Y:[]})}this.sparksAt(a,l,50,1.8,{emit_r:.4,v0:.5,v1:2,gravity:m(0,-2,0),damp:1,burst:.1,tex:"dot",size:.04})}if(i==="holy"&&(this.at(this.shape(1,.9,l.clone().add(m(-.45,.1,0)),!1,{count:18,skip:5,thick:.007,intensity:2.6}),a,A,(b,E,S)=>{this.P(b,"reveal",O(E/.15)),this.P(b,"spin",S*.02),this.P(b,"alpha",ht(E,.02,.2))}),this.sparksAt(a,m(0,.2,0),60,2.2,{emit_r:.6,spread:12,v0:.6,v1:1.6,gravity:m(0,.3,0),damp:.2,burst:.3,tex:"star",size:.12})),i==="arcane"){this.at(this.shape(5,.8,l.clone().add(m(-.45,.15,0)),!1,{thick:.006,intensity:2.6}),a,A,(L,U,k)=>{this.P(L,"reveal",O(U/.2)),this.S(L,.8+.2*Math.cos(k*.12),1,1),this.P(L,"alpha",ht(U,.02,.25))});const b=14,E=this.sprites(b,t.cue==="moths"?"moth":"petal"),S=Array.from({length:b},()=>({a:r.f()*Bt,y:r.range(.5,2.2),r:r.range(.55,.85),w:r.range(.04,.07)})),M=new dt;this.at({node:E.node,mat:E.mat},a,A,(L,U,k)=>{for(let N=0;N<b;N++){const Y=S[N],W=Y.a+k*Y.w;E.pos.setXYZ(N,Math.cos(W)*Y.r+d.position.x,Y.y+.1*Math.sin(k*.1+N),Math.sin(W)*Y.r),M.copy(this.main).multiplyScalar(1.8),E.col.setXYZW(N,M.r,M.g,M.b,ht(U,.1,.3)),E.par.setXYZW(N,.18,W,1,t.cue==="moths"?.3+.7*Math.abs(Math.cos(k*.5+N)):1)}E.pos.needsUpdate=E.col.needsUpdate=E.par.needsUpdate=!0}),t.cue==="mist"&&this.mistAt(a,l,14,2.6,{emit_r:.6,v0:.1,v1:.3,damp:.5,size:.9,alpha:.4,c:this.main,col2:this.glow,burst:.4})}if(i==="ink"){const b=this.ink({mode:1,spread:.1,col:R(.03,.01,.015),edge:R(1.8,.15,.1)});b.uniforms.billboard=I(!0),b.vertexShader=tn;const E=new st(new zt(1.4,1.4),b);E.position.copy(c).add(m(-.08,.05,0)),E.renderOrder=5,this.root.add(E),this.at({node:E,mat:b},a,A,(S,M)=>{this.P(S,"spread",.15+.5*O(M/.08)),this.P(S,"alpha",1-At(.7,1,M))}),this.sparksAt(a+4,c,26,1.6,{emit_r:.3,dir:m(0,-1,0),spread:20,v0:.1,v1:.5,gravity:m(0,-2.5,0),damp:.5,burst:.2,tex:"dot",size:.08,mix:!0,c0:R(.05,.01,.02),c1:R(.05,.01,.02),c2:R(.05,.01,.02)}),this.smokeAt(a+6,l,8,2.4,R(.06,.015,.02),.35,{col2:R(.32,.03,.04),alpha:.5})}if(i==="smoke")for(let b=0;b<4;b++)this.smokeAt(a+b*22,l,9,2.4,R(.3,.18,.4),.5,{col2:R(.75,.45,.95),alpha:.55});if(["fire","pierce","smoke","ink"].includes(i))for(let b=1;b<=3;b++){const E=o+b*26,S=String(Math.round(r.range(30,55))),M=new fn({map:Lh(S,P,!1),transparent:!0,depthTest:!1,depthWrite:!1}),L=new In(M);L.renderOrder=10,this.root.add(L),this.at({node:L},E,E+45,(U,k)=>{L.scale.set(.75,.38,1),L.position.set(.25,1.9+.45*O(k),.35),M.opacity=1-At(.55,1,k)}),this.at(this.shape(2,.9,l,!1,{intensity:1.6}),E,E+14,(U,k)=>this.P(U,"alpha",Math.sin(Math.PI*k)*.8))}this.dark=[[0,1],[a-2,.75],[a+1,1.3],[a+20,1],[this.total,1]]}});function Gv(){const n=new Ht,t=document.createElement("canvas");t.width=t.height=512;const e=t.getContext("2d"),i=pe(77);e.fillStyle="#3a3530",e.fillRect(0,0,512,512);const s=4,a=512/s;for(let h=0;h<s;h++)for(let d=0;d<s;d++){const u=46+Math.floor(i.f()*26);e.fillStyle=`rgb(${u+6},${u},${u-6})`,e.fillRect(h*a+3,d*a+3,a-6,a-6);for(let f=0;f<40;f++){const _=30+Math.floor(i.f()*40);e.fillStyle=`rgba(${_},${_-3},${_-6},0.35)`,e.fillRect(h*a+i.f()*a,d*a+i.f()*a,2+i.f()*10,2+i.f()*6)}}e.strokeStyle="rgba(15,12,10,0.6)",e.lineWidth=2;for(let h=0;h<6;h++){e.beginPath();let d=i.f()*512,u=i.f()*512;e.moveTo(d,u);for(let f=0;f<5;f++)d+=i.range(-30,30),u+=i.range(-30,30),e.lineTo(d,u);e.stroke()}const o=new Ei(t);o.colorSpace=li,o.wrapS=o.wrapT=Si,o.repeat.set(10,10),o.anisotropy=4;const r=new st(new zt(40,40),new Gn({map:o,roughness:.88,color:"#c8bcb0"}));r.rotation.x=-Math.PI/2,r.position.y=.003,n.add(r);const l=new Gn({color:"#4a4440",roughness:.95,flatShading:!0});for(let h=0;h<10;h++){const d=h/10*Bt+.3,u=10+i.f()*2,f=i.f()<.3?1.5+i.f()*2:6+i.f()*2,_=new Ht;_.position.set(Math.cos(d)*u,0,Math.sin(d)*u),_.userData.pillar=!0;const v=new st(new ni(.55,.65,f,8),l);v.position.y=f/2;const g=new st(new Wn(1.5,.3,1.5),l);g.position.y=.15,_.add(v,g),n.add(_)}for(let h=0;h<14;h++){const d=i.f()*Bt,u=6+i.f()*6,f=new st(new qr(.2+i.f()*.4,0),l);f.position.set(Math.cos(d)*u,.1,Math.sin(d)*u),f.rotation.set(i.f()*3,i.f()*3,0),n.add(f)}const c=new P0("#8fa4d8",1.1);return c.position.set(-6,10,4),n.add(c,new T0("#5d6482","#2a221c",.7)),n}class Hv{constructor(t){this.engine=t,this.seq=null,this.pass=new F0(Nv),t.composer.insertPass(this.pass,1),this.pass.enabled=!1,this.stage=Gv(),this.stage.visible=!1,t.scene.add(this.stage),this._v=new F,this._size=new tt}get total(){return this.seq?Math.ceil(this.seq.total+this.seq.holdLen):0}load(t){return this.unload(),this.seq=new wi(t,this.engine.camera),this.engine.scene.add(this.seq.root),this.pass.enabled=!0,this.stage.visible=!0,this.total}unload(){this.seq&&this.seq.dispose(),this.seq=null,this.pass.enabled=!1,this.stage.visible=!1,this.engine.shakeOffset&&this.engine.shakeOffset.set(0,0,0)}project(t){const e=this._v.copy(t).project(this.engine.camera);return new tt((e.x*.5+.5)*this._size.x,(e.y*.5+.5)*this._size.y)}evaluate(t){const e=this.seq;if(!e)return;const i=ee(t,0,this.total),s=e.warp(i);e.tick(s);const a=e.postState(s);this.pass.uniforms.uInvert.value=a.invert,a.tint&&this.pass.uniforms.uInvTint.value.copy(a.tint);const o=this.engine;o.camera.updateMatrixWorld(),o.renderer.getDrawingBufferSize(this._size);const r=this.pass.uniforms;r.uRes.value.copy(this._size),r.uTime.value=s/Se,r.uBright.value=a.bright;let l=0;for(const v of e.rings){const g=s-v.t;if(g<0||g>v.dur||l>=8)continue;const p=g/v.dur,x=Math.max(.05,.6*v.maxR*O(p)),w=this.project(v.pos),y=this.project(v.pos.clone().add(m(x,0,0))).sub(w),P=this.project(v.pos.clone().add(m(0,0,x))).sub(w);r.uRingA.value[l].set(w.x,w.y,y.x,y.y),r.uRingB.value[l].set(P.x,P.y,.23,v.strength*Math.pow(1-p,1.2)),l++}r.uRingN.value=l;let c=0;for(const v of e.hazes){if(s<v.t0||s>v.t1||c>=4)continue;const g=(s-v.t0)/Math.max(1,v.t1-v.t0),p=this.project(v.pos),x=this.project(v.pos.clone().add(this._camRight().multiplyScalar(v.size*.5))).sub(p);r.uHaze.value[c].set(p.x,p.y,Math.max(8,x.length()),v.strength*ht(g,.1,.35)),c++}r.uHazeN.value=c;const h=o.camera.position.x,d=o.camera.position.z,u=Math.hypot(h,d)||1;for(const v of this.stage.children)if(v.userData.pillar){const g=Math.hypot(v.position.x,v.position.z)||1;v.visible=(v.position.x*h+v.position.z*d)/(g*u)<.2}const f=this._size.y;let _=0;for(const v of e.cuts){if(s<v.gap[0][0]-1||s>v.gap[v.gap.length-1][0]+1||_>=4)continue;const g=this.project(v.pos);r.uCutA.value[_].set(g.x,g.y,v.ang,v.half*f),r.uCutB.value[_].set(De(v.gap,s)*f,De(v.slide,s)*f,De(v.reveal,s),De(v.glow,s)),_++}r.uCutN.value=_,r.uRiftCol.value.copy(e.main),r.uPartA.value.set(0,0,0,0);for(const v of e.parts){if(s<v.str[0][0]||s>v.str[v.str.length-1][0])continue;const g=this.project(v.from),p=this.project(v.to),x=g.clone().add(p).multiplyScalar(.5),w=p.clone().sub(g);r.uPartA.value.set(x.x,x.y,Math.atan2(w.y,w.x),De(v.str,s)*f),r.uPartB.value.set(v.width*f,w.length()*.5+.05*f,De(v.glow,s),0)}if(r.uAberr.value=e.aberr.length?De(e.aberr,s):0,e.jcut){const v=e.jcut,g=this._size.x*.5,p=this._size.y*.5;let x=0;for(const w of v.lines){const y=s-w.t,P=y<0?0:Math.min(1,y/1.5)*(1+3*Math.exp(-y/3))*(1-At(v.fade0,v.fade1,s));if(w.wa){const A=this.project(w.wa),b=this.project(w.wb);r.uJL.value[x].set(A.x,A.y,Math.atan2(b.y-A.y,b.x-A.x),P)}else r.uJL.value[x].set(g+w.x*f,p+w.y*f,w.ang,P);x++}r.uJ.value.set(s>v.fade1?0:x,De(v.fall,s),De(v.shift,s),De(v.desat,s))}else r.uJ.value.set(0,0,0,0);if(e.shatter){const v=this.project(e.shatter.pos);r.uShat.value.set(v.x,v.y,De(e.shatter.edge,s),De(e.shatter.prog,s)),r.uShatFall.value=e.shatter.fall?De(e.shatter.fall,s):0,r.uShatAlpha.value=e.shatter.alpha?De(e.shatter.alpha,s):1}else r.uShat.value.set(0,0,0,0),r.uShatFall.value=0;if(e.portal){const v=e.portal,g=this.project(v.pos);r.uPortA.value.set(g.x,g.y,v.ang*Math.PI/180,De(v.half,s)*f),r.uPortB.value.set(De(v.width,s)*f,De(v.blob,s),De(v.glow,s),0),r.uPortC.value.set(De(v.hair,s),De(v.radius,s)*f,0,0)}else r.uPortB.value.set(0,0,0,0);if(r.uDesat.value=e.desat?De(e.desat,s):0,r.uDesatTint.value.copy(e.desatTint),e.vig?(r.uVig.value.set(De(e.vig.keys,s),e.vig.kind,0,0),r.uVigCol.value.copy(e.vig.col),e.vig.tex&&(r.uVigTex.value=ji(e.vig.tex))):r.uVig.value.set(0,0,0,0),o.shakeOffset){const v=a.shake*.012,g=Math.sin(i*1.91)*.6+Math.sin(i*3.37+1.3)*.4,p=Math.sin(i*2.53+.7)*.6+Math.sin(i*4.11+2.1)*.4;o.shakeOffset.copy(this._camRight().multiplyScalar(g*v)).add(this._camUp().multiplyScalar(p*v))}o.effectLight&&(o.effectLight.color.copy(e.main),o.effectLight.intensity=Math.min(60,18+a.flash*50),o.effectLight.position.copy(e.lightPos||m(0,1.3,0))),o.impactLight&&(o.impactLight.intensity=0)}_camRight(){return new F().setFromMatrixColumn(this.engine.camera.matrixWorld,0).normalize()}_camUp(){return new F().setFromMatrixColumn(this.engine.camera.matrixWorld,1).normalize()}}const ie=new ov(document.getElementById("threeContainer")),Hs=new Hv(ie);let ki=null,rs=!1;const N0=()=>ki?Hs.total:vt.totalFrames;let vt=B0(Xs[0]);var Fh,kh;let je=((Fh=vt.layers[2])==null?void 0:Fh.id)||((kh=vt.layers[0])==null?void 0:kh.id)||null,Fs="seq",pr="all",mr="all",pa="sizeOverLife",os=!0,ne=34,O0=1,z0=!0,gr=!1,as=null,va=.35,ks=!0,Hi=[];const Ws=[],Or=[];function qi(n){return JSON.parse(JSON.stringify(n))}function B0(n){return{name:n.name.replace(/\s+/g,""),fps:60,totalFrames:n.totalFrames||140,layers:n.layers.map(t=>({...qi(t),id:`L_${Math.random().toString(36).slice(2,8)}`}))}}function Qi(){Ws.push(qi(vt)),Ws.length>35&&Ws.shift(),Or.length=0}function fi(n,t=!1){const e=document.getElementById("toast");e.textContent=n,e.style.borderColor=t?"#ef4444":"#34d399",e.style.color=t?"#fecaca":"#d1fae5",e.classList.add("show"),clearTimeout(fi._t),fi._t=setTimeout(()=>e.classList.remove("show"),3200)}function Mi(n=!0){var e;ki&&Wv(),document.getElementById("compTitle").value=vt.name,document.getElementById("compMeta").textContent=`COMPOSITION / ${vt.layers.length} LAYERS · ${vt.fps} FPS · ACES BLOOM (T:0.85)`;const t=document.getElementById("frameScrubber");t.max=vt.totalFrames,t.value=Math.floor(ne),vt.layers.some(i=>i.id===je)||(je=((e=vt.layers[0])==null?void 0:e.id)||null),n&&ie.rebuildLayers(vt.layers),ie.evaluate(vt.layers,ne),Aa(),ya()}function ec(n){const t=Nn.find(a=>a.id===n);if(!t)return;const e=!ki;ki=n,Hs.load(rs?`hit:${n}`:n),ie.vfxRoot.visible=!1;const i=document.getElementById("btnHitView");i.style.display="block",i.classList.toggle("on",rs),i.textContent=rs?"✦ กลับไปดูท่า":"🎯 ดูหุ่นโดนท่านี้",e&&V0(),ne=0,os=!0,document.getElementById("btnPlay").textContent="⏸ หยุด";const s=document.getElementById("frameScrubber");s.max=Hs.total,document.getElementById("compTitle").value=t.name,document.getElementById("compMeta").textContent=`SEQUENCE · ${t.th} · ${Hs.total} F @ 60 FPS`,Yv(t),pn()}function V0(){var t;const n=ie.camera.aspect<1?1.75:1;rs?(ie.camera.position.set(-2.6*n,1.5+.9*n,4.4*n),ie.controls.target.set(-.2,1.35,0)):(t=Nn.find(e=>e.id===ki))!=null&&t.small&&!String(ki).startsWith("cmp_")?(ie.camera.position.set(2.4+3.6*n,1.4+1.6*n,6.4*n),ie.controls.target.set(2.4,1,0)):(ie.camera.position.set(6.6*n,1.9+1.5*n,10.2*n),ie.controls.target.set(0,1.9,0)),ie.controls.update()}function Wv(){document.getElementById("btnHitView").style.display="none",ki=null,Hs.unload(),ie.vfxRoot.visible=!0}function Yv(n){document.getElementById("timelineBox").innerHTML=`
    <div class="seq-info">
      <div class="seq-info-title" style="--acc:${n.accent}">${n.name} <span>${n.th}</span></div>
      <div class="seq-info-note">${rs?`🎯 หุ่นโดนท่านี้ · ผลที่ศัตรูได้รับ: <b>${Vv(n.id)}</b>`:n.note}</div>
      <div class="seq-info-hint">ลากนิ้วบนจอเพื่อหมุนกล้อง · ถ่างนิ้วเพื่อซูม · เลื่อนแถบด้านบนเพื่อดูทีละเฟรม</div>
    </div>`,document.getElementById("inspectorBody").innerHTML=`
    <div class="sec-title">ท่าไม้ตาย (Sequence)</div>
    <div class="seq-side">
      <p><b>${n.name}</b><br/>${n.th}</p>
      <p>${n.note}</p>
      <p class="muted">ทุกชิ้นวาดด้วยคณิตบน GPU จึงคมทุกขนาด · มีจอสั่น อากาศบิด ไอร้อน และสะเก็ดไฟตอนกระแทก
      · เลือกพรีเซ็ตหรือชิ้นส่วนจากแท็บอื่นเพื่อกลับไปโหมดเลเยอร์</p>
    </div>`}document.getElementById("btnHitView").addEventListener("click",()=>{if(!ki)return;rs=!rs,ec(ki),V0()});function pn(){var i,s,a;const n=document.getElementById("libraryBody"),t=(document.getElementById("libSearch").value||"").trim().toLowerCase(),e=document.getElementById("libCount");if(document.getElementById("libSearch").style.display=Fs==="reference"||Fs==="seq"?"none":"block",Fs==="seq"){e.textContent=`${Nn.length} ท่า`;const o=h=>`
      <button class="seq-card ${ki===h.id?"selected":""}" data-seq="${h.id}" style="--acc:${h.accent}">
        <span class="seq-dot"></span>
        <span class="seq-text"><b>${h.name}</b><small>${h.th}${h.tag?` · <i>${h.tag}</i>`:""}</small></span>
      </button>`,r=Nn.filter(h=>h.gemini),l=Nn.filter(h=>h.small&&!h.gemini),c=Nn.filter(h=>!h.small&&!h.gemini);n.innerHTML=`<div class="seq-list">
      ${r.length?`<div class="seq-head" style="color:#7dd3fc">✦ Gemini · ทำจากคลิปตัวอย่าง (${r.length})</div>${r.map(o).join("")}`:""}
      <div class="seq-head">ท่าเล็ก · ใช้บ่อย / การ์ดอัพเกรด (${l.length})</div>${l.map(o).join("")}
      <div class="seq-head">ท่าใหญ่ · ท่าวิวัฒน์ / ไม้ตาย (${c.length})</div>${c.map(o).join("")}
    </div>`,n.querySelectorAll("[data-seq]").forEach(h=>h.addEventListener("click",()=>ec(h.dataset.seq)));return}if(Fs==="presets"){const o=Xs.filter(l=>(mr==="all"||l.group===mr)&&(!t||l.name.toLowerCase().includes(t)||l.tag.toLowerCase().includes(t)));e.textContent=`${o.length} ต้นแบบ`;const r=`<div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:8px;">
      ${Yo.map(l=>`<button class="btn sm ${mr===l.id?"active":""}" data-group="${l.id}" style="font-size:10px;padding:3px 6px;">${l.label}</button>`).join("")}
    </div>`;n.innerHTML=`${r}<div class="preset-grid">${o.map(l=>`
      <div class="preset-card" data-preset="${l.id}">
        <div class="preset-thumb" style="--glow:${l.accent}">✦</div>
        <div class="preset-name">+ ${l.name}</div>
        <div class="preset-tag">${l.tag}</div>
      </div>`).join("")}</div>`,n.querySelectorAll("[data-group]").forEach(l=>{l.addEventListener("click",()=>{mr=l.dataset.group,pn()})}),n.querySelectorAll("[data-preset]").forEach(l=>{l.addEventListener("click",()=>{var h,d;const c=Xs.find(u=>u.id===l.dataset.preset);c&&(Qi(),vt=B0(c),je=((h=vt.layers[2])==null?void 0:h.id)||((d=vt.layers[0])==null?void 0:d.id)||null,ne=28,Mi(!0),fi(`โหลดพรีเซ็ต "${c.name}" (${vt.layers.length} เลเยอร์)`))})})}else if(Fs==="components"){const o=Ys.filter(l=>(pr==="all"||l.cat===pr)&&(!t||l.label.toLowerCase().includes(t)||l.id.includes(t)));e.textContent=`${o.length} ชิ้นส่วน`;const r=`<div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:8px;">
      ${$0.map(l=>`<button class="btn sm ${pr===l.id?"active":""}" data-cat="${l.id}" style="font-size:10px;padding:3px 6px;">${l.label}</button>`).join("")}
    </div>`;n.innerHTML=`${r}<div class="preset-grid">${o.map(l=>`
      <div class="preset-card" data-comp="${l.id}">
        <div class="preset-thumb" style="--glow:${l.color}">${l.icon}</div>
        <div class="preset-name">+ ${l.label.split(" ")[0]}</div>
        <div class="preset-tag">${l.id}</div>
      </div>`).join("")}</div>`,n.querySelectorAll("[data-cat]").forEach(l=>{l.addEventListener("click",()=>{pr=l.dataset.cat,pn()})}),n.querySelectorAll("[data-comp]").forEach(l=>{l.addEventListener("click",()=>{const c=l.dataset.comp,h=Ys.find(u=>u.id===c);Qi();const d=H(c,{name:h?h.label.split(" ")[0]:c,colorMain:(h==null?void 0:h.color)||"#ffaa33",colorGlow:(h==null?void 0:h.color)||"#ff6611",posY:c==="rune"||c==="ring"||c==="double_ring"||c==="ground_crack"?.08:c==="beam"||c==="tornado"||c==="helix_pillar"||c==="pillar_ring"||c==="ice_spikes"||c==="hex_shield"?0:1,startFrame:Math.min(Math.floor(ne),vt.totalFrames-30),endFrame:Math.min(vt.totalFrames,Math.floor(ne)+75)});vt.layers.push(d),je=d.id,Mi(!0),fi(`เพิ่มเลเยอร์ "${d.name}" แล้ว`)})})}else{e.textContent="อ้างอิงรูปภาพ",n.innerHTML=`
      <div class="ref-panel">
        <div class="ref-drop" id="refDropZone">
          🖼️ คลิกเพื่ออัปโหลดรูป VFX อ้างอิง<br />
          <span style="font-size:10.5px;">ซ้อนภาพโปร่งแสงบนจอ 3D + ดูดพาเลตต์สีอัตโนมัติ</span>
          <input type="file" id="refFileInput" accept="image/*" style="display:none" />
        </div>
        ${as?`
          <img class="ref-preview-img" src="${as}" alt="Reference" />
          <div class="field">
            <div class="field-row"><span>ความโปร่งแสงภาพซ้อน</span><b>${Math.round(va*100)}%</b></div>
            <input type="range" id="refOpacitySlider" min="0" max="0.85" step="0.05" value="${va}" />
          </div>
          <div class="grid-2">
            <button class="btn sm ${ks?"active":""}" id="btnToggleRefOverlay">${ks?"ซ่อนภาพซ้อน":"แสดงภาพซ้อน"}</button>
            <button class="btn sm danger" id="btnClearRef">ลบรูปอ้างอิง</button>
          </div>
          <div class="sec-title">พาเลตต์สีที่ดูดจากรูป (คลิกเพื่อใช้)</div>
          <div class="palette-row">
            ${Hi.map(c=>`<div class="swatch" style="background:${c}" data-swatch="${c}" title="${c}"></div>`).join("")}
          </div>
          <button class="btn sm primary" id="btnApplyPaletteAll">✨ ใส่เป็น ColorOverLife ของเลเยอร์นี้</button>
        `:`<div style="font-size:11.5px;color:var(--muted);line-height:1.5;">
                อัปโหลดภาพสกิล/เอฟเฟกต์อ้างอิง เพื่อวางเทียบมุมกล้อง 3D และดูดไล่เฉดสี 4 จุดลง ColorOverLife ได้ทันที!
              </div>`}
      </div>
    `;const o=document.getElementById("refDropZone"),r=document.getElementById("refFileInput");o.addEventListener("click",()=>r.click()),r.addEventListener("change",()=>{var d;const c=(d=r.files)==null?void 0:d[0];if(!c)return;const h=new FileReader;h.onload=()=>{as=h.result,ks=!0,Xv(as).then(u=>{Hi=u,vr(),pn(),fi("โหลดรูปอ้างอิงและดูดพาเลตต์สีแล้ว!")})},h.readAsDataURL(c)});const l=document.getElementById("refOpacitySlider");l&&l.addEventListener("input",()=>{va=Number(l.value),vr(),l.previousElementSibling.querySelector("b").textContent=`${Math.round(va*100)}%`}),(i=document.getElementById("btnToggleRefOverlay"))==null||i.addEventListener("click",()=>{ks=!ks,vr(),pn()}),(s=document.getElementById("btnClearRef"))==null||s.addEventListener("click",()=>{as=null,Hi=[],vr(),pn()}),n.querySelectorAll("[data-swatch]").forEach(c=>{c.addEventListener("click",()=>{var d;const h=vt.layers.find(u=>u.id===je);h&&(Qi(),h.colorMain=c.dataset.swatch,(d=h.colorOverLife)!=null&&d[1]&&(h.colorOverLife[1].hex=c.dataset.swatch),Mi(!0))})}),(a=document.getElementById("btnApplyPaletteAll"))==null||a.addEventListener("click",()=>{const c=vt.layers.find(h=>h.id===je);!c||!Hi.length||(Qi(),c.colorCore=Hi[0]||"#ffffff",c.colorMain=Hi[1]||Hi[0],c.colorGlow=Hi[2]||Hi[1]||Hi[0],c.colorOverLife=[{t:0,hex:c.colorCore},{t:.28,hex:c.colorMain},{t:.72,hex:c.colorGlow},{t:1,hex:Hi[3]||"#1c0b14"}],Mi(!0),fi("อัปเดต ColorOverLife จากรูปอ้างอิงแล้ว!"))})}}function vr(){const n=document.getElementById("refOverlay");as&&ks?(n.src=as,n.style.opacity=String(va),n.style.display="block"):n.style.display="none"}function Xv(n){return new Promise(t=>{const e=new Image;e.onload=()=>{const i=document.createElement("canvas");i.width=48,i.height=48;const s=i.getContext("2d");s.drawImage(e,0,0,48,48);const a=s.getImageData(0,0,48,48).data,o=new Map;for(let l=0;l<a.length;l+=4){const c=a[l],h=a[l+1],d=a[l+2],u=.299*c+.587*h+.114*d;if(u<32)continue;const f=`${Math.round(c/32)*32},${Math.round(h/32)*32},${Math.round(d/32)*32}`,_=Math.max(c,h,d)-Math.min(c,h,d);o.set(f,(o.get(f)||0)+1+_*.04+u*.015)}const r=[...o.entries()].sort((l,c)=>c[1]-l[1]).slice(0,6).map(([l])=>{const[c,h,d]=l.split(",").map(u=>Math.min(255,Number(u)));return"#"+[c,h,d].map(u=>u.toString(16).padStart(2,"0")).join("")});t(r.length?r:["#fff7cc","#ffaa33","#ff5511"])},e.src=n})}const Wo={anticipation:"#38bdf8",impact:"#fef08a",dissipation:"#fb923c"},qv={anticipation:"ANT",impact:"IMP",dissipation:"DIS"};function Aa(){const n=document.getElementById("timelineBox"),t=Math.max(1,vt.totalFrames),e=ne/t*100;n.innerHTML=vt.layers.map(i=>{const s=(i.startFrame||0)/t*100,a=Math.max(2.5,((i.endFrame||60)-(i.startFrame||0))/t*100),o=i.id===je?"selected":"",r=i.phase||"dissipation";return`
        <div class="tl-row ${o}" data-layer="${i.id}">
          <div class="tl-label">
            <input type="checkbox" data-vis="${i.id}" ${i.visible!==!1?"checked":""} />
            <span style="font-size:9px;padding:1px 4px;border-radius:3px;background:${Wo[r]}22;color:${Wo[r]};border:1px solid ${Wo[r]}66">${qv[r]}</span>
            <span>${i.name}</span>
          </div>
          <div class="tl-track">
            <div class="tl-bar" style="left:${s}%;width:${a}%;background:${i.colorMain};opacity:${i.visible===!1?.3:.9}">
              ${i.startFrame}-${i.endFrame}f
            </div>
            <div class="tl-playhead" style="left:${e}%"></div>
          </div>
        </div>
      `}).join(""),n.querySelectorAll("[data-layer]").forEach(i=>{i.addEventListener("click",s=>{s.target.matches("input[type='checkbox']")||(je=i.dataset.layer,Aa(),ya())})}),n.querySelectorAll("[data-vis]").forEach(i=>{i.addEventListener("change",()=>{const s=vt.layers.find(a=>a.id===i.dataset.vis);s&&(s.visible=i.checked,ie.evaluate(vt.layers,ne),Aa())})})}function $v(n,t,e){const i=n.getContext("2d"),s=n.width,a=n.height,o=e==="sizeOverLife"?2.5:1,r=10;let l=-1;const c=f=>({x:r+f.t*(s-r*2),y:a-r-Math.min(o,Math.max(0,f.v))/o*(a-r*2)}),h=(f,_)=>({t:Math.max(0,Math.min(1,(f-r)/(s-r*2))),v:Math.max(0,Math.min(o,(a-r-_)/(a-r*2)*o))}),d=()=>{const f=t[e]||[];i.clearRect(0,0,s,a),i.fillStyle="#090d16",i.fillRect(0,0,s,a),i.strokeStyle="#1c263b",i.lineWidth=1;for(let p=1;p<4;p++){const x=r+p/4*(a-r*2);i.beginPath(),i.moveTo(r,x),i.lineTo(s-r,x),i.stroke()}if(!f.length)return;const _=e==="sizeOverLife"?"#38bdf8":e==="alphaOverLife"?"#34d399":"#fb923c";i.beginPath();const v=c(f[0]);i.moveTo(v.x,a-r);for(const p of f){const x=c(p);i.lineTo(x.x,x.y)}const g=c(f[f.length-1]);i.lineTo(g.x,a-r),i.closePath(),i.fillStyle=_+"26",i.fill(),i.strokeStyle=_,i.lineWidth=2.2,i.beginPath(),f.forEach((p,x)=>{const w=c(p);x===0?i.moveTo(w.x,w.y):i.lineTo(w.x,w.y)}),i.stroke(),f.forEach((p,x)=>{const w=c(p);i.fillStyle=x===l?"#ffffff":_,i.beginPath(),i.arc(w.x,w.y,4.5,0,Math.PI*2),i.fill(),i.strokeStyle="#090d16",i.lineWidth=1.5,i.stroke()})},u=f=>{const _=n.getBoundingClientRect();return{x:(f.clientX-_.left)/_.width*s,y:(f.clientY-_.top)/_.height*a}};n.addEventListener("pointerdown",f=>{const _=u(f),v=t[e];let g=-1,p=14;v.forEach((x,w)=>{const y=c(x),P=Math.hypot(y.x-_.x,y.y-_.y);P<p&&(p=P,g=w)}),g>=0&&(l=g,n.setPointerCapture(f.pointerId),d())}),n.addEventListener("pointermove",f=>{if(l<0)return;const _=u(f),v=t[e],g=h(_.x,_.y);l===0?g.t=0:l===v.length-1?g.t=1:g.t=Math.max(v[l-1].t+.03,Math.min(v[l+1].t-.03,g.t)),v[l]={t:Number(g.t.toFixed(2)),v:Number(g.v.toFixed(2))},d(),ie.evaluate(vt.layers,ne)}),n.addEventListener("pointerup",()=>{l=-1,d()}),d()}function ya(){var o,r,l;const n=document.getElementById("inspectorBody"),t=vt.layers.find(c=>c.id===je);if(!t){n.innerHTML='<div style="color:var(--muted);padding:12px;">เลือกเลเยอร์จากไทม์ไลน์ด้านล่าง หรือเพิ่มชิ้นส่วนจากฝั่งซ้าย</div>';return}const e=(c,h,d,u,f,_)=>`
    <div class="field">
      <div class="field-row"><span>${h}</span><b data-val="${c}">${_}</b></div>
      <input type="range" data-bind="${c}" min="${d}" max="${u}" step="${f}" value="${_}" />
    </div>
  `,i=`linear-gradient(90deg, ${(t.colorOverLife||[]).map(c=>`${c.hex} ${Math.round(c.t*100)}%`).join(", ")})`,s=t.subEmitter||{enabled:!1,kind:"sparks",count:24,speedMin:1.2,speedMax:3.4,sizeMin:.08,sizeMax:.24};n.innerHTML=`
    <div style="font-size:12px;font-weight:800;color:var(--muted);">ปรับเลเยอร์ที่เลือก</div>
    <input class="inp" data-bind="name" value="${t.name}" />
    <div class="grid-2">
      <select class="sel" data-bind="type">
        ${Ys.map(c=>`<option value="${c.id}" ${c.id===t.type?"selected":""}>${c.label}</option>`).join("")}
      </select>
      <select class="sel" data-bind="phase">
        <option value="anticipation" ${t.phase==="anticipation"?"selected":""}>1. Anticipation</option>
        <option value="impact" ${t.phase==="impact"?"selected":""}>2. Impact (1-3f)</option>
        <option value="dissipation" ${t.phase==="dissipation"?"selected":""}>3. Dissipation</option>
      </select>
    </div>

    <div class="sec-title">Over-Life Curves (ลากจุดได้ · ตรงกับ Roblox)</div>
    <div class="grid-3">
      <button class="btn sm ${pa==="sizeOverLife"?"active":""}" data-curve="sizeOverLife">Size</button>
      <button class="btn sm ${pa==="alphaOverLife"?"active":""}" data-curve="alphaOverLife">Alpha</button>
      <button class="btn sm ${pa==="erosionOverLife"?"active":""}" data-curve="erosionOverLife">Erosion</button>
    </div>
    <canvas id="curveCanvas" width="276" height="96" style="width:100%;height:96px;border-radius:7px;border:1px solid var(--border);cursor:crosshair;"></canvas>
    <div class="grid-3">
      <button class="btn sm" data-cpre="anticipation" style="font-size:10px;">Charge</button>
      <button class="btn sm" data-cpre="impactFlash" style="font-size:10px;">Impact 2f</button>
      <button class="btn sm" data-cpre="dissipation" style="font-size:10px;">Dissolve</button>
    </div>

    <div class="sec-title">ColorOverLife Gradient (ColorSequence)</div>
    <div style="height:14px;border-radius:5px;border:1px solid var(--border);background:${i}"></div>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;">
      ${(t.colorOverLife||[]).map((c,h)=>`
        <div class="field">
          <span style="font-size:9.5px;color:var(--muted);text-align:center;">${Math.round(c.t*100)}%</span>
          <input type="color" data-cstop="${h}" value="${c.hex}" />
        </div>`).join("")}
    </div>
    <div class="grid-2">
      <div class="field"><span style="font-size:10.5px;color:var(--muted)">แกน HDR Core</span><input type="color" data-bind="colorCore" value="${t.colorCore}" /></div>
      ${e("coreBoost","HDR Core (>1 Bloom)",.5,2.8,.05,t.coreBoost??1.55)}
    </div>

    <div class="sec-title">Shader · Noise UV Scroll &amp; Erosion</div>
    <div class="grid-2">
      ${e("uvScrollX","UV Scroll X",-2.5,2.5,.05,t.uvScrollX??.15)}
      ${e("uvScrollY","UV Scroll Y",-3,3,.05,t.uvScrollY??-.65)}
    </div>
    <div class="grid-2">
      ${e("noiseStrength","Noise Strength",0,1,.05,t.noiseStrength??.55)}
      ${e("erosionSoft","Edge Softness",.02,.45,.02,t.erosionSoft??.16)}
    </div>

    <div class="sec-title">เวลา · Frame Timing</div>
    <div class="grid-2">
      ${e("startFrame","Start f",0,vt.totalFrames-3,1,t.startFrame)}
      ${e("endFrame","End f",3,vt.totalFrames,1,t.endFrame)}
    </div>
    <div class="grid-2">
      ${e("radius","รัศมี (Radius)",.3,4,.1,t.radius)}
      ${e("spinY","หมุน Y",-360,360,5,t.spinY)}
    </div>
    <div class="grid-3">
      ${e("posX","Pos X",-4,4,.1,t.posX)}
      ${e("posY","Pos Y",-1,5,.1,t.posY)}
      ${e("posZ","Pos Z",-4,4,.1,t.posZ)}
    </div>

    <div class="sec-title">Secondary Particle Emitter (Variance)</div>
    <label style="display:flex;align-items:center;gap:6px;font-size:12px;">
      <input type="checkbox" id="chkSubEmit" ${s.enabled?"checked":""} /> เปิดอนุภาครอง (Sparks / Embers / Dust)
    </label>
    ${s.enabled?`
      <div class="grid-2">
        <select class="sel" id="selSubKind">
          <option value="sparks" ${s.kind==="sparks"?"selected":""}>Sparks (ประกายไฟยืดตามความเร็ว)</option>
          <option value="inward" ${s.kind==="inward"?"selected":""}>Inward (อนุภาคดูดเข้าแกน)</option>
          <option value="embers" ${s.kind==="embers"?"selected":""}>Embers (ถ่านไฟลอยขึ้น)</option>
          <option value="dust" ${s.kind==="dust"?"selected":""}>Dust (วงฝุ่น/ควันกระแทก)</option>
        </select>
        <input class="inp" type="number" id="inpSubCount" min="4" max="80" value="${s.count||24}" title="จำนวนอนุภาค" />
      </div>
    `:""}
  `,$v(document.getElementById("curveCanvas"),t,pa),n.querySelectorAll("[data-curve]").forEach(c=>{c.addEventListener("click",()=>{pa=c.dataset.curve,ya()})}),n.querySelectorAll("[data-cpre]").forEach(c=>{c.addEventListener("click",()=>{const h=Uh[c.dataset.cpre];h&&(t.sizeOverLife=qi(h.sizeOverLife),t.alphaOverLife=qi(h.alphaOverLife),t.erosionOverLife=qi(h.erosionOverLife),c.dataset.cpre==="impactFlash"&&(t.phase="impact",t.endFrame=Math.min(vt.totalFrames,(t.startFrame||0)+6)),ya(),Aa(),ie.evaluate(vt.layers,ne))})}),n.querySelectorAll("[data-cstop]").forEach(c=>{c.addEventListener("input",()=>{var d;const h=Number(c.dataset.cstop);(d=t.colorOverLife)!=null&&d[h]&&(t.colorOverLife[h].hex=c.value,h===1&&(t.colorMain=c.value)),ie.evaluate(vt.layers,ne)})});const a=new Set(["type","colorCore","coreBoost","uvScrollX","uvScrollY","noiseStrength","erosionSoft","radius","count"]);n.querySelectorAll("[data-bind]").forEach(c=>{const h=c.dataset.bind,d=c.tagName==="SELECT"||c.type==="checkbox"?"change":"input";c.addEventListener(d,()=>{const u=c.type==="checkbox"?c.checked:c.type==="range"?Number(c.value):c.value;t[h]=u;const f=n.querySelector(`[data-val="${h}"]`);f&&(f.textContent=String(u)),a.has(h)&&ie.rebuildLayers(vt.layers),ie.evaluate(vt.layers,ne),(h==="name"||h==="startFrame"||h==="endFrame"||h==="phase")&&Aa()})}),(o=document.getElementById("chkSubEmit"))==null||o.addEventListener("change",c=>{t.subEmitter={...s,enabled:c.target.checked},ie.rebuildLayers(vt.layers),ie.evaluate(vt.layers,ne),ya()}),(r=document.getElementById("selSubKind"))==null||r.addEventListener("change",c=>{t.subEmitter={...s,kind:c.target.value},ie.rebuildLayers(vt.layers),ie.evaluate(vt.layers,ne)}),(l=document.getElementById("inpSubCount"))==null||l.addEventListener("change",c=>{t.subEmitter={...s,count:Math.max(4,Math.min(80,Number(c.target.value)||24))},ie.rebuildLayers(vt.layers),ie.evaluate(vt.layers,ne)})}document.querySelectorAll(".tab").forEach(n=>{n.addEventListener("click",()=>{document.querySelectorAll(".tab").forEach(t=>t.classList.remove("active")),n.classList.add("active"),Fs=n.dataset.tab,pn()})});document.getElementById("libSearch").addEventListener("input",pn);document.getElementById("compTitle").addEventListener("input",n=>vt.name=n.target.value);document.getElementById("btnAutoMix").addEventListener("click",()=>{var a,o;Qi();const n=[["#fff8dc","#ffbd42","#ff5e14","#4a1208"],["#e6fcff","#66e0ff","#2563eb","#0f172a"],["#ffe6f8","#ff66d4","#9333ea","#2e1065"],["#e8fff2","#68f2a8","#fbbf24","#064e3b"]],t=n[Math.floor(Math.random()*n.length)],e=[{t:0,hex:t[0]},{t:.28,hex:t[1]},{t:.72,hex:t[2]},{t:1,hex:t[3]}],s=["spike_halo","slash","double_slash","beam","ring","rune","tornado","portal_vortex","hex_shield"].sort(()=>Math.random()-.5).slice(0,3);vt={name:`AutoMix_${Math.floor(100+Math.random()*899)}`,fps:60,totalFrames:130,layers:[H("orb",{name:"1. Anticipation",phase:"anticipation",startFrame:0,endFrame:18,colorCore:t[0],colorMain:t[1],colorOverLife:qi(e),posY:1.1,radius:.85}),H("starburst",{name:"2. Impact Flash",phase:"impact",startFrame:16,endFrame:23,colorCore:"#ffffff",colorMain:t[0],colorOverLife:qi(e),posY:1.1,radius:1.9,coreBoost:2.2}),...s.map((r,l)=>{var c;return H(r,{name:`${l+3}. ${((c=Ys.find(h=>h.id===r))==null?void 0:c.label.split(" ")[0])||r}`,phase:"dissipation",startFrame:17+l*4,endFrame:96+l*10,colorCore:t[0],colorMain:t[1],colorGlow:t[2],colorOverLife:qi(e),posY:r==="rune"||r==="ring"?.06:r==="beam"||r==="tornado"?0:1.1,subEmitter:l===0?{enabled:!0,kind:"sparks",count:28,speedMin:1.4,speedMax:3.8,sizeMin:.08,sizeMax:.22}:{enabled:!1}})})]},je=((a=vt.layers[2])==null?void 0:a.id)||((o=vt.layers[0])==null?void 0:o.id)||null,ne=28,Mi(!0),fi("สุ่มชุดสกิล 3-Phase (Anticipation → Impact → Dissolve) แล้ว!")});document.getElementById("btnReset").addEventListener("click",()=>{Qi(),vt={name:"NewVfx",fps:60,totalFrames:120,layers:[]},je=null,ne=0,Mi(!0)});document.getElementById("btnUndo").addEventListener("click",()=>{Ws.length&&(Or.push(qi(vt)),vt=Ws.pop(),Mi(!0))});document.getElementById("btnRedo").addEventListener("click",()=>{Or.length&&(Ws.push(qi(vt)),vt=Or.pop(),Mi(!0))});const jv=["btnCamOrbit","btnCamGame","btnCamFront","btnCamTop"],$r=(n,t)=>{jv.forEach(e=>document.getElementById(e).classList.toggle("active",e===n)),ie.setCameraPreset(t)};document.getElementById("btnCamOrbit").addEventListener("click",()=>$r("btnCamOrbit","orbit"));document.getElementById("btnCamGame").addEventListener("click",()=>$r("btnCamGame","game"));document.getElementById("btnCamFront").addEventListener("click",()=>$r("btnCamFront","front"));document.getElementById("btnCamTop").addEventListener("click",()=>$r("btnCamTop","top"));document.getElementById("btnToggleGrid").addEventListener("click",n=>{gr=!gr,ie.setGridVisible(gr),n.target.textContent=gr?"ซ่อนกริด":"แสดงกริด"});document.getElementById("bloomSlider").addEventListener("input",n=>ie.setBloomStrength(n.target.value));document.getElementById("btnPlay").addEventListener("click",n=>{os=!os,n.target.textContent=os?"⏸ หยุด":"▶ เล่น"});document.getElementById("btnRestart").addEventListener("click",()=>{ne=0,ie.evaluate(vt.layers,ne)});document.getElementById("btnPrevF").addEventListener("click",()=>{os=!1,document.getElementById("btnPlay").textContent="▶ เล่น",ne=Math.max(0,Math.floor(ne)-1),ie.evaluate(vt.layers,ne)});document.getElementById("btnNextF").addEventListener("click",()=>{os=!1,document.getElementById("btnPlay").textContent="▶ เล่น",ne=Math.min(N0(),Math.floor(ne)+1)});document.getElementById("chkLoop").addEventListener("change",n=>z0=n.target.checked);document.getElementById("selSpeed").addEventListener("change",n=>O0=Number(n.target.value));const G0=document.getElementById("selTheme");zr.forEach(n=>{const t=document.createElement("option");t.value=n.id,t.textContent=n.label,t.style.color=n.c[2],G0.appendChild(t)});G0.addEventListener("change",n=>{var e;const t=n.target.value;t&&(Qi(),q0(vt,t),Mi(!0),fi(`เปลี่ยนธีมทั้งชุดเป็น "${(e=zr.find(i=>i.id===t))==null?void 0:e.label}" แล้ว (Undo ได้)`),n.target.value="")});document.getElementById("chkAnime").addEventListener("change",n=>{ie.setAnimeStep(n.target.checked),ie.evaluate(vt.layers,ne)});document.getElementById("frameScrubber").addEventListener("input",n=>{ne=Number(n.target.value),ie.evaluate(vt.layers,ne)});document.getElementById("btnMirror").addEventListener("click",n=>{ie.mirror=!ie.mirror,n.target.classList.toggle("active",ie.mirror)});document.getElementById("btnDupLayer").addEventListener("click",()=>{const n=vt.layers.find(e=>e.id===je);if(!n)return;Qi();const t={...qi(n),id:`L_${Math.random().toString(36).slice(2,8)}`,name:`${n.name} Copy`};vt.layers.push(t),je=t.id,Mi(!0)});document.getElementById("btnSoloLayer").addEventListener("click",()=>{const n=vt.layers.find(t=>t.id===je);n&&(n.solo=!n.solo,document.getElementById("btnSoloLayer").classList.toggle("active",n.solo),ie.evaluate(vt.layers,ne))});document.getElementById("btnDelLayer").addEventListener("click",()=>{var n;je&&(Qi(),vt.layers=vt.layers.filter(t=>t.id!==je),je=((n=vt.layers[0])==null?void 0:n.id)||null,Mi(!0))});function ic(n,t){const e=new Blob([t],{type:"text/plain;charset=utf-8"}),i=document.createElement("a");i.href=URL.createObjectURL(e),i.download=n,i.click(),URL.revokeObjectURL(i.href)}document.getElementById("btnSaveJson").addEventListener("click",()=>{const n=(vt.name||"vfx").replace(/[^a-zA-Z0-9_-]/g,"")||"vfx";ic(`${n}.uvfx.json`,JSON.stringify(vt,null,2)),fi(`บันทึก ${n}.uvfx.json เรียบร้อย!`)});document.getElementById("btnOpen").addEventListener("click",()=>document.getElementById("fileOpenInput").click());document.getElementById("fileOpenInput").addEventListener("change",n=>{var i;const t=(i=n.target.files)==null?void 0:i[0];if(!t)return;const e=new FileReader;e.onload=()=>{var s,a;try{Qi(),vt=JSON.parse(String(e.result)),je=((a=(s=vt.layers)==null?void 0:s[0])==null?void 0:a.id)||null,Mi(!0),fi(`เปิดไฟล์ ${t.name} สำเร็จ!`)}catch{fi("ไฟล์ JSON ไม่ถูกต้อง",!0)}},e.readAsText(t)});document.getElementById("btnExportLuau").addEventListener("click",()=>{const n=(vt.name||"CustomVfx").replace(/[^a-zA-Z0-9_]/g,"")||"CustomVfx";ic(`${n}.luau`,k0(vt)),fi(`ดาวน์โหลด ${n}.luau (พร้อม NumberSequence & ColorSequence) แล้ว!`)});document.getElementById("btnSaveRoblox").addEventListener("click",async()=>{const n=(vt.name||"CustomVfx").replace(/[^a-zA-Z0-9_]/g,"")||"CustomVfx",t=k0(vt);try{const i=await(await fetch("/api/save-roblox",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:n,luau:t})})).json();if(i.ok)fi(`⚡ ส่งเข้า ${i.file} แล้ว! Rojo ซิงค์อัตโนมัติ`);else throw new Error(i.error)}catch{ic(`${n}.luau`,t),fi(`ดาวน์โหลด ${n}.luau แทน`)}});let Dh=performance.now();function H0(n){requestAnimationFrame(H0);const t=Math.min(.05,(n-Dh)/1e3);Dh=n;const e=N0();os&&(ne+=t*(ki?60:vt.fps||60)*O0,ne>e&&(ne=z0?0:e),document.getElementById("frameScrubber").value=String(Math.floor(ne))),document.getElementById("frameReadout").textContent=`${Math.floor(ne)} / ${e} f`;const i=ne/Math.max(1,e)*100;document.querySelectorAll(".tl-playhead").forEach(s=>s.style.left=`${i}%`),ki?Hs.evaluate(ne):ie.evaluate(vt.layers,ne),ie.render()}pn();Mi(!0);ec((Nn.find(n=>n.small)||Nn[0]).id);requestAnimationFrame(H0);
