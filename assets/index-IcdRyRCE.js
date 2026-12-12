(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();const Gr=[{id:"ember",label:"เพลิง Ember",c:["#fff6e0","#ffc14d","#ff7a1a","#b8300a","#2a0802"]},{id:"holy_gold",label:"ทองศักดิ์สิทธิ์",c:["#ffffff","#fff0a8","#ffd24a","#c98a12","#3a2204"]},{id:"solar",label:"สุริยะ",c:["#ffffff","#fff3b0","#ffb84d","#ff6a00","#3d1000"]},{id:"magma",label:"แมกมา",c:["#fff2c4","#ffb020","#ff4d00","#9e1500","#200300"]},{id:"crimson_gold",label:"ชาดทอง",c:["#fff4d6","#ffcf5c","#e04a1a","#8c0f1a","#1f0306"]},{id:"blood",label:"โลหิต",c:["#ffe3e3","#ff4a4a","#c4101c","#6a0410","#1a0004"]},{id:"rose_gold",label:"โรสโกลด์",c:["#fff1ea","#ffc3a8","#f08a6a","#a34b3a","#2a0e0a"]},{id:"sakura",label:"ซากุระ",c:["#fff0f6","#ffb3d9","#ff6fb5","#c2187a","#2e0418"]},{id:"twilight",label:"สนธยา",c:["#fff0fa","#ffa3d1","#b36bff","#4c2a9e","#0e0728"]},{id:"arcane",label:"อาคมม่วง",c:["#fbe7ff","#d58cff","#a347ff","#5b1bb8","#16062e"]},{id:"compline_ink",label:"หมึกคอมพลิน",c:["#f0e6ff","#9f7aea","#553c9a","#2d1b4e","#0b0614"]},{id:"lightning",label:"อสนี",c:["#ffffff","#e3f4ff","#8fd3ff","#3a7bff","#0a1440"]},{id:"blue_flame",label:"เพลิงฟ้า",c:["#ffffff","#c9e8ff","#4da3ff","#1d3fbf","#060c2e"]},{id:"frost",label:"น้ำแข็ง",c:["#ffffff","#bff4ff","#5cc8ff","#1f6fd1","#071a3a"]},{id:"abyss_teal",label:"น้ำลึก",c:["#e8fffb","#7af5e0","#14c8b0","#0a6b66","#021816"]},{id:"aurora",label:"ออโรรา",c:["#f0fff8","#8ff5d0","#5ec8ff","#9b6bff","#120a2e"]},{id:"emerald",label:"มรกต",c:["#eafff2","#7cf2a8","#22c55e","#14703a","#03190c"]},{id:"verdigris",label:"สนิมเขียว",c:["#effff6","#9ff0c8","#3fbf8f","#1d6b55","#05181a"]},{id:"poison",label:"พิษ",c:["#f4ffe0","#b8ff5c","#5fd12a","#1f7a12","#061a04"]},{id:"moon_silver",label:"เงินจันทรา",c:["#ffffff","#e6ecf5","#aab8cc","#5d6b80","#141a24"]},{id:"bone_ash",label:"เถ้ากระดูก",c:["#fffaf0","#e8dcc4","#b8a582","#6b5d48","#1a150e"]}];function fc(n){const t=String(n||"#000").replace("#",""),e=parseInt(t.slice(0,2),16)||0,i=parseInt(t.slice(2,4),16)||0,s=parseInt(t.slice(4,6),16)||0;return .2126*e+.7152*i+.0722*s}function N0(n,t){if(!t||n.keepColor)return n;const[e,i,s,a,o]=t.c;if(n.type==="debris")return n.colorGlow=s,n.colorCore=i,n;n.colorCore=e,n.colorMain=s,n.colorGlow=a;const r=Array.isArray(n.colorOverLife)&&n.colorOverLife.length>=2?n.colorOverLife:null,l=[e,s,a,o];if(!r)return n.colorOverLife=[{t:0,hex:e},{t:.25,hex:s},{t:.68,hex:a},{t:1,hex:o}],n;const c=fc(r[0].hex)<fc(r[r.length-1].hex),h=r.length;return n.colorOverLife=r.map((d,f)=>{let u=Math.round(f/(h-1)*(l.length-1));c&&(u=l.length-1-u);const _=c?[e,i,s,a][Math.min(3,u)]:l[u];return{t:d.t,hex:_}}),n}function Zh(n,t){const e=Gr.find(i=>i.id===t);return e&&n.layers.forEach(i=>N0(i,e)),n}const Kh=[{id:"all",label:"ทั้งหมด (48)"},{id:"slash",label:"ฟัน/อาวุธ"},{id:"ring",label:"วงเวท/บาเรีย"},{id:"beam",label:"เสา/พายุ"},{id:"burst",label:"ระเบิด/อนุภาค"},{id:"energy",label:"สายฟ้า/เวท"}],qs=[{id:"slash",cat:"slash",label:"รอยฟันเสี้ยว (Crescent Slash)",icon:"🌙",color:"#f56ecd"},{id:"double_slash",cat:"slash",label:"รอยฟันไขว้ X (Cross X-Slash)",icon:"✕",color:"#ff5ca8"},{id:"vertical_slash",cat:"slash",label:"ฟันผ่าแนวตั้ง (Vertical Cleave)",icon:"⟊",color:"#ffbe44"},{id:"spin_slash",cat:"slash",label:"พายุฟันหมุน 360° (Whirlwind)",icon:"🌀",color:"#c084fc"},{id:"sword_rain",cat:"slash",label:"ฝนดาบพุ่งลง (Sword Rain)",icon:"⚔",color:"#ffe074"},{id:"spear_thrust",cat:"slash",label:"หอกพุ่งทะลวง (Piercing Lance)",icon:"➤",color:"#7ce8ff"},{id:"crescent_wave",cat:"slash",label:"คลื่นคมดาบพุ่ง (Blade Wave)",icon:"☽",color:"#ff7842"},{id:"spike_halo",cat:"ring",label:"วงแหวนหนามแสง (Spike Halo)",icon:"☀",color:"#ffbd4a"},{id:"ring",cat:"ring",label:"คลื่นวงแหวน Noise (Shockwave Ring)",icon:"◎",color:"#60d8ff"},{id:"double_ring",cat:"ring",label:"วงแหวนคู่ซ้อน (Double Ripple)",icon:"◉",color:"#84f2ae"},{id:"rune",cat:"ring",label:"วงเวทบนพื้น (Calligraphic Rune)",icon:"✡",color:"#ff9b42"},{id:"hex_shield",cat:"ring",label:"โดมบาเรีย Voronoi (Energy Dome)",icon:"⬡",color:"#5eead4"},{id:"orbit_rings",cat:"ring",label:"ริบบิ้นโคจร (Orbit Ribbons)",icon:"⚛",color:"#a855f7"},{id:"portal_vortex",cat:"ring",label:"ประตูมิติวน (Vortex Portal)",icon:"❂",color:"#d946ef"},{id:"ground_crack",cat:"ring",label:"พื้นแตกร้าว (Ground Cracks)",icon:"⚡",color:"#ff7a29"},{id:"beam",cat:"beam",label:"เสาลำแสง Fresnel (Sky Beam)",icon:"┃",color:"#ffe074"},{id:"laser_ray",cat:"beam",label:"เลเซอร์แนวนอน (Laser Ray)",icon:"━",color:"#38bdf8"},{id:"tornado",cat:"beam",label:"พายุหมุนเกลียว (Vortex Tornado)",icon:"🌪",color:"#7dd3fc"},{id:"helix_pillar",cat:"beam",label:"เกลียวคู่พุ่งฟ้า (Double Helix)",icon:"🧬",color:"#84f2ae"},{id:"pillar_ring",cat:"beam",label:"วงเสาแสงล้อม (Pillar Circle)",icon:"⦀",color:"#fbbf24"},{id:"cone_blast",cat:"beam",label:"กรวยกระแทก (Shock Cone)",icon:"◸",color:"#fb7185"},{id:"starburst",cat:"burst",label:"แฟลชระเบิด 2-3f (Impact Flash)",icon:"✦",color:"#fff0a8"},{id:"sparks",cat:"burst",label:"สะเก็ดไฟพุ่งยืด (Velocity Sparks)",icon:"✧",color:"#ff8c38"},{id:"debris",cat:"burst",label:"หินทึบแตก 3D (Cracked Debris)",icon:"🪨",color:"#b89f86"},{id:"ice_spikes",cat:"burst",label:"หนามน้ำแข็งผุด (Ice Spikes)",icon:"❄",color:"#67e8f9"},{id:"fire_plume",cat:"burst",label:"เปลวไฟพวยพุ่ง (Flame Plume)",icon:"🔥",color:"#ff6422"},{id:"petal_storm",cat:"burst",label:"กลีบดอกไม้ปลิว (Petal Storm)",icon:"❀",color:"#f472b6"},{id:"meteor",cat:"burst",label:"อุกกาบาตเพลิง (Meteor)",icon:"☄",color:"#ff7a29"},{id:"flame_wall",cat:"burst",label:"กำแพงเพลิงวงกลม (Flame Wall)",icon:"🔥",color:"#ff8a24"},{id:"rising_arrows",cat:"energy",label:"ลูกศรบัฟลอยขึ้น (Buff Arrows)",icon:"⇑",color:"#7cf2a8"},{id:"rising_stars",cat:"energy",label:"ดาวระยิบลอยขึ้น (Twinkle Stars)",icon:"✶",color:"#fff0a8"},{id:"snowfall",cat:"energy",label:"หิมะโปรย (Snowfall)",icon:"❅",color:"#bff4ff"},{id:"wisps",cat:"energy",label:"ดวงไฟวิญญาณลอย (Wisps)",icon:"∘",color:"#ffc14d"},{id:"projectile_fire",cat:"burst",label:"ลูกไฟพุ่ง (Fireball Projectile)",icon:"☄",color:"#ff7a1a"},{id:"projectile_ice",cat:"burst",label:"ผลึกน้ำแข็งพุ่ง (Ice Shard)",icon:"◆",color:"#5cc8ff"},{id:"projectile_arcane",cat:"energy",label:"ลูกเวทพุ่ง (Arcane Bolt)",icon:"✺",color:"#d58cff"},{id:"ground_cells",cat:"ring",label:"พื้นเซลล์ดาเมจ (DoT Ground Cells)",icon:"⬢",color:"#ff7a1a"},{id:"flame_patch",cat:"burst",label:"กองไฟกระจาย (Flame Patch)",icon:"🔥",color:"#ff8a24"},{id:"crystal_cluster",cat:"burst",label:"ผลึกน้ำแข็งผุด (Crystal Cluster)",icon:"❖",color:"#bff4ff"},{id:"smoke_cloud",cat:"burst",label:"กลุ่มควัน/หมอก (Smoke Cloud)",icon:"☁",color:"#8a7f88"},{id:"bubbles",cat:"energy",label:"ฟองพิษ/ฟองน้ำ (Bubbles)",icon:"○",color:"#5fd12a"},{id:"telegraph_circle",cat:"ring",label:"วงเตือนโจมตี (Telegraph Circle)",icon:"◌",color:"#ff3b3b"},{id:"rising_crosses",cat:"energy",label:"กากบาทฮีลลอยขึ้น (Heal Crosses)",icon:"✚",color:"#7cf2a8"},{id:"smoke_ring",cat:"burst",label:"วงควันกระแทก (Dust Ring)",icon:"☁",color:"#94a3b8"},{id:"lightning",cat:"energy",label:"สายฟ้า 3D (Lightning Arc)",icon:"↯",color:"#7ce8ff"},{id:"orb",cat:"energy",label:"แกนพลังงาน (Energy Core Orb)",icon:"●",color:"#84f2ae"},{id:"chains",cat:"energy",label:"โซ่เวทมนตร์ (Arcane Chains)",icon:"⛓",color:"#e879f9"},{id:"music_notes",cat:"energy",label:"โน้ตดนตรีลอย (Music Notes ♪)",icon:"♪",color:"#6ee7b7"}],O0={burst:{sizeOverLife:[{t:0,v:.25},{t:.14,v:1.05},{t:.55,v:1.35},{t:1,v:1.6}],alphaOverLife:[{t:0,v:0},{t:.08,v:1},{t:.6,v:.78},{t:1,v:0}],erosionOverLife:[{t:0,v:.04},{t:.35,v:.16},{t:.75,v:.58},{t:1,v:.98}]},anticipation:{sizeOverLife:[{t:0,v:1.85},{t:.55,v:1.05},{t:.9,v:.28},{t:1,v:.12}],alphaOverLife:[{t:0,v:0},{t:.45,v:.28},{t:.88,v:1},{t:1,v:0}],erosionOverLife:[{t:0,v:.6},{t:.65,v:.15},{t:1,v:.02}]},impactFlash:{sizeOverLife:[{t:0,v:.65},{t:.22,v:1.45},{t:.55,v:.85},{t:1,v:.2}],alphaOverLife:[{t:0,v:1},{t:.3,v:1},{t:.6,v:.28},{t:1,v:0}],erosionOverLife:[{t:0,v:.02},{t:.35,v:.22},{t:1,v:.98}]},dissipation:{sizeOverLife:[{t:0,v:.55},{t:.28,v:1.1},{t:1,v:1.5}],alphaOverLife:[{t:0,v:0},{t:.1,v:.95},{t:.55,v:.62},{t:1,v:0}],erosionOverLife:[{t:0,v:.05},{t:.3,v:.22},{t:.72,v:.65},{t:1,v:.98}]}};function He(n="#fff8dc",t="#ffaa33",e="#d94e14",i="#2b0904"){return[{t:0,hex:n},{t:.25,hex:t},{t:.68,hex:e},{t:1,hex:i}]}function X(n="ring",t={}){var r,l;const e=t.colorMain||((r=qs.find(c=>c.id===n))==null?void 0:r.color)||"#ffaa33",i=t.colorCore||"#fff9e0",s=t.colorGlow||e,a=t.phase||"dissipation",o=O0[a==="impact"?"impactFlash":a==="anticipation"?"anticipation":"burst"];return{id:`L_${Math.random().toString(36).slice(2,8)}`,name:t.name||((l=qs.find(c=>c.id===n))==null?void 0:l.label.split(" ")[0])||n,type:n,phase:a,flashStyle:t.flashStyle||"star_asymmetric",visible:!0,locked:!1,solo:!1,startFrame:0,endFrame:90,speed:1,colorCore:i,colorMain:e,colorGlow:s,colorOverLife:t.colorOverLife||He(i,e,s,"#1f080c"),sizeOverLife:t.sizeOverLife||JSON.parse(JSON.stringify(o.sizeOverLife)),alphaOverLife:t.alphaOverLife||JSON.parse(JSON.stringify(o.alphaOverLife)),erosionOverLife:t.erosionOverLife||JSON.parse(JSON.stringify(o.erosionOverLife)),opacity:.95,coreBoost:1.55,additive:!0,uvScrollX:.15,uvScrollY:-.65,noiseScale:2.2,noiseStrength:.55,erosionSoft:.16,posX:0,posY:.4,posZ:0,rotX:0,rotY:0,rotZ:0,spinY:45,radius:1.4,arcDeg:210,count:10,subEmitter:{enabled:!1,kind:"sparks",count:28,speedMin:1.6,speedMax:4.2,sizeMin:.08,sizeMax:.24,lifeMin:.4,lifeMax:.95,...t.subEmitter||{}},...t}}const $s=[{id:"earthshatter_pursuit",group:"knight",name:"Earthshatter Pursuit",tag:"3-Phase · Knight Heavy",accent:"#ffae38",totalFrames:140,layers:[X("ring",{name:"1. Gather Ring + Inward Suction",phase:"anticipation",startFrame:0,endFrame:20,colorCore:"#ffffff",colorMain:"#ffbe44",colorGlow:"#ff6614",colorOverLife:He("#b34a10","#ff9922","#ffd970","#ffffff"),sizeOverLife:[{t:0,v:1.9},{t:.45,v:1.68},{t:.8,v:.82},{t:1,v:0}],alphaOverLife:[{t:0,v:0},{t:.25,v:.55},{t:.82,v:.92},{t:1,v:0}],posY:.16,radius:1.85,coreBoost:1,subEmitter:{enabled:!0,kind:"inward",count:32,speedMin:1.5,speedMax:2.8,sizeMin:.07,sizeMax:.21,lifeMin:.55,lifeMax:.95}}),X("starburst",{name:"2. Asymmetric Flash (3f)",phase:"impact",flashStyle:"star_asymmetric",startFrame:20,endFrame:25,colorCore:"#ffffff",colorMain:"#ffe680",colorGlow:"#ff8818",colorOverLife:He("#ffffff","#ffe680","#ff7714","#4a1204"),posY:1.15,radius:2.1,coreBoost:2.4}),X("spike_halo",{name:"3. Tilted Spike Halo + 50 Sparks",phase:"dissipation",startFrame:20,endFrame:118,colorCore:"#fffbe0",colorMain:"#ffc64d",colorGlow:"#d94e14",colorOverLife:He("#ffffff","#ffc84a","#e65410","#290802"),posY:.85,rotX:-65,spinY:22,radius:1.75,coreBoost:1.7,subEmitter:{enabled:!0,kind:"sparks",count:52,speedMin:2.2,speedMax:5.8,sizeMin:.1,sizeMax:.28,lifeMin:.35,lifeMax:.85,drag:2.4,gravity:3.2,stretch:.08,emberCount:12}}),X("ground_crack",{name:"4. Glowing Ground Cracks",phase:"dissipation",startFrame:20,endFrame:128,colorCore:"#fff0b8",colorMain:"#ff8c24",colorGlow:"#b82a08",colorOverLife:He("#fff0b8","#ff8c24","#b82a08","#240602"),posY:.04,spinY:0,radius:2.35,coreBoost:1.25,noiseStrength:.45}),X("rune",{name:"5. Dimmed Seal + Dust Ring",phase:"dissipation",startFrame:20,endFrame:132,colorCore:"#d98a2b",colorMain:"#d98a2b",colorGlow:"#7a3b10",colorOverLife:He("#d98a2b","#b86b1d","#7a340e","#240b03"),opacity:.58,coreBoost:.82,posY:.06,spinY:18,radius:2.15,noiseStrength:.55,subEmitter:{enabled:!0,kind:"dust",count:18,speedMin:1.2,speedMax:2.6,sizeMin:.42,sizeMax:.88,lifeMin:.7,lifeMax:1}}),X("debris",{name:"6. Cracked Basalt Debris",phase:"dissipation",startFrame:20,endFrame:118,additive:!1,colorCore:"#ff9438",colorMain:"#2a2420",colorGlow:"#ff5a14",posY:0,radius:2,count:16,coreBoost:1.2,rimPower:3,rimIntensity:.6,gravity:-18})]},{id:"reliquary_ward",group:"knight",name:"Reliquary Ward",tag:"3-Phase · Voronoi Dome + Accent",accent:"#ff9a3c",totalFrames:150,layers:[X("ring",{name:"1. Votive Gather (Anticipation)",phase:"anticipation",startFrame:0,endFrame:18,colorCore:"#ffffff",colorMain:"#ffb04a",colorGlow:"#c2410c",colorOverLife:He("#b34a10","#ff9922","#ffd970","#ffffff"),sizeOverLife:[{t:0,v:1.9},{t:.45,v:1.6},{t:.8,v:.8},{t:1,v:0}],alphaOverLife:[{t:0,v:0},{t:.25,v:.55},{t:.82,v:.92},{t:1,v:0}],posY:.12,radius:1.9,coreBoost:1,subEmitter:{enabled:!0,kind:"inward",count:30,speedMin:1.5,speedMax:2.8,sizeMin:.07,sizeMax:.2,lifeMin:.55,lifeMax:.95}}),X("starburst",{name:"2. Ward Snap Flash (3f)",phase:"impact",flashStyle:"cross_flare",startFrame:18,endFrame:23,colorCore:"#ffffff",colorMain:"#ffe2a0",colorGlow:"#ff7a1a",colorOverLife:He("#ffffff","#ffe2a0","#ff7714","#4a1204"),posY:.9,radius:2,coreBoost:2.3}),X("hex_shield",{name:"3. Voronoi Ember Dome",phase:"dissipation",startFrame:18,endFrame:140,colorCore:"#fff4d6",colorMain:"#ff9a2e",colorGlow:"#a8320a",colorOverLife:[{t:0,hex:"#ffe6a8"},{t:.12,hex:"#ffa23a"},{t:.82,hex:"#ff8a24"},{t:1,hex:"#3a0d03"}],sizeOverLife:[{t:0,v:.35},{t:.1,v:1.06},{t:.2,v:1},{t:.88,v:1.02},{t:1,v:1.12}],alphaOverLife:[{t:0,v:0},{t:.06,v:1},{t:.85,v:.88},{t:1,v:0}],erosionOverLife:[{t:0,v:.55},{t:.12,v:.06},{t:.8,v:.12},{t:1,v:.95}],posY:0,radius:1.55,coreBoost:1.9,spinY:0,subEmitter:{enabled:!0,kind:"embers",count:26,speedMin:.8,speedMax:1.8,sizeMin:.06,sizeMax:.16}}),X("rune",{name:"4. Reliquary Glyph Seal",phase:"dissipation",startFrame:10,endFrame:146,colorCore:"#e07a2c",colorMain:"#c4541c",colorGlow:"#5c1606",colorOverLife:[{t:0,hex:"#ff9a4a"},{t:.15,hex:"#c4541c"},{t:.85,hex:"#a8401a"},{t:1,hex:"#200602"}],sizeOverLife:[{t:0,v:.6},{t:.12,v:1},{t:1,v:1.04}],alphaOverLife:[{t:0,v:0},{t:.1,v:.9},{t:.88,v:.8},{t:1,v:0}],erosionOverLife:[{t:0,v:.5},{t:.14,v:.05},{t:.85,v:.1},{t:1,v:.95}],opacity:.7,coreBoost:.85,posY:.03,spinY:10,radius:2.35}),X("orbit_rings",{name:"5. Vesper Accent Ribbons",keepColor:!0,phase:"dissipation",startFrame:24,endFrame:136,colorCore:"#fbe7ff",colorMain:"#c06bff",colorGlow:"#6d28d9",colorOverLife:[{t:0,hex:"#f0c8ff"},{t:.15,hex:"#c06bff"},{t:.85,hex:"#a855f7"},{t:1,hex:"#1e0838"}],sizeOverLife:[{t:0,v:.7},{t:.15,v:1},{t:1,v:1.05}],alphaOverLife:[{t:0,v:0},{t:.1,v:.95},{t:.85,v:.85},{t:1,v:0}],erosionOverLife:[{t:0,v:.3},{t:.12,v:.04},{t:.85,v:.1},{t:1,v:.9}],posY:.95,radius:1.75,count:2,coreBoost:1.5})]},{id:"oath_judgement",group:"knight",name:"Oath Judgement",tag:"3-Phase · Cross Flare + Beam",accent:"#ffe074",totalFrames:135,layers:[X("ring",{name:"1. Gather Halo (Anticipation)",phase:"anticipation",startFrame:0,endFrame:22,colorCore:"#ffffff",colorMain:"#ffe074",colorOverLife:He("#a66314","#ffe074","#ffffff","#ffffff"),posY:.2,radius:2,subEmitter:{enabled:!0,kind:"inward",count:26,speedMin:1.4,speedMax:2.8,sizeMin:.07,sizeMax:.2}}),X("starburst",{name:"2. Holy Cross Flash (3f)",phase:"impact",flashStyle:"cross_flare",startFrame:21,endFrame:27,colorCore:"#ffffff",colorMain:"#ffe896",posY:1.1,radius:2.2,coreBoost:2.35}),X("beam",{name:"3. Fresnel Sky Pillar",phase:"dissipation",startFrame:21,endFrame:115,colorCore:"#ffffff",colorMain:"#ffd966",colorGlow:"#d95b14",colorOverLife:He("#ffffff","#ffe074","#e66a14","#2e0d02"),posY:0,radius:1.2,uvScrollY:-1.4,noiseStrength:.65,coreBoost:1.85,subEmitter:{enabled:!0,kind:"embers",count:38,speedMin:1.4,speedMax:3.6,sizeMin:.08,sizeMax:.24}}),X("ring",{name:"4. Broken Shockwave Ring",phase:"dissipation",startFrame:22,endFrame:92,colorCore:"#ffffff",colorMain:"#ffd866",colorGlow:"#cc4e10",colorOverLife:He("#ffffff","#ffd866","#cc4e10","#260a02"),posY:.1,radius:1.75,subEmitter:{enabled:!0,kind:"dust",count:16,speedMin:1,speedMax:2.4,sizeMin:.26,sizeMax:.55}})]},{id:"shadow_crescent",group:"dancer",name:"Shadow Crescent",tag:"3-Phase · Diamond Cut Flash",accent:"#f56ecd",totalFrames:100,layers:[X("orb",{name:"1. Blade Glint (Anticipation)",phase:"anticipation",startFrame:0,endFrame:14,colorCore:"#ffffff",colorMain:"#ff7de0",colorOverLife:He("#6b21a8","#ff66d4","#ffffff","#ffffff"),posY:1.15,radius:.75,subEmitter:{enabled:!0,kind:"inward",count:18,speedMin:1.4,speedMax:2.6,sizeMin:.06,sizeMax:.16}}),X("starburst",{name:"2. Katana Cut Flash (2f)",phase:"impact",flashStyle:"diamond_cut",startFrame:13,endFrame:18,colorCore:"#ffffff",colorMain:"#ff9ce8",posY:1.15,radius:1.75,coreBoost:2.25}),X("slash",{name:"3. Painterly Neon Slash",phase:"dissipation",startFrame:13,endFrame:78,colorCore:"#ffffff",colorMain:"#ff5ec8",colorGlow:"#7e22ce",colorOverLife:He("#ffffff","#ff66d4","#9333ea","#1e0538"),posY:1.15,rotX:14,rotZ:-16,spinY:185,radius:2,uvScrollX:.85,noiseStrength:.6,coreBoost:1.75,subEmitter:{enabled:!0,kind:"sparks",count:36,speedMin:2,speedMax:4.8,sizeMin:.06,sizeMax:.18}}),X("double_slash",{name:"4. Echo Cross Slash",phase:"dissipation",startFrame:22,endFrame:92,colorCore:"#ffffff",colorMain:"#c084fc",colorGlow:"#ec4899",colorOverLife:He("#ffffff","#c084fc","#db2777","#230536"),posY:1.2,spinY:-160,radius:1.9})]},{id:"frost_shatter",group:"mage",name:"Frost Shatter",tag:"3-Phase · Crystal Flash",accent:"#6be4ff",totalFrames:120,layers:[X("ring",{name:"1. Frost Gather (Anticipation)",phase:"anticipation",startFrame:0,endFrame:20,colorCore:"#ffffff",colorMain:"#67e8f9",colorOverLife:He("#1d4ed8","#67e8f9","#ffffff","#ffffff"),posY:.12,radius:1.9,subEmitter:{enabled:!0,kind:"inward",count:24,speedMin:1.3,speedMax:2.5,sizeMin:.06,sizeMax:.18}}),X("starburst",{name:"2. Crystal Snap Flash (3f)",phase:"impact",flashStyle:"frost_crystal",startFrame:19,endFrame:25,colorCore:"#ffffff",colorMain:"#a5f3fc",posY:.9,radius:1.95,coreBoost:2.2}),X("ice_spikes",{name:"3. Ice Spike Eruption",phase:"dissipation",startFrame:19,endFrame:110,colorCore:"#ffffff",colorMain:"#67e8f9",colorGlow:"#1d4ed8",colorOverLife:He("#ffffff","#67e8f9","#2563eb","#0c1e4a"),posY:0,radius:2,count:12,subEmitter:{enabled:!0,kind:"sparks",count:38,speedMin:1.8,speedMax:4.2,sizeMin:.06,sizeMax:.2}}),X("ring",{name:"4. Cryo Shockwave Ring",phase:"dissipation",startFrame:20,endFrame:90,colorCore:"#ffffff",colorMain:"#7dd3fc",colorGlow:"#1d4ed8",colorOverLife:He("#ffffff","#7dd3fc","#1d4ed8","#0a1638"),posY:.12,radius:1.8,subEmitter:{enabled:!0,kind:"dust",count:16,speedMin:.8,speedMax:1.9,sizeMin:.25,sizeMax:.5}})]},{id:"grand_concert",group:"bard",name:"Grand Concert",tag:"Arcane Bard · ○○○○",accent:"#84f2ae",totalFrames:140,layers:[X("rune",{name:"1. Symphony Stage Seal",phase:"dissipation",startFrame:0,endFrame:136,colorCore:"#ffffff",colorMain:"#6ee7b7",colorGlow:"#fbbf24",colorOverLife:He("#ffffff","#6ee7b7","#f59e0b","#063b2a"),posY:.06,spinY:36,radius:2.3}),X("beam",{name:"2. Maestro Spotlight",phase:"dissipation",startFrame:10,endFrame:124,colorCore:"#ffffff",colorMain:"#ffe074",colorGlow:"#34d399",colorOverLife:He("#ffffff","#ffe074","#10b981","#052e16"),posY:0,radius:1.15,uvScrollY:-1.1,coreBoost:1.7,subEmitter:{enabled:!0,kind:"embers",count:32,speedMin:.9,speedMax:2.4,sizeMin:.08,sizeMax:.2}}),X("music_notes",{name:"3. Floating Notes ♪",phase:"dissipation",startFrame:12,endFrame:134,colorCore:"#ffffff",colorMain:"#6ee7b7",colorGlow:"#ffe074",posY:.65,spinY:95,radius:2.1,count:12})]}],Jh=[{t:0,v:.4},{t:.1,v:1.05},{t:.2,v:1},{t:1,v:1.05}],B0=[{t:0,v:0},{t:.07,v:1},{t:.82,v:.85},{t:1,v:0}],Qh=[{t:0,v:.5},{t:.12,v:.05},{t:.8,v:.12},{t:1,v:.95}],hs=[{t:0,v:1},{t:.9,v:1},{t:1,v:0}],Hr=[{t:0,hex:"#ffffff"},{t:.12,hex:"#cccccc"},{t:.85,hex:"#888888"},{t:1,hex:"#111111"}],td=[{t:0,hex:"#111111"},{t:.4,hex:"#555555"},{t:.8,hex:"#aaaaaa"},{t:1,hex:"#ffffff"}],Ve=n=>JSON.parse(JSON.stringify(n)),xt=(n={})=>({sizeOverLife:Ve(Jh),alphaOverLife:Ve(B0),erosionOverLife:Ve(Qh),colorOverLife:Ve(Hr),...n}),Ke=(n={})=>X("ring",{name:"Gather (Anticipation)",phase:"anticipation",startFrame:0,endFrame:18,colorOverLife:Ve(td),sizeOverLife:[{t:0,v:1.9},{t:.45,v:1.6},{t:.8,v:.8},{t:1,v:0}],alphaOverLife:[{t:0,v:0},{t:.25,v:.55},{t:.82,v:.92},{t:1,v:0}],posY:.12,radius:1.8,coreBoost:1,subEmitter:{enabled:!0,kind:"inward",count:28,speedMin:1.5,speedMax:2.8,sizeMin:.07,sizeMax:.2,lifeMin:.55,lifeMax:.95},...n}),ce=(n,t,e={})=>X("starburst",{name:"Impact Flash (3f)",phase:"impact",flashStyle:t,startFrame:n,endFrame:n+5,posY:.9,radius:2,coreBoost:2.3,...e});function Mi(n,t){const e=Gr.find(i=>i.id===n);return t.map((i,s)=>(N0(i,e),/^\d+\./.test(i.name)||(i.name=`${s+1}. ${i.name}`),i))}const V0=[{id:"sexton_thunder",name:"Sexton's Thunder",tag:"Lightning · 4 Bolts",accent:"#8fd3ff",totalFrames:120,layers:Mi("lightning",[Ke({name:"Static Gather"}),ce(16,"cross_flare",{posY:.5}),X("lightning",xt({name:"Sky Bolts",startFrame:16,endFrame:62,count:4,radius:1.7,posY:0,alphaOverLife:Ve(hs)})),X("ring",{name:"Shock Ring",startFrame:17,endFrame:70,posY:.06,radius:2,subEmitter:{enabled:!0,kind:"sparks",count:46,speedMin:2.4,speedMax:6,sizeMin:.08,sizeMax:.24,emberCount:6}}),X("ground_crack",xt({name:"Scorch Cracks",startFrame:17,endFrame:116,posY:.04,radius:2.1,coreBoost:1.2}))])},{id:"tithe_of_blades",name:"Tithe of Blades",tag:"Sword Rain · Holy",accent:"#ffd24a",totalFrames:140,layers:Mi("holy_gold",[X("rune",xt({name:"Tithe Seal",startFrame:0,endFrame:136,posY:.04,radius:2.4,spinY:14,opacity:.7,coreBoost:.9})),X("sword_rain",xt({name:"Falling Blades",startFrame:10,endFrame:120,count:12,radius:1.6,posY:0,coreBoost:1.9})),X("ground_crack",xt({name:"Blade Cracks",startFrame:16,endFrame:128,posY:.03,radius:2.2,coreBoost:1.1,opacity:.8})),X("rising_stars",xt({name:"Rising Glints",startFrame:14,endFrame:136,count:22,radius:2,posY:0}))])},{id:"censer_meteor",name:"Censer Meteor",tag:"Meteor · Crater",accent:"#ff4d00",totalFrames:140,layers:Mi("magma",[X("meteor",{name:"Falling Meteor",startFrame:0,endFrame:60,radius:1.6,posY:0,rotY:-40,alphaOverLife:Ve(hs),colorOverLife:Ve(Hr)}),ce(19,"star_asymmetric",{posY:.7,radius:2.4}),X("ring",{name:"Crater Shockwave",startFrame:20,endFrame:72,posY:.06,radius:2.3}),X("ground_crack",xt({name:"Molten Crater",startFrame:19,endFrame:136,posY:.04,radius:2.6,coreBoost:1.35})),X("debris",{name:"Basalt Ejecta",startFrame:19,endFrame:116,additive:!1,colorMain:"#2a2420",count:18,radius:2,posY:0,gravity:-18}),X("smoke_ring",{name:"Ash Plume",startFrame:20,endFrame:110,additive:!1,count:18,radius:1.3,posY:0})])},{id:"compline_pyre",name:"Compline Pyre",tag:"Flame Wall · Embers",accent:"#ff8a24",totalFrames:150,layers:Mi("ember",[Ke({name:"Kindling Gather",endFrame:14}),X("rune",xt({name:"Pyre Seal",startFrame:6,endFrame:146,posY:.04,radius:2.3,opacity:.65,coreBoost:.85,spinY:10})),X("flame_wall",xt({name:"Ring of Fire",startFrame:12,endFrame:140,radius:1.75,posY:0,coreBoost:1.7})),X("wisps",xt({name:"Votive Wisps",startFrame:16,endFrame:146,count:34,radius:1.6,posY:0})),X("fire_plume",{name:"Rising Embers",startFrame:14,endFrame:90,count:26,radius:.6,posY:.2})])},{id:"vesper_benediction",name:"Vesper Benediction",tag:"Buff · Rising Arrows",accent:"#7cf2a8",totalFrames:140,layers:Mi("emerald",[X("double_ring",xt({name:"Blessing Rings",startFrame:0,endFrame:130,posY:.05,radius:1.5})),X("beam",xt({name:"Soft Light Column",startFrame:4,endFrame:120,radius:.85,posY:0,coreBoost:1.1,opacity:.6})),X("rising_arrows",xt({name:"Buff Arrows",startFrame:6,endFrame:136,count:16,radius:1.3,posY:0})),X("rising_stars",xt({name:"Sparkle Motes",startFrame:8,endFrame:136,count:22,radius:1.5,posY:0}))])},{id:"hushmere_snowfall",name:"Hushmere Snowfall",tag:"Frost · Ice Spikes",accent:"#5cc8ff",totalFrames:150,layers:Mi("frost",[X("snowfall",xt({name:"Drifting Snow",startFrame:0,endFrame:150,count:60,radius:2.6,posY:0})),Ke({name:"Frost Gather",endFrame:20}),ce(20,"frost_crystal",{posY:.6}),X("ice_spikes",xt({name:"Ice Eruption",startFrame:20,endFrame:128,count:10,radius:1.6,posY:0})),X("ring",{name:"Rime Shockwave",startFrame:21,endFrame:80,posY:.06,radius:2.1,subEmitter:{enabled:!0,kind:"dust",count:14,speedMin:.8,speedMax:1.9,sizeMin:.25,sizeMax:.5}})])},{id:"wick_petal_waltz",name:"Wick Petal Waltz",tag:"Dancer · Petal Storm",accent:"#ff6fb5",totalFrames:120,layers:Mi("sakura",[ce(8,"diamond_cut",{posY:1,radius:1.8}),X("spin_slash",{name:"Whirl Slash",startFrame:8,endFrame:56,posY:.9,radius:1.6,spinY:260}),X("petal_storm",xt({name:"Petal Whirl",startFrame:4,endFrame:116,count:42,radius:1.5,posY:0})),X("double_ring",{name:"Ripple Rings",startFrame:10,endFrame:84,posY:.05,radius:1.7})])},{id:"taper_ascension",name:"Taper Ascension",tag:"Pillar Circle · Stars",accent:"#fff0a8",totalFrames:150,layers:Mi("solar",[X("rune",xt({name:"Taper Seal",startFrame:0,endFrame:146,posY:.04,radius:2.3,opacity:.7,coreBoost:.9})),ce(14,"cross_flare",{posY:1.4}),X("pillar_ring",xt({name:"Six Tapers",startFrame:14,endFrame:128,count:6,radius:1.8,posY:0})),X("rising_stars",xt({name:"Ascending Stars",startFrame:16,endFrame:146,count:34,radius:2,posY:0}))])},{id:"bellfounder_quake",name:"Bellfounder Quake",tag:"Ground Slam · Debris",accent:"#e8dcc4",totalFrames:130,layers:Mi("crimson_gold",[Ke({name:"Slam Gather",endFrame:16}),ce(16,"star_asymmetric",{posY:.5,radius:2.3}),X("ground_crack",xt({name:"Fault Lines",startFrame:16,endFrame:126,posY:.04,radius:2.8,coreBoost:1.3})),X("double_ring",{name:"Quake Ripples",startFrame:17,endFrame:80,posY:.06,radius:2.4}),X("debris",{name:"Flagstone Ejecta",startFrame:16,endFrame:110,additive:!1,colorMain:"#2a2420",count:22,radius:2.3,posY:0,gravity:-18}),X("smoke_ring",{name:"Dust Wall",startFrame:17,endFrame:104,additive:!1,count:20,radius:1.6,posY:0})])},{id:"matins_lance",name:"Matins Lance",tag:"Thrust · Sparks",accent:"#ffb84d",totalFrames:90,layers:Mi("solar",[Ke({name:"Lance Gather",endFrame:10,radius:1,posY:1}),ce(10,"diamond_cut",{posY:1,radius:1.5}),X("spear_thrust",{name:"Piercing Lance",startFrame:10,endFrame:44,posY:1,radius:.75}),X("sparks",{name:"Tip Sparks",startFrame:12,endFrame:50,count:36,radius:.5,posY:1}),X("ring",{name:"Recoil Ring",startFrame:11,endFrame:46,posY:1,rotX:0,rotZ:90,radius:.9})])},{id:"penitent_vortex",name:"Penitent Vortex",tag:"Ground Portal · Tornado",accent:"#a347ff",totalFrames:150,layers:Mi("arcane",[Ke({name:"Penance Gather",endFrame:18}),X("portal_vortex",xt({name:"Ground Maw",startFrame:8,endFrame:146,posY:.05,rotX:-90,radius:1.9,spinY:0})),X("tornado",xt({name:"Spiral Column",startFrame:18,endFrame:130,posY:0,radius:1})),X("wisps",xt({name:"Lost Wisps",startFrame:18,endFrame:146,count:30,radius:1.8,posY:0}))])},{id:"knell_crescent",name:"Knell Crescent",tag:"Blade Wave · Blood",accent:"#ff4a4a",totalFrames:100,layers:Mi("blood",[ce(6,"diamond_cut",{posY:.9,radius:1.7}),X("crescent_wave",{name:"Crimson Wave",startFrame:6,endFrame:54,posY:.9,radius:1.5}),X("sparks",{name:"Blood Sparks",startFrame:8,endFrame:46,count:34,radius:.6,posY:.9}),X("ring",{name:"Knell Ring",startFrame:7,endFrame:60,posY:.06,radius:1.6})])}];V0.forEach(n=>n.group=n.group||"showcase");$s.push(...V0);const qo=[{id:"all",label:"ทั้งหมด"},{id:"slash",label:"ฟัน"},{id:"knight",label:"อัศวิน"},{id:"dancer",label:"แดนเซอร์"},{id:"mage",label:"เวท"},{id:"bard",label:"บาร์ด"},{id:"enemy",label:"ศัตรู/บอส"},{id:"reaction",label:"ปฏิกิริยาธาตุ"},{id:"common",label:"ทั่วไป"},{id:"showcase",label:"โชว์เคส"}],ed=[{t:0,v:.94},{t:1,v:1.06}],id=[{t:0,v:1},{t:.65,v:1},{t:1,v:0}],nd=[{t:0,v:.02},{t:.55,v:.06},{t:1,v:.55}],oi=(n,t,e,i={})=>X(n,{name:"Slash",phase:"impact",startFrame:t,endFrame:e,posY:.9,radius:1.5,arcDeg:170,slashThick:.34,spinY:0,coreBoost:2,sizeOverLife:Ve(ed),alphaOverLife:Ve(id),erosionOverLife:Ve(nd),colorOverLife:Ve(Hr),...i}),ei=(n,t,e={})=>X("sparks",{name:"Hit Sparks",phase:"impact",startFrame:n,endFrame:t,count:26,radius:.45,posY:.9,...e}),Vi=(n,t,e={})=>ce(n,t,{radius:1.1,posY:.9,...e}),ke=(n,t,e={})=>X("ring",{name:"Ground Ring",startFrame:n,endFrame:t,posY:.06,radius:1.5,...e}),en=(n,t,e,i,s)=>(n.keepColor=!0,n.colorCore=t,n.colorMain=e,n.colorGlow=i,n.colorOverLife=[{t:0,hex:t},{t:.25,hex:e},{t:.7,hex:i},{t:1,hex:s}],n),Ot=(n,t,e,i,s,a,o,r)=>({id:n,group:t,name:e,tag:i,accent:s,totalFrames:a,layers:Mi(o,r)}),$i=(n,t,e,i={})=>oi(n,t+2,e+5,{name:"Echo Trail",...i,radius:(i.radius||1.5)*.86,slashThick:(i.slashThick||.34)*.55,opacity:.55,coreBoost:1.3,posY:(i.posY??.9)-.05}),Cn=(n,t,e={})=>X("rising_stars",xt({name:"Glints",startFrame:n,endFrame:t,count:10,radius:1.2,posY:0,...e})),We=(n,t,e,i={})=>X(n,xt({name:"Motes",startFrame:t,endFrame:e,count:18,radius:1.2,posY:0,...i})),Si=(n,t,e={})=>X("ground_crack",xt({name:"Ground Cracks",startFrame:n,endFrame:t,posY:.04,radius:1.6,coreBoost:1.2,...e})),ji=(n,t,e={})=>X("smoke_ring",{name:"Dust",startFrame:n,endFrame:t,additive:!1,count:12,radius:1,posY:0,...e}),di=(n,t,e={})=>X("rune",xt({name:"Seal",startFrame:n,endFrame:t,posY:.04,radius:1.8,opacity:.6,coreBoost:.85,spinY:12,...e})),za=(n,t,e={})=>X("telegraph_circle",{name:"Warning",startFrame:n,endFrame:t,posY:.03,radius:1.8,alphaOverLife:Ve(hs),sizeOverLife:[{t:0,v:1},{t:1,v:1}],erosionOverLife:[{t:0,v:.02},{t:1,v:.05}],...e}),G0=(n,t,e={})=>X("debris",{name:"Ice Chunks",startFrame:n,endFrame:t,additive:!1,colorMain:"#2b4256",colorGlow:"#7fe3ff",colorCore:"#bff4ff",keepColor:!0,count:12,radius:1.4,posY:0,gravity:-18,...e}),sd=[Ot("oath_strike_1","slash","Oath Strike I","Slash · light1","#ffd24a",50,"holy_gold",[oi("slash",0,22,{name:"Rising Sweep",rotZ:-18}),$i("slash",0,22,{rotZ:-18}),Vi(5,"star_asymmetric",{radius:.8}),ei(4,30),ke(4,36,{name:"Step Ring",radius:1.1,opacity:.6}),Cn(4,48,{count:8})]),Ot("oath_strike_2","slash","Oath Strike II","Slash · light2","#ffd24a",50,"holy_gold",[oi("slash",0,22,{name:"Return Sweep",rotX:180,rotZ:22}),$i("slash",0,22,{rotX:180,rotZ:22}),Vi(5,"star_asymmetric",{radius:.8}),ei(4,30),ke(4,36,{name:"Step Ring",radius:1.1,opacity:.6}),Cn(4,48,{count:8})]),Ot("oath_cleave","slash","Oath Cleave","Slash · heavy","#ffb84d",100,"solar",[Ke({name:"Cleave Wind-up",endFrame:8,radius:1.3,posY:.4}),oi("vertical_slash",8,36,{name:"Overhead Cleave",radius:1.9,slashThick:.4,posY:1.1}),$i("vertical_slash",8,36,{radius:1.9,slashThick:.4,posY:1.1}),ce(16,"star_asymmetric",{posY:.4,radius:2}),Si(16,96,{name:"Cleave Cracks",radius:1.9,coreBoost:1.3}),X("debris",{name:"Flagstone Chips",startFrame:16,endFrame:84,additive:!1,colorMain:"#2a2420",count:9,radius:1.3,posY:0,gravity:-18}),ji(16,80,{name:"Cleave Dust",count:14,radius:1.2}),ei(16,44,{count:34,posY:.4})]),Ot("oath_spin","slash","Oath Spin","Slash · light3 (Knight spin finisher)","#ffd24a",70,"holy_gold",[oi("spin_slash",0,30,{name:"Oath Whirl",radius:1.75,slashThick:.3,spinY:300,coreBoost:1.8}),$i("spin_slash",3,34,{radius:1.55,slashThick:.2,spinY:300}),ei(8,38,{count:36}),ke(6,52,{name:"Spin Ring",radius:1.7}),We("wisps",10,66,{name:"Spin Embers",count:12,radius:1.2})]),Ot("penance_execution","slash","Penance Execution","Slash · execution / counter","#ff4a4a",90,"crimson_gold",[Ke({name:"Execution Focus",endFrame:8,radius:1.2,posY:.7}),di(4,86,{name:"Penance Seal",radius:1.6}),oi("double_slash",8,34,{name:"Cross Execution",radius:1.7,slashThick:.38}),$i("double_slash",8,34,{radius:1.7,slashThick:.38}),ce(14,"diamond_cut",{radius:2}),ei(14,42,{count:44}),ke(15,60,{name:"Execution Ring",radius:1.6}),We("wisps",14,86,{name:"Rising Embers",count:16,radius:1})]),Ot("twin_fang","slash","Twin Fang I–II","Slash · dual1 / dual2","#ff6fb5",50,"sakura",[oi("slash",0,16,{name:"Fang Right",radius:1.25,arcDeg:140,slashThick:.28,rotZ:-25}),$i("slash",0,16,{radius:1.25,arcDeg:140,slashThick:.28,rotZ:-25}),oi("slash",6,22,{name:"Fang Left",radius:1.25,arcDeg:140,slashThick:.28,rotX:180,rotZ:25,posY:1}),$i("slash",6,22,{radius:1.25,arcDeg:140,slashThick:.28,rotX:180,rotZ:25,posY:1}),ei(6,28,{count:20}),X("petal_storm",xt({name:"Flicked Petals",startFrame:2,endFrame:46,count:10,radius:.8,posY:0}))]),Ot("twin_fang_finisher","slash","Twin Fang Finisher","Slash · dual3 / dual4","#ff6fb5",70,"sakura",[oi("double_slash",0,22,{name:"X Finisher",radius:1.4,slashThick:.32}),$i("double_slash",0,22,{radius:1.4,slashThick:.32}),Vi(6,"diamond_cut",{radius:1.4}),ei(6,32,{count:34}),ke(7,46,{name:"Finisher Ring",radius:1.3}),X("petal_storm",xt({name:"Petal Burst",startFrame:4,endFrame:66,count:18,radius:1,posY:0}))]),Ot("waltz_whirl","slash","Waltz Whirl","Slash · dancer_heavy / WaltzStart","#ff6fb5",100,"sakura",[oi("spin_slash",0,34,{name:"Whirl",radius:1.7,slashThick:.22,spinY:220,coreBoost:1.5,opacity:.8}),oi("spin_slash",10,44,{name:"Second Whirl",radius:1.45,slashThick:.14,spinY:-260,coreBoost:1.2,opacity:.55,posY:.7}),X("double_ring",xt({name:"Waltz Floor",startFrame:0,endFrame:90,posY:.05,radius:1.6,opacity:.7})),X("petal_storm",xt({name:"Petal Whirl",startFrame:2,endFrame:96,count:34,radius:1.3,posY:0})),Cn(6,96,{count:12,radius:1.5})]),Ot("judgement_blade","knight","Judgement Blade","JudgementWarn → JudgementImpact","#ffd24a",120,"holy_gold",[Ke({name:"Judgement Call",endFrame:16,radius:1.8}),di(0,116,{name:"Judgement Seal",radius:1.9,opacity:.75,coreBoost:.9}),X("sword_rain",xt({name:"Sky Sword",startFrame:14,endFrame:108,count:3,radius:.25,posY:0,coreBoost:2.1})),ce(20,"cross_flare",{posY:.6}),X("beam",xt({name:"Holy Column",startFrame:18,endFrame:86,radius:.9,posY:0,coreBoost:1.5,opacity:.7})),Si(20,116,{name:"Verdict Cracks",radius:1.8}),ke(20,70,{name:"Verdict Ring",radius:1.9}),Cn(22,116,{count:18,radius:1.6})]),Ot("bulwark_ward","knight","Bulwark Ward","BulwarkStart / BulwarkBlock","#ffd24a",130,"holy_gold",[ce(0,"cross_flare",{posY:.9,radius:1.6}),di(0,126,{name:"Bulwark Seal",radius:1.6}),X("hex_shield",xt({name:"Bulwark Dome",startFrame:0,endFrame:124,radius:1.3,posY:0,coreBoost:1.7})),ke(0,40,{name:"Raise Ring",radius:1.4}),X("orbit_rings",xt({name:"Oath Ribbons",startFrame:6,endFrame:120,posY:.8,radius:1.45,count:2,coreBoost:1.4})),Cn(6,126,{name:"Ward Glints",count:14})]),Ot("vow_banner","knight","Vow Banner","VowStart / vowBannerPulse","#ffd24a",130,"solar",[Ke({name:"Vow Gather",endFrame:12,radius:1.5}),ce(12,"cross_flare",{posY:1.2}),di(8,126,{name:"Vow Seal",radius:1.7}),X("double_ring",xt({name:"Vow Rings",startFrame:12,endFrame:124,posY:.05,radius:1.4})),X("beam",xt({name:"Vow Light",startFrame:12,endFrame:118,radius:.7,posY:0,coreBoost:1.4,opacity:.75})),We("rising_stars",14,126,{name:"Vow Motes",count:22,radius:1.3}),We("wisps",14,126,{name:"Vow Wisps",count:14,radius:1.2})]),Ot("vesper_step","dancer","Vesper Step","ShadowStreak / afterimage (dodge)","#b36bff",60,"twilight",[X("laser_ray",{name:"Step Streak",phase:"impact",startFrame:0,endFrame:18,posY:.9,radius:.35,sizeOverLife:[{t:0,v:1},{t:1,v:.2}]}),oi("crescent_wave",2,22,{name:"Step Crescent",radius:1,arcDeg:120,slashThick:.2,opacity:.7}),We("wisps",0,56,{name:"Afterimage Wisps",count:18,radius:.7}),ke(0,34,{name:"Step Ring",radius:.9}),ji(0,40,{name:"Kick-off Dust",count:8,radius:.6}),Cn(2,56,{count:8,radius:.9})]),Ot("knife_fan","dancer","Knife Fan","KnifeFan","#ff6fb5",60,"sakura",[oi("slash",0,18,{name:"Fan Arc",radius:1.8,arcDeg:110,slashThick:.18}),$i("slash",0,18,{radius:1.8,arcDeg:110,slashThick:.18}),Vi(0,"diamond_cut",{radius:1}),X("sparks",{name:"Thrown Glints",startFrame:0,endFrame:32,count:34,radius:1.2,posY:.9}),ke(1,34,{name:"Release Ring",radius:1}),X("petal_storm",xt({name:"Petal Spray",startFrame:2,endFrame:56,count:10,radius:.9,posY:0}))]),Ot("cinder_bolt","mage","Cinder Bolt","MageBolt (fire) impact","#ff7a1a",90,"ember",[X("orb",{name:"Cinder Core",phase:"impact",startFrame:0,endFrame:20,posY:.9,radius:.7}),Vi(0,"star_asymmetric",{radius:1.5}),ei(0,30,{count:38}),Si(1,86,{name:"Scorch Mark",radius:1.1,coreBoost:1.1}),ke(1,40,{name:"Scorch Ring",radius:1.2}),X("fire_plume",{name:"Cinder Embers",startFrame:2,endFrame:70,count:22,radius:.4,posY:.4}),ji(2,70,{name:"Soot Puff",count:8,radius:.7})]),Ot("fire_whip","mage","Fire Whip","FireWhip","#ff7a1a",70,"magma",[oi("crescent_wave",0,30,{name:"Lash",radius:1.5,arcDeg:120,slashThick:.26}),$i("crescent_wave",0,30,{radius:1.5,arcDeg:120,slashThick:.26}),Vi(0,"star_asymmetric",{radius:1}),X("fire_plume",{name:"Lash Embers",startFrame:4,endFrame:60,count:24,radius:.8,posY:.6}),Si(6,66,{name:"Lash Scorch",radius:1.2,coreBoost:1,opacity:.8})]),Ot("dragon_breath","mage","Dragon Breath","DragonBreath (cone)","#ff4d00",110,"magma",[Ke({name:"Breath Intake",endFrame:12,radius:1,posY:.9}),ce(12,"star_asymmetric",{posY:.9,radius:1.4}),X("cone_blast",xt({name:"Breath Cone",startFrame:12,endFrame:96,posY:.9,rotZ:-90,radius:.75,coreBoost:1.6})),X("fire_plume",{name:"Breath Embers",startFrame:14,endFrame:104,count:34,radius:1.2,posY:.9}),Si(16,106,{name:"Scorched Path",radius:2,coreBoost:1,opacity:.75}),ji(20,100,{name:"Smoke",count:14,radius:1.4})]),Ot("rime_lance","mage","Rime Lance","IceLance","#5cc8ff",80,"frost",[Ke({name:"Rime Gather",endFrame:8,radius:.9,posY:.9}),X("spear_thrust",{name:"Rime Lance",phase:"impact",startFrame:8,endFrame:38,posY:.9,radius:.55}),Vi(8,"frost_crystal",{radius:1.1}),X("ice_spikes",xt({name:"Frost Bloom",startFrame:10,endFrame:70,count:5,radius:.7,posY:0})),ke(9,44,{name:"Rime Ring",radius:1}),X("snowfall",xt({name:"Rime Dust",startFrame:8,endFrame:76,count:24,radius:1.3,posY:0}))]),Ot("blizzard_pulse","mage","Blizzard Pulse","BlizzardPulse","#5cc8ff",110,"frost",[Ke({name:"Frost Gather",endFrame:12,radius:1.8}),di(6,106,{name:"Frost Seal",radius:2.1}),ke(12,62,{name:"Pulse Ring",radius:2.1,subEmitter:{enabled:!0,kind:"dust",count:12,speedMin:.8,speedMax:1.8,sizeMin:.25,sizeMax:.5}}),ce(12,"frost_crystal",{posY:.5,radius:1.6}),X("ice_spikes",xt({name:"Frost Spikes",startFrame:14,endFrame:88,count:8,radius:1.4,posY:0})),X("snowfall",xt({name:"Blizzard Snow",startFrame:0,endFrame:108,count:56,radius:2.3,posY:0}))]),Ot("time_dome","mage","Compline Hourglass","TimeDome","#aab8cc",150,"moon_silver",[ce(0,"cross_flare",{posY:1,radius:1.8}),X("hex_shield",xt({name:"Stilled Dome",startFrame:0,endFrame:146,radius:1.9,posY:0,coreBoost:1.5})),di(0,146,{name:"Clock Seal",radius:2.2,spinY:-8,opacity:.7,coreBoost:.9}),en(X("orbit_rings",xt({name:"Gilded Hands",startFrame:8,endFrame:140,posY:1,radius:2,count:2,coreBoost:1.4})),"#fff6d0","#ffd24a","#c98a12","#3a2204"),We("rising_stars",4,146,{name:"Frozen Motes",count:26,radius:1.7})]),Ot("choir_note","bard","Choir Note","RhythmHit / note burst","#7cf2a8",90,"emerald",[Vi(0,"cross_flare",{radius:1.3}),di(0,86,{name:"Stave Seal",radius:1.5,spinY:30}),X("music_notes",xt({name:"Burst Notes",startFrame:0,endFrame:84,count:10,radius:1.3,posY:.6,spinY:120})),X("double_ring",{name:"Note Ripples",startFrame:1,endFrame:56,posY:.06,radius:1.5}),X("beam",xt({name:"Chord Light",startFrame:0,endFrame:70,radius:.6,posY:0,coreBoost:1.2,opacity:.55})),Cn(2,86,{count:16,radius:1.4})]),Ot("tele_red","enemy","Telegraph · Normal","EnemyTelegraph (TELE_RED)","#ff3b3b",80,"blood",[za(0,54,{name:"Red Warning"}),ce(50,"star_asymmetric",{name:"Strike",posY:.4,radius:1.6}),Si(50,78,{name:"Strike Cracks",radius:1.6}),ji(50,78,{name:"Strike Dust",count:10,radius:1.2})]),Ot("tele_parry","enemy","Telegraph · Parry Window","EnemyTelegraph (TELE_PARRY)","#fff0a8",80,"holy_gold",[za(0,54,{name:"Parry Warning"}),ce(46,"cross_flare",{name:"Parry Glint",posY:1.2,radius:1.3}),ke(50,76,{name:"Window Ring",radius:1.9}),ei(48,74,{count:26,posY:1})]),Ot("tele_purple","enemy","Telegraph · Unparryable","EnemyZone (TELE_PURPLE)","#a347ff",90,"arcane",[za(0,60,{name:"Purple Zone",radius:2.2}),X("rune",{name:"Zone Glyphs",startFrame:0,endFrame:64,posY:.04,radius:2,opacity:.55,coreBoost:.8,spinY:30,alphaOverLife:Ve(B0)}),We("wisps",0,60,{name:"Zone Wisps",count:16,radius:1.8}),ce(56,"star_asymmetric",{name:"Zone Burst Flash",posY:.4,radius:2}),ke(56,86,{name:"Zone Burst",radius:2.4}),X("cone_blast",{name:"Zone Eruption",startFrame:56,endFrame:86,posY:0,radius:1.6,sizeOverLife:[{t:0,v:.6},{t:1,v:1.2}]})]),Ot("knell_wave","enemy","Knell Wave","BossWave · Unrung Knight (parryable)","#fff0a8",100,"holy_gold",[Ke({name:"Knell Toll",endFrame:14,radius:1.2,posY:.5}),X("spike_halo",xt({name:"Bell Halo",startFrame:8,endFrame:70,posY:1.6,rotX:0,radius:1.1,spinY:30,coreBoost:1.6})),ce(14,"cross_flare",{posY:1}),X("ring",{name:"Knell Wave",startFrame:14,endFrame:84,posY:.1,radius:2.6,sizeOverLife:[{t:0,v:.2},{t:1,v:2.4}]}),X("double_ring",{name:"Echo Rings",startFrame:18,endFrame:90,posY:.06,radius:2,sizeOverLife:[{t:0,v:.2},{t:1,v:2.2}]}),di(10,96,{name:"Belfry Seal",radius:1.6}),ji(14,80,{name:"Toll Dust",count:16,radius:1.6})]),Ot("censer_ring","enemy","Censer Ring of Fire","Great Thurible · CENSER","#a347ff",150,"arcane",[za(0,30,{name:"Censer Warning",radius:2.4}),di(0,146,{name:"Censer Seal",radius:2.5,spinY:-10}),ce(26,"star_asymmetric",{posY:.5,radius:2}),X("flame_wall",xt({name:"Purple Fire Ring",startFrame:26,endFrame:144,radius:2.4,posY:0,coreBoost:1.6})),X("fire_plume",{name:"Censer Embers",startFrame:28,endFrame:120,count:30,radius:2,posY:.3}),We("wisps",30,146,{name:"Incense Wisps",count:26,radius:2.2}),ji(28,120,{name:"Incense Smoke",count:16,radius:2})]),Ot("reaction_overload","reaction","Overload","Reaction · OVERLOAD (Burn + Shock)","#ffb020",90,"magma",[ce(0,"star_asymmetric",{posY:.9,radius:2}),en(X("lightning",{name:"Arc Discharge",startFrame:0,endFrame:32,count:3,radius:1,posY:0,alphaOverLife:Ve(hs)}),"#ffffff","#ffe066","#ff8a1a","#3a1400"),ei(0,38,{count:44}),ke(1,50,{name:"Overload Ring",radius:1.8}),Si(1,86,{name:"Blast Scorch",radius:1.6}),X("debris",{name:"Blast Chips",startFrame:1,endFrame:70,additive:!1,colorMain:"#2a2420",count:8,radius:1.2,posY:0,gravity:-18}),ji(2,76,{name:"Blast Smoke",count:12,radius:1.2})]),Ot("reaction_melt","reaction","Melt","Reaction · MELT (Burn + Cold)","#ff7a1a",100,"ember",[ce(0,"star_asymmetric",{posY:.9,radius:1.6}),X("orb",{name:"Melt Core",phase:"impact",startFrame:0,endFrame:24,posY:.9,radius:.9}),en(ke(0,56,{name:"Cold Ring",radius:1.6}),"#ffffff","#8fd3ff","#1f6fd1","#071a3a"),en(X("ice_spikes",{name:"Melting Ice",startFrame:0,endFrame:40,count:6,radius:.9,posY:0}),"#ffffff","#8fd3ff","#1f6fd1","#071a3a"),ji(2,96,{name:"Steam Burst",count:18,radius:1.2}),We("wisps",2,96,{name:"Steam Motes",count:20,radius:1})]),Ot("reaction_superconduct","reaction","Superconduct","Reaction · SUPERCONDUCT (Cold + Shock)","#8fd3ff",90,"lightning",[X("lightning",{name:"Cold Arcs",startFrame:0,endFrame:34,count:3,radius:1.1,posY:0,alphaOverLife:Ve(hs)}),ce(0,"frost_crystal",{posY:.8,radius:1.6}),ke(1,54,{name:"Conduct Ring",radius:1.9}),X("ice_spikes",xt({name:"Charged Spikes",startFrame:2,endFrame:70,count:6,radius:1.1,posY:0})),Si(1,86,{name:"Frost Cracks",radius:1.6}),X("snowfall",{name:"Ice Dust",startFrame:0,endFrame:86,count:28,radius:1.5,posY:0})]),Ot("reaction_shatter","reaction","Shatter","Reaction · SHATTER (Frozen + Poise)","#bff4ff",90,"frost",[ce(0,"frost_crystal",{posY:.9,radius:2}),G0(0,80,{name:"Ice Chunks",count:14}),ei(0,34,{name:"Ice Shards",count:46}),ke(1,50,{name:"Shatter Ring",radius:1.7}),Si(1,86,{name:"Rime Cracks",radius:1.5}),X("snowfall",{name:"Frost Dust",startFrame:0,endFrame:86,count:22,radius:1.3,posY:0})]),Ot("hit_spark","common","Hit Spark","Hit / hitImpact","#ffc14d",40,"ember",[Vi(0,"star_asymmetric",{radius:1}),oi("slash",0,12,{name:"Cut Glint",radius:.8,arcDeg:100,slashThick:.2,opacity:.8,rotZ:-35}),ei(0,26,{count:24}),ke(0,24,{name:"Hit Ring",radius:.7,opacity:.6})]),Ot("parry_flash","common","Parry Flash","Parry / parryFlash","#fff0a8",60,"holy_gold",[ce(0,"cross_flare",{posY:1,radius:1.7}),X("spike_halo",{name:"Parry Halo",phase:"impact",startFrame:0,endFrame:26,posY:1,rotX:0,radius:.9,spinY:60,coreBoost:1.8}),ei(0,32,{count:40,posY:1}),ke(0,36,{name:"Parry Floor Ring",radius:1.3}),Cn(2,56,{count:10,radius:1})]),Ot("ember_death","common","Ember Death Ash","EnemyDied / enemyDeathBurst","#ff7a1a",110,"ember",[Vi(0,"star_asymmetric",{radius:1.2}),X("orb",{name:"Snuffed Core",phase:"impact",startFrame:0,endFrame:16,posY:.9,radius:.8}),ei(0,30,{count:26}),We("wisps",0,106,{name:"Rising Ash",count:32,radius:.9}),ji(0,80,{name:"Soot Puff",count:14,radius:.9}),Si(0,100,{name:"Ash Mark",radius:.9,coreBoost:.9,opacity:.7}),ke(0,36,{name:"Death Ring",radius:1.2})]),Ot("flask_heal","common","Flask Heal","FlaskHeal / healBurst","#7cf2a8",110,"emerald",[Vi(0,"cross_flare",{posY:1,radius:1.3}),X("double_ring",xt({name:"Heal Rings",startFrame:0,endFrame:96,posY:.05,radius:1.2})),X("beam",xt({name:"Heal Light",startFrame:0,endFrame:90,radius:.6,posY:0,coreBoost:1.2,opacity:.55})),We("rising_crosses",0,106,{name:"Heal Crosses",count:16,radius:1}),We("wisps",2,106,{name:"Heal Motes",count:18,radius:1})]),Ot("duo_unlocked","common","Duo Unlocked","DuoUnlocked / DuoProc","#fff0a8",140,"solar",[Ke({name:"Duo Gather",endFrame:14,radius:1.8}),ce(14,"cross_flare",{posY:1.2,radius:2.2}),X("beam",xt({name:"Unlock Column",startFrame:14,endFrame:120,radius:1,posY:0,coreBoost:1.6})),di(10,136,{name:"Unlock Seal",radius:2.1,opacity:.7,coreBoost:.9}),en(X("orbit_rings",xt({name:"Duo Ribbons",startFrame:18,endFrame:130,posY:1.2,radius:1.6,count:2,coreBoost:1.5})),"#fbe7ff","#c06bff","#6d28d9","#1e0838"),We("rising_stars",18,136,{name:"Ascending Stars",count:30,radius:1.6})])];$s.push(...sd);qo.splice(qo.findIndex(n=>n.id==="bard"),0,{id:"zone",label:"พื้นดาเมจต่อเนื่อง"},{id:"status",label:"สถานะ"});const ad=[{t:0,v:0},{t:.08,v:1},{t:.9,v:.9},{t:1,v:0}],La=(n,t,e,i={})=>X(n,xt({startFrame:t,endFrame:e,posY:0,alphaOverLife:Ve(ad),...i})),hn=(n,t,e={})=>La("ground_cells",n,t,{name:"Ground Cells",radius:2,posY:.02,spinY:8,coreBoost:1.3,...e}),$n=(n,t,e={})=>La("flame_patch",n,t,{name:"Flames",radius:1.8,count:12,coreBoost:1.5,...e}),jn=(n,t,e={})=>La("crystal_cluster",n,t,{name:"Crystals",radius:1.6,count:10,coreBoost:1.4,...e}),dn=(n,t,e={})=>La("smoke_cloud",n,t,{name:"Smoke",radius:1.6,count:16,additive:!1,...e}),Jr=(n,t,e={})=>La("bubbles",n,t,{name:"Bubbles",radius:1.6,count:26,...e}),Na=(n,t,e,i={})=>X(n,{name:"Projectile",phase:"impact",startFrame:t,endFrame:e,posY:0,radius:.7,count:1,alphaOverLife:Ve(hs),colorOverLife:Ve(Hr),sizeOverLife:[{t:0,v:1},{t:1,v:1}],erosionOverLife:[{t:0,v:.02},{t:1,v:.05}],...i}),Un=(n,t)=>Math.round(n+.45*(t-n)),rd=n=>en(n,"#a89ca6","#6a6070","#5a5058","#1a161c"),ki=Un(0,50),Gi=Un(0,44),od=[Ot("fireball","mage","Fireball","MageBolt · fireball","#ff7a1a",120,"ember",[Na("projectile_fire",0,50,{name:"Fireball",radius:.75}),ce(ki,"star_asymmetric",{posY:.9,radius:2.2}),X("orb",{name:"Blast Core",phase:"impact",startFrame:ki,endFrame:ki+26,posY:.9,radius:1.4,noiseStrength:.9,uvScrollY:-2,sizeOverLife:[{t:0,v:.4},{t:.25,v:1.2},{t:1,v:1.5}],erosionOverLife:[{t:0,v:.05},{t:.4,v:.25},{t:1,v:.95}]}),ke(ki,ki+40,{name:"Blast Ring",radius:1.8}),ei(ki,ki+34,{count:46}),Si(ki,116,{name:"Scorch",radius:1.5}),X("debris",{name:"Blast Chips",startFrame:ki,endFrame:ki+60,additive:!1,colorMain:"#2a2420",count:8,radius:1.1,posY:0,gravity:-18}),dn(ki+2,116,{name:"Blast Smoke",radius:1,count:12}),$n(ki+2,116,{name:"Lingering Fires",radius:1.2,count:7})]),Ot("fire_serpent","mage","Fire Serpent","FireSerpent","#ff4d00",120,"magma",[Na("projectile_fire",0,70,{name:"Serpent Head",radius:.6,projWave:.9}),ce(Un(0,70),"star_asymmetric",{posY:.9,radius:1.9}),ke(Un(0,70),Un(0,70)+40,{name:"Coil Ring",radius:1.6}),ei(Un(0,70),Un(0,70)+34,{count:40}),$n(Un(0,70),116,{name:"Coil Fires",radius:1.3,count:9}),X("fire_plume",{name:"Serpent Embers",startFrame:4,endFrame:100,count:30,radius:1.4,posY:.4})]),Ot("burning_ground","zone","Burning Ground","MageZone · fire (DoT)","#ff7a1a",180,"ember",[ce(0,"star_asymmetric",{posY:.4,radius:1.8}),hn(0,176,{name:"Lava Cells",radius:2.1}),Si(0,176,{name:"Molten Cracks",radius:2.2,coreBoost:1.3}),$n(4,176,{name:"Ground Fires",radius:1.9,count:14}),X("fire_plume",{name:"Rising Embers",startFrame:4,endFrame:176,count:34,radius:1.8,posY:.2}),dn(10,176,{name:"Heat Smoke",radius:1.8,count:12,opacity:.6})]),Ot("volcanic_ash","zone","Volcanic Ash","MageZone · ash (Volcanic Ash duo)","#8a7f88",180,"magma",[rd(dn(0,170,{name:"Ash Cloud",radius:1.9,count:26,opacity:.9})),hn(0,170,{name:"Cinder Bed",radius:1.9,coreBoost:1,opacity:.6}),X("sparks",{name:"Ember Flecks",startFrame:6,endFrame:160,count:40,radius:1.6,posY:.6}),ce(150,"star_asymmetric",{name:"Re-detonation",posY:.6,radius:2.4}),ke(150,180,{name:"Detonation Ring",radius:2.2})]),Ot("martyr_blaze","mage","Martyr Blaze","MartyrBlaze (self aura)","#ff7a1a",160,"crimson_gold",[Ke({name:"Blaze Ignite",endFrame:12,radius:1.3}),X("flame_wall",xt({name:"Martyr Ring",startFrame:10,endFrame:156,radius:1.2,posY:0,coreBoost:1.6})),di(8,156,{name:"Martyr Seal",radius:1.5}),$n(12,156,{name:"Inner Fires",radius:.9,count:6}),We("wisps",12,156,{name:"Blaze Wisps",count:24,radius:1.2})]),Ot("cinder_dash","mage","Cinder Dash","CinderDash","#ff7a1a",90,"ember",[X("laser_ray",{name:"Dash Streak",phase:"impact",startFrame:0,endFrame:18,posY:.6,radius:.5,sizeOverLife:[{t:0,v:1},{t:1,v:.2}]}),$n(0,86,{name:"Burning Trail",radius:1.4,count:10,posX:-1.8}),X("fire_plume",{name:"Trail Embers",startFrame:2,endFrame:80,count:22,radius:1.2,posY:.3,posX:-1.6}),ke(14,50,{name:"Arrival Ring",radius:1,posX:0})]),Ot("ice_shard_volley","mage","Ice Shard Volley","MageBolt · shard ×3","#5cc8ff",100,"frost",[Na("projectile_ice",0,44,{name:"Ice Shards",radius:.7,count:3}),ce(Gi,"frost_crystal",{posY:.9,radius:1.8}),jn(Gi,96,{name:"Shard Bloom",radius:.9,count:8}),ke(Gi,Gi+36,{name:"Rime Ring",radius:1.4}),ei(Gi,Gi+30,{name:"Ice Splinters",count:34}),X("snowfall",xt({name:"Ice Dust",startFrame:Gi,endFrame:96,count:24,radius:1.3,posY:0}))]),Ot("frost_field","zone","Frost Field","MageZone · ice (DoT / chill)","#5cc8ff",180,"frost",[ce(0,"frost_crystal",{posY:.4,radius:1.8}),hn(0,176,{name:"Frost Cells",radius:2.1}),di(0,176,{name:"Rime Seal",radius:2.1,opacity:.5}),jn(2,176,{name:"Ice Crystals",radius:1.9,count:14}),en(dn(6,176,{name:"Frost Mist",radius:1.9,count:14,opacity:.45}),"#e8f6ff","#b9dcf0","#7aa6c4","#2a3a48"),X("snowfall",xt({name:"Snow",startFrame:0,endFrame:176,count:40,radius:2.1,posY:0}))]),Ot("blizzard_storm","zone","Blizzard Storm","MageZone · blizz","#bff4ff",200,"frost",[hn(0,196,{name:"Frozen Floor",radius:2.6,opacity:.7}),X("tornado",xt({name:"Storm Column",startFrame:0,endFrame:196,posY:0,radius:2,opacity:.5,coreBoost:1})),X("snowfall",xt({name:"Blizzard Snow",startFrame:0,endFrame:196,count:80,radius:2.6,posY:0})),en(dn(0,196,{name:"Whiteout",radius:2.3,count:20,opacity:.5}),"#ffffff","#dcecf7","#a7c3d6","#3c4c58"),jn(6,196,{name:"Rime Crystals",radius:2.2,count:10})]),Ot("ice_mirror_beam","mage","Ice Mirror Beam","IceMirrorBeam","#bff4ff",110,"frost",[jn(0,106,{name:"Mirror Crystals",radius:.5,count:6,posX:-3}),X("laser_ray",xt({name:"Mirror Beam",startFrame:8,endFrame:96,posY:.9,posX:-3,radius:.5,coreBoost:1.8})),ce(8,"frost_crystal",{posY:.9,posX:-3,radius:1.2}),X("snowfall",xt({name:"Beam Frost",startFrame:8,endFrame:104,count:30,radius:2.2,posY:0}))]),Ot("ice_golem_slam","mage","Ice Golem Slam","IceGolemSlam","#5cc8ff",110,"frost",[Ke({name:"Slam Wind-up",endFrame:14,radius:1.6}),ce(14,"frost_crystal",{posY:.4,radius:2.2}),jn(14,106,{name:"Slam Spikes",radius:1.7,count:14}),Si(14,106,{name:"Frost Fissures",radius:2.1}),G0(14,90,{name:"Ice Chunks",count:12}),en(ji(14,96,{name:"Snow Burst",count:16,radius:1.5}),"#ffffff","#dcecf7","#a7c3d6","#3c4c58")]),Ot("ice_wolf_lunge","mage","Ice Wolf Lunge","IceWolfLunge","#5cc8ff",80,"frost",[oi("crescent_wave",0,30,{name:"Fang Arc",radius:1.4,arcDeg:130,slashThick:.3}),$i("crescent_wave",0,30,{radius:1.4,arcDeg:130,slashThick:.3}),jn(8,76,{name:"Bite Crystals",radius:.8,count:6,posX:2.2}),X("snowfall",xt({name:"Lunge Frost",startFrame:0,endFrame:76,count:24,radius:1.5,posY:0}))]),Ot("singularity","mage","Singularity","SingularityBurst / ConsumeDrain","#a347ff",140,"arcane",[X("portal_vortex",xt({name:"Event Horizon",startFrame:0,endFrame:120,posY:1.2,rotX:0,radius:1.2,coreBoost:1.6})),Ke({name:"Pull",startFrame:0,endFrame:110,radius:2.4,posY:1.2,subEmitter:{enabled:!0,kind:"inward",count:60,speedMin:1.5,speedMax:2.8,sizeMin:.07,sizeMax:.2,lifeMin:.3,lifeMax:.6}}),X("portal_vortex",xt({name:"Ground Maw",startFrame:0,endFrame:120,posY:.05,rotX:-90,radius:1.9,opacity:.6})),ce(110,"star_asymmetric",{name:"Collapse",posY:1.2,radius:2.6}),X("ring",{name:"Collapse Ring",startFrame:110,endFrame:140,posY:.06,radius:2.4})]),Ot("arcane_bolt","mage","Arcane Bolt","MageBolt · arcane","#d58cff",90,"arcane",[Na("projectile_arcane",0,44,{name:"Arcane Bolt",radius:.6}),ce(Gi,"cross_flare",{posY:.9,radius:1.5}),X("double_ring",{name:"Rune Ripple",startFrame:Gi,endFrame:Gi+46,posY:.06,radius:1.3}),We("rising_stars",Gi,86,{name:"Arcane Glints",count:16,radius:1})]),Ot("poison_mire","zone","Poison Mire","Poison pool (DoT)","#5fd12a",180,"poison",[hn(0,176,{name:"Mire Cells",radius:2}),Jr(0,176,{name:"Toxic Bubbles",radius:1.8,count:30}),dn(4,176,{name:"Miasma",radius:1.8,count:14,opacity:.6}),We("wisps",4,176,{name:"Spore Motes",count:20,radius:1.8})]),Ot("blood_pool","zone","Blood Pool","Great Thurible · BloodPool (P2)","#c4101c",180,"blood",[hn(0,176,{name:"Blood Cells",radius:1.8,coreBoost:1.1}),Jr(0,176,{name:"Blood Bubbles",radius:1.6,count:22}),di(0,176,{name:"Penitent Seal",radius:1.9,opacity:.45}),We("wisps",6,176,{name:"Blood Mist",count:14,radius:1.6})]),Ot("incense_smoke","zone","Incense Smoke","Great Thurible · IncenseSmoke (P3)","#a347ff",200,"compline_ink",[dn(0,196,{name:"Incense Cloud",radius:2,count:28,opacity:.85}),We("wisps",0,196,{name:"Censer Sparks",count:26,radius:2}),hn(0,196,{name:"Ash Floor",radius:2,opacity:.4,coreBoost:.9})]),Ot("votive_pyre","zone","Votive Pyre","Elite affix ember_sworn (healing pyre)","#ffc14d",180,"ember",[di(0,176,{name:"Pyre Seal",radius:1.6}),$n(0,176,{name:"Pyre Flames",radius:.6,count:7}),X("rising_crosses",xt({name:"Enemy Heal",startFrame:10,endFrame:176,count:10,radius:1.5,posY:0})),X("fire_plume",{name:"Pyre Embers",startFrame:2,endFrame:176,count:26,radius:.6,posY:.4})]),Ot("holy_sanctum","zone","Holy Sanctum","MageZone · holy / Sworn Sanctuary","#ffd24a",180,"holy_gold",[di(0,176,{name:"Sanctum Seal",radius:2.2,opacity:.75}),hn(0,176,{name:"Gilded Floor",radius:2,opacity:.45,coreBoost:1}),X("beam",xt({name:"Sanctum Light",startFrame:0,endFrame:170,radius:1.6,posY:0,coreBoost:.9,opacity:.4})),We("rising_stars",4,176,{name:"Blessed Motes",count:30,radius:2})]),Ot("tide_whirlpool","zone","Tide Whirlpool","Hushmere water zone (pull)","#14c8b0",180,"abyss_teal",[X("portal_vortex",xt({name:"Whirlpool",startFrame:0,endFrame:176,posY:.04,rotX:-90,radius:2,spinY:0})),Jr(0,176,{name:"Foam Bubbles",radius:1.8,count:26}),X("ring",xt({name:"Tide Rim",startFrame:0,endFrame:176,posY:.06,radius:2,opacity:.6}))]),Ot("status_burn","status","Status · Burning","Burning attribute","#ff7a1a",120,"ember",[$n(0,116,{name:"Body Flames",radius:.45,count:6}),X("fire_plume",{name:"Burn Embers",startFrame:0,endFrame:116,count:16,radius:.4,posY:.6}),dn(0,116,{name:"Burn Smoke",radius:.4,count:6,opacity:.4})]),Ot("status_chill","status","Status · Chill","Chill attribute","#8fd3ff",120,"frost",[X("ring",xt({name:"Chill Ring",startFrame:0,endFrame:116,posY:.05,radius:.7,opacity:.7})),X("snowfall",xt({name:"Chill Snow",startFrame:0,endFrame:116,count:16,radius:.6,posY:0})),en(dn(0,116,{name:"Cold Breath",radius:.5,count:6,opacity:.35}),"#e8f6ff","#b9dcf0","#7aa6c4","#2a3a48")]),Ot("status_frozen","status","Status · Frozen","Frozen attribute (shell)","#bff4ff",120,"frost",[ce(0,"frost_crystal",{posY:.9,radius:1.2}),jn(0,116,{name:"Ice Shell",radius:.6,count:12}),X("hex_shield",xt({name:"Frost Coat",startFrame:0,endFrame:116,radius:.8,posY:0,opacity:.6,coreBoost:1.2}))]),Ot("status_bleed","status","Status · Bleeding","Bleeding attribute","#c4101c",120,"blood",[X("snowfall",xt({name:"Blood Drips",startFrame:0,endFrame:116,count:14,radius:.4,posY:-1.6})),hn(0,116,{name:"Blood Splash",radius:.6,opacity:.7}),X("sparks",{name:"Bleed Spurts",startFrame:0,endFrame:40,count:12,radius:.3,posY:.9})]),Ot("status_shock","status","Status · Shocked","Shocked attribute","#8fd3ff",120,"lightning",[X("lightning",xt({name:"Static Arcs",startFrame:0,endFrame:116,count:1,radius:.3,posY:0,alphaOverLife:Ve(hs)})),X("sparks",{name:"Static Sparks",startFrame:0,endFrame:60,count:18,radius:.3,posY:.9}),X("ring",xt({name:"Shock Ring",startFrame:0,endFrame:116,posY:.05,radius:.6,opacity:.6}))])];$s.push(...od);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ul="170",Bs={ROTATE:0,DOLLY:1,PAN:2},Ns={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ld=0,pc=1,cd=2,H0=1,hd=2,vn=3,Hn=0,mi=1,Me=2,Sn=0,li=1,pe=2,mc=3,gc=4,W0=5,as=100,dd=101,ud=102,fd=103,pd=104,md=200,Y0=201,gd=202,vd=203,$o=204,kr=205,_d=206,xd=207,yd=208,bd=209,Md=210,Sd=211,wd=212,Ed=213,Ad=214,jo=0,Zo=1,Ko=2,js=3,Jo=4,Qo=5,tl=6,el=7,X0=0,Td=1,Pd=2,Bn=0,Cd=1,Rd=2,Ld=3,q0=4,Dd=5,kd=6,Fd=7,$0=300,Zs=301,Ks=302,il=303,nl=304,Wr=306,Ci=1e3,xn=1001,sl=1002,Pi=1003,Id=1004,Oa=1005,Ni=1006,Qr=1007,yn=1008,An=1009,j0=1010,Z0=1011,Ea=1012,zl=1013,ds=1014,bn=1015,wn=1016,Nl=1017,Ol=1018,Js=1020,K0=35902,J0=1021,Q0=1022,Ai=1023,th=1024,eh=1025,Vs=1026,Qs=1027,ih=1028,Bl=1029,nh=1030,Vl=1031,Gl=1033,Mr=33776,Sr=33777,wr=33778,Er=33779,al=35840,rl=35841,ol=35842,ll=35843,cl=36196,hl=37492,dl=37496,ul=37808,fl=37809,pl=37810,ml=37811,gl=37812,vl=37813,_l=37814,xl=37815,yl=37816,bl=37817,Ml=37818,Sl=37819,wl=37820,El=37821,Ar=36492,Al=36494,Tl=36495,sh=36283,Pl=36284,Cl=36285,Rl=36286,Ud=3200,zd=3201,Hl=0,Nd=1,On="",ui="srgb",na="srgb-linear",Yr="linear",Ae="srgb",ms=7680,vc=519,Od=512,Bd=513,Vd=514,ah=515,Gd=516,Hd=517,Wd=518,Yd=519,Ll=35044,Ba=35048,_c="300 es",Mn=2e3,Fr=2001;class fs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let a=0,o=s.length;a<o;a++)s[a].call(this,t);t.target=null}}}const si=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tr=Math.PI/180,Dl=180/Math.PI;function Vn(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(si[n&255]+si[n>>8&255]+si[n>>16&255]+si[n>>24&255]+"-"+si[t&255]+si[t>>8&255]+"-"+si[t>>16&15|64]+si[t>>24&255]+"-"+si[e&63|128]+si[e>>8&255]+"-"+si[e>>16&255]+si[e>>24&255]+si[i&255]+si[i>>8&255]+si[i>>16&255]+si[i>>24&255]).toLowerCase()}function Je(n,t,e){return Math.max(t,Math.min(e,n))}function Xd(n,t){return(n%t+t)%t}function to(n,t,e){return(1-e)*n+e*t}function nn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Te(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const qd={DEG2RAD:Tr};class at{constructor(t=0,e=0){at.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Je(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),a=this.x-t.x,o=this.y-t.y;return this.x=a*i-o*s+t.x,this.y=a*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ae{constructor(t,e,i,s,a,o,r,l,c){ae.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,a,o,r,l,c)}set(t,e,i,s,a,o,r,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=r,h[3]=e,h[4]=a,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,a=this.elements,o=i[0],r=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],u=i[5],_=i[8],v=s[0],m=s[3],p=s[6],b=s[1],w=s[4],x=s[7],P=s[2],A=s[5],y=s[8];return a[0]=o*v+r*b+l*P,a[3]=o*m+r*w+l*A,a[6]=o*p+r*x+l*y,a[1]=c*v+h*b+d*P,a[4]=c*m+h*w+d*A,a[7]=c*p+h*x+d*y,a[2]=f*v+u*b+_*P,a[5]=f*m+u*w+_*A,a[8]=f*p+u*x+_*y,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*r*c-i*a*h+i*r*l+s*a*c-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8],d=h*o-r*c,f=r*l-h*a,u=c*a-o*l,_=e*d+i*f+s*u;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return t[0]=d*v,t[1]=(s*c-h*i)*v,t[2]=(r*i-s*o)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*a-r*e)*v,t[6]=u*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*a)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,a,o,r){const l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*o+c*r)+o+t,-s*c,s*l,-s*(-c*o+l*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(eo.makeScale(t,e)),this}rotate(t){return this.premultiply(eo.makeRotation(-t)),this}translate(t,e){return this.premultiply(eo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const eo=new ae;function rh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Aa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function $d(){const n=Aa("canvas");return n.style.display="block",n}const xc={};function _a(n){n in xc||(xc[n]=!0,console.warn(n))}function jd(n,t,e){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:i()}}setTimeout(a,e)})}function Zd(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Kd(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ge={enabled:!0,workingColorSpace:na,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ae&&(n.r=En(n.r),n.g=En(n.g),n.b=En(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ae&&(n.r=Gs(n.r),n.g=Gs(n.g),n.b=Gs(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===On?Yr:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function En(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Gs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const yc=[.64,.33,.3,.6,.15,.06],bc=[.2126,.7152,.0722],Mc=[.3127,.329],Sc=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wc=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ge.define({[na]:{primaries:yc,whitePoint:Mc,transfer:Yr,toXYZ:Sc,fromXYZ:wc,luminanceCoefficients:bc,workingColorSpaceConfig:{unpackColorSpace:ui},outputColorSpaceConfig:{drawingBufferColorSpace:ui}},[ui]:{primaries:yc,whitePoint:Mc,transfer:Ae,toXYZ:Sc,fromXYZ:wc,luminanceCoefficients:bc,outputColorSpaceConfig:{drawingBufferColorSpace:ui}}});let gs;class Jd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{gs===void 0&&(gs=Aa("canvas")),gs.width=t.width,gs.height=t.height;const i=gs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=gs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Aa("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),a=s.data;for(let o=0;o<a.length;o++)a[o]=En(a[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(En(e[i]/255)*255):e[i]=En(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Qd=0;class oh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Vn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let o=0,r=s.length;o<r;o++)s[o].isDataTexture?a.push(io(s[o].image)):a.push(io(s[o]))}else a=io(s);i.url=a}return e||(t.images[this.uuid]=i),i}}function io(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Jd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let tu=0;class ii extends fs{constructor(t=ii.DEFAULT_IMAGE,e=ii.DEFAULT_MAPPING,i=xn,s=xn,a=Ni,o=yn,r=Ai,l=An,c=ii.DEFAULT_ANISOTROPY,h=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tu++}),this.uuid=Vn(),this.name="",this.source=new oh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=o,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ci:t.x=t.x-Math.floor(t.x);break;case xn:t.x=t.x<0?0:1;break;case sl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ci:t.y=t.y-Math.floor(t.y);break;case xn:t.y=t.y<0?0:1;break;case sl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ii.DEFAULT_IMAGE=null;ii.DEFAULT_MAPPING=$0;ii.DEFAULT_ANISOTROPY=1;class Zt{constructor(t=0,e=0,i=0,s=1){Zt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,a=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*a,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*a,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*a,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,a;const l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],_=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-v)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+v)<.1&&Math.abs(_+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(c+1)/2,x=(u+1)/2,P=(p+1)/2,A=(h+f)/4,y=(d+v)/4,E=(_+m)/4;return w>x&&w>P?w<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(w),s=A/i,a=y/i):x>P?x<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(x),i=A/s,a=E/s):P<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(P),i=y/a,s=E/a),this.set(i,s,a,e),this}let b=Math.sqrt((m-_)*(m-_)+(d-v)*(d-v)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-_)/b,this.y=(d-v)/b,this.z=(f-h)/b,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class eu extends fs{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Zt(0,0,t,e),this.scissorTest=!1,this.viewport=new Zt(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const a=new ii(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let r=0;r<o;r++)this.textures[r]=a.clone(),this.textures[r].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new oh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zi extends eu{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class lh extends ii{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Pi,this.minFilter=Pi,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class iu extends ii{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Pi,this.minFilter=Pi,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wn{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,a,o,r){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3];const f=a[o+0],u=a[o+1],_=a[o+2],v=a[o+3];if(r===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(r===1){t[e+0]=f,t[e+1]=u,t[e+2]=_,t[e+3]=v;return}if(d!==v||l!==f||c!==u||h!==_){let m=1-r;const p=l*f+c*u+h*_+d*v,b=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){const P=Math.sqrt(w),A=Math.atan2(P,p*b);m=Math.sin(m*A)/P,r=Math.sin(r*A)/P}const x=r*b;if(l=l*m+f*x,c=c*m+u*x,h=h*m+_*x,d=d*m+v*x,m===1-r){const P=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=P,c*=P,h*=P,d*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,a,o){const r=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=a[o],f=a[o+1],u=a[o+2],_=a[o+3];return t[e]=r*_+h*d+l*u-c*f,t[e+1]=l*_+h*f+c*d-r*u,t[e+2]=c*_+h*u+r*f-l*d,t[e+3]=h*_-r*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,a=t._z,o=t._order,r=Math.cos,l=Math.sin,c=r(i/2),h=r(s/2),d=r(a/2),f=l(i/2),u=l(s/2),_=l(a/2);switch(o){case"XYZ":this._x=f*h*d+c*u*_,this._y=c*u*d-f*h*_,this._z=c*h*_+f*u*d,this._w=c*h*d-f*u*_;break;case"YXZ":this._x=f*h*d+c*u*_,this._y=c*u*d-f*h*_,this._z=c*h*_-f*u*d,this._w=c*h*d+f*u*_;break;case"ZXY":this._x=f*h*d-c*u*_,this._y=c*u*d+f*h*_,this._z=c*h*_+f*u*d,this._w=c*h*d-f*u*_;break;case"ZYX":this._x=f*h*d-c*u*_,this._y=c*u*d+f*h*_,this._z=c*h*_-f*u*d,this._w=c*h*d+f*u*_;break;case"YZX":this._x=f*h*d+c*u*_,this._y=c*u*d+f*h*_,this._z=c*h*_-f*u*d,this._w=c*h*d-f*u*_;break;case"XZY":this._x=f*h*d-c*u*_,this._y=c*u*d-f*h*_,this._z=c*h*_+f*u*d,this._w=c*h*d+f*u*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],a=e[8],o=e[1],r=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=i+r+d;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(a-c)*u,this._z=(o-s)*u}else if(i>r&&i>d){const u=2*Math.sqrt(1+i-r-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(a+c)/u}else if(r>d){const u=2*Math.sqrt(1+r-i-d);this._w=(a-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{const u=2*Math.sqrt(1+d-i-r);this._w=(o-s)/u,this._x=(a+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Je(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,a=t._z,o=t._w,r=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*r+s*c-a*l,this._y=s*h+o*l+a*r-i*c,this._z=a*h+o*c+i*l-s*r,this._w=o*h-i*r-s*l-a*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,a=this._z,o=this._w;let r=o*t._w+i*t._x+s*t._y+a*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=o,this._x=i,this._y=s,this._z=a,this;const l=1-r*r;if(l<=Number.EPSILON){const u=1-e;return this._w=u*o+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*a+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,r),d=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=a*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,i=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ec.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ec.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6]*s,this.y=a[1]*e+a[4]*i+a[7]*s,this.z=a[2]*e+a[5]*i+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,a=t.elements,o=1/(a[3]*e+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*i+a[8]*s+a[12])*o,this.y=(a[1]*e+a[5]*i+a[9]*s+a[13])*o,this.z=(a[2]*e+a[6]*i+a[10]*s+a[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,a=t.x,o=t.y,r=t.z,l=t.w,c=2*(o*s-r*i),h=2*(r*e-a*s),d=2*(a*i-o*e);return this.x=e+l*c+o*d-r*h,this.y=i+l*h+r*c-a*d,this.z=s+l*d+a*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s,this.y=a[1]*e+a[5]*i+a[9]*s,this.z=a[2]*e+a[6]*i+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,a=t.z,o=e.x,r=e.y,l=e.z;return this.x=s*l-a*r,this.y=a*o-i*l,this.z=i*r-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return no.copy(this).projectOnVector(t),this.sub(no)}reflect(t){return this.sub(no.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Je(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const no=new U,Ec=new Wn;class Da{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let o=0,r=a.count;o<r;o++)t.isMesh===!0?t.getVertexPosition(o,Hi):Hi.fromBufferAttribute(a,o),Hi.applyMatrix4(t.matrixWorld),this.expandByPoint(Hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Va.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Va.copy(i.boundingBox)),Va.applyMatrix4(t.matrixWorld),this.union(Va)}const s=t.children;for(let a=0,o=s.length;a<o;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Hi),Hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(oa),Ga.subVectors(this.max,oa),vs.subVectors(t.a,oa),_s.subVectors(t.b,oa),xs.subVectors(t.c,oa),Rn.subVectors(_s,vs),Ln.subVectors(xs,_s),Zn.subVectors(vs,xs);let e=[0,-Rn.z,Rn.y,0,-Ln.z,Ln.y,0,-Zn.z,Zn.y,Rn.z,0,-Rn.x,Ln.z,0,-Ln.x,Zn.z,0,-Zn.x,-Rn.y,Rn.x,0,-Ln.y,Ln.x,0,-Zn.y,Zn.x,0];return!so(e,vs,_s,xs,Ga)||(e=[1,0,0,0,1,0,0,0,1],!so(e,vs,_s,xs,Ga))?!1:(Ha.crossVectors(Rn,Ln),e=[Ha.x,Ha.y,Ha.z],so(e,vs,_s,xs,Ga))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const un=[new U,new U,new U,new U,new U,new U,new U,new U],Hi=new U,Va=new Da,vs=new U,_s=new U,xs=new U,Rn=new U,Ln=new U,Zn=new U,oa=new U,Ga=new U,Ha=new U,Kn=new U;function so(n,t,e,i,s){for(let a=0,o=n.length-3;a<=o;a+=3){Kn.fromArray(n,a);const r=s.x*Math.abs(Kn.x)+s.y*Math.abs(Kn.y)+s.z*Math.abs(Kn.z),l=t.dot(Kn),c=e.dot(Kn),h=i.dot(Kn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>r)return!1}return!0}const nu=new Da,la=new U,ao=new U;class Xr{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):nu.setFromPoints(t).getCenter(i);let s=0;for(let a=0,o=t.length;a<o;a++)s=Math.max(s,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;la.subVectors(t,this.center);const e=la.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(la,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ao.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(la.copy(t.center).add(ao)),this.expandByPoint(la.copy(t.center).sub(ao))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const fn=new U,ro=new U,Wa=new U,Dn=new U,oo=new U,Ya=new U,lo=new U;class Wl{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=fn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fn.copy(this.origin).addScaledVector(this.direction,e),fn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ro.copy(t).add(e).multiplyScalar(.5),Wa.copy(e).sub(t).normalize(),Dn.copy(this.origin).sub(ro);const a=t.distanceTo(e)*.5,o=-this.direction.dot(Wa),r=Dn.dot(this.direction),l=-Dn.dot(Wa),c=Dn.lengthSq(),h=Math.abs(1-o*o);let d,f,u,_;if(h>0)if(d=o*l-r,f=o*r-l,_=a*h,d>=0)if(f>=-_)if(f<=_){const v=1/h;d*=v,f*=v,u=d*(d+o*f+2*r)+f*(o*d+f+2*l)+c}else f=a,d=Math.max(0,-(o*f+r)),u=-d*d+f*(f+2*l)+c;else f=-a,d=Math.max(0,-(o*f+r)),u=-d*d+f*(f+2*l)+c;else f<=-_?(d=Math.max(0,-(-o*a+r)),f=d>0?-a:Math.min(Math.max(-a,-l),a),u=-d*d+f*(f+2*l)+c):f<=_?(d=0,f=Math.min(Math.max(-a,-l),a),u=f*(f+2*l)+c):(d=Math.max(0,-(o*a+r)),f=d>0?a:Math.min(Math.max(-a,-l),a),u=-d*d+f*(f+2*l)+c);else f=o>0?-a:a,d=Math.max(0,-(o*f+r)),u=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ro).addScaledVector(Wa,f),u}intersectSphere(t,e){fn.subVectors(t.center,this.origin);const i=fn.dot(this.direction),s=fn.dot(fn)-i*i,a=t.radius*t.radius;if(s>a)return null;const o=Math.sqrt(a-s),r=i-o,l=i+o;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,a,o,r,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(a=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(a=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||a>s||((a>i||isNaN(i))&&(i=a),(o<s||isNaN(s))&&(s=o),d>=0?(r=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(r=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||r>s)||((r>i||i!==i)&&(i=r),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,fn)!==null}intersectTriangle(t,e,i,s,a){oo.subVectors(e,t),Ya.subVectors(i,t),lo.crossVectors(oo,Ya);let o=this.direction.dot(lo),r;if(o>0){if(s)return null;r=1}else if(o<0)r=-1,o=-o;else return null;Dn.subVectors(this.origin,t);const l=r*this.direction.dot(Ya.crossVectors(Dn,Ya));if(l<0)return null;const c=r*this.direction.dot(oo.cross(Dn));if(c<0||l+c>o)return null;const h=-r*Dn.dot(lo);return h<0?null:this.at(h/o,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ce{constructor(t,e,i,s,a,o,r,l,c,h,d,f,u,_,v,m){Ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,a,o,r,l,c,h,d,f,u,_,v,m)}set(t,e,i,s,a,o,r,l,c,h,d,f,u,_,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=a,p[5]=o,p[9]=r,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=_,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ce().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/ys.setFromMatrixColumn(t,0).length(),a=1/ys.setFromMatrixColumn(t,1).length(),o=1/ys.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*a,e[5]=i[5]*a,e[6]=i[6]*a,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,a=t.z,o=Math.cos(i),r=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){const f=o*h,u=o*d,_=r*h,v=r*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+_*c,e[5]=f-v*c,e[9]=-r*l,e[2]=v-f*c,e[6]=_+u*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,u=l*d,_=c*h,v=c*d;e[0]=f+v*r,e[4]=_*r-u,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-r,e[2]=u*r-_,e[6]=v+f*r,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,u=l*d,_=c*h,v=c*d;e[0]=f-v*r,e[4]=-o*d,e[8]=_+u*r,e[1]=u+_*r,e[5]=o*h,e[9]=v-f*r,e[2]=-o*c,e[6]=r,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,u=o*d,_=r*h,v=r*d;e[0]=l*h,e[4]=_*c-u,e[8]=f*c+v,e[1]=l*d,e[5]=v*c+f,e[9]=u*c-_,e[2]=-c,e[6]=r*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,u=o*c,_=r*l,v=r*c;e[0]=l*h,e[4]=v-f*d,e[8]=_*d+u,e[1]=d,e[5]=o*h,e[9]=-r*h,e[2]=-c*h,e[6]=u*d+_,e[10]=f-v*d}else if(t.order==="XZY"){const f=o*l,u=o*c,_=r*l,v=r*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+v,e[5]=o*h,e[9]=u*d-_,e[2]=_*d-u,e[6]=r*h,e[10]=v*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(su,t,au)}lookAt(t,e,i){const s=this.elements;return yi.subVectors(t,e),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),kn.crossVectors(i,yi),kn.lengthSq()===0&&(Math.abs(i.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),kn.crossVectors(i,yi)),kn.normalize(),Xa.crossVectors(yi,kn),s[0]=kn.x,s[4]=Xa.x,s[8]=yi.x,s[1]=kn.y,s[5]=Xa.y,s[9]=yi.y,s[2]=kn.z,s[6]=Xa.z,s[10]=yi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,a=this.elements,o=i[0],r=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],u=i[13],_=i[2],v=i[6],m=i[10],p=i[14],b=i[3],w=i[7],x=i[11],P=i[15],A=s[0],y=s[4],E=s[8],M=s[12],S=s[1],R=s[5],I=s[9],D=s[13],z=s[2],O=s[6],B=s[10],Z=s[14],Y=s[3],nt=s[7],ct=s[11],Ct=s[15];return a[0]=o*A+r*S+l*z+c*Y,a[4]=o*y+r*R+l*O+c*nt,a[8]=o*E+r*I+l*B+c*ct,a[12]=o*M+r*D+l*Z+c*Ct,a[1]=h*A+d*S+f*z+u*Y,a[5]=h*y+d*R+f*O+u*nt,a[9]=h*E+d*I+f*B+u*ct,a[13]=h*M+d*D+f*Z+u*Ct,a[2]=_*A+v*S+m*z+p*Y,a[6]=_*y+v*R+m*O+p*nt,a[10]=_*E+v*I+m*B+p*ct,a[14]=_*M+v*D+m*Z+p*Ct,a[3]=b*A+w*S+x*z+P*Y,a[7]=b*y+w*R+x*O+P*nt,a[11]=b*E+w*I+x*B+P*ct,a[15]=b*M+w*D+x*Z+P*Ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],a=t[12],o=t[1],r=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],_=t[3],v=t[7],m=t[11],p=t[15];return _*(+a*l*d-s*c*d-a*r*f+i*c*f+s*r*u-i*l*u)+v*(+e*l*u-e*c*f+a*o*f-s*o*u+s*c*h-a*l*h)+m*(+e*c*d-e*r*u-a*o*d+i*o*u+a*r*h-i*c*h)+p*(-s*r*h-e*l*d+e*r*f+s*o*d-i*o*f+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],_=t[12],v=t[13],m=t[14],p=t[15],b=d*m*c-v*f*c+v*l*u-r*m*u-d*l*p+r*f*p,w=_*f*c-h*m*c-_*l*u+o*m*u+h*l*p-o*f*p,x=h*v*c-_*d*c+_*r*u-o*v*u-h*r*p+o*d*p,P=_*d*l-h*v*l-_*r*f+o*v*f+h*r*m-o*d*m,A=e*b+i*w+s*x+a*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const y=1/A;return t[0]=b*y,t[1]=(v*f*a-d*m*a-v*s*u+i*m*u+d*s*p-i*f*p)*y,t[2]=(r*m*a-v*l*a+v*s*c-i*m*c-r*s*p+i*l*p)*y,t[3]=(d*l*a-r*f*a-d*s*c+i*f*c+r*s*u-i*l*u)*y,t[4]=w*y,t[5]=(h*m*a-_*f*a+_*s*u-e*m*u-h*s*p+e*f*p)*y,t[6]=(_*l*a-o*m*a-_*s*c+e*m*c+o*s*p-e*l*p)*y,t[7]=(o*f*a-h*l*a+h*s*c-e*f*c-o*s*u+e*l*u)*y,t[8]=x*y,t[9]=(_*d*a-h*v*a-_*i*u+e*v*u+h*i*p-e*d*p)*y,t[10]=(o*v*a-_*r*a+_*i*c-e*v*c-o*i*p+e*r*p)*y,t[11]=(h*r*a-o*d*a-h*i*c+e*d*c+o*i*u-e*r*u)*y,t[12]=P*y,t[13]=(h*v*s-_*d*s+_*i*f-e*v*f-h*i*m+e*d*m)*y,t[14]=(_*r*s-o*v*s-_*i*l+e*v*l+o*i*m-e*r*m)*y,t[15]=(o*d*s-h*r*s+h*i*l-e*d*l-o*i*f+e*r*f)*y,this}scale(t){const e=this.elements,i=t.x,s=t.y,a=t.z;return e[0]*=i,e[4]*=s,e[8]*=a,e[1]*=i,e[5]*=s,e[9]*=a,e[2]*=i,e[6]*=s,e[10]*=a,e[3]*=i,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),a=1-i,o=t.x,r=t.y,l=t.z,c=a*o,h=a*r;return this.set(c*o+i,c*r-s*l,c*l+s*r,0,c*r+s*l,h*r+i,h*l-s*o,0,c*l-s*r,h*l+s*o,a*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,a,o){return this.set(1,i,a,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,a=e._x,o=e._y,r=e._z,l=e._w,c=a+a,h=o+o,d=r+r,f=a*c,u=a*h,_=a*d,v=o*h,m=o*d,p=r*d,b=l*c,w=l*h,x=l*d,P=i.x,A=i.y,y=i.z;return s[0]=(1-(v+p))*P,s[1]=(u+x)*P,s[2]=(_-w)*P,s[3]=0,s[4]=(u-x)*A,s[5]=(1-(f+p))*A,s[6]=(m+b)*A,s[7]=0,s[8]=(_+w)*y,s[9]=(m-b)*y,s[10]=(1-(f+v))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let a=ys.set(s[0],s[1],s[2]).length();const o=ys.set(s[4],s[5],s[6]).length(),r=ys.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),t.x=s[12],t.y=s[13],t.z=s[14],Wi.copy(this);const c=1/a,h=1/o,d=1/r;return Wi.elements[0]*=c,Wi.elements[1]*=c,Wi.elements[2]*=c,Wi.elements[4]*=h,Wi.elements[5]*=h,Wi.elements[6]*=h,Wi.elements[8]*=d,Wi.elements[9]*=d,Wi.elements[10]*=d,e.setFromRotationMatrix(Wi),i.x=a,i.y=o,i.z=r,this}makePerspective(t,e,i,s,a,o,r=Mn){const l=this.elements,c=2*a/(e-t),h=2*a/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s);let u,_;if(r===Mn)u=-(o+a)/(o-a),_=-2*o*a/(o-a);else if(r===Fr)u=-o/(o-a),_=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,a,o,r=Mn){const l=this.elements,c=1/(e-t),h=1/(i-s),d=1/(o-a),f=(e+t)*c,u=(i+s)*h;let _,v;if(r===Mn)_=(o+a)*d,v=-2*d;else if(r===Fr)_=a*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=v,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const ys=new U,Wi=new Ce,su=new U(0,0,0),au=new U(1,1,1),kn=new U,Xa=new U,yi=new U,Ac=new Ce,Tc=new Wn;class fi{constructor(t=0,e=0,i=0,s=fi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,a=s[0],o=s[4],r=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Je(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(r,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(Je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Je(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(r,u));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(r,a)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ac.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ac,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Tc.setFromEuler(this),this.setFromQuaternion(Tc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fi.DEFAULT_ORDER="XYZ";class ch{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ru=0;const Pc=new U,bs=new Wn,pn=new Ce,qa=new U,ca=new U,ou=new U,lu=new Wn,Cc=new U(1,0,0),Rc=new U(0,1,0),Lc=new U(0,0,1),Dc={type:"added"},cu={type:"removed"},Ms={type:"childadded",child:null},co={type:"childremoved",child:null};class Xe extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=Vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xe.DEFAULT_UP.clone();const t=new U,e=new fi,i=new Wn,s=new U(1,1,1);function a(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(a),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ce},normalMatrix:{value:new ae}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=Xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ch,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(Cc,t)}rotateY(t){return this.rotateOnAxis(Rc,t)}rotateZ(t){return this.rotateOnAxis(Lc,t)}translateOnAxis(t,e){return Pc.copy(t).applyQuaternion(this.quaternion),this.position.add(Pc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cc,t)}translateY(t){return this.translateOnAxis(Rc,t)}translateZ(t){return this.translateOnAxis(Lc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?qa.copy(t):qa.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pn.lookAt(ca,qa,this.up):pn.lookAt(qa,ca,this.up),this.quaternion.setFromRotationMatrix(pn),s&&(pn.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(pn),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Dc),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cu),co.child=t,this.dispatchEvent(co),co.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Dc),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,t,ou),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,lu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];a(t.shapes,d)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(a(t.materials,this.material[l]));s.material=r}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];s.animations.push(a(t.animations,l))}}if(e){const r=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),u=o(t.animations),_=o(t.nodes);r.length>0&&(i.geometries=r),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(r){const l=[];for(const c in r){const h=r[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Xe.DEFAULT_UP=new U(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Yi=new U,mn=new U,ho=new U,gn=new U,Ss=new U,ws=new U,kc=new U,uo=new U,fo=new U,po=new U,mo=new Zt,go=new Zt,vo=new Zt;class Ui{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Yi.subVectors(t,e),s.cross(Yi);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,i,s,a){Yi.subVectors(s,e),mn.subVectors(i,e),ho.subVectors(t,e);const o=Yi.dot(Yi),r=Yi.dot(mn),l=Yi.dot(ho),c=mn.dot(mn),h=mn.dot(ho),d=o*c-r*r;if(d===0)return a.set(0,0,0),null;const f=1/d,u=(c*l-r*h)*f,_=(o*h-r*l)*f;return a.set(1-u-_,_,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,gn)===null?!1:gn.x>=0&&gn.y>=0&&gn.x+gn.y<=1}static getInterpolation(t,e,i,s,a,o,r,l){return this.getBarycoord(t,e,i,s,gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,gn.x),l.addScaledVector(o,gn.y),l.addScaledVector(r,gn.z),l)}static getInterpolatedAttribute(t,e,i,s,a,o){return mo.setScalar(0),go.setScalar(0),vo.setScalar(0),mo.fromBufferAttribute(t,e),go.fromBufferAttribute(t,i),vo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(mo,a.x),o.addScaledVector(go,a.y),o.addScaledVector(vo,a.z),o}static isFrontFacing(t,e,i,s){return Yi.subVectors(i,e),mn.subVectors(t,e),Yi.cross(mn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yi.subVectors(this.c,this.b),mn.subVectors(this.a,this.b),Yi.cross(mn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ui.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ui.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,a){return Ui.getInterpolation(t,this.a,this.b,this.c,e,i,s,a)}containsPoint(t){return Ui.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ui.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,a=this.c;let o,r;Ss.subVectors(s,i),ws.subVectors(a,i),uo.subVectors(t,i);const l=Ss.dot(uo),c=ws.dot(uo);if(l<=0&&c<=0)return e.copy(i);fo.subVectors(t,s);const h=Ss.dot(fo),d=ws.dot(fo);if(h>=0&&d<=h)return e.copy(s);const f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Ss,o);po.subVectors(t,a);const u=Ss.dot(po),_=ws.dot(po);if(_>=0&&u<=_)return e.copy(a);const v=u*c-l*_;if(v<=0&&c>=0&&_<=0)return r=c/(c-_),e.copy(i).addScaledVector(ws,r);const m=h*_-u*d;if(m<=0&&d-h>=0&&u-_>=0)return kc.subVectors(a,s),r=(d-h)/(d-h+(u-_)),e.copy(s).addScaledVector(kc,r);const p=1/(m+v+f);return o=v*p,r=f*p,e.copy(i).addScaledVector(Ss,o).addScaledVector(ws,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const hh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},$a={h:0,s:0,l:0};function _o(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class gt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ui){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=i,ge.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ge.workingColorSpace){if(t=Xd(t,1),e=Je(e,0,1),i=Je(i,0,1),e===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+e):i+e-i*e,o=2*i-a;this.r=_o(o,a,t+1/3),this.g=_o(o,a,t),this.b=_o(o,a,t-1/3)}return ge.toWorkingColorSpace(this,s),this}setStyle(t,e=ui){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const o=s[1],r=s[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ui){const i=hh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=En(t.r),this.g=En(t.g),this.b=En(t.b),this}copyLinearToSRGB(t){return this.r=Gs(t.r),this.g=Gs(t.g),this.b=Gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ui){return ge.fromWorkingColorSpace(ai.copy(this),t),Math.round(Je(ai.r*255,0,255))*65536+Math.round(Je(ai.g*255,0,255))*256+Math.round(Je(ai.b*255,0,255))}getHexString(t=ui){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.fromWorkingColorSpace(ai.copy(this),e);const i=ai.r,s=ai.g,a=ai.b,o=Math.max(i,s,a),r=Math.min(i,s,a);let l,c;const h=(r+o)/2;if(r===o)l=0,c=0;else{const d=o-r;switch(c=h<=.5?d/(o+r):d/(2-o-r),o){case i:l=(s-a)/d+(s<a?6:0);break;case s:l=(a-i)/d+2;break;case a:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.fromWorkingColorSpace(ai.copy(this),e),t.r=ai.r,t.g=ai.g,t.b=ai.b,t}getStyle(t=ui){ge.fromWorkingColorSpace(ai.copy(this),t);const e=ai.r,i=ai.g,s=ai.b;return t!==ui?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Fn),this.setHSL(Fn.h+t,Fn.s+e,Fn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Fn),t.getHSL($a);const i=to(Fn.h,$a.h,e),s=to(Fn.s,$a.s,e),a=to(Fn.l,$a.l,e);return this.setHSL(i,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*s,this.g=a[1]*e+a[4]*i+a[7]*s,this.b=a[2]*e+a[5]*i+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ai=new gt;gt.NAMES=hh;let hu=0;class Yn extends fs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hu++}),this.uuid=Vn(),this.name="",this.blending=li,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$o,this.blendDst=kr,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==li&&(i.blending=this.blending),this.side!==Hn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==$o&&(i.blendSrc=this.blendSrc),this.blendDst!==kr&&(i.blendDst=this.blendDst),this.blendEquation!==as&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==js&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){const o=[];for(const r in a){const l=a[r];delete l.metadata,o.push(l)}return o}if(e){const a=s(t.textures),o=s(t.images);a.length>0&&(i.textures=a),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ei extends Yn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=X0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Oe=new U,ja=new at;class Ye{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ll,this.updateRanges=[],this.gpuType=bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ja.fromBufferAttribute(this,e),ja.applyMatrix3(t),this.setXY(e,ja.x,ja.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=nn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Te(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=nn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=nn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=nn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=nn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array),s=Te(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,a){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array),s=Te(s,this.array),a=Te(a,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ll&&(t.usage=this.usage),t}}class dh extends Ye{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class uh extends Ye{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ie extends Ye{constructor(t,e,i){super(new Float32Array(t),e,i)}}let du=0;const Fi=new Ce,xo=new Xe,Es=new U,bi=new Da,ha=new Da,je=new U;class we extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=Vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rh(t)?uh:dh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new ae().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Fi.makeRotationFromQuaternion(t),this.applyMatrix4(Fi),this}rotateX(t){return Fi.makeRotationX(t),this.applyMatrix4(Fi),this}rotateY(t){return Fi.makeRotationY(t),this.applyMatrix4(Fi),this}rotateZ(t){return Fi.makeRotationZ(t),this.applyMatrix4(Fi),this}translate(t,e,i){return Fi.makeTranslation(t,e,i),this.applyMatrix4(Fi),this}scale(t,e,i){return Fi.makeScale(t,e,i),this.applyMatrix4(Fi),this}lookAt(t){return xo.lookAt(t),xo.updateMatrix(),this.applyMatrix4(xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,a=t.length;s<a;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ie(i,3))}else{for(let i=0,s=e.count;i<s;i++){const a=t[i];e.setXYZ(i,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Da);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const a=e[i];bi.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,bi.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,bi.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(bi.min),this.boundingBox.expandByPoint(bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const i=this.boundingSphere.center;if(bi.setFromBufferAttribute(t),e)for(let a=0,o=e.length;a<o;a++){const r=e[a];ha.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(bi.min,ha.min),bi.expandByPoint(je),je.addVectors(bi.max,ha.max),bi.expandByPoint(je)):(bi.expandByPoint(ha.min),bi.expandByPoint(ha.max))}bi.getCenter(i);let s=0;for(let a=0,o=t.count;a<o;a++)je.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared(je));if(e)for(let a=0,o=e.length;a<o;a++){const r=e[a],l=this.morphTargetsRelative;for(let c=0,h=r.count;c<h;c++)je.fromBufferAttribute(r,c),l&&(Es.fromBufferAttribute(t,c),je.add(Es)),s=Math.max(s,i.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ye(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),r=[],l=[];for(let E=0;E<i.count;E++)r[E]=new U,l[E]=new U;const c=new U,h=new U,d=new U,f=new at,u=new at,_=new at,v=new U,m=new U;function p(E,M,S){c.fromBufferAttribute(i,E),h.fromBufferAttribute(i,M),d.fromBufferAttribute(i,S),f.fromBufferAttribute(a,E),u.fromBufferAttribute(a,M),_.fromBufferAttribute(a,S),h.sub(c),d.sub(c),u.sub(f),_.sub(f);const R=1/(u.x*_.y-_.x*u.y);isFinite(R)&&(v.copy(h).multiplyScalar(_.y).addScaledVector(d,-u.y).multiplyScalar(R),m.copy(d).multiplyScalar(u.x).addScaledVector(h,-_.x).multiplyScalar(R),r[E].add(v),r[M].add(v),r[S].add(v),l[E].add(m),l[M].add(m),l[S].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let E=0,M=b.length;E<M;++E){const S=b[E],R=S.start,I=S.count;for(let D=R,z=R+I;D<z;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const w=new U,x=new U,P=new U,A=new U;function y(E){P.fromBufferAttribute(s,E),A.copy(P);const M=r[E];w.copy(M),w.sub(P.multiplyScalar(P.dot(M))).normalize(),x.crossVectors(A,M);const R=x.dot(l[E])<0?-1:1;o.setXYZW(E,w.x,w.y,w.z,R)}for(let E=0,M=b.length;E<M;++E){const S=b[E],R=S.start,I=S.count;for(let D=R,z=R+I;D<z;D+=3)y(t.getX(D+0)),y(t.getX(D+1)),y(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);const s=new U,a=new U,o=new U,r=new U,l=new U,c=new U,h=new U,d=new U;if(t)for(let f=0,u=t.count;f<u;f+=3){const _=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,_),a.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,a),d.subVectors(s,a),h.cross(d),r.fromBufferAttribute(i,_),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),r.add(h),l.add(h),c.add(h),i.setXYZ(_,r.x,r.y,r.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),a.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,a),d.subVectors(s,a),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(r,l){const c=r.array,h=r.itemSize,d=r.normalized,f=new c.constructor(l.length*h);let u=0,_=0;for(let v=0,m=l.length;v<m;v++){r.isInterleavedBufferAttribute?u=l[v]*r.data.stride+r.offset:u=l[v]*h;for(let p=0;p<h;p++)f[_++]=c[u++]}return new Ye(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new we,i=this.index.array,s=this.attributes;for(const r in s){const l=s[r],c=t(l,i);e.setAttribute(r,c)}const a=this.morphAttributes;for(const r in a){const l=[],c=a[r];for(let h=0,d=c.length;h<d;h++){const f=c[h],u=t(f,i);l.push(u)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let r=0,l=o.length;r<l;r++){const c=o[r];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){const u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const a=t.morphAttributes;for(const c in a){const h=[],d=a[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Fc=new Ce,Jn=new Wl,Za=new Xr,Ic=new U,Ka=new U,Ja=new U,Qa=new U,yo=new U,tr=new U,Uc=new U,er=new U;class J extends Xe{constructor(t=new we,e=new Ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const r=this.morphTargetInfluences;if(a&&r){tr.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=r[l],d=a[l];h!==0&&(yo.fromBufferAttribute(d,t),o?tr.addScaledVector(yo,h):tr.addScaledVector(yo.sub(e),h))}e.add(tr)}return e}raycast(t,e){const i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Za.copy(i.boundingSphere),Za.applyMatrix4(a),Jn.copy(t.ray).recast(t.near),!(Za.containsPoint(Jn.origin)===!1&&(Jn.intersectSphere(Za,Ic)===null||Jn.origin.distanceToSquared(Ic)>(t.far-t.near)**2))&&(Fc.copy(a).invert(),Jn.copy(t.ray).applyMatrix4(Fc),!(i.boundingBox!==null&&Jn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Jn)))}_computeIntersections(t,e,i){let s;const a=this.geometry,o=this.material,r=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,f=a.groups,u=a.drawRange;if(r!==null)if(Array.isArray(o))for(let _=0,v=f.length;_<v;_++){const m=f[_],p=o[m.materialIndex],b=Math.max(m.start,u.start),w=Math.min(r.count,Math.min(m.start+m.count,u.start+u.count));for(let x=b,P=w;x<P;x+=3){const A=r.getX(x),y=r.getX(x+1),E=r.getX(x+2);s=ir(this,p,t,i,c,h,d,A,y,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const _=Math.max(0,u.start),v=Math.min(r.count,u.start+u.count);for(let m=_,p=v;m<p;m+=3){const b=r.getX(m),w=r.getX(m+1),x=r.getX(m+2);s=ir(this,o,t,i,c,h,d,b,w,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,v=f.length;_<v;_++){const m=f[_],p=o[m.materialIndex],b=Math.max(m.start,u.start),w=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let x=b,P=w;x<P;x+=3){const A=x,y=x+1,E=x+2;s=ir(this,p,t,i,c,h,d,A,y,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const _=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let m=_,p=v;m<p;m+=3){const b=m,w=m+1,x=m+2;s=ir(this,o,t,i,c,h,d,b,w,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function uu(n,t,e,i,s,a,o,r){let l;if(t.side===mi?l=i.intersectTriangle(o,a,s,!0,r):l=i.intersectTriangle(s,a,o,t.side===Hn,r),l===null)return null;er.copy(r),er.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(er);return c<e.near||c>e.far?null:{distance:c,point:er.clone(),object:n}}function ir(n,t,e,i,s,a,o,r,l,c){n.getVertexPosition(r,Ka),n.getVertexPosition(l,Ja),n.getVertexPosition(c,Qa);const h=uu(n,t,e,i,Ka,Ja,Qa,Uc);if(h){const d=new U;Ui.getBarycoord(Uc,Ka,Ja,Qa,d),s&&(h.uv=Ui.getInterpolatedAttribute(s,r,l,c,d,new at)),a&&(h.uv1=Ui.getInterpolatedAttribute(a,r,l,c,d,new at)),o&&(h.normal=Ui.getInterpolatedAttribute(o,r,l,c,d,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a:r,b:l,c,normal:new U,materialIndex:0};Ui.getNormal(Ka,Ja,Qa,f.normal),h.face=f,h.barycoord=d}return h}class Xn extends we{constructor(t=1,e=1,i=1,s=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:a,depthSegments:o};const r=this;s=Math.floor(s),a=Math.floor(a),o=Math.floor(o);const l=[],c=[],h=[],d=[];let f=0,u=0;_("z","y","x",-1,-1,i,e,t,o,a,0),_("z","y","x",1,-1,i,e,-t,o,a,1),_("x","z","y",1,1,t,i,e,s,o,2),_("x","z","y",1,-1,t,i,-e,s,o,3),_("x","y","z",1,-1,t,e,i,s,a,4),_("x","y","z",-1,-1,t,e,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(d,2));function _(v,m,p,b,w,x,P,A,y,E,M){const S=x/y,R=P/E,I=x/2,D=P/2,z=A/2,O=y+1,B=E+1;let Z=0,Y=0;const nt=new U;for(let ct=0;ct<B;ct++){const Ct=ct*R-D;for(let Wt=0;Wt<O;Wt++){const Kt=Wt*S-I;nt[v]=Kt*b,nt[m]=Ct*w,nt[p]=z,c.push(nt.x,nt.y,nt.z),nt[v]=0,nt[m]=0,nt[p]=A>0?1:-1,h.push(nt.x,nt.y,nt.z),d.push(Wt/y),d.push(1-ct/E),Z+=1}}for(let ct=0;ct<E;ct++)for(let Ct=0;Ct<y;Ct++){const Wt=f+Ct+O*ct,Kt=f+Ct+O*(ct+1),Q=f+(Ct+1)+O*(ct+1),ot=f+(Ct+1)+O*ct;l.push(Wt,Kt,ot),l.push(Kt,Q,ot),Y+=6}r.addGroup(u,Y,M),u+=Y,f+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ta(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function hi(n){const t={};for(let e=0;e<n.length;e++){const i=ta(n[e]);for(const s in i)t[s]=i[s]}return t}function fu(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function fh(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}const Ir={clone:ta,merge:hi};var pu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qt extends Yn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pu,this.fragmentShader=mu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ta(t.uniforms),this.uniformsGroups=fu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class ph extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=Mn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const In=new U,zc=new at,Nc=new at;class wi extends ph{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Dl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Tr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Dl*2*Math.atan(Math.tan(Tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){In.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(In.x,In.y).multiplyScalar(-t/In.z),In.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(In.x,In.y).multiplyScalar(-t/In.z)}getViewSize(t,e){return this.getViewBounds(t,zc,Nc),e.subVectors(Nc,zc)}setViewOffset(t,e,i,s,a,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Tr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,a=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;a+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const r=this.filmOffset;r!==0&&(a+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const As=-90,Ts=1;class gu extends Xe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new wi(As,Ts,t,e);s.layers=this.layers,this.add(s);const a=new wi(As,Ts,t,e);a.layers=this.layers,this.add(a);const o=new wi(As,Ts,t,e);o.layers=this.layers,this.add(o);const r=new wi(As,Ts,t,e);r.layers=this.layers,this.add(r);const l=new wi(As,Ts,t,e);l.layers=this.layers,this.add(l);const c=new wi(As,Ts,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,a,o,r,l]=e;for(const c of e)this.remove(c);if(t===Mn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Fr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,o,r,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,a),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,r),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class mh extends ii{constructor(t,e,i,s,a,o,r,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Zs,super(t,e,i,s,a,o,r,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class vu extends Zi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new mh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ni}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xn(5,5,5),a=new Qt({name:"CubemapFromEquirect",uniforms:ta(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:mi,blending:Sn});a.uniforms.tEquirect.value=e;const o=new J(s,a),r=e.minFilter;return e.minFilter===yn&&(e.minFilter=Ni),new gu(1,10,this).update(t,o),e.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){const a=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(a)}}const bo=new U,_u=new U,xu=new ae;class zn{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=bo.subVectors(i,e).cross(_u.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(bo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||xu.getNormalMatrix(t),s=this.coplanarPoint(bo).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qn=new Xr,nr=new U;class Yl{constructor(t=new zn,e=new zn,i=new zn,s=new zn,a=new zn,o=new zn){this.planes=[t,e,i,s,a,o]}set(t,e,i,s,a,o){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(i),r[3].copy(s),r[4].copy(a),r[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Mn){const i=this.planes,s=t.elements,a=s[0],o=s[1],r=s[2],l=s[3],c=s[4],h=s[5],d=s[6],f=s[7],u=s[8],_=s[9],v=s[10],m=s[11],p=s[12],b=s[13],w=s[14],x=s[15];if(i[0].setComponents(l-a,f-c,m-u,x-p).normalize(),i[1].setComponents(l+a,f+c,m+u,x+p).normalize(),i[2].setComponents(l+o,f+h,m+_,x+b).normalize(),i[3].setComponents(l-o,f-h,m-_,x-b).normalize(),i[4].setComponents(l-r,f-d,m-v,x-w).normalize(),e===Mn)i[5].setComponents(l+r,f+d,m+v,x+w).normalize();else if(e===Fr)i[5].setComponents(r,d,v,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qn)}intersectsSprite(t){return Qn.center.set(0,0,0),Qn.radius=.7071067811865476,Qn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qn)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(nr.x=s.normal.x>0?t.max.x:t.min.x,nr.y=s.normal.y>0?t.max.y:t.min.y,nr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(nr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function gh(){let n=null,t=!1,e=null,i=null;function s(a,o){e(a,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){n=a}}}function yu(n){const t=new WeakMap;function e(r,l){const c=r.array,h=r.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),r.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:d}}function i(r,l,c){const h=l.array,d=l.updateRanges;if(n.bindBuffer(c,r),d.length===0)n.bufferSubData(c,0,h);else{d.sort((u,_)=>u.start-_.start);let f=0;for(let u=1;u<d.length;u++){const _=d[f],v=d[u];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++f,d[f]=v)}d.length=f+1;for(let u=0,_=d.length;u<_;u++){const v=d[u];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function a(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=t.get(r);l&&(n.deleteBuffer(l.buffer),t.delete(r))}function o(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const h=t.get(r);(!h||h.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=t.get(r);if(c===void 0)t.set(r,e(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,r,l),c.version=r.version}}return{get:s,remove:a,update:o}}class Xt extends we{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const a=t/2,o=e/2,r=Math.floor(i),l=Math.floor(s),c=r+1,h=l+1,d=t/r,f=e/l,u=[],_=[],v=[],m=[];for(let p=0;p<h;p++){const b=p*f-o;for(let w=0;w<c;w++){const x=w*d-a;_.push(x,-b,0),v.push(0,0,1),m.push(w/r),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<r;b++){const w=b+c*p,x=b+c*(p+1),P=b+1+c*(p+1),A=b+1+c*p;u.push(w,x,A),u.push(x,P,A)}this.setIndex(u),this.setAttribute("position",new ie(_,3)),this.setAttribute("normal",new ie(v,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xt(t.width,t.height,t.widthSegments,t.heightSegments)}}var bu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mu=`#ifdef USE_ALPHAHASH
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
#endif`,Su=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Eu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Au=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tu=`#ifdef USE_AOMAP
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
#endif`,Pu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cu=`#ifdef USE_BATCHING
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
#endif`,Ru=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Du=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ku=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fu=`#ifdef USE_IRIDESCENCE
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
#endif`,Iu=`#ifdef USE_BUMPMAP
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
#endif`,Uu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ou=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Wu=`#define PI 3.141592653589793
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
} // validated`,Yu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xu=`vec3 transformedNormal = objectNormal;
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
#endif`,qu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$u=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ju=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ku="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ju=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qu=`#ifdef USE_ENVMAP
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
#endif`,tf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ef=`#ifdef USE_ENVMAP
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
#endif`,nf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sf=`#ifdef USE_ENVMAP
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
#endif`,af=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,of=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cf=`#ifdef USE_GRADIENTMAP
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
}`,hf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,df=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ff=`uniform bool receiveShadow;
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
#endif`,pf=`#ifdef USE_ENVMAP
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
#endif`,mf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xf=`PhysicalMaterial material;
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
#endif`,yf=`struct PhysicalMaterial {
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
}`,bf=`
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
#endif`,Mf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ef=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Af=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lf=`#if defined( USE_POINTS_UV )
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
#endif`,Df=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ff=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,If=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Uf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zf=`#ifdef USE_MORPHTARGETS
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
#endif`,Nf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Of=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wf=`#ifdef USE_NORMALMAP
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
#endif`,Yf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$f=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ep=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ip=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,np=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ap=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rp=`float getShadowMask() {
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
}`,op=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lp=`#ifdef USE_SKINNING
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
#endif`,cp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hp=`#ifdef USE_SKINNING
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
#endif`,dp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,up=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mp=`#ifdef USE_TRANSMISSION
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
#endif`,gp=`#ifdef USE_TRANSMISSION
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
#endif`,vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const bp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mp=`uniform sampler2D t2D;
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
}`,Sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ap=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tp=`#include <common>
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
}`,Pp=`#if DEPTH_PACKING == 3200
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
}`,Cp=`#define DISTANCE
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
}`,Rp=`#define DISTANCE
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
}`,Lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kp=`uniform float scale;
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
}`,Fp=`uniform vec3 diffuse;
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
}`,Ip=`#include <common>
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
}`,Up=`uniform vec3 diffuse;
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
}`,zp=`#define LAMBERT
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
}`,Np=`#define LAMBERT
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
}`,Op=`#define MATCAP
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
}`,Bp=`#define MATCAP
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
}`,Vp=`#define NORMAL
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
}`,Gp=`#define NORMAL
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
}`,Hp=`#define PHONG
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
}`,Wp=`#define PHONG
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
}`,Yp=`#define STANDARD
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
}`,Xp=`#define STANDARD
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
}`,qp=`#define TOON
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
}`,$p=`#define TOON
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
}`,jp=`uniform float size;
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
}`,Zp=`uniform vec3 diffuse;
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
}`,Kp=`#include <common>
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
}`,Jp=`uniform vec3 color;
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
}`,Qp=`uniform float rotation;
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
}`,tm=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:bu,alphahash_pars_fragment:Mu,alphamap_fragment:Su,alphamap_pars_fragment:wu,alphatest_fragment:Eu,alphatest_pars_fragment:Au,aomap_fragment:Tu,aomap_pars_fragment:Pu,batching_pars_vertex:Cu,batching_vertex:Ru,begin_vertex:Lu,beginnormal_vertex:Du,bsdfs:ku,iridescence_fragment:Fu,bumpmap_pars_fragment:Iu,clipping_planes_fragment:Uu,clipping_planes_pars_fragment:zu,clipping_planes_pars_vertex:Nu,clipping_planes_vertex:Ou,color_fragment:Bu,color_pars_fragment:Vu,color_pars_vertex:Gu,color_vertex:Hu,common:Wu,cube_uv_reflection_fragment:Yu,defaultnormal_vertex:Xu,displacementmap_pars_vertex:qu,displacementmap_vertex:$u,emissivemap_fragment:ju,emissivemap_pars_fragment:Zu,colorspace_fragment:Ku,colorspace_pars_fragment:Ju,envmap_fragment:Qu,envmap_common_pars_fragment:tf,envmap_pars_fragment:ef,envmap_pars_vertex:nf,envmap_physical_pars_fragment:pf,envmap_vertex:sf,fog_vertex:af,fog_pars_vertex:rf,fog_fragment:of,fog_pars_fragment:lf,gradientmap_pars_fragment:cf,lightmap_pars_fragment:hf,lights_lambert_fragment:df,lights_lambert_pars_fragment:uf,lights_pars_begin:ff,lights_toon_fragment:mf,lights_toon_pars_fragment:gf,lights_phong_fragment:vf,lights_phong_pars_fragment:_f,lights_physical_fragment:xf,lights_physical_pars_fragment:yf,lights_fragment_begin:bf,lights_fragment_maps:Mf,lights_fragment_end:Sf,logdepthbuf_fragment:wf,logdepthbuf_pars_fragment:Ef,logdepthbuf_pars_vertex:Af,logdepthbuf_vertex:Tf,map_fragment:Pf,map_pars_fragment:Cf,map_particle_fragment:Rf,map_particle_pars_fragment:Lf,metalnessmap_fragment:Df,metalnessmap_pars_fragment:kf,morphinstance_vertex:Ff,morphcolor_vertex:If,morphnormal_vertex:Uf,morphtarget_pars_vertex:zf,morphtarget_vertex:Nf,normal_fragment_begin:Of,normal_fragment_maps:Bf,normal_pars_fragment:Vf,normal_pars_vertex:Gf,normal_vertex:Hf,normalmap_pars_fragment:Wf,clearcoat_normal_fragment_begin:Yf,clearcoat_normal_fragment_maps:Xf,clearcoat_pars_fragment:qf,iridescence_pars_fragment:$f,opaque_fragment:jf,packing:Zf,premultiplied_alpha_fragment:Kf,project_vertex:Jf,dithering_fragment:Qf,dithering_pars_fragment:tp,roughnessmap_fragment:ep,roughnessmap_pars_fragment:ip,shadowmap_pars_fragment:np,shadowmap_pars_vertex:sp,shadowmap_vertex:ap,shadowmask_pars_fragment:rp,skinbase_vertex:op,skinning_pars_vertex:lp,skinning_vertex:cp,skinnormal_vertex:hp,specularmap_fragment:dp,specularmap_pars_fragment:up,tonemapping_fragment:fp,tonemapping_pars_fragment:pp,transmission_fragment:mp,transmission_pars_fragment:gp,uv_pars_fragment:vp,uv_pars_vertex:_p,uv_vertex:xp,worldpos_vertex:yp,background_vert:bp,background_frag:Mp,backgroundCube_vert:Sp,backgroundCube_frag:wp,cube_vert:Ep,cube_frag:Ap,depth_vert:Tp,depth_frag:Pp,distanceRGBA_vert:Cp,distanceRGBA_frag:Rp,equirect_vert:Lp,equirect_frag:Dp,linedashed_vert:kp,linedashed_frag:Fp,meshbasic_vert:Ip,meshbasic_frag:Up,meshlambert_vert:zp,meshlambert_frag:Np,meshmatcap_vert:Op,meshmatcap_frag:Bp,meshnormal_vert:Vp,meshnormal_frag:Gp,meshphong_vert:Hp,meshphong_frag:Wp,meshphysical_vert:Yp,meshphysical_frag:Xp,meshtoon_vert:qp,meshtoon_frag:$p,points_vert:jp,points_frag:Zp,shadow_vert:Kp,shadow_frag:Jp,sprite_vert:Qp,sprite_frag:tm},bt={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Qi={basic:{uniforms:hi([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:hi([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new gt(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:hi([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:hi([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:hi([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new gt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:hi([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:hi([bt.points,bt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:hi([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:hi([bt.common,bt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:hi([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:hi([bt.sprite,bt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:hi([bt.common,bt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:hi([bt.lights,bt.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};Qi.physical={uniforms:hi([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};const sr={r:0,b:0,g:0},ts=new fi,em=new Ce;function im(n,t,e,i,s,a,o){const r=new gt(0);let l=a===!0?0:1,c,h,d=null,f=0,u=null;function _(b){let w=b.isScene===!0?b.background:null;return w&&w.isTexture&&(w=(b.backgroundBlurriness>0?e:t).get(w)),w}function v(b){let w=!1;const x=_(b);x===null?p(r,l):x&&x.isColor&&(p(x,1),w=!0);const P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,w){const x=_(w);x&&(x.isCubeTexture||x.mapping===Wr)?(h===void 0&&(h=new J(new Xn(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:ta(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,A,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ts.copy(w.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(em.makeRotationFromEuler(ts)),h.material.toneMapped=ge.getTransfer(x.colorSpace)!==Ae,(d!==x||f!==x.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,d=x,f=x.version,u=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new J(new Xt(2,2),new Qt({name:"BackgroundMaterial",uniforms:ta(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=ge.getTransfer(x.colorSpace)!==Ae,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||f!==x.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,d=x,f=x.version,u=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,w){b.getRGB(sr,fh(n)),i.buffers.color.setClear(sr.r,sr.g,sr.b,w,o)}return{getClearColor:function(){return r},setClearColor:function(b,w=1){r.set(b),l=w,p(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(r,l)},render:v,addToRenderList:m}}function nm(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let a=s,o=!1;function r(S,R,I,D,z){let O=!1;const B=d(D,I,R);a!==B&&(a=B,c(a.object)),O=u(S,D,I,z),O&&_(S,D,I,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,x(S,R,I,D),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function d(S,R,I){const D=I.wireframe===!0;let z=i[S.id];z===void 0&&(z={},i[S.id]=z);let O=z[R.id];O===void 0&&(O={},z[R.id]=O);let B=O[D];return B===void 0&&(B=f(l()),O[D]=B),B}function f(S){const R=[],I=[],D=[];for(let z=0;z<e;z++)R[z]=0,I[z]=0,D[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:D,object:S,attributes:{},index:null}}function u(S,R,I,D){const z=a.attributes,O=R.attributes;let B=0;const Z=I.getAttributes();for(const Y in Z)if(Z[Y].location>=0){const ct=z[Y];let Ct=O[Y];if(Ct===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(Ct=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(Ct=S.instanceColor)),ct===void 0||ct.attribute!==Ct||Ct&&ct.data!==Ct.data)return!0;B++}return a.attributesNum!==B||a.index!==D}function _(S,R,I,D){const z={},O=R.attributes;let B=0;const Z=I.getAttributes();for(const Y in Z)if(Z[Y].location>=0){let ct=O[Y];ct===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(ct=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(ct=S.instanceColor));const Ct={};Ct.attribute=ct,ct&&ct.data&&(Ct.data=ct.data),z[Y]=Ct,B++}a.attributes=z,a.attributesNum=B,a.index=D}function v(){const S=a.newAttributes;for(let R=0,I=S.length;R<I;R++)S[R]=0}function m(S){p(S,0)}function p(S,R){const I=a.newAttributes,D=a.enabledAttributes,z=a.attributeDivisors;I[S]=1,D[S]===0&&(n.enableVertexAttribArray(S),D[S]=1),z[S]!==R&&(n.vertexAttribDivisor(S,R),z[S]=R)}function b(){const S=a.newAttributes,R=a.enabledAttributes;for(let I=0,D=R.length;I<D;I++)R[I]!==S[I]&&(n.disableVertexAttribArray(I),R[I]=0)}function w(S,R,I,D,z,O,B){B===!0?n.vertexAttribIPointer(S,R,I,z,O):n.vertexAttribPointer(S,R,I,D,z,O)}function x(S,R,I,D){v();const z=D.attributes,O=I.getAttributes(),B=R.defaultAttributeValues;for(const Z in O){const Y=O[Z];if(Y.location>=0){let nt=z[Z];if(nt===void 0&&(Z==="instanceMatrix"&&S.instanceMatrix&&(nt=S.instanceMatrix),Z==="instanceColor"&&S.instanceColor&&(nt=S.instanceColor)),nt!==void 0){const ct=nt.normalized,Ct=nt.itemSize,Wt=t.get(nt);if(Wt===void 0)continue;const Kt=Wt.buffer,Q=Wt.type,ot=Wt.bytesPerElement,At=Q===n.INT||Q===n.UNSIGNED_INT||nt.gpuType===zl;if(nt.isInterleavedBufferAttribute){const dt=nt.data,Mt=dt.stride,It=nt.offset;if(dt.isInstancedInterleavedBuffer){for(let zt=0;zt<Y.locationSize;zt++)p(Y.location+zt,dt.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let zt=0;zt<Y.locationSize;zt++)m(Y.location+zt);n.bindBuffer(n.ARRAY_BUFFER,Kt);for(let zt=0;zt<Y.locationSize;zt++)w(Y.location+zt,Ct/Y.locationSize,Q,ct,Mt*ot,(It+Ct/Y.locationSize*zt)*ot,At)}else{if(nt.isInstancedBufferAttribute){for(let dt=0;dt<Y.locationSize;dt++)p(Y.location+dt,nt.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let dt=0;dt<Y.locationSize;dt++)m(Y.location+dt);n.bindBuffer(n.ARRAY_BUFFER,Kt);for(let dt=0;dt<Y.locationSize;dt++)w(Y.location+dt,Ct/Y.locationSize,Q,ct,Ct*ot,Ct/Y.locationSize*dt*ot,At)}}else if(B!==void 0){const ct=B[Z];if(ct!==void 0)switch(ct.length){case 2:n.vertexAttrib2fv(Y.location,ct);break;case 3:n.vertexAttrib3fv(Y.location,ct);break;case 4:n.vertexAttrib4fv(Y.location,ct);break;default:n.vertexAttrib1fv(Y.location,ct)}}}}b()}function P(){E();for(const S in i){const R=i[S];for(const I in R){const D=R[I];for(const z in D)h(D[z].object),delete D[z];delete R[I]}delete i[S]}}function A(S){if(i[S.id]===void 0)return;const R=i[S.id];for(const I in R){const D=R[I];for(const z in D)h(D[z].object),delete D[z];delete R[I]}delete i[S.id]}function y(S){for(const R in i){const I=i[R];if(I[S.id]===void 0)continue;const D=I[S.id];for(const z in D)h(D[z].object),delete D[z];delete I[S.id]}}function E(){M(),o=!0,a!==s&&(a=s,c(a.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:E,resetDefaultState:M,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:y,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function sm(n,t,e){let i;function s(c){i=c}function a(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,d){d!==0&&(n.drawArraysInstanced(i,c,h,d),e.update(h,i,d))}function r(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let u=0;for(let _=0;_<d;_++)u+=h[_];e.update(u,i,1)}function l(c,h,d,f){if(d===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let _=0;_<c.length;_++)o(c[_],h[_],f[_]);else{u.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,d);let _=0;for(let v=0;v<d;v++)_+=h[v]*f[v];e.update(_,i,1)}}this.setMode=s,this.render=a,this.renderInstances=o,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function am(n,t,e,i){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const y=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==Ai&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(y){const E=y===wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==An&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&y!==bn&&!E)}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=_>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:u,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:x,vertexTextures:P,maxSamples:A}}function rm(n){const t=this;let e=null,i=0,s=!1,a=!1;const o=new zn,r=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const u=d.length!==0||f||i!==0||s;return s=f,i=d.length,u},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){const _=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||_===null||_.length===0||a&&!m)a?h(null):c();else{const b=a?0:i,w=b*4;let x=p.clippingState||null;l.value=x,x=h(_,f,w,u);for(let P=0;P!==w;++P)x[P]=e[P];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,u,_){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,_!==!0||m===null){const p=u+v*4,b=f.matrixWorldInverse;r.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,x=u;w!==v;++w,x+=4)o.copy(d[w]).applyMatrix4(b,r),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function om(n){let t=new WeakMap;function e(o,r){return r===il?o.mapping=Zs:r===nl&&(o.mapping=Ks),o}function i(o){if(o&&o.isTexture){const r=o.mapping;if(r===il||r===nl)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new vu(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const r=o.target;r.removeEventListener("dispose",s);const l=t.get(r);l!==void 0&&(t.delete(r),l.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}class Xl extends ph{constructor(t=-1,e=1,i=1,s=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=i-t,o=i+t,r=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,o=a+c*this.view.width,r-=h*this.view.offsetY,l=r-h*this.view.height}this.projectionMatrix.makeOrthographic(a,o,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Os=4,Oc=[.125,.215,.35,.446,.526,.582],rs=20,Mo=new Xl,Bc=new gt;let So=null,wo=0,Eo=0,Ao=!1;const ns=(1+Math.sqrt(5))/2,Ps=1/ns,Vc=[new U(-ns,Ps,0),new U(ns,Ps,0),new U(-Ps,0,ns),new U(Ps,0,ns),new U(0,ns,-Ps),new U(0,ns,Ps),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class Gc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){So=this._renderer.getRenderTarget(),wo=this._renderer.getActiveCubeFace(),Eo=this._renderer.getActiveMipmapLevel(),Ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,i,s,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(So,wo,Eo),this._renderer.xr.enabled=Ao,t.scissorTest=!1,ar(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Zs||t.mapping===Ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),So=this._renderer.getRenderTarget(),wo=this._renderer.getActiveCubeFace(),Eo=this._renderer.getActiveMipmapLevel(),Ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ni,minFilter:Ni,generateMipmaps:!1,type:wn,format:Ai,colorSpace:na,depthBuffer:!1},s=Hc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hc(t,e,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lm(a)),this._blurMaterial=cm(a,t,e)}return s}_compileMaterial(t){const e=new J(this._lodPlanes[0],t);this._renderer.compile(e,Mo)}_sceneToCubeUV(t,e,i,s){const r=new wi(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Bc),h.toneMapping=Bn,h.autoClear=!1;const u=new Ei({name:"PMREM.Background",side:mi,depthWrite:!1,depthTest:!1}),_=new J(new Xn,u);let v=!1;const m=t.background;m?m.isColor&&(u.color.copy(m),t.background=null,v=!0):(u.color.copy(Bc),v=!0);for(let p=0;p<6;p++){const b=p%3;b===0?(r.up.set(0,l[p],0),r.lookAt(c[p],0,0)):b===1?(r.up.set(0,0,l[p]),r.lookAt(0,c[p],0)):(r.up.set(0,l[p],0),r.lookAt(0,0,c[p]));const w=this._cubeSize;ar(s,b*w,p>2?w:0,w,w),h.setRenderTarget(s),v&&h.render(_,r),h.render(t,r)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Zs||t.mapping===Ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wc());const a=s?this._cubemapMaterial:this._equirectMaterial,o=new J(this._lodPlanes[0],a),r=a.uniforms;r.envMap.value=t;const l=this._cubeSize;ar(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Mo)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const o=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),r=Vc[(s-a-1)%Vc.length];this._blur(t,a-1,a,o,r)}e.autoClear=i}_blur(t,e,i,s,a){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",a),this._halfBlur(o,t,i,i,s,"longitudinal",a)}_halfBlur(t,e,i,s,a,o,r){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new J(this._lodPlanes[s],c),f=c.uniforms,u=this._sizeLods[i]-1,_=isFinite(a)?Math.PI/(2*u):2*Math.PI/(2*rs-1),v=a/_,m=isFinite(a)?1+Math.floor(h*v):rs;m>rs&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${rs}`);const p=[];let b=0;for(let y=0;y<rs;++y){const E=y/v,M=Math.exp(-E*E/2);p.push(M),y===0?b+=M:y<m&&(b+=2*M)}for(let y=0;y<p.length;y++)p[y]=p[y]/b;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",r&&(f.poleAxis.value=r);const{_lodMax:w}=this;f.dTheta.value=_,f.mipInt.value=w-i;const x=this._sizeLods[s],P=3*x*(s>w-Os?s-w+Os:0),A=4*(this._cubeSize-x);ar(e,P,A,3*x,2*x),l.setRenderTarget(e),l.render(d,Mo)}}function lm(n){const t=[],e=[],i=[];let s=n;const a=n-Os+1+Oc.length;for(let o=0;o<a;o++){const r=Math.pow(2,s);e.push(r);let l=1/r;o>n-Os?l=Oc[o-n+Os-1]:o===0&&(l=0),i.push(l);const c=1/(r-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,_=6,v=3,m=2,p=1,b=new Float32Array(v*_*u),w=new Float32Array(m*_*u),x=new Float32Array(p*_*u);for(let A=0;A<u;A++){const y=A%3*2/3-1,E=A>2?0:-1,M=[y,E,0,y+2/3,E,0,y+2/3,E+1,0,y,E,0,y+2/3,E+1,0,y,E+1,0];b.set(M,v*_*A),w.set(f,m*_*A);const S=[A,A,A,A,A,A];x.set(S,p*_*A)}const P=new we;P.setAttribute("position",new Ye(b,v)),P.setAttribute("uv",new Ye(w,m)),P.setAttribute("faceIndex",new Ye(x,p)),t.push(P),s>Os&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Hc(n,t,e){const i=new Zi(n,t,e);return i.texture.mapping=Wr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ar(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function cm(n,t,e){const i=new Float32Array(rs),s=new U(0,1,0);return new Qt({name:"SphericalGaussianBlur",defines:{n:rs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ql(),fragmentShader:`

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
		`,blending:Sn,depthTest:!1,depthWrite:!1})}function Wc(){return new Qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ql(),fragmentShader:`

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
		`,blending:Sn,depthTest:!1,depthWrite:!1})}function Yc(){return new Qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Sn,depthTest:!1,depthWrite:!1})}function ql(){return`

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
	`}function hm(n){let t=new WeakMap,e=null;function i(r){if(r&&r.isTexture){const l=r.mapping,c=l===il||l===nl,h=l===Zs||l===Ks;if(c||h){let d=t.get(r);const f=d!==void 0?d.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==f)return e===null&&(e=new Gc(n)),d=c?e.fromEquirectangular(r,d):e.fromCubemap(r,d),d.texture.pmremVersion=r.pmremVersion,t.set(r,d),d.texture;if(d!==void 0)return d.texture;{const u=r.image;return c&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new Gc(n)),d=c?e.fromEquirectangular(r):e.fromCubemap(r),d.texture.pmremVersion=r.pmremVersion,t.set(r,d),r.addEventListener("dispose",a),d.texture):null}}}return r}function s(r){let l=0;const c=6;for(let h=0;h<c;h++)r[h]!==void 0&&l++;return l===c}function a(r){const l=r.target;l.removeEventListener("dispose",a);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function dm(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&_a("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function um(n,t,e,i){const s={},a=new WeakMap;function o(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const _ in f.attributes)t.remove(f.attributes[_]);for(const _ in f.morphAttributes){const v=f.morphAttributes[_];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}f.removeEventListener("dispose",o),delete s[f.id];const u=a.get(f);u&&(t.remove(u),a.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function r(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(d){const f=d.attributes;for(const _ in f)t.update(f[_],n.ARRAY_BUFFER);const u=d.morphAttributes;for(const _ in u){const v=u[_];for(let m=0,p=v.length;m<p;m++)t.update(v[m],n.ARRAY_BUFFER)}}function c(d){const f=[],u=d.index,_=d.attributes.position;let v=0;if(u!==null){const b=u.array;v=u.version;for(let w=0,x=b.length;w<x;w+=3){const P=b[w+0],A=b[w+1],y=b[w+2];f.push(P,A,A,y,y,P)}}else if(_!==void 0){const b=_.array;v=_.version;for(let w=0,x=b.length/3-1;w<x;w+=3){const P=w+0,A=w+1,y=w+2;f.push(P,A,A,y,y,P)}}else return;const m=new(rh(f)?uh:dh)(f,1);m.version=v;const p=a.get(d);p&&t.remove(p),a.set(d,m)}function h(d){const f=a.get(d);if(f){const u=d.index;u!==null&&f.version<u.version&&c(d)}else c(d);return a.get(d)}return{get:r,update:l,getWireframeAttribute:h}}function fm(n,t,e){let i;function s(f){i=f}let a,o;function r(f){a=f.type,o=f.bytesPerElement}function l(f,u){n.drawElements(i,u,a,f*o),e.update(u,i,1)}function c(f,u,_){_!==0&&(n.drawElementsInstanced(i,u,a,f*o,_),e.update(u,i,_))}function h(f,u,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,f,0,_);let m=0;for(let p=0;p<_;p++)m+=u[p];e.update(m,i,1)}function d(f,u,_,v){if(_===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,u[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,u,0,a,f,0,v,0,_);let p=0;for(let b=0;b<_;b++)p+=u[b]*v[b];e.update(p,i,1)}}this.setMode=s,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function pm(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,o,r){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=r*(a/3);break;case n.LINES:e.lines+=r*(a/2);break;case n.LINE_STRIP:e.lines+=r*(a-1);break;case n.LINE_LOOP:e.lines+=r*a;break;case n.POINTS:e.points+=r*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function mm(n,t,e){const i=new WeakMap,s=new Zt;function a(o,r,l){const c=o.morphTargetInfluences,h=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,d=h!==void 0?h.length:0;let f=i.get(r);if(f===void 0||f.count!==d){let M=function(){y.dispose(),i.delete(r),r.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();const u=r.morphAttributes.position!==void 0,_=r.morphAttributes.normal!==void 0,v=r.morphAttributes.color!==void 0,m=r.morphAttributes.position||[],p=r.morphAttributes.normal||[],b=r.morphAttributes.color||[];let w=0;u===!0&&(w=1),_===!0&&(w=2),v===!0&&(w=3);let x=r.attributes.position.count*w,P=1;x>t.maxTextureSize&&(P=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const A=new Float32Array(x*P*4*d),y=new lh(A,x,P,d);y.type=bn,y.needsUpdate=!0;const E=w*4;for(let S=0;S<d;S++){const R=m[S],I=p[S],D=b[S],z=x*P*4*S;for(let O=0;O<R.count;O++){const B=O*E;u===!0&&(s.fromBufferAttribute(R,O),A[z+B+0]=s.x,A[z+B+1]=s.y,A[z+B+2]=s.z,A[z+B+3]=0),_===!0&&(s.fromBufferAttribute(I,O),A[z+B+4]=s.x,A[z+B+5]=s.y,A[z+B+6]=s.z,A[z+B+7]=0),v===!0&&(s.fromBufferAttribute(D,O),A[z+B+8]=s.x,A[z+B+9]=s.y,A[z+B+10]=s.z,A[z+B+11]=D.itemSize===4?s.w:1)}}f={count:d,texture:y,size:new at(x,P)},i.set(r,f),r.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let v=0;v<c.length;v++)u+=c[v];const _=r.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:a}}function gm(n,t,e,i){let s=new WeakMap;function a(l){const c=i.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function o(){s=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}class vh extends ii{constructor(t,e,i,s,a,o,r,l,c,h=Vs){if(h!==Vs&&h!==Qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Vs&&(i=ds),i===void 0&&h===Qs&&(i=Js),super(null,s,a,o,r,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:Pi,this.minFilter=l!==void 0?l:Pi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const _h=new ii,Xc=new vh(1,1),xh=new lh,yh=new iu,bh=new mh,qc=[],$c=[],jc=new Float32Array(16),Zc=new Float32Array(9),Kc=new Float32Array(4);function sa(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let a=qc[s];if(a===void 0&&(a=new Float32Array(s),qc[s]=a),t!==0){i.toArray(a,0);for(let o=1,r=0;o!==t;++o)r+=e,n[o].toArray(a,r)}return a}function qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function $e(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function qr(n,t){let e=$c[t];e===void 0&&(e=new Int32Array(t),$c[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function vm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function _m(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2fv(this.addr,t),$e(e,t)}}function xm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;n.uniform3fv(this.addr,t),$e(e,t)}}function ym(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4fv(this.addr,t),$e(e,t)}}function bm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(qe(e,i))return;Kc.set(i),n.uniformMatrix2fv(this.addr,!1,Kc),$e(e,i)}}function Mm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(qe(e,i))return;Zc.set(i),n.uniformMatrix3fv(this.addr,!1,Zc),$e(e,i)}}function Sm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(qe(e,i))return;jc.set(i),n.uniformMatrix4fv(this.addr,!1,jc),$e(e,i)}}function wm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Em(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2iv(this.addr,t),$e(e,t)}}function Am(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3iv(this.addr,t),$e(e,t)}}function Tm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4iv(this.addr,t),$e(e,t)}}function Pm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Cm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2uiv(this.addr,t),$e(e,t)}}function Rm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3uiv(this.addr,t),$e(e,t)}}function Lm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4uiv(this.addr,t),$e(e,t)}}function Dm(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?(Xc.compareFunction=ah,a=Xc):a=_h,e.setTexture2D(t||a,s)}function km(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||yh,s)}function Fm(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||bh,s)}function Im(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||xh,s)}function Um(n){switch(n){case 5126:return vm;case 35664:return _m;case 35665:return xm;case 35666:return ym;case 35674:return bm;case 35675:return Mm;case 35676:return Sm;case 5124:case 35670:return wm;case 35667:case 35671:return Em;case 35668:case 35672:return Am;case 35669:case 35673:return Tm;case 5125:return Pm;case 36294:return Cm;case 36295:return Rm;case 36296:return Lm;case 35678:case 36198:case 36298:case 36306:case 35682:return Dm;case 35679:case 36299:case 36307:return km;case 35680:case 36300:case 36308:case 36293:return Fm;case 36289:case 36303:case 36311:case 36292:return Im}}function zm(n,t){n.uniform1fv(this.addr,t)}function Nm(n,t){const e=sa(t,this.size,2);n.uniform2fv(this.addr,e)}function Om(n,t){const e=sa(t,this.size,3);n.uniform3fv(this.addr,e)}function Bm(n,t){const e=sa(t,this.size,4);n.uniform4fv(this.addr,e)}function Vm(n,t){const e=sa(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Gm(n,t){const e=sa(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Hm(n,t){const e=sa(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Wm(n,t){n.uniform1iv(this.addr,t)}function Ym(n,t){n.uniform2iv(this.addr,t)}function Xm(n,t){n.uniform3iv(this.addr,t)}function qm(n,t){n.uniform4iv(this.addr,t)}function $m(n,t){n.uniform1uiv(this.addr,t)}function jm(n,t){n.uniform2uiv(this.addr,t)}function Zm(n,t){n.uniform3uiv(this.addr,t)}function Km(n,t){n.uniform4uiv(this.addr,t)}function Jm(n,t,e){const i=this.cache,s=t.length,a=qr(e,s);qe(i,a)||(n.uniform1iv(this.addr,a),$e(i,a));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||_h,a[o])}function Qm(n,t,e){const i=this.cache,s=t.length,a=qr(e,s);qe(i,a)||(n.uniform1iv(this.addr,a),$e(i,a));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||yh,a[o])}function t1(n,t,e){const i=this.cache,s=t.length,a=qr(e,s);qe(i,a)||(n.uniform1iv(this.addr,a),$e(i,a));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||bh,a[o])}function e1(n,t,e){const i=this.cache,s=t.length,a=qr(e,s);qe(i,a)||(n.uniform1iv(this.addr,a),$e(i,a));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||xh,a[o])}function i1(n){switch(n){case 5126:return zm;case 35664:return Nm;case 35665:return Om;case 35666:return Bm;case 35674:return Vm;case 35675:return Gm;case 35676:return Hm;case 5124:case 35670:return Wm;case 35667:case 35671:return Ym;case 35668:case 35672:return Xm;case 35669:case 35673:return qm;case 5125:return $m;case 36294:return jm;case 36295:return Zm;case 36296:return Km;case 35678:case 36198:case 36298:case 36306:case 35682:return Jm;case 35679:case 36299:case 36307:return Qm;case 35680:case 36300:case 36308:case 36293:return t1;case 36289:case 36303:case 36311:case 36292:return e1}}class n1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Um(e.type)}}class s1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=i1(e.type)}}class a1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let a=0,o=s.length;a!==o;++a){const r=s[a];r.setValue(t,e[r.id],i)}}}const To=/(\w+)(\])?(\[|\.)?/g;function Jc(n,t){n.seq.push(t),n.map[t.id]=t}function r1(n,t,e){const i=n.name,s=i.length;for(To.lastIndex=0;;){const a=To.exec(i),o=To.lastIndex;let r=a[1];const l=a[2]==="]",c=a[3];if(l&&(r=r|0),c===void 0||c==="["&&o+2===s){Jc(e,c===void 0?new n1(r,n,t):new s1(r,n,t));break}else{let d=e.map[r];d===void 0&&(d=new a1(r),Jc(e,d)),e=d}}}class Pr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const a=t.getActiveUniform(e,s),o=t.getUniformLocation(e,a.name);r1(a,o,this)}}setValue(t,e,i,s){const a=this.map[e];a!==void 0&&a.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let a=0,o=e.length;a!==o;++a){const r=e[a],l=i[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,a=t.length;s!==a;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function Qc(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const o1=37297;let l1=0;function c1(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let o=s;o<a;o++){const r=o+1;i.push(`${r===t?">":" "} ${r}: ${e[o]}`)}return i.join(`
`)}const t0=new ae;function h1(n){ge._getMatrix(t0,ge.workingColorSpace,n);const t=`mat3( ${t0.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(n)){case Yr:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function e0(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+c1(n.getShaderSource(t),o)}else return s}function d1(n,t){const e=h1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function u1(n,t){let e;switch(t){case Cd:e="Linear";break;case Rd:e="Reinhard";break;case Ld:e="Cineon";break;case q0:e="ACESFilmic";break;case kd:e="AgX";break;case Fd:e="Neutral";break;case Dd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const rr=new U;function f1(){ge.getLuminanceCoefficients(rr);const n=rr.x.toFixed(4),t=rr.y.toFixed(4),e=rr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function m1(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function g1(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const a=n.getActiveAttrib(t,s),o=a.name;let r=1;a.type===n.FLOAT_MAT2&&(r=2),a.type===n.FLOAT_MAT3&&(r=3),a.type===n.FLOAT_MAT4&&(r=4),e[o]={type:a.type,location:n.getAttribLocation(t,o),locationSize:r}}return e}function xa(n){return n!==""}function i0(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function n0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const v1=/^[ \t]*#include +<([\w\d./]+)>/gm;function kl(n){return n.replace(v1,x1)}const _1=new Map;function x1(n,t){let e=oe[t];if(e===void 0){const i=_1.get(t);if(i!==void 0)e=oe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return kl(e)}const y1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function s0(n){return n.replace(y1,b1)}function b1(n,t,e,i){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function a0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function M1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===H0?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===hd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===vn&&(t="SHADOWMAP_TYPE_VSM"),t}function S1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Zs:case Ks:t="ENVMAP_TYPE_CUBE";break;case Wr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function w1(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ks:t="ENVMAP_MODE_REFRACTION";break}return t}function E1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case X0:t="ENVMAP_BLENDING_MULTIPLY";break;case Td:t="ENVMAP_BLENDING_MIX";break;case Pd:t="ENVMAP_BLENDING_ADD";break}return t}function A1(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function T1(n,t,e,i){const s=n.getContext(),a=e.defines;let o=e.vertexShader,r=e.fragmentShader;const l=M1(e),c=S1(e),h=w1(e),d=E1(e),f=A1(e),u=p1(e),_=m1(a),v=s.createProgram();let m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(xa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(xa).join(`
`),p.length>0&&(p+=`
`)):(m=[a0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),p=[a0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bn?"#define TONE_MAPPING":"",e.toneMapping!==Bn?oe.tonemapping_pars_fragment:"",e.toneMapping!==Bn?u1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,d1("linearToOutputTexel",e.outputColorSpace),f1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xa).join(`
`)),o=kl(o),o=i0(o,e),o=n0(o,e),r=kl(r),r=i0(r,e),r=n0(r,e),o=s0(o),r=s0(r),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===_c?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const w=b+m+o,x=b+p+r,P=Qc(s,s.VERTEX_SHADER,w),A=Qc(s,s.FRAGMENT_SHADER,x);s.attachShader(v,P),s.attachShader(v,A),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function y(R){if(n.debug.checkShaderErrors){const I=s.getProgramInfoLog(v).trim(),D=s.getShaderInfoLog(P).trim(),z=s.getShaderInfoLog(A).trim();let O=!0,B=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,P,A);else{const Z=e0(s,P,"vertex"),Y=e0(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+Z+`
`+Y)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(D===""||z==="")&&(B=!1);B&&(R.diagnostics={runnable:O,programLog:I,vertexShader:{log:D,prefix:m},fragmentShader:{log:z,prefix:p}})}s.deleteShader(P),s.deleteShader(A),E=new Pr(s,v),M=g1(s,v)}let E;this.getUniforms=function(){return E===void 0&&y(this),E};let M;this.getAttributes=function(){return M===void 0&&y(this),M};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,o1)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=l1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=A,this}let P1=0;class C1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),a=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(a)===!1&&(o.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new R1(t),e.set(t,i)),i}}class R1{constructor(t){this.id=P1++,this.code=t,this.usedTimes=0}}function L1(n,t,e,i,s,a,o){const r=new ch,l=new C1,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let u=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,S,R,I,D){const z=I.fog,O=D.geometry,B=M.isMeshStandardMaterial?I.environment:null,Z=(M.isMeshStandardMaterial?e:t).get(M.envMap||B),Y=Z&&Z.mapping===Wr?Z.image.height:null,nt=_[M.type];M.precision!==null&&(u=s.getMaxPrecision(M.precision),u!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",u,"instead."));const ct=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Ct=ct!==void 0?ct.length:0;let Wt=0;O.morphAttributes.position!==void 0&&(Wt=1),O.morphAttributes.normal!==void 0&&(Wt=2),O.morphAttributes.color!==void 0&&(Wt=3);let Kt,Q,ot,At;if(nt){const Se=Qi[nt];Kt=Se.vertexShader,Q=Se.fragmentShader}else Kt=M.vertexShader,Q=M.fragmentShader,l.update(M),ot=l.getVertexShaderID(M),At=l.getFragmentShaderID(M);const dt=n.getRenderTarget(),Mt=n.state.buffers.depth.getReversed(),It=D.isInstancedMesh===!0,zt=D.isBatchedMesh===!0,ue=!!M.map,Jt=!!M.matcap,Re=!!Z,G=!!M.aoMap,Nt=!!M.lightMap,yt=!!M.bumpMap,lt=!!M.normalMap,mt=!!M.displacementMap,wt=!!M.emissiveMap,ut=!!M.metalnessMap,F=!!M.roughnessMap,C=M.anisotropy>0,q=M.clearcoat>0,et=M.dispersion>0,st=M.iridescence>0,it=M.sheen>0,kt=M.transmission>0,_t=C&&!!M.anisotropyMap,Lt=q&&!!M.clearcoatMap,fe=q&&!!M.clearcoatNormalMap,ht=q&&!!M.clearcoatRoughnessMap,Dt=st&&!!M.iridescenceMap,jt=st&&!!M.iridescenceThicknessMap,te=it&&!!M.sheenColorMap,Ft=it&&!!M.sheenRoughnessMap,me=!!M.specularMap,re=!!M.specularColorMap,Le=!!M.specularIntensityMap,V=kt&&!!M.transmissionMap,St=kt&&!!M.thicknessMap,tt=!!M.gradientMap,rt=!!M.alphaMap,Rt=M.alphaTest>0,Tt=!!M.alphaHash,ne=!!M.extensions;let Ue=Bn;M.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(Ue=n.toneMapping);const ni={shaderID:nt,shaderType:M.type,shaderName:M.name,vertexShader:Kt,fragmentShader:Q,defines:M.defines,customVertexShaderID:ot,customFragmentShaderID:At,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:u,batching:zt,batchingColor:zt&&D._colorsTexture!==null,instancing:It,instancingColor:It&&D.instanceColor!==null,instancingMorph:It&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:dt===null?n.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:na,alphaToCoverage:!!M.alphaToCoverage,map:ue,matcap:Jt,envMap:Re,envMapMode:Re&&Z.mapping,envMapCubeUVHeight:Y,aoMap:G,lightMap:Nt,bumpMap:yt,normalMap:lt,displacementMap:f&&mt,emissiveMap:wt,normalMapObjectSpace:lt&&M.normalMapType===Nd,normalMapTangentSpace:lt&&M.normalMapType===Hl,metalnessMap:ut,roughnessMap:F,anisotropy:C,anisotropyMap:_t,clearcoat:q,clearcoatMap:Lt,clearcoatNormalMap:fe,clearcoatRoughnessMap:ht,dispersion:et,iridescence:st,iridescenceMap:Dt,iridescenceThicknessMap:jt,sheen:it,sheenColorMap:te,sheenRoughnessMap:Ft,specularMap:me,specularColorMap:re,specularIntensityMap:Le,transmission:kt,transmissionMap:V,thicknessMap:St,gradientMap:tt,opaque:M.transparent===!1&&M.blending===li&&M.alphaToCoverage===!1,alphaMap:rt,alphaTest:Rt,alphaHash:Tt,combine:M.combine,mapUv:ue&&v(M.map.channel),aoMapUv:G&&v(M.aoMap.channel),lightMapUv:Nt&&v(M.lightMap.channel),bumpMapUv:yt&&v(M.bumpMap.channel),normalMapUv:lt&&v(M.normalMap.channel),displacementMapUv:mt&&v(M.displacementMap.channel),emissiveMapUv:wt&&v(M.emissiveMap.channel),metalnessMapUv:ut&&v(M.metalnessMap.channel),roughnessMapUv:F&&v(M.roughnessMap.channel),anisotropyMapUv:_t&&v(M.anisotropyMap.channel),clearcoatMapUv:Lt&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:fe&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:jt&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:te&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&v(M.sheenRoughnessMap.channel),specularMapUv:me&&v(M.specularMap.channel),specularColorMapUv:re&&v(M.specularColorMap.channel),specularIntensityMapUv:Le&&v(M.specularIntensityMap.channel),transmissionMapUv:V&&v(M.transmissionMap.channel),thicknessMapUv:St&&v(M.thicknessMap.channel),alphaMapUv:rt&&v(M.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(lt||C),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!O.attributes.uv&&(ue||rt),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Mt,skinning:D.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:Wt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ue,decodeVideoTexture:ue&&M.map.isVideoTexture===!0&&ge.getTransfer(M.map.colorSpace)===Ae,decodeVideoTextureEmissive:wt&&M.emissiveMap.isVideoTexture===!0&&ge.getTransfer(M.emissiveMap.colorSpace)===Ae,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Me,flipSided:M.side===mi,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ne&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&M.extensions.multiDraw===!0||zt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ni.vertexUv1s=c.has(1),ni.vertexUv2s=c.has(2),ni.vertexUv3s=c.has(3),c.clear(),ni}function p(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const R in M.defines)S.push(R),S.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(b(S,M),w(S,M),S.push(n.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function b(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function w(M,S){r.disableAll(),S.supportsVertexTextures&&r.enable(0),S.instancing&&r.enable(1),S.instancingColor&&r.enable(2),S.instancingMorph&&r.enable(3),S.matcap&&r.enable(4),S.envMap&&r.enable(5),S.normalMapObjectSpace&&r.enable(6),S.normalMapTangentSpace&&r.enable(7),S.clearcoat&&r.enable(8),S.iridescence&&r.enable(9),S.alphaTest&&r.enable(10),S.vertexColors&&r.enable(11),S.vertexAlphas&&r.enable(12),S.vertexUv1s&&r.enable(13),S.vertexUv2s&&r.enable(14),S.vertexUv3s&&r.enable(15),S.vertexTangents&&r.enable(16),S.anisotropy&&r.enable(17),S.alphaHash&&r.enable(18),S.batching&&r.enable(19),S.dispersion&&r.enable(20),S.batchingColor&&r.enable(21),M.push(r.mask),r.disableAll(),S.fog&&r.enable(0),S.useFog&&r.enable(1),S.flatShading&&r.enable(2),S.logarithmicDepthBuffer&&r.enable(3),S.reverseDepthBuffer&&r.enable(4),S.skinning&&r.enable(5),S.morphTargets&&r.enable(6),S.morphNormals&&r.enable(7),S.morphColors&&r.enable(8),S.premultipliedAlpha&&r.enable(9),S.shadowMapEnabled&&r.enable(10),S.doubleSided&&r.enable(11),S.flipSided&&r.enable(12),S.useDepthPacking&&r.enable(13),S.dithering&&r.enable(14),S.transmission&&r.enable(15),S.sheen&&r.enable(16),S.opaque&&r.enable(17),S.pointsUvs&&r.enable(18),S.decodeVideoTexture&&r.enable(19),S.decodeVideoTextureEmissive&&r.enable(20),S.alphaToCoverage&&r.enable(21),M.push(r.mask)}function x(M){const S=_[M.type];let R;if(S){const I=Qi[S];R=Ir.clone(I.uniforms)}else R=M.uniforms;return R}function P(M,S){let R;for(let I=0,D=h.length;I<D;I++){const z=h[I];if(z.cacheKey===S){R=z,++R.usedTimes;break}}return R===void 0&&(R=new T1(n,S,M,a),h.push(R)),R}function A(M){if(--M.usedTimes===0){const S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function y(M){l.remove(M)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:P,releaseProgram:A,releaseShaderCache:y,programs:h,dispose:E}}function D1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let r=n.get(o);return r===void 0&&(r={},n.set(o,r)),r}function i(o){n.delete(o)}function s(o,r,l){n.get(o)[r]=l}function a(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:a}}function k1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function r0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function o0(){const n=[];let t=0;const e=[],i=[],s=[];function a(){t=0,e.length=0,i.length=0,s.length=0}function o(d,f,u,_,v,m){let p=n[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:u,groupOrder:_,renderOrder:d.renderOrder,z:v,group:m},n[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=u,p.groupOrder=_,p.renderOrder=d.renderOrder,p.z=v,p.group=m),t++,p}function r(d,f,u,_,v,m){const p=o(d,f,u,_,v,m);u.transmission>0?i.push(p):u.transparent===!0?s.push(p):e.push(p)}function l(d,f,u,_,v,m){const p=o(d,f,u,_,v,m);u.transmission>0?i.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,f){e.length>1&&e.sort(d||k1),i.length>1&&i.sort(f||r0),s.length>1&&s.sort(f||r0)}function h(){for(let d=t,f=n.length;d<f;d++){const u=n[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:a,push:r,unshift:l,finish:h,sort:c}}function F1(){let n=new WeakMap;function t(i,s){const a=n.get(i);let o;return a===void 0?(o=new o0,n.set(i,[o])):s>=a.length?(o=new o0,a.push(o)):o=a[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function I1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new gt};break;case"SpotLight":e={position:new U,direction:new U,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":e={color:new gt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function U1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let z1=0;function N1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function O1(n){const t=new I1,e=U1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);const s=new U,a=new Ce,o=new Ce;function r(c){let h=0,d=0,f=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let u=0,_=0,v=0,m=0,p=0,b=0,w=0,x=0,P=0,A=0,y=0;c.sort(N1);for(let M=0,S=c.length;M<S;M++){const R=c[M],I=R.color,D=R.intensity,z=R.distance,O=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=I.r*D,d+=I.g*D,f+=I.b*D;else if(R.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(R.sh.coefficients[B],D);y++}else if(R.isDirectionalLight){const B=t.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const Z=R.shadow,Y=e.get(R);Y.shadowIntensity=Z.intensity,Y.shadowBias=Z.bias,Y.shadowNormalBias=Z.normalBias,Y.shadowRadius=Z.radius,Y.shadowMapSize=Z.mapSize,i.directionalShadow[u]=Y,i.directionalShadowMap[u]=O,i.directionalShadowMatrix[u]=R.shadow.matrix,b++}i.directional[u]=B,u++}else if(R.isSpotLight){const B=t.get(R);B.position.setFromMatrixPosition(R.matrixWorld),B.color.copy(I).multiplyScalar(D),B.distance=z,B.coneCos=Math.cos(R.angle),B.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),B.decay=R.decay,i.spot[v]=B;const Z=R.shadow;if(R.map&&(i.spotLightMap[P]=R.map,P++,Z.updateMatrices(R),R.castShadow&&A++),i.spotLightMatrix[v]=Z.matrix,R.castShadow){const Y=e.get(R);Y.shadowIntensity=Z.intensity,Y.shadowBias=Z.bias,Y.shadowNormalBias=Z.normalBias,Y.shadowRadius=Z.radius,Y.shadowMapSize=Z.mapSize,i.spotShadow[v]=Y,i.spotShadowMap[v]=O,x++}v++}else if(R.isRectAreaLight){const B=t.get(R);B.color.copy(I).multiplyScalar(D),B.halfWidth.set(R.width*.5,0,0),B.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=B,m++}else if(R.isPointLight){const B=t.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),B.distance=R.distance,B.decay=R.decay,R.castShadow){const Z=R.shadow,Y=e.get(R);Y.shadowIntensity=Z.intensity,Y.shadowBias=Z.bias,Y.shadowNormalBias=Z.normalBias,Y.shadowRadius=Z.radius,Y.shadowMapSize=Z.mapSize,Y.shadowCameraNear=Z.camera.near,Y.shadowCameraFar=Z.camera.far,i.pointShadow[_]=Y,i.pointShadowMap[_]=O,i.pointShadowMatrix[_]=R.shadow.matrix,w++}i.point[_]=B,_++}else if(R.isHemisphereLight){const B=t.get(R);B.skyColor.copy(R.color).multiplyScalar(D),B.groundColor.copy(R.groundColor).multiplyScalar(D),i.hemi[p]=B,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;const E=i.hash;(E.directionalLength!==u||E.pointLength!==_||E.spotLength!==v||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==b||E.numPointShadows!==w||E.numSpotShadows!==x||E.numSpotMaps!==P||E.numLightProbes!==y)&&(i.directional.length=u,i.spot.length=v,i.rectArea.length=m,i.point.length=_,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=x+P-A,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=y,E.directionalLength=u,E.pointLength=_,E.spotLength=v,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=b,E.numPointShadows=w,E.numSpotShadows=x,E.numSpotMaps=P,E.numLightProbes=y,i.version=z1++)}function l(c,h){let d=0,f=0,u=0,_=0,v=0;const m=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){const w=c[p];if(w.isDirectionalLight){const x=i.directional[d];x.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(w.isSpotLight){const x=i.spot[u];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(w.isRectAreaLight){const x=i.rectArea[_];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(m),o.identity(),a.copy(w.matrixWorld),a.premultiply(m),o.extractRotation(a),x.halfWidth.set(w.width*.5,0,0),x.halfHeight.set(0,w.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),_++}else if(w.isPointLight){const x=i.point[f];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){const x=i.hemi[v];x.direction.setFromMatrixPosition(w.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:r,setupView:l,state:i}}function l0(n){const t=new O1(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function a(h){e.push(h)}function o(h){i.push(h)}function r(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:r,setupLightsView:l,pushLight:a,pushShadow:o}}function B1(n){let t=new WeakMap;function e(s,a=0){const o=t.get(s);let r;return o===void 0?(r=new l0(n),t.set(s,[r])):a>=o.length?(r=new l0(n),o.push(r)):r=o[a],r}function i(){t=new WeakMap}return{get:e,dispose:i}}class V1 extends Yn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ud,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class G1 extends Yn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const H1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,W1=`uniform sampler2D shadow_pass;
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
}`;function Y1(n,t,e){let i=new Yl;const s=new at,a=new at,o=new Zt,r=new V1({depthPacking:zd}),l=new G1,c={},h=e.maxTextureSize,d={[Hn]:mi,[mi]:Hn,[Me]:Me},f=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:H1,fragmentShader:W1}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const _=new we;_.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new J(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=H0;let p=this.type;this.render=function(A,y,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const M=n.getRenderTarget(),S=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Sn),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const D=p!==vn&&this.type===vn,z=p===vn&&this.type!==vn;for(let O=0,B=A.length;O<B;O++){const Z=A[O],Y=Z.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);const nt=Y.getFrameExtents();if(s.multiply(nt),a.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/nt.x),s.x=a.x*nt.x,Y.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/nt.y),s.y=a.y*nt.y,Y.mapSize.y=a.y)),Y.map===null||D===!0||z===!0){const Ct=this.type!==vn?{minFilter:Pi,magFilter:Pi}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Zi(s.x,s.y,Ct),Y.map.texture.name=Z.name+".shadowMap",Y.camera.updateProjectionMatrix()}n.setRenderTarget(Y.map),n.clear();const ct=Y.getViewportCount();for(let Ct=0;Ct<ct;Ct++){const Wt=Y.getViewport(Ct);o.set(a.x*Wt.x,a.y*Wt.y,a.x*Wt.z,a.y*Wt.w),I.viewport(o),Y.updateMatrices(Z,Ct),i=Y.getFrustum(),x(y,E,Y.camera,Z,this.type)}Y.isPointLightShadow!==!0&&this.type===vn&&b(Y,E),Y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(M,S,R)};function b(A,y){const E=t.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,u.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Zi(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(y,null,E,f,v,null),u.uniforms.shadow_pass.value=A.mapPass.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(y,null,E,u,v,null)}function w(A,y,E,M){let S=null;const R=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)S=R;else if(S=E.isPointLight===!0?l:r,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0){const I=S.uuid,D=y.uuid;let z=c[I];z===void 0&&(z={},c[I]=z);let O=z[D];O===void 0&&(O=S.clone(),z[D]=O,y.addEventListener("dispose",P)),S=O}if(S.visible=y.visible,S.wireframe=y.wireframe,M===vn?S.side=y.shadowSide!==null?y.shadowSide:y.side:S.side=y.shadowSide!==null?y.shadowSide:d[y.side],S.alphaMap=y.alphaMap,S.alphaTest=y.alphaTest,S.map=y.map,S.clipShadows=y.clipShadows,S.clippingPlanes=y.clippingPlanes,S.clipIntersection=y.clipIntersection,S.displacementMap=y.displacementMap,S.displacementScale=y.displacementScale,S.displacementBias=y.displacementBias,S.wireframeLinewidth=y.wireframeLinewidth,S.linewidth=y.linewidth,E.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const I=n.properties.get(S);I.light=E}return S}function x(A,y,E,M,S){if(A.visible===!1)return;if(A.layers.test(y.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===vn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);const D=t.update(A),z=A.material;if(Array.isArray(z)){const O=D.groups;for(let B=0,Z=O.length;B<Z;B++){const Y=O[B],nt=z[Y.materialIndex];if(nt&&nt.visible){const ct=w(A,nt,M,S);A.onBeforeShadow(n,A,y,E,D,ct,Y),n.renderBufferDirect(E,null,D,ct,A,Y),A.onAfterShadow(n,A,y,E,D,ct,Y)}}}else if(z.visible){const O=w(A,z,M,S);A.onBeforeShadow(n,A,y,E,D,O,null),n.renderBufferDirect(E,null,D,O,A,null),A.onAfterShadow(n,A,y,E,D,O,null)}}const I=A.children;for(let D=0,z=I.length;D<z;D++)x(I[D],y,E,M,S)}function P(A){A.target.removeEventListener("dispose",P);for(const E in c){const M=c[E],S=A.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}const X1={[jo]:Zo,[Ko]:tl,[Jo]:el,[js]:Qo,[Zo]:jo,[tl]:Ko,[el]:Jo,[Qo]:js};function q1(n,t){function e(){let V=!1;const St=new Zt;let tt=null;const rt=new Zt(0,0,0,0);return{setMask:function(Rt){tt!==Rt&&!V&&(n.colorMask(Rt,Rt,Rt,Rt),tt=Rt)},setLocked:function(Rt){V=Rt},setClear:function(Rt,Tt,ne,Ue,ni){ni===!0&&(Rt*=Ue,Tt*=Ue,ne*=Ue),St.set(Rt,Tt,ne,Ue),rt.equals(St)===!1&&(n.clearColor(Rt,Tt,ne,Ue),rt.copy(St))},reset:function(){V=!1,tt=null,rt.set(-1,0,0,0)}}}function i(){let V=!1,St=!1,tt=null,rt=null,Rt=null;return{setReversed:function(Tt){if(St!==Tt){const ne=t.get("EXT_clip_control");St?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT);const Ue=Rt;Rt=null,this.setClear(Ue)}St=Tt},getReversed:function(){return St},setTest:function(Tt){Tt?dt(n.DEPTH_TEST):Mt(n.DEPTH_TEST)},setMask:function(Tt){tt!==Tt&&!V&&(n.depthMask(Tt),tt=Tt)},setFunc:function(Tt){if(St&&(Tt=X1[Tt]),rt!==Tt){switch(Tt){case jo:n.depthFunc(n.NEVER);break;case Zo:n.depthFunc(n.ALWAYS);break;case Ko:n.depthFunc(n.LESS);break;case js:n.depthFunc(n.LEQUAL);break;case Jo:n.depthFunc(n.EQUAL);break;case Qo:n.depthFunc(n.GEQUAL);break;case tl:n.depthFunc(n.GREATER);break;case el:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}rt=Tt}},setLocked:function(Tt){V=Tt},setClear:function(Tt){Rt!==Tt&&(St&&(Tt=1-Tt),n.clearDepth(Tt),Rt=Tt)},reset:function(){V=!1,tt=null,rt=null,Rt=null,St=!1}}}function s(){let V=!1,St=null,tt=null,rt=null,Rt=null,Tt=null,ne=null,Ue=null,ni=null;return{setTest:function(Se){V||(Se?dt(n.STENCIL_TEST):Mt(n.STENCIL_TEST))},setMask:function(Se){St!==Se&&!V&&(n.stencilMask(Se),St=Se)},setFunc:function(Se,Oi,ln){(tt!==Se||rt!==Oi||Rt!==ln)&&(n.stencilFunc(Se,Oi,ln),tt=Se,rt=Oi,Rt=ln)},setOp:function(Se,Oi,ln){(Tt!==Se||ne!==Oi||Ue!==ln)&&(n.stencilOp(Se,Oi,ln),Tt=Se,ne=Oi,Ue=ln)},setLocked:function(Se){V=Se},setClear:function(Se){ni!==Se&&(n.clearStencil(Se),ni=Se)},reset:function(){V=!1,St=null,tt=null,rt=null,Rt=null,Tt=null,ne=null,Ue=null,ni=null}}}const a=new e,o=new i,r=new s,l=new WeakMap,c=new WeakMap;let h={},d={},f=new WeakMap,u=[],_=null,v=!1,m=null,p=null,b=null,w=null,x=null,P=null,A=null,y=new gt(0,0,0),E=0,M=!1,S=null,R=null,I=null,D=null,z=null;const O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,Z=0;const Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(Y)[1]),B=Z>=1):Y.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),B=Z>=2);let nt=null,ct={};const Ct=n.getParameter(n.SCISSOR_BOX),Wt=n.getParameter(n.VIEWPORT),Kt=new Zt().fromArray(Ct),Q=new Zt().fromArray(Wt);function ot(V,St,tt,rt){const Rt=new Uint8Array(4),Tt=n.createTexture();n.bindTexture(V,Tt),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ne=0;ne<tt;ne++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(St,0,n.RGBA,1,1,rt,0,n.RGBA,n.UNSIGNED_BYTE,Rt):n.texImage2D(St+ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Rt);return Tt}const At={};At[n.TEXTURE_2D]=ot(n.TEXTURE_2D,n.TEXTURE_2D,1),At[n.TEXTURE_CUBE_MAP]=ot(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[n.TEXTURE_2D_ARRAY]=ot(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),At[n.TEXTURE_3D]=ot(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),r.setClear(0),dt(n.DEPTH_TEST),o.setFunc(js),yt(!1),lt(pc),dt(n.CULL_FACE),G(Sn);function dt(V){h[V]!==!0&&(n.enable(V),h[V]=!0)}function Mt(V){h[V]!==!1&&(n.disable(V),h[V]=!1)}function It(V,St){return d[V]!==St?(n.bindFramebuffer(V,St),d[V]=St,V===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=St),V===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=St),!0):!1}function zt(V,St){let tt=u,rt=!1;if(V){tt=f.get(St),tt===void 0&&(tt=[],f.set(St,tt));const Rt=V.textures;if(tt.length!==Rt.length||tt[0]!==n.COLOR_ATTACHMENT0){for(let Tt=0,ne=Rt.length;Tt<ne;Tt++)tt[Tt]=n.COLOR_ATTACHMENT0+Tt;tt.length=Rt.length,rt=!0}}else tt[0]!==n.BACK&&(tt[0]=n.BACK,rt=!0);rt&&n.drawBuffers(tt)}function ue(V){return _!==V?(n.useProgram(V),_=V,!0):!1}const Jt={[as]:n.FUNC_ADD,[dd]:n.FUNC_SUBTRACT,[ud]:n.FUNC_REVERSE_SUBTRACT};Jt[fd]=n.MIN,Jt[pd]=n.MAX;const Re={[md]:n.ZERO,[Y0]:n.ONE,[gd]:n.SRC_COLOR,[$o]:n.SRC_ALPHA,[Md]:n.SRC_ALPHA_SATURATE,[yd]:n.DST_COLOR,[_d]:n.DST_ALPHA,[vd]:n.ONE_MINUS_SRC_COLOR,[kr]:n.ONE_MINUS_SRC_ALPHA,[bd]:n.ONE_MINUS_DST_COLOR,[xd]:n.ONE_MINUS_DST_ALPHA,[Sd]:n.CONSTANT_COLOR,[wd]:n.ONE_MINUS_CONSTANT_COLOR,[Ed]:n.CONSTANT_ALPHA,[Ad]:n.ONE_MINUS_CONSTANT_ALPHA};function G(V,St,tt,rt,Rt,Tt,ne,Ue,ni,Se){if(V===Sn){v===!0&&(Mt(n.BLEND),v=!1);return}if(v===!1&&(dt(n.BLEND),v=!0),V!==W0){if(V!==m||Se!==M){if((p!==as||x!==as)&&(n.blendEquation(n.FUNC_ADD),p=as,x=as),Se)switch(V){case li:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pe:n.blendFunc(n.ONE,n.ONE);break;case mc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case gc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case li:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pe:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case mc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case gc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}b=null,w=null,P=null,A=null,y.set(0,0,0),E=0,m=V,M=Se}return}Rt=Rt||St,Tt=Tt||tt,ne=ne||rt,(St!==p||Rt!==x)&&(n.blendEquationSeparate(Jt[St],Jt[Rt]),p=St,x=Rt),(tt!==b||rt!==w||Tt!==P||ne!==A)&&(n.blendFuncSeparate(Re[tt],Re[rt],Re[Tt],Re[ne]),b=tt,w=rt,P=Tt,A=ne),(Ue.equals(y)===!1||ni!==E)&&(n.blendColor(Ue.r,Ue.g,Ue.b,ni),y.copy(Ue),E=ni),m=V,M=!1}function Nt(V,St){V.side===Me?Mt(n.CULL_FACE):dt(n.CULL_FACE);let tt=V.side===mi;St&&(tt=!tt),yt(tt),V.blending===li&&V.transparent===!1?G(Sn):G(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),a.setMask(V.colorWrite);const rt=V.stencilWrite;r.setTest(rt),rt&&(r.setMask(V.stencilWriteMask),r.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),r.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),wt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?dt(n.SAMPLE_ALPHA_TO_COVERAGE):Mt(n.SAMPLE_ALPHA_TO_COVERAGE)}function yt(V){S!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),S=V)}function lt(V){V!==ld?(dt(n.CULL_FACE),V!==R&&(V===pc?n.cullFace(n.BACK):V===cd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Mt(n.CULL_FACE),R=V}function mt(V){V!==I&&(B&&n.lineWidth(V),I=V)}function wt(V,St,tt){V?(dt(n.POLYGON_OFFSET_FILL),(D!==St||z!==tt)&&(n.polygonOffset(St,tt),D=St,z=tt)):Mt(n.POLYGON_OFFSET_FILL)}function ut(V){V?dt(n.SCISSOR_TEST):Mt(n.SCISSOR_TEST)}function F(V){V===void 0&&(V=n.TEXTURE0+O-1),nt!==V&&(n.activeTexture(V),nt=V)}function C(V,St,tt){tt===void 0&&(nt===null?tt=n.TEXTURE0+O-1:tt=nt);let rt=ct[tt];rt===void 0&&(rt={type:void 0,texture:void 0},ct[tt]=rt),(rt.type!==V||rt.texture!==St)&&(nt!==tt&&(n.activeTexture(tt),nt=tt),n.bindTexture(V,St||At[V]),rt.type=V,rt.texture=St)}function q(){const V=ct[nt];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function et(){try{n.compressedTexImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function st(){try{n.compressedTexImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function it(){try{n.texSubImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function kt(){try{n.texSubImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function _t(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Lt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function fe(){try{n.texStorage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ht(){try{n.texStorage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Dt(){try{n.texImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function jt(){try{n.texImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function te(V){Kt.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),Kt.copy(V))}function Ft(V){Q.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),Q.copy(V))}function me(V,St){let tt=c.get(St);tt===void 0&&(tt=new WeakMap,c.set(St,tt));let rt=tt.get(V);rt===void 0&&(rt=n.getUniformBlockIndex(St,V.name),tt.set(V,rt))}function re(V,St){const rt=c.get(St).get(V);l.get(St)!==rt&&(n.uniformBlockBinding(St,rt,V.__bindingPointIndex),l.set(St,rt))}function Le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},nt=null,ct={},d={},f=new WeakMap,u=[],_=null,v=!1,m=null,p=null,b=null,w=null,x=null,P=null,A=null,y=new gt(0,0,0),E=0,M=!1,S=null,R=null,I=null,D=null,z=null,Kt.set(0,0,n.canvas.width,n.canvas.height),Q.set(0,0,n.canvas.width,n.canvas.height),a.reset(),o.reset(),r.reset()}return{buffers:{color:a,depth:o,stencil:r},enable:dt,disable:Mt,bindFramebuffer:It,drawBuffers:zt,useProgram:ue,setBlending:G,setMaterial:Nt,setFlipSided:yt,setCullFace:lt,setLineWidth:mt,setPolygonOffset:wt,setScissorTest:ut,activeTexture:F,bindTexture:C,unbindTexture:q,compressedTexImage2D:et,compressedTexImage3D:st,texImage2D:Dt,texImage3D:jt,updateUBOMapping:me,uniformBlockBinding:re,texStorage2D:fe,texStorage3D:ht,texSubImage2D:it,texSubImage3D:kt,compressedTexSubImage2D:_t,compressedTexSubImage3D:Lt,scissor:te,viewport:Ft,reset:Le}}function c0(n,t,e,i){const s=$1(i);switch(e){case J0:return n*t;case th:return n*t;case eh:return n*t*2;case ih:return n*t/s.components*s.byteLength;case Bl:return n*t/s.components*s.byteLength;case nh:return n*t*2/s.components*s.byteLength;case Vl:return n*t*2/s.components*s.byteLength;case Q0:return n*t*3/s.components*s.byteLength;case Ai:return n*t*4/s.components*s.byteLength;case Gl:return n*t*4/s.components*s.byteLength;case Mr:case Sr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case wr:case Er:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case rl:case ll:return Math.max(n,16)*Math.max(t,8)/4;case al:case ol:return Math.max(n,8)*Math.max(t,8)/2;case cl:case hl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case dl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case pl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ml:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case gl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case vl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case _l:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case xl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case yl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case bl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case wl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case El:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ar:case Al:case Tl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case sh:case Pl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Cl:case Rl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $1(n){switch(n){case An:case j0:return{byteLength:1,components:1};case Ea:case Z0:case wn:return{byteLength:2,components:1};case Nl:case Ol:return{byteLength:2,components:4};case ds:case zl:case bn:return{byteLength:4,components:1};case K0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function j1(n,t,e,i,s,a,o){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,h=new WeakMap;let d;const f=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(F,C){return u?new OffscreenCanvas(F,C):Aa("canvas")}function v(F,C,q){let et=1;const st=ut(F);if((st.width>q||st.height>q)&&(et=q/Math.max(st.width,st.height)),et<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const it=Math.floor(et*st.width),kt=Math.floor(et*st.height);d===void 0&&(d=_(it,kt));const _t=C?_(it,kt):d;return _t.width=it,_t.height=kt,_t.getContext("2d").drawImage(F,0,0,it,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+it+"x"+kt+")."),_t}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),F;return F}function m(F){return F.generateMipmaps}function p(F){n.generateMipmap(F)}function b(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(F,C,q,et,st=!1){if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let it=C;if(C===n.RED&&(q===n.FLOAT&&(it=n.R32F),q===n.HALF_FLOAT&&(it=n.R16F),q===n.UNSIGNED_BYTE&&(it=n.R8)),C===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(it=n.R8UI),q===n.UNSIGNED_SHORT&&(it=n.R16UI),q===n.UNSIGNED_INT&&(it=n.R32UI),q===n.BYTE&&(it=n.R8I),q===n.SHORT&&(it=n.R16I),q===n.INT&&(it=n.R32I)),C===n.RG&&(q===n.FLOAT&&(it=n.RG32F),q===n.HALF_FLOAT&&(it=n.RG16F),q===n.UNSIGNED_BYTE&&(it=n.RG8)),C===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(it=n.RG8UI),q===n.UNSIGNED_SHORT&&(it=n.RG16UI),q===n.UNSIGNED_INT&&(it=n.RG32UI),q===n.BYTE&&(it=n.RG8I),q===n.SHORT&&(it=n.RG16I),q===n.INT&&(it=n.RG32I)),C===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(it=n.RGB8UI),q===n.UNSIGNED_SHORT&&(it=n.RGB16UI),q===n.UNSIGNED_INT&&(it=n.RGB32UI),q===n.BYTE&&(it=n.RGB8I),q===n.SHORT&&(it=n.RGB16I),q===n.INT&&(it=n.RGB32I)),C===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(it=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(it=n.RGBA16UI),q===n.UNSIGNED_INT&&(it=n.RGBA32UI),q===n.BYTE&&(it=n.RGBA8I),q===n.SHORT&&(it=n.RGBA16I),q===n.INT&&(it=n.RGBA32I)),C===n.RGB&&q===n.UNSIGNED_INT_5_9_9_9_REV&&(it=n.RGB9_E5),C===n.RGBA){const kt=st?Yr:ge.getTransfer(et);q===n.FLOAT&&(it=n.RGBA32F),q===n.HALF_FLOAT&&(it=n.RGBA16F),q===n.UNSIGNED_BYTE&&(it=kt===Ae?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(it=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(it=n.RGB5_A1)}return(it===n.R16F||it===n.R32F||it===n.RG16F||it===n.RG32F||it===n.RGBA16F||it===n.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function x(F,C){let q;return F?C===null||C===ds||C===Js?q=n.DEPTH24_STENCIL8:C===bn?q=n.DEPTH32F_STENCIL8:C===Ea&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===ds||C===Js?q=n.DEPTH_COMPONENT24:C===bn?q=n.DEPTH_COMPONENT32F:C===Ea&&(q=n.DEPTH_COMPONENT16),q}function P(F,C){return m(F)===!0||F.isFramebufferTexture&&F.minFilter!==Pi&&F.minFilter!==Ni?Math.log2(Math.max(C.width,C.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?C.mipmaps.length:1}function A(F){const C=F.target;C.removeEventListener("dispose",A),E(C),C.isVideoTexture&&h.delete(C)}function y(F){const C=F.target;C.removeEventListener("dispose",y),S(C)}function E(F){const C=i.get(F);if(C.__webglInit===void 0)return;const q=F.source,et=f.get(q);if(et){const st=et[C.__cacheKey];st.usedTimes--,st.usedTimes===0&&M(F),Object.keys(et).length===0&&f.delete(q)}i.remove(F)}function M(F){const C=i.get(F);n.deleteTexture(C.__webglTexture);const q=F.source,et=f.get(q);delete et[C.__cacheKey],o.memory.textures--}function S(F){const C=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(C.__webglFramebuffer[et]))for(let st=0;st<C.__webglFramebuffer[et].length;st++)n.deleteFramebuffer(C.__webglFramebuffer[et][st]);else n.deleteFramebuffer(C.__webglFramebuffer[et]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[et])}else{if(Array.isArray(C.__webglFramebuffer))for(let et=0;et<C.__webglFramebuffer.length;et++)n.deleteFramebuffer(C.__webglFramebuffer[et]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let et=0;et<C.__webglColorRenderbuffer.length;et++)C.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[et]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const q=F.textures;for(let et=0,st=q.length;et<st;et++){const it=i.get(q[et]);it.__webglTexture&&(n.deleteTexture(it.__webglTexture),o.memory.textures--),i.remove(q[et])}i.remove(F)}let R=0;function I(){R=0}function D(){const F=R;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),R+=1,F}function z(F){const C=[];return C.push(F.wrapS),C.push(F.wrapT),C.push(F.wrapR||0),C.push(F.magFilter),C.push(F.minFilter),C.push(F.anisotropy),C.push(F.internalFormat),C.push(F.format),C.push(F.type),C.push(F.generateMipmaps),C.push(F.premultiplyAlpha),C.push(F.flipY),C.push(F.unpackAlignment),C.push(F.colorSpace),C.join()}function O(F,C){const q=i.get(F);if(F.isVideoTexture&&mt(F),F.isRenderTargetTexture===!1&&F.version>0&&q.__version!==F.version){const et=F.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(q,F,C);return}}e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+C)}function B(F,C){const q=i.get(F);if(F.version>0&&q.__version!==F.version){Q(q,F,C);return}e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+C)}function Z(F,C){const q=i.get(F);if(F.version>0&&q.__version!==F.version){Q(q,F,C);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+C)}function Y(F,C){const q=i.get(F);if(F.version>0&&q.__version!==F.version){ot(q,F,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+C)}const nt={[Ci]:n.REPEAT,[xn]:n.CLAMP_TO_EDGE,[sl]:n.MIRRORED_REPEAT},ct={[Pi]:n.NEAREST,[Id]:n.NEAREST_MIPMAP_NEAREST,[Oa]:n.NEAREST_MIPMAP_LINEAR,[Ni]:n.LINEAR,[Qr]:n.LINEAR_MIPMAP_NEAREST,[yn]:n.LINEAR_MIPMAP_LINEAR},Ct={[Od]:n.NEVER,[Yd]:n.ALWAYS,[Bd]:n.LESS,[ah]:n.LEQUAL,[Vd]:n.EQUAL,[Wd]:n.GEQUAL,[Gd]:n.GREATER,[Hd]:n.NOTEQUAL};function Wt(F,C){if(C.type===bn&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Ni||C.magFilter===Qr||C.magFilter===Oa||C.magFilter===yn||C.minFilter===Ni||C.minFilter===Qr||C.minFilter===Oa||C.minFilter===yn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,nt[C.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,nt[C.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,nt[C.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,ct[C.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,ct[C.minFilter]),C.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,Ct[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Pi||C.minFilter!==Oa&&C.minFilter!==yn||C.type===bn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){const q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(F,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function Kt(F,C){let q=!1;F.__webglInit===void 0&&(F.__webglInit=!0,C.addEventListener("dispose",A));const et=C.source;let st=f.get(et);st===void 0&&(st={},f.set(et,st));const it=z(C);if(it!==F.__cacheKey){st[it]===void 0&&(st[it]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),st[it].usedTimes++;const kt=st[F.__cacheKey];kt!==void 0&&(st[F.__cacheKey].usedTimes--,kt.usedTimes===0&&M(C)),F.__cacheKey=it,F.__webglTexture=st[it].texture}return q}function Q(F,C,q){let et=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(et=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(et=n.TEXTURE_3D);const st=Kt(F,C),it=C.source;e.bindTexture(et,F.__webglTexture,n.TEXTURE0+q);const kt=i.get(it);if(it.version!==kt.__version||st===!0){e.activeTexture(n.TEXTURE0+q);const _t=ge.getPrimaries(ge.workingColorSpace),Lt=C.colorSpace===On?null:ge.getPrimaries(C.colorSpace),fe=C.colorSpace===On||_t===Lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let ht=v(C.image,!1,s.maxTextureSize);ht=wt(C,ht);const Dt=a.convert(C.format,C.colorSpace),jt=a.convert(C.type);let te=w(C.internalFormat,Dt,jt,C.colorSpace,C.isVideoTexture);Wt(et,C);let Ft;const me=C.mipmaps,re=C.isVideoTexture!==!0,Le=kt.__version===void 0||st===!0,V=it.dataReady,St=P(C,ht);if(C.isDepthTexture)te=x(C.format===Qs,C.type),Le&&(re?e.texStorage2D(n.TEXTURE_2D,1,te,ht.width,ht.height):e.texImage2D(n.TEXTURE_2D,0,te,ht.width,ht.height,0,Dt,jt,null));else if(C.isDataTexture)if(me.length>0){re&&Le&&e.texStorage2D(n.TEXTURE_2D,St,te,me[0].width,me[0].height);for(let tt=0,rt=me.length;tt<rt;tt++)Ft=me[tt],re?V&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,Ft.width,Ft.height,Dt,jt,Ft.data):e.texImage2D(n.TEXTURE_2D,tt,te,Ft.width,Ft.height,0,Dt,jt,Ft.data);C.generateMipmaps=!1}else re?(Le&&e.texStorage2D(n.TEXTURE_2D,St,te,ht.width,ht.height),V&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ht.width,ht.height,Dt,jt,ht.data)):e.texImage2D(n.TEXTURE_2D,0,te,ht.width,ht.height,0,Dt,jt,ht.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){re&&Le&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,te,me[0].width,me[0].height,ht.depth);for(let tt=0,rt=me.length;tt<rt;tt++)if(Ft=me[tt],C.format!==Ai)if(Dt!==null)if(re){if(V)if(C.layerUpdates.size>0){const Rt=c0(Ft.width,Ft.height,C.format,C.type);for(const Tt of C.layerUpdates){const ne=Ft.data.subarray(Tt*Rt/Ft.data.BYTES_PER_ELEMENT,(Tt+1)*Rt/Ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,Tt,Ft.width,Ft.height,1,Dt,ne)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,0,Ft.width,Ft.height,ht.depth,Dt,Ft.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,tt,te,Ft.width,Ft.height,ht.depth,0,Ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?V&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,0,Ft.width,Ft.height,ht.depth,Dt,jt,Ft.data):e.texImage3D(n.TEXTURE_2D_ARRAY,tt,te,Ft.width,Ft.height,ht.depth,0,Dt,jt,Ft.data)}else{re&&Le&&e.texStorage2D(n.TEXTURE_2D,St,te,me[0].width,me[0].height);for(let tt=0,rt=me.length;tt<rt;tt++)Ft=me[tt],C.format!==Ai?Dt!==null?re?V&&e.compressedTexSubImage2D(n.TEXTURE_2D,tt,0,0,Ft.width,Ft.height,Dt,Ft.data):e.compressedTexImage2D(n.TEXTURE_2D,tt,te,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?V&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,Ft.width,Ft.height,Dt,jt,Ft.data):e.texImage2D(n.TEXTURE_2D,tt,te,Ft.width,Ft.height,0,Dt,jt,Ft.data)}else if(C.isDataArrayTexture)if(re){if(Le&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,te,ht.width,ht.height,ht.depth),V)if(C.layerUpdates.size>0){const tt=c0(ht.width,ht.height,C.format,C.type);for(const rt of C.layerUpdates){const Rt=ht.data.subarray(rt*tt/ht.data.BYTES_PER_ELEMENT,(rt+1)*tt/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,rt,ht.width,ht.height,1,Dt,jt,Rt)}C.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Dt,jt,ht.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,te,ht.width,ht.height,ht.depth,0,Dt,jt,ht.data);else if(C.isData3DTexture)re?(Le&&e.texStorage3D(n.TEXTURE_3D,St,te,ht.width,ht.height,ht.depth),V&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Dt,jt,ht.data)):e.texImage3D(n.TEXTURE_3D,0,te,ht.width,ht.height,ht.depth,0,Dt,jt,ht.data);else if(C.isFramebufferTexture){if(Le)if(re)e.texStorage2D(n.TEXTURE_2D,St,te,ht.width,ht.height);else{let tt=ht.width,rt=ht.height;for(let Rt=0;Rt<St;Rt++)e.texImage2D(n.TEXTURE_2D,Rt,te,tt,rt,0,Dt,jt,null),tt>>=1,rt>>=1}}else if(me.length>0){if(re&&Le){const tt=ut(me[0]);e.texStorage2D(n.TEXTURE_2D,St,te,tt.width,tt.height)}for(let tt=0,rt=me.length;tt<rt;tt++)Ft=me[tt],re?V&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,Dt,jt,Ft):e.texImage2D(n.TEXTURE_2D,tt,te,Dt,jt,Ft);C.generateMipmaps=!1}else if(re){if(Le){const tt=ut(ht);e.texStorage2D(n.TEXTURE_2D,St,te,tt.width,tt.height)}V&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Dt,jt,ht)}else e.texImage2D(n.TEXTURE_2D,0,te,Dt,jt,ht);m(C)&&p(et),kt.__version=it.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function ot(F,C,q){if(C.image.length!==6)return;const et=Kt(F,C),st=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+q);const it=i.get(st);if(st.version!==it.__version||et===!0){e.activeTexture(n.TEXTURE0+q);const kt=ge.getPrimaries(ge.workingColorSpace),_t=C.colorSpace===On?null:ge.getPrimaries(C.colorSpace),Lt=C.colorSpace===On||kt===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);const fe=C.isCompressedTexture||C.image[0].isCompressedTexture,ht=C.image[0]&&C.image[0].isDataTexture,Dt=[];for(let rt=0;rt<6;rt++)!fe&&!ht?Dt[rt]=v(C.image[rt],!0,s.maxCubemapSize):Dt[rt]=ht?C.image[rt].image:C.image[rt],Dt[rt]=wt(C,Dt[rt]);const jt=Dt[0],te=a.convert(C.format,C.colorSpace),Ft=a.convert(C.type),me=w(C.internalFormat,te,Ft,C.colorSpace),re=C.isVideoTexture!==!0,Le=it.__version===void 0||et===!0,V=st.dataReady;let St=P(C,jt);Wt(n.TEXTURE_CUBE_MAP,C);let tt;if(fe){re&&Le&&e.texStorage2D(n.TEXTURE_CUBE_MAP,St,me,jt.width,jt.height);for(let rt=0;rt<6;rt++){tt=Dt[rt].mipmaps;for(let Rt=0;Rt<tt.length;Rt++){const Tt=tt[Rt];C.format!==Ai?te!==null?re?V&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Rt,0,0,Tt.width,Tt.height,te,Tt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Rt,me,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):re?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Rt,0,0,Tt.width,Tt.height,te,Ft,Tt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Rt,me,Tt.width,Tt.height,0,te,Ft,Tt.data)}}}else{if(tt=C.mipmaps,re&&Le){tt.length>0&&St++;const rt=ut(Dt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,St,me,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(ht){re?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Dt[rt].width,Dt[rt].height,te,Ft,Dt[rt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,me,Dt[rt].width,Dt[rt].height,0,te,Ft,Dt[rt].data);for(let Rt=0;Rt<tt.length;Rt++){const ne=tt[Rt].image[rt].image;re?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Rt+1,0,0,ne.width,ne.height,te,Ft,ne.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Rt+1,me,ne.width,ne.height,0,te,Ft,ne.data)}}else{re?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,te,Ft,Dt[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,me,te,Ft,Dt[rt]);for(let Rt=0;Rt<tt.length;Rt++){const Tt=tt[Rt];re?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Rt+1,0,0,te,Ft,Tt.image[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Rt+1,me,te,Ft,Tt.image[rt])}}}m(C)&&p(n.TEXTURE_CUBE_MAP),it.__version=st.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function At(F,C,q,et,st,it){const kt=a.convert(q.format,q.colorSpace),_t=a.convert(q.type),Lt=w(q.internalFormat,kt,_t,q.colorSpace),fe=i.get(C),ht=i.get(q);if(ht.__renderTarget=C,!fe.__hasExternalTextures){const Dt=Math.max(1,C.width>>it),jt=Math.max(1,C.height>>it);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,it,Lt,Dt,jt,C.depth,0,kt,_t,null):e.texImage2D(st,it,Lt,Dt,jt,0,kt,_t,null)}e.bindFramebuffer(n.FRAMEBUFFER,F),lt(C)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,st,ht.__webglTexture,0,yt(C)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,et,st,ht.__webglTexture,it),e.bindFramebuffer(n.FRAMEBUFFER,null)}function dt(F,C,q){if(n.bindRenderbuffer(n.RENDERBUFFER,F),C.depthBuffer){const et=C.depthTexture,st=et&&et.isDepthTexture?et.type:null,it=x(C.stencilBuffer,st),kt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=yt(C);lt(C)?r.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t,it,C.width,C.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t,it,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,it,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,kt,n.RENDERBUFFER,F)}else{const et=C.textures;for(let st=0;st<et.length;st++){const it=et[st],kt=a.convert(it.format,it.colorSpace),_t=a.convert(it.type),Lt=w(it.internalFormat,kt,_t,it.colorSpace),fe=yt(C);q&&lt(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,Lt,C.width,C.height):lt(C)?r.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,Lt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Lt,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Mt(F,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,F),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const et=i.get(C.depthTexture);et.__renderTarget=C,(!et.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),O(C.depthTexture,0);const st=et.__webglTexture,it=yt(C);if(C.depthTexture.format===Vs)lt(C)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0);else if(C.depthTexture.format===Qs)lt(C)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function It(F){const C=i.get(F),q=F.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==F.depthTexture){const et=F.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),et){const st=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,et.removeEventListener("dispose",st)};et.addEventListener("dispose",st),C.__depthDisposeCallback=st}C.__boundDepthTexture=et}if(F.depthTexture&&!C.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");Mt(C.__webglFramebuffer,F)}else if(q){C.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[et]),C.__webglDepthbuffer[et]===void 0)C.__webglDepthbuffer[et]=n.createRenderbuffer(),dt(C.__webglDepthbuffer[et],F,!1);else{const st=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=C.__webglDepthbuffer[et];n.bindRenderbuffer(n.RENDERBUFFER,it),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,it)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),dt(C.__webglDepthbuffer,F,!1);else{const et=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,st)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function zt(F,C,q){const et=i.get(F);C!==void 0&&At(et.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&It(F)}function ue(F){const C=F.texture,q=i.get(F),et=i.get(C);F.addEventListener("dispose",y);const st=F.textures,it=F.isWebGLCubeRenderTarget===!0,kt=st.length>1;if(kt||(et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture()),et.__version=C.version,o.memory.textures++),it){q.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(C.mipmaps&&C.mipmaps.length>0){q.__webglFramebuffer[_t]=[];for(let Lt=0;Lt<C.mipmaps.length;Lt++)q.__webglFramebuffer[_t][Lt]=n.createFramebuffer()}else q.__webglFramebuffer[_t]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){q.__webglFramebuffer=[];for(let _t=0;_t<C.mipmaps.length;_t++)q.__webglFramebuffer[_t]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(kt)for(let _t=0,Lt=st.length;_t<Lt;_t++){const fe=i.get(st[_t]);fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture(),o.memory.textures++)}if(F.samples>0&&lt(F)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let _t=0;_t<st.length;_t++){const Lt=st[_t];q.__webglColorRenderbuffer[_t]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[_t]);const fe=a.convert(Lt.format,Lt.colorSpace),ht=a.convert(Lt.type),Dt=w(Lt.internalFormat,fe,ht,Lt.colorSpace,F.isXRRenderTarget===!0),jt=yt(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,jt,Dt,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,q.__webglColorRenderbuffer[_t])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),dt(q.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(it){e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture),Wt(n.TEXTURE_CUBE_MAP,C);for(let _t=0;_t<6;_t++)if(C.mipmaps&&C.mipmaps.length>0)for(let Lt=0;Lt<C.mipmaps.length;Lt++)At(q.__webglFramebuffer[_t][Lt],F,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Lt);else At(q.__webglFramebuffer[_t],F,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);m(C)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let _t=0,Lt=st.length;_t<Lt;_t++){const fe=st[_t],ht=i.get(fe);e.bindTexture(n.TEXTURE_2D,ht.__webglTexture),Wt(n.TEXTURE_2D,fe),At(q.__webglFramebuffer,F,fe,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,0),m(fe)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let _t=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(_t=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(_t,et.__webglTexture),Wt(_t,C),C.mipmaps&&C.mipmaps.length>0)for(let Lt=0;Lt<C.mipmaps.length;Lt++)At(q.__webglFramebuffer[Lt],F,C,n.COLOR_ATTACHMENT0,_t,Lt);else At(q.__webglFramebuffer,F,C,n.COLOR_ATTACHMENT0,_t,0);m(C)&&p(_t),e.unbindTexture()}F.depthBuffer&&It(F)}function Jt(F){const C=F.textures;for(let q=0,et=C.length;q<et;q++){const st=C[q];if(m(st)){const it=b(F),kt=i.get(st).__webglTexture;e.bindTexture(it,kt),p(it),e.unbindTexture()}}}const Re=[],G=[];function Nt(F){if(F.samples>0){if(lt(F)===!1){const C=F.textures,q=F.width,et=F.height;let st=n.COLOR_BUFFER_BIT;const it=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,kt=i.get(F),_t=C.length>1;if(_t)for(let Lt=0;Lt<C.length;Lt++)e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Lt=0;Lt<C.length;Lt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),_t){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,kt.__webglColorRenderbuffer[Lt]);const fe=i.get(C[Lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,fe,0)}n.blitFramebuffer(0,0,q,et,0,0,q,et,st,n.NEAREST),l===!0&&(Re.length=0,G.length=0,Re.push(n.COLOR_ATTACHMENT0+Lt),F.depthBuffer&&F.resolveDepthBuffer===!1&&(Re.push(it),G.push(it),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,G)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Re))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_t)for(let Lt=0;Lt<C.length;Lt++){e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,kt.__webglColorRenderbuffer[Lt]);const fe=i.get(C[Lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,fe,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&l){const C=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function yt(F){return Math.min(s.maxSamples,F.samples)}function lt(F){const C=i.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function mt(F){const C=o.render.frame;h.get(F)!==C&&(h.set(F,C),F.update())}function wt(F,C){const q=F.colorSpace,et=F.format,st=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||q!==na&&q!==On&&(ge.getTransfer(q)===Ae?(et!==Ai||st!==An)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),C}function ut(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=I,this.setTexture2D=O,this.setTexture2DArray=B,this.setTexture3D=Z,this.setTextureCube=Y,this.rebindTextures=zt,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=Jt,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=At,this.useMultisampledRTT=lt}function Z1(n,t){function e(i,s=On){let a;const o=ge.getTransfer(s);if(i===An)return n.UNSIGNED_BYTE;if(i===Nl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ol)return n.UNSIGNED_SHORT_5_5_5_1;if(i===K0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===j0)return n.BYTE;if(i===Z0)return n.SHORT;if(i===Ea)return n.UNSIGNED_SHORT;if(i===zl)return n.INT;if(i===ds)return n.UNSIGNED_INT;if(i===bn)return n.FLOAT;if(i===wn)return n.HALF_FLOAT;if(i===J0)return n.ALPHA;if(i===Q0)return n.RGB;if(i===Ai)return n.RGBA;if(i===th)return n.LUMINANCE;if(i===eh)return n.LUMINANCE_ALPHA;if(i===Vs)return n.DEPTH_COMPONENT;if(i===Qs)return n.DEPTH_STENCIL;if(i===ih)return n.RED;if(i===Bl)return n.RED_INTEGER;if(i===nh)return n.RG;if(i===Vl)return n.RG_INTEGER;if(i===Gl)return n.RGBA_INTEGER;if(i===Mr||i===Sr||i===wr||i===Er)if(o===Ae)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Mr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Sr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Er)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Mr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Sr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Er)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===al||i===rl||i===ol||i===ll)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===al)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ol)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ll)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===cl||i===hl||i===dl)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===cl||i===hl)return o===Ae?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===dl)return o===Ae?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ul||i===fl||i===pl||i===ml||i===gl||i===vl||i===_l||i===xl||i===yl||i===bl||i===Ml||i===Sl||i===wl||i===El)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===ul)return o===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===fl)return o===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===pl)return o===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ml)return o===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gl)return o===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vl)return o===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_l)return o===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xl)return o===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yl)return o===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bl)return o===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ml)return o===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Sl)return o===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wl)return o===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===El)return o===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ar||i===Al||i===Tl)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===Ar)return o===Ae?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Al)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Tl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sh||i===Pl||i===Cl||i===Rl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===Ar)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Pl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Cl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Js?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class K1 extends wi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Bt extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const J1={type:"move"};class Po{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,a=null,o=null;const r=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,_=.005;c.inputState.pinching&&f>u+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(J1)))}return r!==null&&(r.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Bt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Q1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tg=`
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

}`;class eg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new ii,a=t.properties.get(s);a.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Qt({vertexShader:Q1,fragmentShader:tg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new J(new Xt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ig extends fs{constructor(t,e){super();const i=this;let s=null,a=1,o=null,r="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,_=null;const v=new eg,m=e.getContextAttributes();let p=null,b=null;const w=[],x=[],P=new at;let A=null;const y=new wi;y.viewport=new Zt;const E=new wi;E.viewport=new Zt;const M=[y,E],S=new K1;let R=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ot=w[Q];return ot===void 0&&(ot=new Po,w[Q]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(Q){let ot=w[Q];return ot===void 0&&(ot=new Po,w[Q]=ot),ot.getGripSpace()},this.getHand=function(Q){let ot=w[Q];return ot===void 0&&(ot=new Po,w[Q]=ot),ot.getHandSpace()};function D(Q){const ot=x.indexOf(Q.inputSource);if(ot===-1)return;const At=w[ot];At!==void 0&&(At.update(Q.inputSource,Q.frame,c||o),At.dispatchEvent({type:Q.type,data:Q.inputSource}))}function z(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",O);for(let Q=0;Q<w.length;Q++){const ot=x[Q];ot!==null&&(x[Q]=null,w[Q].disconnect(ot))}R=null,I=null,v.reset(),t.setRenderTarget(p),u=null,f=null,d=null,s=null,b=null,Kt.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){r=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",z),s.addEventListener("inputsourceschange",O),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){const ot={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};u=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new Zi(u.framebufferWidth,u.framebufferHeight,{format:Ai,type:An,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ot=null,At=null,dt=null;m.depth&&(dt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=m.stencil?Qs:Vs,At=m.stencil?Js:ds);const Mt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:a};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(Mt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new Zi(f.textureWidth,f.textureHeight,{format:Ai,type:An,depthTexture:new vh(f.textureWidth,f.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(r),Kt.setContext(s),Kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function O(Q){for(let ot=0;ot<Q.removed.length;ot++){const At=Q.removed[ot],dt=x.indexOf(At);dt>=0&&(x[dt]=null,w[dt].disconnect(At))}for(let ot=0;ot<Q.added.length;ot++){const At=Q.added[ot];let dt=x.indexOf(At);if(dt===-1){for(let It=0;It<w.length;It++)if(It>=x.length){x.push(At),dt=It;break}else if(x[It]===null){x[It]=At,dt=It;break}if(dt===-1)break}const Mt=w[dt];Mt&&Mt.connect(At)}}const B=new U,Z=new U;function Y(Q,ot,At){B.setFromMatrixPosition(ot.matrixWorld),Z.setFromMatrixPosition(At.matrixWorld);const dt=B.distanceTo(Z),Mt=ot.projectionMatrix.elements,It=At.projectionMatrix.elements,zt=Mt[14]/(Mt[10]-1),ue=Mt[14]/(Mt[10]+1),Jt=(Mt[9]+1)/Mt[5],Re=(Mt[9]-1)/Mt[5],G=(Mt[8]-1)/Mt[0],Nt=(It[8]+1)/It[0],yt=zt*G,lt=zt*Nt,mt=dt/(-G+Nt),wt=mt*-G;if(ot.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(wt),Q.translateZ(mt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Mt[10]===-1)Q.projectionMatrix.copy(ot.projectionMatrix),Q.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{const ut=zt+mt,F=ue+mt,C=yt-wt,q=lt+(dt-wt),et=Jt*ue/F*ut,st=Re*ue/F*ut;Q.projectionMatrix.makePerspective(C,q,et,st,ut,F),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function nt(Q,ot){ot===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ot.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ot=Q.near,At=Q.far;v.texture!==null&&(v.depthNear>0&&(ot=v.depthNear),v.depthFar>0&&(At=v.depthFar)),S.near=E.near=y.near=ot,S.far=E.far=y.far=At,(R!==S.near||I!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),R=S.near,I=S.far),y.layers.mask=Q.layers.mask|2,E.layers.mask=Q.layers.mask|4,S.layers.mask=y.layers.mask|E.layers.mask;const dt=Q.parent,Mt=S.cameras;nt(S,dt);for(let It=0;It<Mt.length;It++)nt(Mt[It],dt);Mt.length===2?Y(S,y,E):S.projectionMatrix.copy(y.projectionMatrix),ct(Q,S,dt)};function ct(Q,ot,At){At===null?Q.matrix.copy(ot.matrixWorld):(Q.matrix.copy(At.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ot.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ot.projectionMatrix),Q.projectionMatrixInverse.copy(ot.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Dl*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(Q){l=Q,f!==null&&(f.fixedFoveation=Q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let Ct=null;function Wt(Q,ot){if(h=ot.getViewerPose(c||o),_=ot,h!==null){const At=h.views;u!==null&&(t.setRenderTargetFramebuffer(b,u.framebuffer),t.setRenderTarget(b));let dt=!1;At.length!==S.cameras.length&&(S.cameras.length=0,dt=!0);for(let It=0;It<At.length;It++){const zt=At[It];let ue=null;if(u!==null)ue=u.getViewport(zt);else{const Re=d.getViewSubImage(f,zt);ue=Re.viewport,It===0&&(t.setRenderTargetTextures(b,Re.colorTexture,f.ignoreDepthValues?void 0:Re.depthStencilTexture),t.setRenderTarget(b))}let Jt=M[It];Jt===void 0&&(Jt=new wi,Jt.layers.enable(It),Jt.viewport=new Zt,M[It]=Jt),Jt.matrix.fromArray(zt.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(zt.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(ue.x,ue.y,ue.width,ue.height),It===0&&(S.matrix.copy(Jt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),dt===!0&&S.cameras.push(Jt)}const Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")){const It=d.getDepthInformation(At[0]);It&&It.isValid&&It.texture&&v.init(t,It,s.renderState)}}for(let At=0;At<w.length;At++){const dt=x[At],Mt=w[At];dt!==null&&Mt!==void 0&&Mt.update(dt,ot,c||o)}Ct&&Ct(Q,ot),ot.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ot}),_=null}const Kt=new gh;Kt.setAnimationLoop(Wt),this.setAnimationLoop=function(Q){Ct=Q},this.dispose=function(){}}}const es=new fi,ng=new Ce;function sg(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,fh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,w,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?a(m,p):p.isMeshToonMaterial?(a(m,p),d(m,p)):p.isMeshPhongMaterial?(a(m,p),h(m,p)):p.isMeshStandardMaterial?(a(m,p),f(m,p),p.isMeshPhysicalMaterial&&u(m,p,x)):p.isMeshMatcapMaterial?(a(m,p),_(m,p)):p.isMeshDepthMaterial?a(m,p):p.isMeshDistanceMaterial?(a(m,p),v(m,p)):p.isMeshNormalMaterial?a(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&r(m,p)):p.isPointsMaterial?l(m,p,b,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===mi&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===mi&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const b=t.get(p),w=b.envMap,x=b.envMapRotation;w&&(m.envMap.value=w,es.copy(x),es.x*=-1,es.y*=-1,es.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),m.envMapRotation.value.setFromMatrix4(ng.makeRotationFromEuler(es)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function r(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=w*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===mi&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ag(n,t,e,i){let s={},a={},o=[];const r=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,w){const x=w.program;i.uniformBlockBinding(b,x)}function c(b,w){let x=s[b.id];x===void 0&&(_(b),x=h(b),s[b.id]=x,b.addEventListener("dispose",m));const P=w.program;i.updateUBOMapping(b,P);const A=t.render.frame;a[b.id]!==A&&(f(b),a[b.id]=A)}function h(b){const w=d();b.__bindingPointIndex=w;const x=n.createBuffer(),P=b.__size,A=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,P,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,x),x}function d(){for(let b=0;b<r;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){const w=s[b.id],x=b.uniforms,P=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let A=0,y=x.length;A<y;A++){const E=Array.isArray(x[A])?x[A]:[x[A]];for(let M=0,S=E.length;M<S;M++){const R=E[M];if(u(R,A,M,P)===!0){const I=R.__offset,D=Array.isArray(R.value)?R.value:[R.value];let z=0;for(let O=0;O<D.length;O++){const B=D[O],Z=v(B);typeof B=="number"||typeof B=="boolean"?(R.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,I+z,R.__data)):B.isMatrix3?(R.__data[0]=B.elements[0],R.__data[1]=B.elements[1],R.__data[2]=B.elements[2],R.__data[3]=0,R.__data[4]=B.elements[3],R.__data[5]=B.elements[4],R.__data[6]=B.elements[5],R.__data[7]=0,R.__data[8]=B.elements[6],R.__data[9]=B.elements[7],R.__data[10]=B.elements[8],R.__data[11]=0):(B.toArray(R.__data,z),z+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(b,w,x,P){const A=b.value,y=w+"_"+x;if(P[y]===void 0)return typeof A=="number"||typeof A=="boolean"?P[y]=A:P[y]=A.clone(),!0;{const E=P[y];if(typeof A=="number"||typeof A=="boolean"){if(E!==A)return P[y]=A,!0}else if(E.equals(A)===!1)return E.copy(A),!0}return!1}function _(b){const w=b.uniforms;let x=0;const P=16;for(let y=0,E=w.length;y<E;y++){const M=Array.isArray(w[y])?w[y]:[w[y]];for(let S=0,R=M.length;S<R;S++){const I=M[S],D=Array.isArray(I.value)?I.value:[I.value];for(let z=0,O=D.length;z<O;z++){const B=D[z],Z=v(B),Y=x%P,nt=Y%Z.boundary,ct=Y+nt;x+=nt,ct!==0&&P-ct<Z.storage&&(x+=P-ct),I.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=Z.storage}}}const A=x%P;return A>0&&(x+=P-A),b.__size=x,b.__cache={},this}function v(b){const w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=48,w.storage=48):b.isMatrix4?(w.boundary=64,w.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),w}function m(b){const w=b.target;w.removeEventListener("dispose",m);const x=o.indexOf(w.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete a[w.id]}function p(){for(const b in s)n.deleteBuffer(s[b]);o=[],s={},a={}}return{bind:l,update:c,dispose:p}}class rg{constructor(t={}){const{canvas:e=$d(),context:i=null,depth:s=!0,stencil:a=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;const _=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const b=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ui,this.toneMapping=Bn,this.toneMappingExposure=1;const x=this;let P=!1,A=0,y=0,E=null,M=-1,S=null;const R=new Zt,I=new Zt;let D=null;const z=new gt(0);let O=0,B=e.width,Z=e.height,Y=1,nt=null,ct=null;const Ct=new Zt(0,0,B,Z),Wt=new Zt(0,0,B,Z);let Kt=!1;const Q=new Yl;let ot=!1,At=!1;const dt=new Ce,Mt=new Ce,It=new U,zt=new Zt,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Jt=!1;function Re(){return E===null?Y:1}let G=i;function Nt(L,H){return e.getContext(L,H)}try{const L={alpha:!0,depth:s,stencil:a,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ul}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),G===null){const H="webgl2";if(G=Nt(H,L),G===null)throw Nt(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let yt,lt,mt,wt,ut,F,C,q,et,st,it,kt,_t,Lt,fe,ht,Dt,jt,te,Ft,me,re,Le,V;function St(){yt=new dm(G),yt.init(),re=new Z1(G,yt),lt=new am(G,yt,t,re),mt=new q1(G,yt),lt.reverseDepthBuffer&&f&&mt.buffers.depth.setReversed(!0),wt=new pm(G),ut=new D1,F=new j1(G,yt,mt,ut,lt,re,wt),C=new om(x),q=new hm(x),et=new yu(G),Le=new nm(G,et),st=new um(G,et,wt,Le),it=new gm(G,st,et,wt),te=new mm(G,lt,F),ht=new rm(ut),kt=new L1(x,C,q,yt,lt,Le,ht),_t=new sg(x,ut),Lt=new F1,fe=new B1(yt),jt=new im(x,C,q,mt,it,u,l),Dt=new Y1(x,it,lt),V=new ag(G,wt,lt,mt),Ft=new sm(G,yt,wt),me=new fm(G,yt,wt),wt.programs=kt.programs,x.capabilities=lt,x.extensions=yt,x.properties=ut,x.renderLists=Lt,x.shadowMap=Dt,x.state=mt,x.info=wt}St();const tt=new ig(x,G);this.xr=tt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const L=yt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=yt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(L){L!==void 0&&(Y=L,this.setSize(B,Z,!1))},this.getSize=function(L){return L.set(B,Z)},this.setSize=function(L,H,j=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=L,Z=H,e.width=Math.floor(L*Y),e.height=Math.floor(H*Y),j===!0&&(e.style.width=L+"px",e.style.height=H+"px"),this.setViewport(0,0,L,H)},this.getDrawingBufferSize=function(L){return L.set(B*Y,Z*Y).floor()},this.setDrawingBufferSize=function(L,H,j){B=L,Z=H,Y=j,e.width=Math.floor(L*j),e.height=Math.floor(H*j),this.setViewport(0,0,L,H)},this.getCurrentViewport=function(L){return L.copy(R)},this.getViewport=function(L){return L.copy(Ct)},this.setViewport=function(L,H,j,K){L.isVector4?Ct.set(L.x,L.y,L.z,L.w):Ct.set(L,H,j,K),mt.viewport(R.copy(Ct).multiplyScalar(Y).round())},this.getScissor=function(L){return L.copy(Wt)},this.setScissor=function(L,H,j,K){L.isVector4?Wt.set(L.x,L.y,L.z,L.w):Wt.set(L,H,j,K),mt.scissor(I.copy(Wt).multiplyScalar(Y).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(L){mt.setScissorTest(Kt=L)},this.setOpaqueSort=function(L){nt=L},this.setTransparentSort=function(L){ct=L},this.getClearColor=function(L){return L.copy(jt.getClearColor())},this.setClearColor=function(){jt.setClearColor.apply(jt,arguments)},this.getClearAlpha=function(){return jt.getClearAlpha()},this.setClearAlpha=function(){jt.setClearAlpha.apply(jt,arguments)},this.clear=function(L=!0,H=!0,j=!0){let K=0;if(L){let W=!1;if(E!==null){const ft=E.texture.format;W=ft===Gl||ft===Vl||ft===Bl}if(W){const ft=E.texture.type,Pt=ft===An||ft===ds||ft===Ea||ft===Js||ft===Nl||ft===Ol,Vt=jt.getClearColor(),Gt=jt.getClearAlpha(),ee=Vt.r,se=Vt.g,Ht=Vt.b;Pt?(_[0]=ee,_[1]=se,_[2]=Ht,_[3]=Gt,G.clearBufferuiv(G.COLOR,0,_)):(v[0]=ee,v[1]=se,v[2]=Ht,v[3]=Gt,G.clearBufferiv(G.COLOR,0,v))}else K|=G.COLOR_BUFFER_BIT}H&&(K|=G.DEPTH_BUFFER_BIT),j&&(K|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Lt.dispose(),fe.dispose(),ut.dispose(),C.dispose(),q.dispose(),it.dispose(),Le.dispose(),V.dispose(),kt.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",ac),tt.removeEventListener("sessionend",rc),qn.stop()};function rt(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Rt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const L=wt.autoReset,H=Dt.enabled,j=Dt.autoUpdate,K=Dt.needsUpdate,W=Dt.type;St(),wt.autoReset=L,Dt.enabled=H,Dt.autoUpdate=j,Dt.needsUpdate=K,Dt.type=W}function Tt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ne(L){const H=L.target;H.removeEventListener("dispose",ne),Ue(H)}function Ue(L){ni(L),ut.remove(L)}function ni(L){const H=ut.get(L).programs;H!==void 0&&(H.forEach(function(j){kt.releaseProgram(j)}),L.isShaderMaterial&&kt.releaseShaderCache(L))}this.renderBufferDirect=function(L,H,j,K,W,ft){H===null&&(H=ue);const Pt=W.isMesh&&W.matrixWorld.determinant()<0,Vt=qh(L,H,j,K,W);mt.setMaterial(K,Pt);let Gt=j.index,ee=1;if(K.wireframe===!0){if(Gt=st.getWireframeAttribute(j),Gt===void 0)return;ee=2}const se=j.drawRange,Ht=j.attributes.position;let _e=se.start*ee,De=(se.start+se.count)*ee;ft!==null&&(_e=Math.max(_e,ft.start*ee),De=Math.min(De,(ft.start+ft.count)*ee)),Gt!==null?(_e=Math.max(_e,0),De=Math.min(De,Gt.count)):Ht!=null&&(_e=Math.max(_e,0),De=Math.min(De,Ht.count));const Fe=De-_e;if(Fe<0||Fe===1/0)return;Le.setup(W,K,Vt,j,Gt);let gi,ye=Ft;if(Gt!==null&&(gi=et.get(Gt),ye=me,ye.setIndex(gi)),W.isMesh)K.wireframe===!0?(mt.setLineWidth(K.wireframeLinewidth*Re()),ye.setMode(G.LINES)):ye.setMode(G.TRIANGLES);else if(W.isLine){let Yt=K.linewidth;Yt===void 0&&(Yt=1),mt.setLineWidth(Yt*Re()),W.isLineSegments?ye.setMode(G.LINES):W.isLineLoop?ye.setMode(G.LINE_LOOP):ye.setMode(G.LINE_STRIP)}else W.isPoints?ye.setMode(G.POINTS):W.isSprite&&ye.setMode(G.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)ye.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(yt.get("WEBGL_multi_draw"))ye.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Yt=W._multiDrawStarts,cn=W._multiDrawCounts,be=W._multiDrawCount,Bi=Gt?et.get(Gt).bytesPerElement:1,ps=ut.get(K).currentProgram.getUniforms();for(let xi=0;xi<be;xi++)ps.setValue(G,"_gl_DrawID",xi),ye.render(Yt[xi]/Bi,cn[xi])}else if(W.isInstancedMesh)ye.renderInstances(_e,Fe,W.count);else if(j.isInstancedBufferGeometry){const Yt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,cn=Math.min(j.instanceCount,Yt);ye.renderInstances(_e,Fe,cn)}else ye.render(_e,Fe)};function Se(L,H,j){L.transparent===!0&&L.side===Me&&L.forceSinglePass===!1?(L.side=mi,L.needsUpdate=!0,Ua(L,H,j),L.side=Hn,L.needsUpdate=!0,Ua(L,H,j),L.side=Me):Ua(L,H,j)}this.compile=function(L,H,j=null){j===null&&(j=L),p=fe.get(j),p.init(H),w.push(p),j.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),L!==j&&L.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();const K=new Set;return L.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const ft=W.material;if(ft)if(Array.isArray(ft))for(let Pt=0;Pt<ft.length;Pt++){const Vt=ft[Pt];Se(Vt,j,W),K.add(Vt)}else Se(ft,j,W),K.add(ft)}),w.pop(),p=null,K},this.compileAsync=function(L,H,j=null){const K=this.compile(L,H,j);return new Promise(W=>{function ft(){if(K.forEach(function(Pt){ut.get(Pt).currentProgram.isReady()&&K.delete(Pt)}),K.size===0){W(L);return}setTimeout(ft,10)}yt.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Oi=null;function ln(L){Oi&&Oi(L)}function ac(){qn.stop()}function rc(){qn.start()}const qn=new gh;qn.setAnimationLoop(ln),typeof self<"u"&&qn.setContext(self),this.setAnimationLoop=function(L){Oi=L,tt.setAnimationLoop(L),L===null?qn.stop():qn.start()},tt.addEventListener("sessionstart",ac),tt.addEventListener("sessionend",rc),this.render=function(L,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(H),H=tt.getCamera()),L.isScene===!0&&L.onBeforeRender(x,L,H,E),p=fe.get(L,w.length),p.init(H),w.push(p),Mt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Q.setFromProjectionMatrix(Mt),At=this.localClippingEnabled,ot=ht.init(this.clippingPlanes,At),m=Lt.get(L,b.length),m.init(),b.push(m),tt.enabled===!0&&tt.isPresenting===!0){const ft=x.xr.getDepthSensingMesh();ft!==null&&Kr(ft,H,-1/0,x.sortObjects)}Kr(L,H,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(nt,ct),Jt=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,Jt&&jt.addToRenderList(m,L),this.info.render.frame++,ot===!0&&ht.beginShadows();const j=p.state.shadowsArray;Dt.render(j,L,H),ot===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=m.opaque,W=m.transmissive;if(p.setupLights(),H.isArrayCamera){const ft=H.cameras;if(W.length>0)for(let Pt=0,Vt=ft.length;Pt<Vt;Pt++){const Gt=ft[Pt];lc(K,W,L,Gt)}Jt&&jt.render(L);for(let Pt=0,Vt=ft.length;Pt<Vt;Pt++){const Gt=ft[Pt];oc(m,L,Gt,Gt.viewport)}}else W.length>0&&lc(K,W,L,H),Jt&&jt.render(L),oc(m,L,H);E!==null&&(F.updateMultisampleRenderTarget(E),F.updateRenderTargetMipmap(E)),L.isScene===!0&&L.onAfterRender(x,L,H),Le.resetDefaultState(),M=-1,S=null,w.pop(),w.length>0?(p=w[w.length-1],ot===!0&&ht.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Kr(L,H,j,K){if(L.visible===!1)return;if(L.layers.test(H.layers)){if(L.isGroup)j=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(H);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||Q.intersectsSprite(L)){K&&zt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Mt);const Pt=it.update(L),Vt=L.material;Vt.visible&&m.push(L,Pt,Vt,j,zt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||Q.intersectsObject(L))){const Pt=it.update(L),Vt=L.material;if(K&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),zt.copy(L.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),zt.copy(Pt.boundingSphere.center)),zt.applyMatrix4(L.matrixWorld).applyMatrix4(Mt)),Array.isArray(Vt)){const Gt=Pt.groups;for(let ee=0,se=Gt.length;ee<se;ee++){const Ht=Gt[ee],_e=Vt[Ht.materialIndex];_e&&_e.visible&&m.push(L,Pt,_e,j,zt.z,Ht)}}else Vt.visible&&m.push(L,Pt,Vt,j,zt.z,null)}}const ft=L.children;for(let Pt=0,Vt=ft.length;Pt<Vt;Pt++)Kr(ft[Pt],H,j,K)}function oc(L,H,j,K){const W=L.opaque,ft=L.transmissive,Pt=L.transparent;p.setupLightsView(j),ot===!0&&ht.setGlobalState(x.clippingPlanes,j),K&&mt.viewport(R.copy(K)),W.length>0&&Ia(W,H,j),ft.length>0&&Ia(ft,H,j),Pt.length>0&&Ia(Pt,H,j),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function lc(L,H,j,K){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new Zi(1,1,{generateMipmaps:!0,type:yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float")?wn:An,minFilter:yn,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ge.workingColorSpace}));const ft=p.state.transmissionRenderTarget[K.id],Pt=K.viewport||R;ft.setSize(Pt.z,Pt.w);const Vt=x.getRenderTarget();x.setRenderTarget(ft),x.getClearColor(z),O=x.getClearAlpha(),O<1&&x.setClearColor(16777215,.5),x.clear(),Jt&&jt.render(j);const Gt=x.toneMapping;x.toneMapping=Bn;const ee=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),ot===!0&&ht.setGlobalState(x.clippingPlanes,K),Ia(L,j,K),F.updateMultisampleRenderTarget(ft),F.updateRenderTargetMipmap(ft),yt.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let Ht=0,_e=H.length;Ht<_e;Ht++){const De=H[Ht],Fe=De.object,gi=De.geometry,ye=De.material,Yt=De.group;if(ye.side===Me&&Fe.layers.test(K.layers)){const cn=ye.side;ye.side=mi,ye.needsUpdate=!0,cc(Fe,j,K,gi,ye,Yt),ye.side=cn,ye.needsUpdate=!0,se=!0}}se===!0&&(F.updateMultisampleRenderTarget(ft),F.updateRenderTargetMipmap(ft))}x.setRenderTarget(Vt),x.setClearColor(z,O),ee!==void 0&&(K.viewport=ee),x.toneMapping=Gt}function Ia(L,H,j){const K=H.isScene===!0?H.overrideMaterial:null;for(let W=0,ft=L.length;W<ft;W++){const Pt=L[W],Vt=Pt.object,Gt=Pt.geometry,ee=K===null?Pt.material:K,se=Pt.group;Vt.layers.test(j.layers)&&cc(Vt,H,j,Gt,ee,se)}}function cc(L,H,j,K,W,ft){L.onBeforeRender(x,H,j,K,W,ft),L.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),W.onBeforeRender(x,H,j,K,L,ft),W.transparent===!0&&W.side===Me&&W.forceSinglePass===!1?(W.side=mi,W.needsUpdate=!0,x.renderBufferDirect(j,H,K,W,L,ft),W.side=Hn,W.needsUpdate=!0,x.renderBufferDirect(j,H,K,W,L,ft),W.side=Me):x.renderBufferDirect(j,H,K,W,L,ft),L.onAfterRender(x,H,j,K,W,ft)}function Ua(L,H,j){H.isScene!==!0&&(H=ue);const K=ut.get(L),W=p.state.lights,ft=p.state.shadowsArray,Pt=W.state.version,Vt=kt.getParameters(L,W.state,ft,H,j),Gt=kt.getProgramCacheKey(Vt);let ee=K.programs;K.environment=L.isMeshStandardMaterial?H.environment:null,K.fog=H.fog,K.envMap=(L.isMeshStandardMaterial?q:C).get(L.envMap||K.environment),K.envMapRotation=K.environment!==null&&L.envMap===null?H.environmentRotation:L.envMapRotation,ee===void 0&&(L.addEventListener("dispose",ne),ee=new Map,K.programs=ee);let se=ee.get(Gt);if(se!==void 0){if(K.currentProgram===se&&K.lightsStateVersion===Pt)return dc(L,Vt),se}else Vt.uniforms=kt.getUniforms(L),L.onBeforeCompile(Vt,x),se=kt.acquireProgram(Vt,Gt),ee.set(Gt,se),K.uniforms=Vt.uniforms;const Ht=K.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ht.clippingPlanes=ht.uniform),dc(L,Vt),K.needsLights=jh(L),K.lightsStateVersion=Pt,K.needsLights&&(Ht.ambientLightColor.value=W.state.ambient,Ht.lightProbe.value=W.state.probe,Ht.directionalLights.value=W.state.directional,Ht.directionalLightShadows.value=W.state.directionalShadow,Ht.spotLights.value=W.state.spot,Ht.spotLightShadows.value=W.state.spotShadow,Ht.rectAreaLights.value=W.state.rectArea,Ht.ltc_1.value=W.state.rectAreaLTC1,Ht.ltc_2.value=W.state.rectAreaLTC2,Ht.pointLights.value=W.state.point,Ht.pointLightShadows.value=W.state.pointShadow,Ht.hemisphereLights.value=W.state.hemi,Ht.directionalShadowMap.value=W.state.directionalShadowMap,Ht.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ht.spotShadowMap.value=W.state.spotShadowMap,Ht.spotLightMatrix.value=W.state.spotLightMatrix,Ht.spotLightMap.value=W.state.spotLightMap,Ht.pointShadowMap.value=W.state.pointShadowMap,Ht.pointShadowMatrix.value=W.state.pointShadowMatrix),K.currentProgram=se,K.uniformsList=null,se}function hc(L){if(L.uniformsList===null){const H=L.currentProgram.getUniforms();L.uniformsList=Pr.seqWithValue(H.seq,L.uniforms)}return L.uniformsList}function dc(L,H){const j=ut.get(L);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function qh(L,H,j,K,W){H.isScene!==!0&&(H=ue),F.resetTextureUnits();const ft=H.fog,Pt=K.isMeshStandardMaterial?H.environment:null,Vt=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:na,Gt=(K.isMeshStandardMaterial?q:C).get(K.envMap||Pt),ee=K.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,se=!!j.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ht=!!j.morphAttributes.position,_e=!!j.morphAttributes.normal,De=!!j.morphAttributes.color;let Fe=Bn;K.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Fe=x.toneMapping);const gi=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ye=gi!==void 0?gi.length:0,Yt=ut.get(K),cn=p.state.lights;if(ot===!0&&(At===!0||L!==S)){const Di=L===S&&K.id===M;ht.setState(K,L,Di)}let be=!1;K.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==cn.state.version||Yt.outputColorSpace!==Vt||W.isBatchedMesh&&Yt.batching===!1||!W.isBatchedMesh&&Yt.batching===!0||W.isBatchedMesh&&Yt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Yt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Yt.instancing===!1||!W.isInstancedMesh&&Yt.instancing===!0||W.isSkinnedMesh&&Yt.skinning===!1||!W.isSkinnedMesh&&Yt.skinning===!0||W.isInstancedMesh&&Yt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Yt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Yt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Yt.instancingMorph===!1&&W.morphTexture!==null||Yt.envMap!==Gt||K.fog===!0&&Yt.fog!==ft||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==ht.numPlanes||Yt.numIntersection!==ht.numIntersection)||Yt.vertexAlphas!==ee||Yt.vertexTangents!==se||Yt.morphTargets!==Ht||Yt.morphNormals!==_e||Yt.morphColors!==De||Yt.toneMapping!==Fe||Yt.morphTargetsCount!==ye)&&(be=!0):(be=!0,Yt.__version=K.version);let Bi=Yt.currentProgram;be===!0&&(Bi=Ua(K,H,W));let ps=!1,xi=!1,aa=!1;const Ie=Bi.getUniforms(),Ji=Yt.uniforms;if(mt.useProgram(Bi.program)&&(ps=!0,xi=!0,aa=!0),K.id!==M&&(M=K.id,xi=!0),ps||S!==L){mt.buffers.depth.getReversed()?(dt.copy(L.projectionMatrix),Zd(dt),Kd(dt),Ie.setValue(G,"projectionMatrix",dt)):Ie.setValue(G,"projectionMatrix",L.projectionMatrix),Ie.setValue(G,"viewMatrix",L.matrixWorldInverse);const Tn=Ie.map.cameraPosition;Tn!==void 0&&Tn.setValue(G,It.setFromMatrixPosition(L.matrixWorld)),lt.logarithmicDepthBuffer&&Ie.setValue(G,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Ie.setValue(G,"isOrthographic",L.isOrthographicCamera===!0),S!==L&&(S=L,xi=!0,aa=!0)}if(W.isSkinnedMesh){Ie.setOptional(G,W,"bindMatrix"),Ie.setOptional(G,W,"bindMatrixInverse");const Di=W.skeleton;Di&&(Di.boneTexture===null&&Di.computeBoneTexture(),Ie.setValue(G,"boneTexture",Di.boneTexture,F))}W.isBatchedMesh&&(Ie.setOptional(G,W,"batchingTexture"),Ie.setValue(G,"batchingTexture",W._matricesTexture,F),Ie.setOptional(G,W,"batchingIdTexture"),Ie.setValue(G,"batchingIdTexture",W._indirectTexture,F),Ie.setOptional(G,W,"batchingColorTexture"),W._colorsTexture!==null&&Ie.setValue(G,"batchingColorTexture",W._colorsTexture,F));const ra=j.morphAttributes;if((ra.position!==void 0||ra.normal!==void 0||ra.color!==void 0)&&te.update(W,j,Bi),(xi||Yt.receiveShadow!==W.receiveShadow)&&(Yt.receiveShadow=W.receiveShadow,Ie.setValue(G,"receiveShadow",W.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Ji.envMap.value=Gt,Ji.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&H.environment!==null&&(Ji.envMapIntensity.value=H.environmentIntensity),xi&&(Ie.setValue(G,"toneMappingExposure",x.toneMappingExposure),Yt.needsLights&&$h(Ji,aa),ft&&K.fog===!0&&_t.refreshFogUniforms(Ji,ft),_t.refreshMaterialUniforms(Ji,K,Y,Z,p.state.transmissionRenderTarget[L.id]),Pr.upload(G,hc(Yt),Ji,F)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Pr.upload(G,hc(Yt),Ji,F),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Ie.setValue(G,"center",W.center),Ie.setValue(G,"modelViewMatrix",W.modelViewMatrix),Ie.setValue(G,"normalMatrix",W.normalMatrix),Ie.setValue(G,"modelMatrix",W.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const Di=K.uniformsGroups;for(let Tn=0,Pn=Di.length;Tn<Pn;Tn++){const uc=Di[Tn];V.update(uc,Bi),V.bind(uc,Bi)}}return Bi}function $h(L,H){L.ambientLightColor.needsUpdate=H,L.lightProbe.needsUpdate=H,L.directionalLights.needsUpdate=H,L.directionalLightShadows.needsUpdate=H,L.pointLights.needsUpdate=H,L.pointLightShadows.needsUpdate=H,L.spotLights.needsUpdate=H,L.spotLightShadows.needsUpdate=H,L.rectAreaLights.needsUpdate=H,L.hemisphereLights.needsUpdate=H}function jh(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(L,H,j){ut.get(L.texture).__webglTexture=H,ut.get(L.depthTexture).__webglTexture=j;const K=ut.get(L);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=j===void 0,K.__autoAllocateDepthBuffer||yt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,H){const j=ut.get(L);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(L,H=0,j=0){E=L,A=H,y=j;let K=!0,W=null,ft=!1,Pt=!1;if(L){const Gt=ut.get(L);if(Gt.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(G.FRAMEBUFFER,null),K=!1;else if(Gt.__webglFramebuffer===void 0)F.setupRenderTarget(L);else if(Gt.__hasExternalTextures)F.rebindTextures(L,ut.get(L.texture).__webglTexture,ut.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const Ht=L.depthTexture;if(Gt.__boundDepthTexture!==Ht){if(Ht!==null&&ut.has(Ht)&&(L.width!==Ht.image.width||L.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(L)}}const ee=L.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(Pt=!0);const se=ut.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(se[H])?W=se[H][j]:W=se[H],ft=!0):L.samples>0&&F.useMultisampledRTT(L)===!1?W=ut.get(L).__webglMultisampledFramebuffer:Array.isArray(se)?W=se[j]:W=se,R.copy(L.viewport),I.copy(L.scissor),D=L.scissorTest}else R.copy(Ct).multiplyScalar(Y).floor(),I.copy(Wt).multiplyScalar(Y).floor(),D=Kt;if(mt.bindFramebuffer(G.FRAMEBUFFER,W)&&K&&mt.drawBuffers(L,W),mt.viewport(R),mt.scissor(I),mt.setScissorTest(D),ft){const Gt=ut.get(L.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+H,Gt.__webglTexture,j)}else if(Pt){const Gt=ut.get(L.texture),ee=H||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Gt.__webglTexture,j||0,ee)}M=-1},this.readRenderTargetPixels=function(L,H,j,K,W,ft,Pt){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=ut.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Pt!==void 0&&(Vt=Vt[Pt]),Vt){mt.bindFramebuffer(G.FRAMEBUFFER,Vt);try{const Gt=L.texture,ee=Gt.format,se=Gt.type;if(!lt.textureFormatReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!lt.textureTypeReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=L.width-K&&j>=0&&j<=L.height-W&&G.readPixels(H,j,K,W,re.convert(ee),re.convert(se),ft)}finally{const Gt=E!==null?ut.get(E).__webglFramebuffer:null;mt.bindFramebuffer(G.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(L,H,j,K,W,ft,Pt){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=ut.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Pt!==void 0&&(Vt=Vt[Pt]),Vt){const Gt=L.texture,ee=Gt.format,se=Gt.type;if(!lt.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!lt.textureTypeReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=L.width-K&&j>=0&&j<=L.height-W){mt.bindFramebuffer(G.FRAMEBUFFER,Vt);const Ht=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Ht),G.bufferData(G.PIXEL_PACK_BUFFER,ft.byteLength,G.STREAM_READ),G.readPixels(H,j,K,W,re.convert(ee),re.convert(se),0);const _e=E!==null?ut.get(E).__webglFramebuffer:null;mt.bindFramebuffer(G.FRAMEBUFFER,_e);const De=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await jd(G,De,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Ht),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,ft),G.deleteBuffer(Ht),G.deleteSync(De),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,H=null,j=0){L.isTexture!==!0&&(_a("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,L=arguments[1]);const K=Math.pow(2,-j),W=Math.floor(L.image.width*K),ft=Math.floor(L.image.height*K),Pt=H!==null?H.x:0,Vt=H!==null?H.y:0;F.setTexture2D(L,0),G.copyTexSubImage2D(G.TEXTURE_2D,j,0,0,Pt,Vt,W,ft),mt.unbindTexture()},this.copyTextureToTexture=function(L,H,j=null,K=null,W=0){L.isTexture!==!0&&(_a("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,L=arguments[1],H=arguments[2],W=arguments[3]||0,j=null);let ft,Pt,Vt,Gt,ee,se,Ht,_e,De;const Fe=L.isCompressedTexture?L.mipmaps[W]:L.image;j!==null?(ft=j.max.x-j.min.x,Pt=j.max.y-j.min.y,Vt=j.isBox3?j.max.z-j.min.z:1,Gt=j.min.x,ee=j.min.y,se=j.isBox3?j.min.z:0):(ft=Fe.width,Pt=Fe.height,Vt=Fe.depth||1,Gt=0,ee=0,se=0),K!==null?(Ht=K.x,_e=K.y,De=K.z):(Ht=0,_e=0,De=0);const gi=re.convert(H.format),ye=re.convert(H.type);let Yt;H.isData3DTexture?(F.setTexture3D(H,0),Yt=G.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(F.setTexture2DArray(H,0),Yt=G.TEXTURE_2D_ARRAY):(F.setTexture2D(H,0),Yt=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,H.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,H.unpackAlignment);const cn=G.getParameter(G.UNPACK_ROW_LENGTH),be=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Bi=G.getParameter(G.UNPACK_SKIP_PIXELS),ps=G.getParameter(G.UNPACK_SKIP_ROWS),xi=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Fe.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Fe.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Gt),G.pixelStorei(G.UNPACK_SKIP_ROWS,ee),G.pixelStorei(G.UNPACK_SKIP_IMAGES,se);const aa=L.isDataArrayTexture||L.isData3DTexture,Ie=H.isDataArrayTexture||H.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){const Ji=ut.get(L),ra=ut.get(H),Di=ut.get(Ji.__renderTarget),Tn=ut.get(ra.__renderTarget);mt.bindFramebuffer(G.READ_FRAMEBUFFER,Di.__webglFramebuffer),mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Tn.__webglFramebuffer);for(let Pn=0;Pn<Vt;Pn++)aa&&G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ut.get(L).__webglTexture,W,se+Pn),L.isDepthTexture?(Ie&&G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ut.get(H).__webglTexture,W,De+Pn),G.blitFramebuffer(Gt,ee,ft,Pt,Ht,_e,ft,Pt,G.DEPTH_BUFFER_BIT,G.NEAREST)):Ie?G.copyTexSubImage3D(Yt,W,Ht,_e,De+Pn,Gt,ee,ft,Pt):G.copyTexSubImage2D(Yt,W,Ht,_e,De+Pn,Gt,ee,ft,Pt);mt.bindFramebuffer(G.READ_FRAMEBUFFER,null),mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Ie?L.isDataTexture||L.isData3DTexture?G.texSubImage3D(Yt,W,Ht,_e,De,ft,Pt,Vt,gi,ye,Fe.data):H.isCompressedArrayTexture?G.compressedTexSubImage3D(Yt,W,Ht,_e,De,ft,Pt,Vt,gi,Fe.data):G.texSubImage3D(Yt,W,Ht,_e,De,ft,Pt,Vt,gi,ye,Fe):L.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,W,Ht,_e,ft,Pt,gi,ye,Fe.data):L.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,W,Ht,_e,Fe.width,Fe.height,gi,Fe.data):G.texSubImage2D(G.TEXTURE_2D,W,Ht,_e,ft,Pt,gi,ye,Fe);G.pixelStorei(G.UNPACK_ROW_LENGTH,cn),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,be),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Bi),G.pixelStorei(G.UNPACK_SKIP_ROWS,ps),G.pixelStorei(G.UNPACK_SKIP_IMAGES,xi),W===0&&H.generateMipmaps&&G.generateMipmap(Yt),mt.unbindTexture()},this.copyTextureToTexture3D=function(L,H,j=null,K=null,W=0){return L.isTexture!==!0&&(_a("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,K=arguments[1]||null,L=arguments[2],H=arguments[3],W=arguments[4]||0),_a('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,H,j,K,W)},this.initRenderTarget=function(L){ut.get(L).__webglFramebuffer===void 0&&F.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?F.setTextureCube(L,0):L.isData3DTexture?F.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?F.setTexture2DArray(L,0):F.setTexture2D(L,0),mt.unbindTexture()},this.resetState=function(){A=0,y=0,E=null,mt.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}}class $l{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new gt(t),this.density=e}clone(){return new $l(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class og extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class lg{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ll,this.updateRanges=[],this.version=0,this.uuid=Vn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,a=this.stride;s<a;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ci=new U;class Ur{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ci.fromBufferAttribute(this,e),ci.applyMatrix4(t),this.setXYZ(e,ci.x,ci.y,ci.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ci.fromBufferAttribute(this,e),ci.applyNormalMatrix(t),this.setXYZ(e,ci.x,ci.y,ci.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ci.fromBufferAttribute(this,e),ci.transformDirection(t),this.setXYZ(e,ci.x,ci.y,ci.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=nn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Te(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=nn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=nn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=nn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=nn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array),s=Te(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array),s=Te(s,this.array),a=Te(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return new Ye(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ur(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class _n extends Yn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Cs;const da=new U,Rs=new U,Ls=new U,Ds=new at,ua=new at,Mh=new Ce,or=new U,fa=new U,lr=new U,h0=new at,Co=new at,d0=new at;class Nn extends Xe{constructor(t=new _n){if(super(),this.isSprite=!0,this.type="Sprite",Cs===void 0){Cs=new we;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new lg(e,5);Cs.setIndex([0,1,2,0,2,3]),Cs.setAttribute("position",new Ur(i,3,0,!1)),Cs.setAttribute("uv",new Ur(i,2,3,!1))}this.geometry=Cs,this.material=t,this.center=new at(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rs.setFromMatrixScale(this.matrixWorld),Mh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ls.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rs.multiplyScalar(-Ls.z);const i=this.material.rotation;let s,a;i!==0&&(a=Math.cos(i),s=Math.sin(i));const o=this.center;cr(or.set(-.5,-.5,0),Ls,o,Rs,s,a),cr(fa.set(.5,-.5,0),Ls,o,Rs,s,a),cr(lr.set(.5,.5,0),Ls,o,Rs,s,a),h0.set(0,0),Co.set(1,0),d0.set(1,1);let r=t.ray.intersectTriangle(or,fa,lr,!1,da);if(r===null&&(cr(fa.set(-.5,.5,0),Ls,o,Rs,s,a),Co.set(0,1),r=t.ray.intersectTriangle(or,lr,fa,!1,da),r===null))return;const l=t.ray.origin.distanceTo(da);l<t.near||l>t.far||e.push({distance:l,point:da.clone(),uv:Ui.getInterpolation(da,or,fa,lr,h0,Co,d0,new at),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function cr(n,t,e,i,s,a){Ds.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(ua.x=a*Ds.x-s*Ds.y,ua.y=s*Ds.x+a*Ds.y):ua.copy(Ds),n.copy(t),n.x+=ua.x,n.y+=ua.y,n.applyMatrix4(Mh)}class Sh extends ii{constructor(t=null,e=1,i=1,s,a,o,r,l,c=Pi,h=Pi,d,f){super(null,o,r,l,c,h,s,a,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ss extends Ye{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}class wh extends Yn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const zr=new U,Nr=new U,u0=new Ce,pa=new Wl,hr=new Xr,Ro=new U,f0=new U;class cg extends Xe{constructor(t=new we,e=new wh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,a=e.count;s<a;s++)zr.fromBufferAttribute(e,s-1),Nr.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=zr.distanceTo(Nr);t.setAttribute("lineDistance",new ie(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,a=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),hr.copy(i.boundingSphere),hr.applyMatrix4(s),hr.radius+=a,t.ray.intersectsSphere(hr)===!1)return;u0.copy(s).invert(),pa.copy(t.ray).applyMatrix4(u0);const r=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){const u=Math.max(0,o.start),_=Math.min(h.count,o.start+o.count);for(let v=u,m=_-1;v<m;v+=c){const p=h.getX(v),b=h.getX(v+1),w=dr(this,t,pa,l,p,b);w&&e.push(w)}if(this.isLineLoop){const v=h.getX(_-1),m=h.getX(u),p=dr(this,t,pa,l,v,m);p&&e.push(p)}}else{const u=Math.max(0,o.start),_=Math.min(f.count,o.start+o.count);for(let v=u,m=_-1;v<m;v+=c){const p=dr(this,t,pa,l,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=dr(this,t,pa,l,_-1,u);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}}function dr(n,t,e,i,s,a){const o=n.geometry.attributes.position;if(zr.fromBufferAttribute(o,s),Nr.fromBufferAttribute(o,a),e.distanceSqToSegment(zr,Nr,Ro,f0)>i)return;Ro.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Ro);if(!(l<t.near||l>t.far))return{distance:l,point:f0.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const p0=new U,m0=new U;class hg extends cg{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,a=e.count;s<a;s+=2)p0.fromBufferAttribute(e,s),m0.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+p0.distanceTo(m0);t.setAttribute("lineDistance",new ie(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Li extends ii{constructor(t,e,i,s,a,o,r,l,c){super(t,e,i,s,a,o,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class on{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),a=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),a+=i.distanceTo(s),e.push(a),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const a=i.length;let o;e?o=e:o=t*i[a-1];let r=0,l=a-1,c;for(;r<=l;)if(s=Math.floor(r+(l-r)/2),c=i[s]-o,c<0)r=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(a-1);const h=i[s],f=i[s+1]-h,u=(o-h)/f;return(s+u)/(a-1)}getTangent(t,e){let s=t-1e-4,a=t+1e-4;s<0&&(s=0),a>1&&(a=1);const o=this.getPoint(s),r=this.getPoint(a),l=e||(o.isVector2?new at:new U);return l.copy(r).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new U,s=[],a=[],o=[],r=new U,l=new Ce;for(let u=0;u<=t;u++){const _=u/t;s[u]=this.getTangentAt(_,new U)}a[0]=new U,o[0]=new U;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),r.crossVectors(s[0],i).normalize(),a[0].crossVectors(s[0],r),o[0].crossVectors(s[0],a[0]);for(let u=1;u<=t;u++){if(a[u]=a[u-1].clone(),o[u]=o[u-1].clone(),r.crossVectors(s[u-1],s[u]),r.length()>Number.EPSILON){r.normalize();const _=Math.acos(Je(s[u-1].dot(s[u]),-1,1));a[u].applyMatrix4(l.makeRotationAxis(r,_))}o[u].crossVectors(s[u],a[u])}if(e===!0){let u=Math.acos(Je(a[0].dot(a[t]),-1,1));u/=t,s[0].dot(r.crossVectors(a[0],a[t]))>0&&(u=-u);for(let _=1;_<=t;_++)a[_].applyMatrix4(l.makeRotationAxis(s[_],u*_)),o[_].crossVectors(s[_],a[_])}return{tangents:s,normals:a,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class jl extends on{constructor(t=0,e=0,i=1,s=1,a=0,o=Math.PI*2,r=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=o,this.aClockwise=r,this.aRotation=l}getPoint(t,e=new at){const i=e,s=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const o=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(o?a=0:a=s),this.aClockwise===!0&&!o&&(a===s?a=-s:a=a-s);const r=this.aStartAngle+t*a;let l=this.aX+this.xRadius*Math.cos(r),c=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class dg extends jl{constructor(t,e,i,s,a,o){super(t,e,i,i,s,a,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Zl(){let n=0,t=0,e=0,i=0;function s(a,o,r,l){n=a,t=r,e=-3*a+3*o-2*r-l,i=2*a-2*o+r+l}return{initCatmullRom:function(a,o,r,l,c){s(o,r,c*(r-a),c*(l-o))},initNonuniformCatmullRom:function(a,o,r,l,c,h,d){let f=(o-a)/c-(r-a)/(c+h)+(r-o)/h,u=(r-o)/h-(l-o)/(h+d)+(l-r)/d;f*=h,u*=h,s(o,r,f,u)},calc:function(a){const o=a*a,r=o*a;return n+t*a+e*o+i*r}}}const ur=new U,Lo=new Zl,Do=new Zl,ko=new Zl;class Or extends on{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new U){const i=e,s=this.points,a=s.length,o=(a-(this.closed?0:1))*t;let r=Math.floor(o),l=o-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/a)+1)*a:l===0&&r===a-1&&(r=a-2,l=1);let c,h;this.closed||r>0?c=s[(r-1)%a]:(ur.subVectors(s[0],s[1]).add(s[0]),c=ur);const d=s[r%a],f=s[(r+1)%a];if(this.closed||r+2<a?h=s[(r+2)%a]:(ur.subVectors(s[a-1],s[a-2]).add(s[a-1]),h=ur),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(d),u),v=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);v<1e-4&&(v=1),_<1e-4&&(_=v),m<1e-4&&(m=v),Lo.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,_,v,m),Do.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,_,v,m),ko.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,_,v,m)}else this.curveType==="catmullrom"&&(Lo.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Do.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),ko.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return i.set(Lo.calc(l),Do.calc(l),ko.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function g0(n,t,e,i,s){const a=(i-t)*.5,o=(s-e)*.5,r=n*n,l=n*r;return(2*e-2*i+a+o)*l+(-3*e+3*i-2*a-o)*r+a*n+e}function ug(n,t){const e=1-n;return e*e*t}function fg(n,t){return 2*(1-n)*n*t}function pg(n,t){return n*n*t}function ba(n,t,e,i){return ug(n,t)+fg(n,e)+pg(n,i)}function mg(n,t){const e=1-n;return e*e*e*t}function gg(n,t){const e=1-n;return 3*e*e*n*t}function vg(n,t){return 3*(1-n)*n*n*t}function _g(n,t){return n*n*n*t}function Ma(n,t,e,i,s){return mg(n,t)+gg(n,e)+vg(n,i)+_g(n,s)}class Eh extends on{constructor(t=new at,e=new at,i=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new at){const i=e,s=this.v0,a=this.v1,o=this.v2,r=this.v3;return i.set(Ma(t,s.x,a.x,o.x,r.x),Ma(t,s.y,a.y,o.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class xg extends on{constructor(t=new U,e=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new U){const i=e,s=this.v0,a=this.v1,o=this.v2,r=this.v3;return i.set(Ma(t,s.x,a.x,o.x,r.x),Ma(t,s.y,a.y,o.y,r.y),Ma(t,s.z,a.z,o.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ah extends on{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yg extends on{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Th extends on{constructor(t=new at,e=new at,i=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new at){const i=e,s=this.v0,a=this.v1,o=this.v2;return i.set(ba(t,s.x,a.x,o.x),ba(t,s.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ph extends on{constructor(t=new U,e=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new U){const i=e,s=this.v0,a=this.v1,o=this.v2;return i.set(ba(t,s.x,a.x,o.x),ba(t,s.y,a.y,o.y),ba(t,s.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ch extends on{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){const i=e,s=this.points,a=(s.length-1)*t,o=Math.floor(a),r=a-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(g0(r,l.x,c.x,h.x,d.x),g0(r,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new at().fromArray(s))}return this}}var Fl=Object.freeze({__proto__:null,ArcCurve:dg,CatmullRomCurve3:Or,CubicBezierCurve:Eh,CubicBezierCurve3:xg,EllipseCurve:jl,LineCurve:Ah,LineCurve3:yg,QuadraticBezierCurve:Th,QuadraticBezierCurve3:Ph,SplineCurve:Ch});class bg extends on{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fl[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let a=0;for(;a<s.length;){if(s[a]>=i){const o=s[a]-i,r=this.curves[a],l=r.getLength(),c=l===0?0:1-o/l;return r.getPointAt(c,e)}a++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,a=this.curves;s<a.length;s++){const o=a[s],r=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(r);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Fl[s.type]().fromJSON(s))}return this}}class Mg extends bg{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Ah(this.currentPoint.clone(),new at(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const a=new Th(this.currentPoint.clone(),new at(t,e),new at(i,s));return this.curves.push(a),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,a,o){const r=new Eh(this.currentPoint.clone(),new at(t,e),new at(i,s),new at(a,o));return this.curves.push(r),this.currentPoint.set(a,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Ch(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,a,o){const r=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+r,e+l,i,s,a,o),this}absarc(t,e,i,s,a,o){return this.absellipse(t,e,i,i,s,a,o),this}ellipse(t,e,i,s,a,o,r,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,a,o,r,l),this}absellipse(t,e,i,s,a,o,r,l){const c=new jl(t,e,i,s,a,o,r,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class $r extends we{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Je(s,0,Math.PI*2);const a=[],o=[],r=[],l=[],c=[],h=1/e,d=new U,f=new at,u=new U,_=new U,v=new U;let m=0,p=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,u.x=p*1,u.y=-m,u.z=p*0,v.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,u.x=p*1,u.y=-m,u.z=p*0,_.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),l.push(u.x,u.y,u.z),v.copy(_)}for(let b=0;b<=e;b++){const w=i+b*h*s,x=Math.sin(w),P=Math.cos(w);for(let A=0;A<=t.length-1;A++){d.x=t[A].x*x,d.y=t[A].y,d.z=t[A].x*P,o.push(d.x,d.y,d.z),f.x=b/e,f.y=A/(t.length-1),r.push(f.x,f.y);const y=l[3*A+0]*x,E=l[3*A+1],M=l[3*A+0]*P;c.push(y,E,M)}}for(let b=0;b<e;b++)for(let w=0;w<t.length-1;w++){const x=w+b*t.length,P=x,A=x+t.length,y=x+t.length+1,E=x+1;a.push(P,A,E),a.push(y,E,A)}this.setIndex(a),this.setAttribute("position",new ie(o,3)),this.setAttribute("uv",new ie(r,2)),this.setAttribute("normal",new ie(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $r(t.points,t.segments,t.phiStart,t.phiLength)}}class Kl extends $r{constructor(t=1,e=1,i=4,s=8){const a=new Mg;a.absarc(0,-e/2,t,Math.PI*1.5,0),a.absarc(0,e/2,t,0,Math.PI*.5),super(a.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new Kl(t.radius,t.length,t.capSegments,t.radialSegments)}}class Ne extends we{constructor(t=1,e=1,i=1,s=32,a=1,o=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:a,openEnded:o,thetaStart:r,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const h=[],d=[],f=[],u=[];let _=0;const v=[],m=i/2;let p=0;b(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new ie(d,3)),this.setAttribute("normal",new ie(f,3)),this.setAttribute("uv",new ie(u,2));function b(){const x=new U,P=new U;let A=0;const y=(e-t)/i;for(let E=0;E<=a;E++){const M=[],S=E/a,R=S*(e-t)+t;for(let I=0;I<=s;I++){const D=I/s,z=D*l+r,O=Math.sin(z),B=Math.cos(z);P.x=R*O,P.y=-S*i+m,P.z=R*B,d.push(P.x,P.y,P.z),x.set(O,y,B).normalize(),f.push(x.x,x.y,x.z),u.push(D,1-S),M.push(_++)}v.push(M)}for(let E=0;E<s;E++)for(let M=0;M<a;M++){const S=v[M][E],R=v[M+1][E],I=v[M+1][E+1],D=v[M][E+1];(t>0||M!==0)&&(h.push(S,R,D),A+=3),(e>0||M!==a-1)&&(h.push(R,I,D),A+=3)}c.addGroup(p,A,0),p+=A}function w(x){const P=_,A=new at,y=new U;let E=0;const M=x===!0?t:e,S=x===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,m*S,0),f.push(0,S,0),u.push(.5,.5),_++;const R=_;for(let I=0;I<=s;I++){const z=I/s*l+r,O=Math.cos(z),B=Math.sin(z);y.x=M*B,y.y=m*S,y.z=M*O,d.push(y.x,y.y,y.z),f.push(0,S,0),A.x=O*.5+.5,A.y=B*.5*S+.5,u.push(A.x,A.y),_++}for(let I=0;I<s;I++){const D=P+I,z=R+I;x===!0?h.push(z,z+1,D):h.push(z+1,z,D),E+=3}c.addGroup(p,E,x===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ne(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ls extends Ne{constructor(t=1,e=1,i=32,s=1,a=!1,o=0,r=Math.PI*2){super(0,t,e,i,s,a,o,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:r}}static fromJSON(t){return new ls(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ka extends we{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const a=[],o=[];r(s),c(i),h(),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(a.slice(),3)),this.setAttribute("uv",new ie(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function r(b){const w=new U,x=new U,P=new U;for(let A=0;A<e.length;A+=3)u(e[A+0],w),u(e[A+1],x),u(e[A+2],P),l(w,x,P,b)}function l(b,w,x,P){const A=P+1,y=[];for(let E=0;E<=A;E++){y[E]=[];const M=b.clone().lerp(x,E/A),S=w.clone().lerp(x,E/A),R=A-E;for(let I=0;I<=R;I++)I===0&&E===A?y[E][I]=M:y[E][I]=M.clone().lerp(S,I/R)}for(let E=0;E<A;E++)for(let M=0;M<2*(A-E)-1;M++){const S=Math.floor(M/2);M%2===0?(f(y[E][S+1]),f(y[E+1][S]),f(y[E][S])):(f(y[E][S+1]),f(y[E+1][S+1]),f(y[E+1][S]))}}function c(b){const w=new U;for(let x=0;x<a.length;x+=3)w.x=a[x+0],w.y=a[x+1],w.z=a[x+2],w.normalize().multiplyScalar(b),a[x+0]=w.x,a[x+1]=w.y,a[x+2]=w.z}function h(){const b=new U;for(let w=0;w<a.length;w+=3){b.x=a[w+0],b.y=a[w+1],b.z=a[w+2];const x=m(b)/2/Math.PI+.5,P=p(b)/Math.PI+.5;o.push(x,1-P)}_(),d()}function d(){for(let b=0;b<o.length;b+=6){const w=o[b+0],x=o[b+2],P=o[b+4],A=Math.max(w,x,P),y=Math.min(w,x,P);A>.9&&y<.1&&(w<.2&&(o[b+0]+=1),x<.2&&(o[b+2]+=1),P<.2&&(o[b+4]+=1))}}function f(b){a.push(b.x,b.y,b.z)}function u(b,w){const x=b*3;w.x=t[x+0],w.y=t[x+1],w.z=t[x+2]}function _(){const b=new U,w=new U,x=new U,P=new U,A=new at,y=new at,E=new at;for(let M=0,S=0;M<a.length;M+=9,S+=6){b.set(a[M+0],a[M+1],a[M+2]),w.set(a[M+3],a[M+4],a[M+5]),x.set(a[M+6],a[M+7],a[M+8]),A.set(o[S+0],o[S+1]),y.set(o[S+2],o[S+3]),E.set(o[S+4],o[S+5]),P.copy(b).add(w).add(x).divideScalar(3);const R=m(P);v(A,S+0,b,R),v(y,S+2,w,R),v(E,S+4,x,R)}}function v(b,w,x,P){P<0&&b.x===1&&(o[w]=b.x-1),x.x===0&&x.z===0&&(o[w]=P/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ka(t.vertices,t.indices,t.radius,t.details)}}class jr extends ka{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new jr(t.radius,t.detail)}}class Jl extends ka{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Jl(t.radius,t.detail)}}class us extends ka{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new us(t.radius,t.detail)}}class Be extends we{constructor(t=1,e=32,i=16,s=0,a=Math.PI*2,o=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:a,thetaStart:o,thetaLength:r},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+r,Math.PI);let c=0;const h=[],d=new U,f=new U,u=[],_=[],v=[],m=[];for(let p=0;p<=i;p++){const b=[],w=p/i;let x=0;p===0&&o===0?x=.5/e:p===i&&l===Math.PI&&(x=-.5/e);for(let P=0;P<=e;P++){const A=P/e;d.x=-t*Math.cos(s+A*a)*Math.sin(o+w*r),d.y=t*Math.cos(o+w*r),d.z=t*Math.sin(s+A*a)*Math.sin(o+w*r),_.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),m.push(A+x,1-w),b.push(c++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<e;b++){const w=h[p][b+1],x=h[p][b],P=h[p+1][b],A=h[p+1][b+1];(p!==0||o>0)&&u.push(w,x,A),(p!==i-1||l<Math.PI)&&u.push(x,P,A)}this.setIndex(u),this.setAttribute("position",new ie(_,3)),this.setAttribute("normal",new ie(v,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Be(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ta extends we{constructor(t=1,e=.4,i=12,s=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:a},i=Math.floor(i),s=Math.floor(s);const o=[],r=[],l=[],c=[],h=new U,d=new U,f=new U;for(let u=0;u<=i;u++)for(let _=0;_<=s;_++){const v=_/s*a,m=u/i*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),r.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(d,h).normalize(),l.push(f.x,f.y,f.z),c.push(_/s),c.push(u/i)}for(let u=1;u<=i;u++)for(let _=1;_<=s;_++){const v=(s+1)*u+_-1,m=(s+1)*(u-1)+_-1,p=(s+1)*(u-1)+_,b=(s+1)*u+_;o.push(v,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ta(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Pa extends we{constructor(t=new Ph(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,i=1,s=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:a};const o=t.computeFrenetFrames(e,a);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const r=new U,l=new U,c=new at;let h=new U;const d=[],f=[],u=[],_=[];v(),this.setIndex(_),this.setAttribute("position",new ie(d,3)),this.setAttribute("normal",new ie(f,3)),this.setAttribute("uv",new ie(u,2));function v(){for(let w=0;w<e;w++)m(w);m(a===!1?e:0),b(),p()}function m(w){h=t.getPointAt(w/e,h);const x=o.normals[w],P=o.binormals[w];for(let A=0;A<=s;A++){const y=A/s*Math.PI*2,E=Math.sin(y),M=-Math.cos(y);l.x=M*x.x+E*P.x,l.y=M*x.y+E*P.y,l.z=M*x.z+E*P.z,l.normalize(),f.push(l.x,l.y,l.z),r.x=h.x+i*l.x,r.y=h.y+i*l.y,r.z=h.z+i*l.z,d.push(r.x,r.y,r.z)}}function p(){for(let w=1;w<=e;w++)for(let x=1;x<=s;x++){const P=(s+1)*(w-1)+(x-1),A=(s+1)*w+(x-1),y=(s+1)*w+x,E=(s+1)*(w-1)+x;_.push(P,A,E),_.push(A,y,E)}}function b(){for(let w=0;w<=e;w++)for(let x=0;x<=s;x++)c.x=w/e,c.y=x/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Pa(new Fl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class an extends Yn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hl,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Fo extends Yn{static get type(){return"MeshMatcapMaterial"}constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.color=new gt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hl,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}}const v0={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Sg{constructor(t,e,i){const s=this;let a=!1,o=0,r=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){r++,a===!1&&s.onStart!==void 0&&s.onStart(h,o,r),a=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,r),o===r&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){const u=c[d],_=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return _}return null}}}const wg=new Sg;class Ql{constructor(t){this.manager=t!==void 0?t:wg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,a){i.load(t,s,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Ql.DEFAULT_MATERIAL_NAME="__DEFAULT";class Eg extends Ql{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const a=this,o=v0.get(t);if(o!==void 0)return a.manager.itemStart(t),setTimeout(function(){e&&e(o),a.manager.itemEnd(t)},0),o;const r=Aa("img");function l(){h(),v0.add(t,this),e&&e(this),a.manager.itemEnd(t)}function c(d){h(),s&&s(d),a.manager.itemError(t),a.manager.itemEnd(t)}function h(){r.removeEventListener("load",l,!1),r.removeEventListener("error",c,!1)}return r.addEventListener("load",l,!1),r.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),a.manager.itemStart(t),r.src=t,r}}class Ag extends Ql{constructor(t){super(t)}load(t,e,i,s){const a=new ii,o=new Eg(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(r){a.image=r,a.needsUpdate=!0,e!==void 0&&e(a)},i,s),a}}class tc extends Xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Rh extends tc{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Io=new Ce,_0=new U,x0=new U;class Lh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.map=null,this.mapPass=null,this.matrix=new Ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yl,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new Zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;_0.setFromMatrixPosition(t.matrixWorld),e.position.copy(_0),x0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(x0),e.updateMatrixWorld(),Io.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Io),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Io)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const y0=new Ce,ma=new U,Uo=new U;class Tg extends Lh{constructor(){super(new wi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new Zt(2,1,1,1),new Zt(0,1,1,1),new Zt(3,1,1,1),new Zt(1,1,1,1),new Zt(3,0,1,1),new Zt(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,a=t.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),ma.setFromMatrixPosition(t.matrixWorld),i.position.copy(ma),Uo.copy(i.position),Uo.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Uo),i.updateMatrixWorld(),s.makeTranslation(-ma.x,-ma.y,-ma.z),y0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(y0)}}class b0 extends tc{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Tg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Pg extends Lh{constructor(){super(new Xl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Dh extends tc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new Pg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Il extends we{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Cg{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=M0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=M0();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function M0(){return performance.now()}class S0{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Je(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Rg extends hg{constructor(t=10,e=10,i=4473924,s=8947848){i=new gt(i),s=new gt(s);const a=e/2,o=t/e,r=t/2,l=[],c=[];for(let f=0,u=0,_=-r;f<=e;f++,_+=o){l.push(-r,0,_,r,0,_),l.push(_,0,-r,_,0,r);const v=f===a?i:s;v.toArray(c,u),u+=3,v.toArray(c,u),u+=3,v.toArray(c,u),u+=3,v.toArray(c,u),u+=3}const h=new we;h.setAttribute("position",new ie(l,3)),h.setAttribute("color",new ie(c,3));const d=new wh({vertexColors:!0,toneMapped:!1});super(h,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class Lg extends fs{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ul}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ul);const w0={type:"change"},ec={type:"start"},kh={type:"end"},fr=new Wl,E0=new zn,Dg=Math.cos(70*qd.DEG2RAD),Ge=new U,vi=2*Math.PI,Pe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},zo=1e-6;class kg extends Lg{constructor(t,e=null){super(t,e),this.state=Pe.NONE,this.enabled=!0,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Bs.ROTATE,MIDDLE:Bs.DOLLY,RIGHT:Bs.PAN},this.touches={ONE:Ns.ROTATE,TWO:Ns.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new Wn,this._lastTargetPosition=new U,this._quat=new Wn().setFromUnitVectors(t.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new S0,this._sphericalDelta=new S0,this._scale=1,this._panOffset=new U,this._rotateStart=new at,this._rotateEnd=new at,this._rotateDelta=new at,this._panStart=new at,this._panEnd=new at,this._panDelta=new at,this._dollyStart=new at,this._dollyEnd=new at,this._dollyDelta=new at,this._dollyDirection=new U,this._mouse=new at,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ig.bind(this),this._onPointerDown=Fg.bind(this),this._onPointerUp=Ug.bind(this),this._onContextMenu=Hg.bind(this),this._onMouseWheel=Og.bind(this),this._onKeyDown=Bg.bind(this),this._onTouchStart=Vg.bind(this),this._onTouchMove=Gg.bind(this),this._onMouseDown=zg.bind(this),this._onMouseMove=Ng.bind(this),this._interceptControlDown=Wg.bind(this),this._interceptControlUp=Yg.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(w0),this.update(),this.state=Pe.NONE}update(t=null){const e=this.object.position;Ge.copy(e).sub(this.target),Ge.applyQuaternion(this._quat),this._spherical.setFromVector3(Ge),this.autoRotate&&this.state===Pe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=vi:i>Math.PI&&(i-=vi),s<-Math.PI?s+=vi:s>Math.PI&&(s-=vi),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=o!=this._spherical.radius}if(Ge.setFromSpherical(this._spherical),Ge.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ge),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const r=Ge.length();o=this._clampDistance(r*this._scale);const l=r-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){const r=new U(this._mouse.x,this._mouse.y,0);r.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;const c=new U(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(r),this.object.updateMatrixWorld(),o=Ge.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(fr.origin.copy(this.object.position),fr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(fr.direction))<Dg?this.object.lookAt(this.target):(E0.setFromNormalAndCoplanarPoint(this.object.up,this.target),fr.intersectPlane(E0,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>zo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>zo||this._lastTargetPosition.distanceToSquared(this.target)>zo?(this.dispatchEvent(w0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?vi/60*this.autoRotateSpeed*t:vi/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ge.setFromMatrixColumn(e,0),Ge.multiplyScalar(-t),this._panOffset.add(Ge)}_panUp(t,e){this.screenSpacePanning===!0?Ge.setFromMatrixColumn(e,1):(Ge.setFromMatrixColumn(e,0),Ge.crossVectors(this.object.up,Ge)),Ge.multiplyScalar(t),this._panOffset.add(Ge)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Ge.copy(s).sub(this.target);let a=Ge.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*a/i.clientHeight,this.object.matrix),this._panUp(2*e*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,a=e-i.top,o=i.width,r=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(a/r)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(vi*this._rotateDelta.x/e.clientHeight),this._rotateUp(vi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(vi*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-vi*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(vi*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-vi*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,a=Math.sqrt(i*i+s*s);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),a=.5*(t.pageY+i.y);this._rotateEnd.set(s,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(vi*this._rotateDelta.x/e.clientHeight),this._rotateUp(vi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,a=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,r=(t.pageY+e.y)*.5;this._updateZoomParameters(o,r)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new at,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Fg(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function Ig(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Ug(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(kh),this.state=Pe.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function zg(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Bs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Pe.DOLLY;break;case Bs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Pe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Pe.ROTATE}break;case Bs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Pe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Pe.PAN}break;default:this.state=Pe.NONE}this.state!==Pe.NONE&&this.dispatchEvent(ec)}function Ng(n){switch(this.state){case Pe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Pe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Pe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Og(n){this.enabled===!1||this.enableZoom===!1||this.state!==Pe.NONE||(n.preventDefault(),this.dispatchEvent(ec),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(kh))}function Bg(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function Vg(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ns.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Pe.TOUCH_ROTATE;break;case Ns.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Pe.TOUCH_PAN;break;default:this.state=Pe.NONE}break;case 2:switch(this.touches.TWO){case Ns.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Pe.TOUCH_DOLLY_PAN;break;case Ns.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Pe.TOUCH_DOLLY_ROTATE;break;default:this.state=Pe.NONE}break;default:this.state=Pe.NONE}this.state!==Pe.NONE&&this.dispatchEvent(ec)}function Gg(n){switch(this._trackPointer(n),this.state){case Pe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Pe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Pe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Pe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Pe.NONE}}function Hg(n){this.enabled!==!1&&n.preventDefault()}function Wg(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Yg(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Fh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Fa{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Xg=new Xl(-1,1,1,-1,0,1);class qg extends we{constructor(){super(),this.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ie([0,2,0,0,2,0],2))}}const $g=new qg;class Ih{constructor(t){this._mesh=new J($g,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Xg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Uh extends Fa{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Qt?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ir.clone(t.uniforms),this.material=new Qt({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Ih(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class A0 extends Fa{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const s=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let o,r;this.inverse?(o=0,r=1):(o=1,r=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),a.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),a.buffers.stencil.setClear(r),a.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(s.EQUAL,1,4294967295),a.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),a.buffers.stencil.setLocked(!0)}}class jg extends Fa{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Zg{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new at);this._width=i.width,this._height=i.height,e=new Zi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:wn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Uh(Fh),this.copyPass.material.blending=Sn,this.clock=new Cg}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let s=0,a=this.passes.length;s<a;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){const r=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}A0!==void 0&&(o instanceof A0?i=!0:o instanceof jg&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new at);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Kg extends Fa{constructor(t,e,i=null,s=null,a=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new gt}render(t,e,i){const s=t.autoClear;t.autoClear=!1;let a,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const Jg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new gt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ea extends Fa{constructor(t,e,i,s){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new at(t.x,t.y):new at(256,256),this.clearColor=new gt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Zi(a,o,{type:wn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const f=new Zi(a,o,{type:wn});f.texture.name="UnrealBloomPass.h"+d,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const u=new Zi(a,o,{type:wn});u.texture.name="UnrealBloomPass.v"+d,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),a=Math.round(a/2),o=Math.round(o/2)}const r=Jg;this.highPassUniforms=Ir.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Qt({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new at(1/a,1/o),a=Math.round(a/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Fh;this.copyUniforms=Ir.clone(h.uniforms),this.blendMaterial=new Qt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:pe,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new gt,this.oldClearAlpha=1,this.basic=new Ei,this.fsQuad=new Ih(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(i,s),this.renderTargetsVertical[a].setSize(i,s),this.separableBlurMaterials[a].uniforms.invSize.value=new at(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,a){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let r=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[l].uniforms.direction.value=ea.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ea.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),r=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new Qt({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new at(.5,.5)},direction:{value:new at(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Qt({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}ea.BlurDirectionX=new at(1,0);ea.BlurDirectionY=new at(0,1);function pr(n,t,e,i){const s=(n%e+e)%e,a=(t%e+e)%e;let o=Math.imul(s,374761393)+Math.imul(a,668265263)+Math.imul(i,1442695041);return o=(o^o>>>13)*1274126177,((o^o>>>16)>>>0)/4294967295}function No(n,t,e,i){const s=n*e,a=t*e,o=Math.floor(s),r=Math.floor(a),l=s-o,c=a-r,h=l*l*(3-2*l),d=c*c*(3-2*c),f=pr(o,r,e,i),u=pr(o+1,r,e,i),_=pr(o,r+1,e,i),v=pr(o+1,r+1,e,i);return(f*(1-h)+u*h)*(1-d)+(_*(1-h)+v*h)*d}function Qg(n=256){const t=document.createElement("canvas");t.width=n,t.height=n;const e=t.getContext("2d"),i=e.createImageData(n,n),s=i.data;for(let o=0;o<n;o++)for(let r=0;r<n;r++){const l=r/n,c=o/n,h=No(l,c,4,11)*.52+No(l,c,8,29)*.3+No(l,c,16,47)*.18,d=Math.max(0,Math.min(255,Math.floor(h*255))),f=(o*n+r)*4;s[f]=d,s[f+1]=d,s[f+2]=d,s[f+3]=255}e.putImageData(i,0,0);const a=new Li(t);return a.wrapS=Ci,a.wrapT=Ci,a.needsUpdate=!0,a}function tv(n=256){const t=document.createElement("canvas");t.width=n,t.height=n;const e=t.getContext("2d");e.fillStyle="#000000",e.fillRect(0,0,n,n),e.strokeStyle="#ffffff",e.lineCap="round";let i=4219;const s=()=>((i=i*16807%2147483647)-1)/2147483646;for(let o=0;o<12;o++){let r=s()*n,l=s()*n;e.lineWidth=1+s()*1.8,e.beginPath(),e.moveTo(r,l);for(let c=0;c<5;c++)r+=(s()-.5)*60,l+=(s()-.5)*60,e.lineTo(r,l);e.stroke()}const a=new Li(t);return a.wrapS=Ci,a.wrapT=Ci,a.needsUpdate=!0,a}function ev(n=7711){const s=document.createElement("canvas");s.width=512,s.height=512;const a=s.getContext("2d");let o=n;const r=()=>((o=o*16807%2147483647)-1)/2147483646,l=[],c=9;for(let u=0;u<c;u++){const _=(r()-.5)*16*Math.PI/180,v=u/c*Math.PI*2+_,m=76*(.6+r()*.8),p=11*(.75+r()*.5);l.push({ang:v,len:m,halfW:p})}const h=[.65,2.75,4.9],d=(u,_)=>{a.save(),a.globalAlpha=_,a.filter=u>0?`blur(${u}px)`:"none",a.strokeStyle="#ffffff",a.lineCap="round";const v=120,m=136;for(let p=0;p<v;p++){const b=p/v*Math.PI*2,w=(p+1.2)/v*Math.PI*2;let x=1;for(const y of h){const E=Math.abs(Math.atan2(Math.sin(b-y),Math.cos(b-y)));E<.24&&(x*=Math.max(0,(E-.08)/.16))}if(x<.05)continue;const A=13*(.55+.45*(.5+.5*Math.sin(b*3+.8)*Math.cos(b*2-.4)))*x;a.lineWidth=Math.max(1.2,A),a.beginPath(),a.arc(256,256,m,b,w),a.stroke()}for(const p of l){a.save(),a.translate(256,256),a.rotate(p.ang);const b=a.createLinearGradient(m-6,0,m+p.len,0);b.addColorStop(0,"rgba(255,255,255,0.95)"),b.addColorStop(.55,"rgba(255,255,255,0.65)"),b.addColorStop(.88,"rgba(255,255,255,0.18)"),b.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=b,a.beginPath(),a.moveTo(m-4,-p.halfW),a.quadraticCurveTo(m+p.len*.45,-p.halfW*.25,m+p.len,0),a.quadraticCurveTo(m+p.len*.45,p.halfW*.25,m-4,p.halfW),a.closePath(),a.fill(),a.restore()}a.restore()};d(7,.36),d(2,.65),d(0,1);const f=new Li(s);return f.needsUpdate=!0,f}function iv(n=512,t=7,e=5113){let i=e;const s=()=>((i=i*16807%2147483647)-1)/2147483646,a=[];for(let f=0;f<t;f++)for(let u=0;u<t;u++)a.push([(u+.15+s()*.7)/t,(f+.15+s()*.7)/t]);const o=document.createElement("canvas");o.width=n,o.height=n;const r=o.getContext("2d"),l=r.createImageData(n,n),c=l.data,h=1/t;for(let f=0;f<n;f++)for(let u=0;u<n;u++){const _=(u+.5)/n,v=(f+.5)/n,m=Math.floor(_*t),p=Math.floor(v*t);let b=9,w=9;for(let S=-2;S<=2;S++)for(let R=-2;R<=2;R++){const I=((m+R)%t+t)%t,D=((p+S)%t+t)%t,z=a[D*t+I],O=z[0]+Math.floor((m+R)/t)*1,B=z[1]+Math.floor((p+S)/t)*1,Z=Math.hypot(_-O,v-B);Z<b?(w=b,b=Z):Z<w&&(w=Z)}const x=(w-b)/h,P=Math.exp(-Math.pow(x/.05,2)),A=Math.exp(-Math.pow(x/.14,2))*.25,y=.03+.05*(1-Math.min(1,b/h)),E=Math.min(1,P+A+y),M=(f*n+u)*4;c[M]=255,c[M+1]=255,c[M+2]=255,c[M+3]=Math.floor(E*255)}r.putImageData(l,0,0);const d=new Li(o);return d.wrapS=Ci,d.wrapT=Ci,d.needsUpdate=!0,d}function nv(){const e=document.createElement("canvas");e.width=512,e.height=64;const i=e.getContext("2d"),s=i.createImageData(512,64),a=s.data;for(let r=0;r<512;r++){const l=r/511,c=1-Math.pow(Math.max(0,(l-.93)/.07),2),h=Math.pow(l,1.6),d=.18+.82*Math.pow(l,.7);for(let f=0;f<64;f++){const u=(f+.5)/64*2-1,_=Math.exp(-Math.pow(u/(.55*d),2)),v=Math.max(0,Math.min(1,_*h*c)),m=(f*512+r)*4;a[m]=255,a[m+1]=255,a[m+2]=255,a[m+3]=Math.floor(v*255)}}i.putImageData(s,0,0);const o=new Li(e);return o.wrapS=xn,o.needsUpdate=!0,o}function sv(){const i=document.createElement("canvas");i.width=512,i.height=512;const s=i.getContext("2d"),a=(d,f)=>{s.save(),s.globalAlpha=f,s.filter=d>0?`blur(${d}px)`:"none",s.strokeStyle="#ffffff",s.fillStyle="#ffffff",s.lineCap="round";const u=96;for(let v=0;v<2;v++){const m=v===0?222:178;for(let p=0;p<u;p++){const b=p/u*Math.PI*2,w=(p+1.15)/u*Math.PI*2,x=(v===0?5.5:3.2)*(.35+.65*Math.pow(Math.sin(b*2+v),2));s.lineWidth=x,s.beginPath(),s.arc(256,256,m,b,w),s.stroke()}}for(let v=0;v<6;v++){const m=v/6*Math.PI*2+.12,p=m+Math.PI*.24;s.lineWidth=2.2+v%2*2.4,s.beginPath(),s.arc(256,256,134,m,p),s.stroke()}for(let v=0;v<8;v++){const m=v/8*Math.PI*2,p=(v+3)/8*Math.PI*2,b=256+Math.cos(m)*176,w=256+Math.sin(m)*176,x=256+Math.cos(p)*176,P=256+Math.sin(p)*176,A=(b+x)*.5,y=(w+P)*.5,E=s.createLinearGradient(b,w,x,P);E.addColorStop(0,"rgba(255,255,255,0.25)"),E.addColorStop(.5,"rgba(255,255,255,1)"),E.addColorStop(1,"rgba(255,255,255,0.25)"),s.strokeStyle=E,s.lineWidth=v%2===0?4.2:2.1,s.beginPath(),s.moveTo(b,w),s.quadraticCurveTo(A+(256-A)*.12,y+(256-y)*.12,x,P),s.stroke()}s.strokeStyle="#ffffff",s.lineJoin="round";const _=30;for(let v=0;v<_;v++){const m=v/_*Math.PI*2;s.save(),s.translate(256+Math.cos(m)*200,256+Math.sin(m)*200),s.rotate(m+Math.PI/2);const p=c[v%c.length];for(let b=0;b<p.length;b++){const[w,x,P,A]=p[b];s.lineWidth=b===0?3.2:2,s.beginPath(),s.moveTo(w*9,x*12),s.lineTo(P*9,A*12),s.stroke()}s.restore(),v%5===0&&(s.beginPath(),s.arc(256+Math.cos(m+Math.PI/_)*200,256+Math.sin(m+Math.PI/_)*200,3.2,0,Math.PI*2),s.fill())}s.restore()};let o=9157;const r=()=>((o=o*16807%2147483647)-1)/2147483646,l=()=>[-1,-.5,0,.5,1][Math.floor(r()*5)],c=[];for(let d=0;d<11;d++){const f=[[0,-1,0,1]],u=2+Math.floor(r()*2);for(let _=0;_<u;_++)f.push([l()*.9,l(),l()*.9,l()]);c.push(f)}a(5,.3),a(0,1);const h=new Li(i);return h.needsUpdate=!0,h}function av(){const i=document.createElement("canvas");i.width=512,i.height=512;const s=i.getContext("2d");let a=8821;const o=()=>((a=a*16807%2147483647)-1)/2147483646,r=[];for(let h=0;h<11;h++){const d=h/11*Math.PI*2+(o()-.5)*.35,f=[[256,256]];let u=d;for(let _=1;_<=6;_++){u+=(o()-.5)*.38;const v=_/6*(150+o()*88);f.push([256+Math.cos(u)*v,256+Math.sin(u)*v])}r.push({pts:f,w:3.5+o()*4.5})}const l=(h,d)=>{s.save(),s.globalAlpha=d,s.filter=h>0?`blur(${h}px)`:"none",s.strokeStyle="#ffffff",s.lineCap="round",s.lineJoin="miter";for(const f of r)for(let u=0;u<f.pts.length-1;u++){const _=1-u/f.pts.length;s.lineWidth=Math.max(1,f.w*_),s.beginPath(),s.moveTo(f.pts[u][0],f.pts[u][1]),s.lineTo(f.pts[u+1][0],f.pts[u+1][1]),s.stroke()}s.restore()};l(6,.38),l(0,1);const c=new Li(i);return c.needsUpdate=!0,c}function mr(n="star_asymmetric"){const s=document.createElement("canvas");s.width=256,s.height=256;const a=s.getContext("2d");let o=n==="cross_flare"?1337:n==="diamond_cut"?7331:n==="frost_crystal"?9123:4242;const r=()=>((o=o*16807%2147483647)-1)/2147483646,l=a.createRadialGradient(128,128,2,128,128,56);l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(.38,"rgba(255,255,255,0.42)"),l.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=l,a.fillRect(0,0,256,256),a.fillStyle="#ffffff";const c=(d,f,u)=>{a.save(),a.translate(128,128),a.rotate(d),a.beginPath(),a.moveTo(-u*.5,0),a.lineTo(0,-u),a.lineTo(f,0),a.lineTo(0,u),a.closePath(),a.fill(),a.restore()};if(n==="cross_flare"){c(-Math.PI/2,124,9),c(Math.PI/2,118,9),c(0,108,7),c(Math.PI,108,7);for(let d=0;d<6;d++)c(r()*Math.PI*2,42+r()*58,2.5+r()*2.5)}else if(n==="diamond_cut"){c(-.42,125,10),c(-.42+Math.PI,125,10),c(1.15,76,5),c(1.15+Math.PI,72,5);for(let d=0;d<5;d++)c(r()*Math.PI*2,35+r()*50,2+r()*2)}else if(n==="frost_crystal"){for(let d=0;d<6;d++){const f=d/6*Math.PI*2+(r()-.5)*.14;c(f,78+r()*46,5.5+r()*3.5)}for(let d=0;d<6;d++)c(r()*Math.PI*2,36+r()*44,2.5)}else for(let d=0;d<11;d++){const f=d/11*Math.PI*2+(r()-.5)*.42;c(f,46+r()*78,2.5+r()*6.5)}const h=new Li(s);return h.needsUpdate=!0,h}function ri(n="soft_orb"){const s=document.createElement("canvas");s.width=256,s.height=256;const a=s.getContext("2d");if(n==="soft_orb"){const r=a.createRadialGradient(128,128,2,128,128,122);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.24,"rgba(255,255,255,0.72)"),r.addColorStop(.58,"rgba(255,255,255,0.18)"),r.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=r,a.fillRect(0,0,256,256)}else if(n==="smoke_puff"){const r=[[0,0,96,.72],[-28,-14,68,.52],[26,12,70,.52],[10,-24,62,.48],[-18,22,60,.45]];for(const[l,c,h,d]of r){const f=a.createRadialGradient(128+l,128+c,4,128+l,128+c,h);f.addColorStop(0,`rgba(255,255,255,${d})`),f.addColorStop(.55,`rgba(255,255,255,${(d*.38).toFixed(2)})`),f.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=f,a.beginPath(),a.arc(128+l,128+c,h,0,Math.PI*2),a.fill()}}else if(n==="ring_thin"){const r=a.createRadialGradient(128,128,98,128,128,124);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.45,"rgba(255,255,255,0.95)"),r.addColorStop(.75,"rgba(255,255,255,0.3)"),r.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=r,a.fillRect(0,0,256,256)}else if(n==="slash_arc")for(let r=0;r<90;r++){const l=r/89,c=-Math.PI*.72+l*Math.PI*1.44,h=Math.sin(l*Math.PI),d=28*Math.pow(h,.8),f=96,u=128+Math.cos(c)*f,_=128+Math.sin(c)*f,v=a.createRadialGradient(u,_,1,u,_,Math.max(2,d));v.addColorStop(0,`rgba(255,255,255,${(.3+h*.7).toFixed(2)})`),v.addColorStop(.5,`rgba(255,255,255,${(h*.28).toFixed(2)})`),v.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=v,a.beginPath(),a.arc(u,_,Math.max(2,d),0,Math.PI*2),a.fill()}else if(n==="spark_streak"){a.save(),a.translate(128,128),a.scale(.52,1);const r=a.createRadialGradient(0,0,4,0,0,118);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.35,"rgba(255,255,255,0.78)"),r.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=r,a.beginPath(),a.arc(0,0,118,0,Math.PI*2),a.fill(),a.restore()}else if(n==="vortex"){a.strokeStyle="#ffffff";for(let r=0;r<5;r++){a.lineWidth=6,a.beginPath();for(let l=0;l<42;l++){const c=l/41,h=r*(Math.PI*2/5)+c*Math.PI*2.4,d=14+c*104,f=128+Math.cos(h)*d,u=128+Math.sin(h)*d;l===0?a.moveTo(f,u):a.lineTo(f,u)}a.stroke()}}else if(n==="note")a.filter="blur(4px)",a.fillStyle="rgba(255,255,255,0.45)",a.font="900 165px serif",a.textAlign="center",a.textBaseline="middle",a.fillText("♪",128,136),a.filter="none",a.fillStyle="#ffffff",a.fillText("♪",128,136);else if(n==="chevron"){const r=(l,c)=>{a.save(),a.filter=l?`blur(${l}px)`:"none",a.globalAlpha=c,a.strokeStyle="#ffffff",a.lineWidth=22,a.lineCap="round",a.lineJoin="round";for(const h of[-30,34])a.beginPath(),a.moveTo(66,128+h+40),a.lineTo(128,128+h-22),a.lineTo(190,128+h+40),a.stroke();a.restore()};r(10,.6),r(0,1)}else if(n==="bubble"){const r=a.createRadialGradient(128,128,40,128,128,110);r.addColorStop(0,"rgba(255,255,255,0.12)"),r.addColorStop(.8,"rgba(255,255,255,0.35)"),r.addColorStop(.93,"rgba(255,255,255,1)"),r.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=r,a.fillRect(0,0,256,256);const l=a.createRadialGradient(88,84,2,88,84,26);l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=l,a.fillRect(0,0,256,256)}else if(n==="cross")for(const[r,l]of[[10,.6],[0,1]])a.save(),a.filter=r?`blur(${r}px)`:"none",a.globalAlpha=l,a.fillStyle="#ffffff",a.fillRect(106,46,44,164),a.fillRect(46,106,164,44),a.restore();else if(n==="disc"){const r=a.createRadialGradient(128,128,0,128,128,124);r.addColorStop(0,"rgba(255,255,255,0.35)"),r.addColorStop(.82,"rgba(255,255,255,0.55)"),r.addColorStop(.95,"rgba(255,255,255,0.95)"),r.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=r,a.fillRect(0,0,256,256)}else if(n==="star4"){const r=a.createRadialGradient(128,128,2,128,128,60);r.addColorStop(0,"rgba(255,255,255,0.9)"),r.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=r,a.fillRect(0,0,256,256),a.fillStyle="#ffffff";for(let l=0;l<4;l++)a.save(),a.translate(128,128),a.rotate(l*Math.PI/2),a.beginPath(),a.moveTo(0,-120),a.quadraticCurveTo(7,-14,0,0),a.quadraticCurveTo(-7,-14,0,-120),a.fill(),a.restore()}else if(n==="petal"){a.save(),a.filter="blur(2px)";const r=a.createLinearGradient(128,18,128,238);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(1,"rgba(255,255,255,0.55)"),a.fillStyle=r,a.beginPath(),a.moveTo(128,240),a.bezierCurveTo(220,158,198,32,144,20),a.lineTo(128,42),a.lineTo(112,20),a.bezierCurveTo(58,32,36,158,128,240),a.fill(),a.restore()}else if(n==="blade"){const r=(l,c)=>{a.save(),a.filter=l?`blur(${l}px)`:"none",a.globalAlpha=c,a.fillStyle="#ffffff",a.beginPath(),a.moveTo(128,252),a.lineTo(141,88),a.lineTo(137,46),a.lineTo(119,46),a.lineTo(115,88),a.closePath(),a.fill(),a.fillRect(82,34,92,13),a.fillRect(122,4,12,32),a.restore()};r(9,.55),r(0,1)}else if(n==="flame_tongues"){const r=a.createImageData(256,256),l=r.data;for(let c=0;c<256;c++){const h=c/256,d=.55+.18*Math.sin(h*Math.PI*2*3+.4)+.12*Math.sin(h*Math.PI*2*7+1.7)+.07*Math.sin(h*Math.PI*2*13+2.9);for(let f=0;f<256;f++){const u=1-f/256,_=1-Math.min(1,Math.max(0,(u-(d-.22))/.22)),v=Math.min(1,u/.06),m=.55+.45*(1-u),p=Math.max(0,Math.min(1,_*v*m)),b=(f*256+c)*4;l[b]=255,l[b+1]=255,l[b+2]=255,l[b+3]=Math.floor(p*255)}}a.putImageData(r,0,0)}else if(n==="beam_grad"){const r=a.createLinearGradient(0,256,0,0);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.08,"rgba(255,255,255,1)"),r.addColorStop(.45,"rgba(255,255,255,0.78)"),r.addColorStop(.8,"rgba(255,255,255,0.22)"),r.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=r,a.fillRect(0,0,256,256)}const o=new Li(s);return n==="flame_tongues"&&(o.wrapS=Ci,o.wrapT=xn),o.needsUpdate=!0,o}const rv=`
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
`,ov=`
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
`;function lv({maskTex:n,noiseTex:t,colorMain:e="#ffaa33",colorCore:i="#ffffff",alpha:s=1,scrollX:a=0,scrollY:o=-.5,noiseScale:r=2,noiseStrength:l=.55,erosion:c=.08,erosionSoft:h=.16,coreBoost:d=1.45,useFresnel:f=!1,fresnelPower:u=1.6,topTaper:_=!1,ringMode:v=!1,tipErode:m=!1,additive:p=!0,colorGlow:b=null,shellMode:w=!1,slashMode:x=!1,radialFade:P=!1,arc:A=.6,slashThick:y=.24,maskRepeat:E=[1,1],maskScroll:M=[0,0]}){return new Qt({vertexShader:rv,fragmentShader:ov,uniforms:{uMask:{value:n},uNoise:{value:t},uColorMain:{value:new gt(e)},uColorCore:{value:new gt(i)},uAlpha:{value:s},uTime:{value:0},uScroll:{value:new at(a,o)},uNoiseScale:{value:r},uNoiseStrength:{value:l},uErosion:{value:c},uErosionSoft:{value:h},uCoreBoost:{value:d},uUseFresnel:{value:f?1:0},uFresnelPower:{value:u},uTopTaper:{value:_?1:0},uRingMode:{value:v?1:0},uTipErode:{value:m?1:0},uColorGlow:{value:new gt(b||e)},uShellMode:{value:w?1:0},uSlashMode:{value:x?1:0},uRadialFade:{value:P?1:0},uSweep:{value:.5},uArc:{value:A},uSlashThick:{value:y},uMaskRepeat:{value:new at(E[0],E[1])},uMaskScroll:{value:new at(M[0],M[1])}},transparent:!0,depthWrite:!1,blending:p?pe:li,side:Me})}function Oo(n,t){if(!n||n.length===0)return 1;if(n.length===1)return n[0].v;const e=Math.max(0,Math.min(1,t));if(e<=n[0].t)return n[0].v;for(let i=0;i<n.length-1;i++){const s=n[i],a=n[i+1];if(e<=a.t){const o=Math.max(1e-4,a.t-s.t);return s.v+(a.v-s.v)*((e-s.t)/o)}}return n[n.length-1].v}const T0=new gt,P0=new gt;function cv(n,t,e){if(!n||n.length===0)return e.set("#ffaa33");if(n.length===1)return e.set(n[0].hex);const i=Math.max(0,Math.min(1,t));if(i<=n[0].t)return e.set(n[0].hex);for(let s=0;s<n.length-1;s++){const a=n[s],o=n[s+1];if(i<=o.t){const r=Math.max(1e-4,o.t-a.t);return T0.set(a.hex),P0.set(o.hex),e.copy(T0).lerp(P0,(i-a.t)/r)}}return e.set(n[n.length-1].hex)}function gr(n){let t=n%2147483647;return t<=0&&(t+=2147483646),()=>(t=t*16807%2147483647,(t-1)/2147483646)}function C0(n,t){const e=new Jl(n,0),i=e.attributes.position,s=new U,a=new Map;for(let o=0;o<i.count;o++){s.fromBufferAttribute(i,o);const r=`${Math.round(s.x*100)},${Math.round(s.y*100)},${Math.round(s.z*100)}`;a.has(r)||a.set(r,.7+t()*.6);const l=a.get(r);i.setXYZ(o,s.x*l,s.y*l,s.z*l)}return e.computeVertexNormals(),e}function R0(n,t,e,i=3,s=.6){const a=new an({color:new gt(n||"#2a2420"),roughness:.9,metalness:.05,emissive:new gt(t||"#ff5a14"),emissiveMap:e,emissiveIntensity:1.5,blending:li,transparent:!1,depthWrite:!0});return a.onBeforeCompile=o=>{o.uniforms.uRimColor={value:new gt(t||"#ff7b24")},o.uniforms.uRimPower={value:i},o.uniforms.uRimIntensity={value:s},o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
      uniform vec3 uRimColor;
      uniform float uRimPower;
      uniform float uRimIntensity;`),o.fragmentShader=o.fragmentShader.replace("#include <dithering_fragment>",`float rimNdotV = clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);
       float rimFactor = pow(1.0 - rimNdotV, uRimPower) * uRimIntensity;
       gl_FragColor.rgb += uRimColor * rimFactor;
       #include <dithering_fragment>`)},a}const Ii=new gt,is=new U,ks=new U;new gt("#ffffff");new gt("#ffe266");new gt("#ff6a14");const Bo=new gt;class hv{constructor(t){this.container=t,this.scene=new og,this.scene.background=new gt("#14100f"),this.scene.fog=new $l("#14100f",.05);const e=t.clientWidth||800,i=t.clientHeight||480;this.camera=new wi(44,e/i,.1,120),this.camera.position.set(4.8,3.6,5.8),this.renderer=new rg({antialias:!0,preserveDrawingBuffer:!0}),this.renderer.setSize(e,i),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.toneMapping=q0,this.renderer.toneMappingExposure=1,t.appendChild(this.renderer.domElement),this.controls=new kg(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.07,this.controls.target.set(0,.85,0),this.controls.update(),this.composer=new Zg(this.renderer),this.composer.addPass(new Kg(this.scene,this.camera)),this.bloomPass=new ea(new at(e,i),.7,.45,.85),this.composer.addPass(this.bloomPass);const s=new Rh("#3a3040","#120c08",.42);this.scene.add(s);const a=new Dh("#c8b8a8",.35);a.position.set(5,9,4),this.scene.add(a),this.impactLight=new b0("#ff7b24",0,14,1.7),this.impactLight.position.set(0,1.1,0),this.scene.add(this.impactLight),this.effectLight=new b0("#ff8a2a",0,11,1.5),this.effectLight.position.set(0,1.3,0),this.scene.add(this.effectLight),this._lightCol=new gt,this._layerCol=new gt,this._glowCol=new gt,this._spA=new gt("#ffffff"),this._spB=new gt("#ffe266"),this._spC=new gt("#ff6a14"),this.animeStep=!1;const o=new Xt(40,40),r=new an({color:"#5a4a40",roughness:.92,metalness:.04});this.floor=new J(o,r),this.floor.rotation.x=-Math.PI/2,this.floor.position.y=-.01,this.scene.add(this.floor),this.grid=new Rg(24,24,"#6a7590","#454e66"),this.grid.material.transparent=!0,this.grid.material.opacity=.15,this.grid.visible=!1,this.scene.add(this.grid),this.texNoise=Qg(256),this.texRune=sv(),this.texGroundCrack=av(),this.texRockCracks=tv(256),this.texSpikeHalo=ev(7711),this.texSoftOrb=ri("soft_orb"),this.texSmokePuff=ri("smoke_puff"),this.texRingThin=ri("ring_thin"),this.texSlashArc=ri("slash_arc"),this.texSparkStreak=ri("spark_streak"),this.texVortex=ri("vortex"),this.texNote=ri("note"),this.texBeamGrad=ri("beam_grad"),this.texVoronoi=iv(512,7),this.texRibbon=nv(),this.texChevron=ri("chevron"),this.texStar=ri("star4"),this.texPetal=ri("petal"),this.texBlade=ri("blade"),this.texFlame=ri("flame_tongues"),this.texCross=ri("cross"),this.texDisc=ri("disc"),this.texBubble=ri("bubble"),this.flashTextures={star_asymmetric:mr("star_asymmetric"),cross_flare:mr("cross_flare"),diamond_cut:mr("diamond_cut"),frost_crystal:mr("frost_crystal")},this.shakeOffset=new U,this.vfxRoot=new Bt,this.scene.add(this.vfxRoot),this.layerObjects=new Map,this.mirror=!1,this._onResize=()=>this.resize(),window.addEventListener("resize",this._onResize)}resize(){const t=this.container.clientWidth||800,e=this.container.clientHeight||480;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e),this.composer.setSize(t,e)}setGridVisible(t){this.grid.visible=t}setAnimeStep(t){this.animeStep=!!t}setBloomStrength(t){this.bloomPass.strength=Number(t)}setCameraPreset(t){if(t==="front")this.camera.position.set(0,1.8,7.2),this.controls.target.set(0,1,0);else if(t==="top")this.camera.position.set(.01,8.2,.01),this.controls.target.set(0,0,0);else if(t==="game"){const i=50*Math.PI/180;this.camera.position.set(0,.9+9.2*Math.sin(i),9.2*Math.cos(i)),this.controls.target.set(0,.9,0)}else this.camera.position.set(4.8,3.6,5.8),this.controls.target.set(0,.85,0);this.controls.update()}disposeLayerObj(t){t.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material.forEach(i=>i.dispose()):e.material.dispose())}),this.vfxRoot.remove(t)}rebuildLayers(t){for(const e of this.layerObjects.values())this.disposeLayerObj(e);this.layerObjects.clear();for(let e=0;e<t.length;e++){const i=t[e],s=this.buildLayerMesh(i,e+1);this.vfxRoot.add(s),this.layerObjects.set(i.id,s)}}makeShaderMat(t,e,i={}){return lv({maskTex:e,noiseTex:this.texNoise,colorMain:t.colorMain||"#ffaa33",colorCore:t.colorCore||"#ffffff",alpha:t.opacity??.95,scrollX:i.scrollX??t.uvScrollX??.15,scrollY:i.scrollY??t.uvScrollY??-.6,noiseScale:i.noiseScale??t.noiseScale??2.2,noiseStrength:i.noiseStrength??t.noiseStrength??.55,erosion:.08,erosionSoft:t.erosionSoft??.16,coreBoost:i.coreBoost??t.coreBoost??1.55,useFresnel:!!i.useFresnel,fresnelPower:i.fresnelPower??1.8,topTaper:!!i.topTaper,ringMode:!!i.ringMode,tipErode:!!i.tipErode,additive:i.additive??t.additive!==!1,colorGlow:t.colorGlow||t.colorMain,shellMode:!!i.shellMode,maskRepeat:i.maskRepeat||[1,1],maskScroll:i.maskScroll||[0,0],slashMode:!!i.slashMode,radialFade:!!i.radialFade,arc:i.arc??.6,slashThick:i.slashThick??.24})}buildSubEmitter(t,e){const i=t.subEmitter;if(!i||!i.enabled)return null;const s=gr(e*3571+97),a=new Bt,o=Math.max(4,Math.min(80,Math.round(i.count||48))),r=i.kind||"sparks",l=r==="inward",c=((i.sizeMin??.1)+(i.sizeMax??.28))*.5,h=((i.speedMin??2)+(i.speedMax??5.5))*.5,d=((i.lifeMin??.35)+(i.lifeMax??.85))*.5,f=[],u=_=>{const v=_==="dust",m=_==="embers",p=v?this.texSmokePuff:m?this.texSoftOrb:this.texSparkStreak,b=new _n({map:p,color:new gt(v?"#6b5a4a":"#ffffff").multiplyScalar(v?1:1.35),transparent:!0,opacity:v?.52:.95,blending:v?li:pe,depthWrite:!1}),w=new Nn(b),x=s()*Math.PI*2,P=(v?.62:m?.13:c)*(.5+s()*1),A=(v?2.4:m?1.1:h)*(.5+s()*1),y=(v?.85:m?.95:d)*(.5+s()*1),E=v?.08+s()*.12:l?(s()-.3)*.9:m?.7+s()*.9:.2+s()*1.05;w.userData={vx:Math.cos(x)*A*(v?1.1:.85),vy:E*A,vz:Math.sin(x)*A*(v?1.1:.85),startR:(1.5+s()*1.8)*(t.radius||1.4),ang:x,elev:E,sz:P,life:Math.max(.22,Math.min(1,y)),delay:_==="sparks"?s()*.025:m?.05+s()*.25:v?s()*.05:s()*.18,rot0:s()*Math.PI*2,rotSpd:v?(s()-.5)*1.4:(s()-.5)*4,drag:i.drag??2.4,gravity:i.gravity??3.2,stretch:i.stretch??.08,dustAlpha:.4+s()*.2,kind:_},a.add(w),f.push(w)};for(let _=0;_<o;_++)u(r);if(r==="sparks"){const _=i.emberCount??12;for(let v=0;v<_;v++)u("embers")}return a.userData.subParts=f,a}buildLayerMesh(t,e){const i=new Bt,s=new Bt;i.add(s),i.userData.mainGroup=s;const a=t.radius||1.4,o=Math.max(1,Math.round(t.count||8)),r=gr(e*7919);switch(t.type){case"spike_halo":{const c=new J(new Xt(a*2.8,a*2.8),this.makeShaderMat(t,this.texSpikeHalo,{noiseStrength:.45,tipErode:!0}));s.add(c);const h=new J(new Xt(a*1.68,a*1.68),this.makeShaderMat(t,this.texSoftOrb,{ringMode:!0,coreBoost:.75,scrollY:.6}));h.position.z=.03,s.add(h),i.userData.counterRing=h;break}case"ring":case"double_ring":{const c=t.type==="double_ring"?2:1;for(let h=0;h<c;h++){const d=h===0?1:.68,f=new J(new Xt(a*2.5*d,a*2.5*d),this.makeShaderMat(t,this.texSoftOrb,{ringMode:!0,scrollY:-.75*(h+1)}));f.rotation.x=-Math.PI/2,f.position.y=h*.12,s.add(f)}if(t.phase==="anticipation"){const h=new J(new Xt(a*.75,a*.75),this.makeShaderMat(t,this.texSoftOrb,{noiseStrength:.25,coreBoost:1}));h.position.y=.95,i.userData.anticipationCore=h,i.add(h)}break}case"rune":{const c=new J(new Xt(a*2.4,a*2.4),this.makeShaderMat(t,this.texRune,{noiseScale:2.4,scrollX:.08,scrollY:-.18}));c.rotation.x=-Math.PI/2,s.add(c);break}case"ground_crack":{const c=new J(new Xt(a*2.5,a*2.5),this.makeShaderMat(t,this.texGroundCrack,{noiseScale:2,noiseStrength:.4,scrollX:0,scrollY:-.15}));c.rotation.x=-Math.PI/2,s.add(c);break}case"portal_vortex":{const c=new J(new Xt(a*2.6,a*2.6),this.makeShaderMat(t,this.texVortex,{scrollX:.35,scrollY:-.55}));s.add(c);break}case"slash":case"double_slash":case"vertical_slash":case"spin_slash":case"crescent_wave":{const c=t.type==="spin_slash"?.85:Math.max(.15,Math.min(.95,(t.arcDeg||200)/360)),h=(d=1)=>{const f=new J(new Xt(a*2.4*d,a*2.4*d),this.makeShaderMat(t,this.texSoftOrb,{slashMode:!0,arc:c,slashThick:t.slashThick??.32,scrollX:.9,scrollY:-.35,noiseStrength:.5,coreBoost:Math.max(1.6,t.coreBoost||1.9)}));return f.rotation.x=-Math.PI/2,f};if(t.type==="double_slash"){const d=h(1);d.rotation.z=.42;const f=h(.96);f.rotation.z=-.42,f.rotation.y=Math.PI*.55,s.add(d,f)}else if(t.type==="vertical_slash"){const d=h(1.1);d.rotation.z=Math.PI/2,s.add(d)}else if(t.type==="spin_slash")for(let d=0;d<2;d++){const f=h(.9+d*.18);f.position.y=(d-.5)*.3,f.rotation.y=d*Math.PI,s.add(f)}else{const d=h(1.05);t.type==="crescent_wave"&&(d.rotation.z=Math.PI/2,i.userData.forwardMove=!0),s.add(d)}break}case"beam":case"pillar_ring":{const c=(h,d)=>{const f=new Bt,u=new J(new Ne(h*.18,h*.95,d,28,1,!0),this.makeShaderMat(t,this.texBeamGrad,{useFresnel:!0,fresnelPower:2.2,topTaper:!0,scrollY:-1.45,noiseStrength:.65,coreBoost:.85}));u.position.y=d*.5;const _=new J(new Ne(h*.04,h*.24,d,18,1,!0),this.makeShaderMat(t,this.texBeamGrad,{useFresnel:!0,fresnelPower:1.2,topTaper:!0,scrollY:-2.1,noiseStrength:.35,coreBoost:Math.max(1.4,t.coreBoost||1.75)}));_.position.y=d*.5;const v=new J(new Xt(h*1.9,h*1.9),this.makeShaderMat(t,this.texSoftOrb,{noiseStrength:.45,coreBoost:.9}));return v.rotation.x=-Math.PI/2,v.position.y=.04,f.add(u,_,v),f};if(t.type==="pillar_ring"){const h=Math.max(3,Math.min(10,o));for(let d=0;d<h;d++){const f=d/h*Math.PI*2,u=c(.32,5.5);u.position.set(Math.cos(f)*a,0,Math.sin(f)*a),s.add(u)}}else s.add(c(a,8.5));break}case"laser_ray":case"spear_thrust":{const h=new J(new Ne(a*.14,a*.42,7.5,22,1,!0),this.makeShaderMat(t,this.texBeamGrad,{useFresnel:!0,fresnelPower:2,topTaper:!0,scrollY:-2,coreBoost:.85}));h.rotation.z=-Math.PI/2,h.position.x=7.5*.5;const d=new J(new Ne(a*.04,a*.14,7.5,14,1,!0),this.makeShaderMat(t,this.texBeamGrad,{useFresnel:!0,fresnelPower:1.1,topTaper:!0,scrollY:-2.6,coreBoost:1.75}));d.rotation.z=-Math.PI/2,d.position.x=7.5*.5,s.add(h,d),t.type==="spear_thrust"&&(i.userData.forwardMove=!0);break}case"tornado":case"helix_pillar":case"cone_blast":{const h=new J(new Ne(a*1.15,a*.25,5.8,28,1,!0),this.makeShaderMat(t,this.texBeamGrad,{useFresnel:!0,fresnelPower:1.6,topTaper:!0,scrollX:1.4,scrollY:-1.8,noiseScale:3.2,noiseStrength:.82}));h.position.y=5.8*.5,s.add(h);break}case"starburst":{const c=this.flashTextures[t.flashStyle]||this.flashTextures.star_asymmetric,h=new J(new Xt(a*2.4,a*2.4),this.makeShaderMat(t,c,{noiseStrength:.2,coreBoost:Math.max(1.9,t.coreBoost||2.3)}));i.userData.billboard=!0,s.add(h);const d=new J(new Xt(a*2.8,a*2.8),this.makeShaderMat(t,this.texRingThin,{noiseStrength:.25,coreBoost:1.25}));d.rotation.x=-Math.PI/2,d.position.y=-(t.posY||0)+.05;const f=new J(new Xt(a*2.2,a*2.2),this.makeShaderMat(t,this.texSoftOrb,{noiseStrength:.2,coreBoost:.85}));f.rotation.x=-Math.PI/2,f.position.y=-(t.posY||0)+.03,i.userData.impactGround=new Bt,i.userData.impactGround.add(d,f),i.add(i.userData.impactGround);break}case"orb":{const c=new J(new Xt(a*2.2,a*2.2),this.makeShaderMat(t,this.texSoftOrb,{noiseStrength:.5,scrollY:-.9}));i.userData.billboard=!0,s.add(c);break}case"hex_shield":{const c=new J(new Be(a,48,24,0,Math.PI*2,0,Math.PI/2),this.makeShaderMat(t,this.texVoronoi,{shellMode:!0,maskRepeat:[4,2],maskScroll:[.015,.03],noiseScale:3,noiseStrength:.5,scrollY:-.25}));s.add(c);const h=new J(new Xt(a*2.1/.74,a*2.1/.74),this.makeShaderMat(t,this.texSoftOrb,{ringMode:!0,coreBoost:Math.max(1.6,t.coreBoost||1.8),scrollY:-.5}));h.rotation.x=-Math.PI/2,h.position.y=.03,s.add(h),i.userData.noSpin=!0;break}case"orbit_rings":{i.userData.ribbons=[];const c=Math.max(1,Math.min(4,Math.round(t.count||2)));for(let h=0;h<c;h++){const d=a*(1+h*.12),f=Math.PI*(1.15+r()*.35),u=a*(.07+r()*.03),_=this.makeRibbonGeometry(d,f,u,72),v=new J(_,this.makeShaderMat(t,this.texRibbon,{noiseStrength:.25,coreBoost:Math.max(1.3,t.coreBoost||1.6),scrollX:-.6,scrollY:0})),m=new Bt;m.rotation.set((r()-.5)*.7,r()*Math.PI*2,(r()-.5)*.7),m.position.y=(h-(c-1)/2)*.25*a,m.add(v),s.add(m),i.userData.ribbons.push({mesh:v,speed:(1.6+r()*1.2)*(h%2===0?1:-1),phase:r()*Math.PI*2})}i.userData.noSpin=!0;break}case"music_notes":{const c=Math.max(3,Math.min(20,o));for(let h=0;h<c;h++){const d=h/c*Math.PI*2,f=new Nn(new _n({map:this.texNote,color:new gt(h%2===0?t.colorMain:t.colorCore).multiplyScalar(1.35),transparent:!0,opacity:.95,blending:pe,depthWrite:!1})),u=a*(.55+h%3*.22);f.position.set(Math.cos(d)*u,.25+h%4*.45,Math.sin(d)*u),f.scale.set(.55,.55,.55),s.add(f)}break}case"lightning":{i.userData.lightning={bolts:Math.max(1,Math.min(8,o)),key:-1,seed:e},i.userData.noSpin=!0;break}case"sword_rain":{i.userData.swords=[];const c=Math.max(3,Math.min(24,o));for(let h=0;h<c;h++){const d=new Bt,f=a*(.95+r()*.35);for(let m=0;m<2;m++){const p=new J(new Xt(f*.42,f),this.makeShaderMat(t,this.texBlade,{noiseStrength:.2,coreBoost:Math.max(1.5,t.coreBoost||1.8)}));p.position.y=f*.5,p.rotation.y=m*(Math.PI/2),d.add(p)}const u=new J(new Xt(a*1.1,a*1.1),this.makeShaderMat(t,this.texRingThin,{noiseStrength:.2,coreBoost:1.3}));u.rotation.x=-Math.PI/2,u.position.y=.04,s.add(d,u);const _=r()*Math.PI*2,v=Math.sqrt(r())*a*1.4;i.userData.swords.push({sg:d,ring:u,x:Math.cos(_)*v,z:Math.sin(_)*v,tilt:(r()-.5)*.35,yaw:r()*Math.PI,delay:h/c*.45+r()*.05,sink:f*.32})}i.userData.noSpin=!0;break}case"meteor":{const c=a*.32,h=new J(C0(c,r),R0("#2a2420",t.colorGlow||"#ff5a14",this.texRockCracks,2.2,1.4));h.material.emissiveIntensity=3;const d=new J(new Xt(c*5,c*5),this.makeShaderMat(t,this.texSoftOrb,{noiseStrength:.5,coreBoost:1.4})),f=[];for(let u=0;u<16;u++){const _=new Nn(new _n({map:this.texSoftOrb,transparent:!0,blending:pe,depthWrite:!1}));s.add(_),f.push(_)}s.add(h,d),i.userData.meteor={rock:h,shell:d,trail:f,rockR:c},i.userData.noSpin=!0;break}case"flame_wall":{for(let c=0;c<2;c++){const h=a*(c===0?1:1.08),d=a*(c===0?1.05:.8),f=new J(new Ne(h,h,d,48,1,!0),this.makeShaderMat(t,this.texFlame,{maskRepeat:[c===0?7:5,1],maskScroll:[c===0?.06:-.09,0],scrollX:.1,scrollY:-1.6,noiseScale:3,noiseStrength:.7,coreBoost:c===0?Math.max(1.4,t.coreBoost||1.6):1}));f.position.y=d*.5,s.add(f)}i.userData.noSpin=!0;break}case"ground_cells":{for(let c=0;c<2;c++){const h=new J(new Xt(a*2.2,a*2.2),this.makeShaderMat(t,this.texVoronoi,{radialFade:!0,maskRepeat:c===0?[2.2,2.2]:[3.6,3.6],maskScroll:c===0?[.012,.018]:[-.02,.01],noiseScale:2.4,noiseStrength:.6,scrollX:.05,scrollY:-.12,coreBoost:c===0?Math.max(1.2,t.coreBoost||1.4):.9}));h.rotation.x=-Math.PI/2,h.rotation.z=c*.7,h.position.y=.02+c*.01,s.add(h)}break}case"flame_patch":{const c=Math.max(3,Math.min(24,o));for(let h=0;h<c;h++){const d=r()*Math.PI*2,f=Math.sqrt(r())*a*.85,u=.1+r()*.12,_=.55+r()*.6,v=new J(new Ne(u*.25,u,_,16,1,!0),this.makeShaderMat(t,this.texFlame,{maskRepeat:[2+Math.floor(r()*2),1],maskScroll:[(r()-.5)*.4,0],scrollX:r()*.3,scrollY:-1.8-r(),noiseScale:3,noiseStrength:.7,coreBoost:Math.max(1.3,t.coreBoost||1.5)}));v.position.set(Math.cos(d)*f,_*.5,Math.sin(d)*f),s.add(v)}i.userData.noSpin=!0;break}case"crystal_cluster":{i.userData.crystals=[];const c=Math.max(3,Math.min(24,o));for(let h=0;h<c;h++){const d=r()*Math.PI*2,f=Math.sqrt(r())*a,u=.1+r()*.1,_=.3+r()*.45,v=new J(new us(1,0),this.makeShaderMat(t,this.texBeamGrad,{useFresnel:!0,fresnelPower:1.1,noiseStrength:.35,coreBoost:Math.max(1.3,t.coreBoost||1.5)})),m=new Bt;m.position.set(Math.cos(d)*f,0,Math.sin(d)*f),m.rotation.set(Math.sin(d)*.45*(f/a),r()*Math.PI,-Math.cos(d)*.45*(f/a)),v.scale.set(u,_,u),v.position.y=_*.55,m.add(v),s.add(m),i.userData.crystals.push({pivot:m,delay:r()*.25})}i.userData.noSpin=!0;break}case"smoke_cloud":case"bubbles":{i.userData.motes=this.buildMotes(s,t,t.type==="smoke_cloud"?"smoke":"bubble",r),i.userData.noSpin=!0;break}case"projectile_fire":case"projectile_ice":case"projectile_arcane":{const c=t.type==="projectile_ice",h=Math.max(1,Math.min(7,t.count&&t.count<8?t.count:1));i.userData.projectiles=[];for(let d=0;d<h;d++){const f=new Bt;if(c){const m=new J(new us(1,0),this.makeShaderMat(t,this.texBeamGrad,{useFresnel:!0,fresnelPower:1,noiseStrength:.3,coreBoost:1.8}));m.scale.set(a*.42,a*.11,a*.11),f.add(m)}const u=new J(new Xt(a*(c?.8:1.15),a*(c?.8:1.15)),this.makeShaderMat(t,this.texSoftOrb,{noiseStrength:c?.2:.75,scrollY:-2.4,scrollX:.6,coreBoost:Math.max(1.8,t.coreBoost||2)}));f.add(u);const _=[];for(let m=0;m<18;m++){const p=new Nn(new _n({map:c?this.texStar:this.texSoftOrb,transparent:!0,blending:pe,depthWrite:!1}));s.add(p),_.push(p)}s.add(f);const v=h===1?0:(d/(h-1)-.5)*2.4;i.userData.projectiles.push({head:f,glow:u,trail:_,spread:v,delay:d*.05,wave:t.projWave||0,phase:r()*6.28})}i.userData.noSpin=!0;break}case"telegraph_circle":{const c=new J(new Xt(a*2.24,a*2.24),this.makeShaderMat(t,this.texRingThin,{noiseStrength:.15,coreBoost:1.2}));c.rotation.x=-Math.PI/2;const h=new J(new Xt(a*2.06,a*2.06),this.makeShaderMat(t,this.texDisc,{noiseStrength:.25,coreBoost:.9,scrollX:.05,scrollY:-.1}));h.rotation.x=-Math.PI/2,h.position.y=.01,s.add(c,h),i.userData.telegraph={rim:c,fill:h},i.userData.noSpin=!0;break}case"rising_crosses":case"rising_arrows":case"rising_stars":case"snowfall":case"wisps":{const c=t.type==="rising_crosses"?"cross":t.type==="rising_arrows"?"arrow":t.type==="rising_stars"?"star":t.type==="snowfall"?"snow":"wisp";i.userData.motes=this.buildMotes(s,t,c,r),i.userData.noSpin=!0;break}case"debris":{i.userData.debris=[];const c=.22;for(let h=0;h<o;h++){const d=C0(c,r),f=R0(t.colorMain||"#2a2420",t.colorGlow||"#ff5a14",this.texRockCracks,t.rimPower??3,t.rimIntensity??.6),u=new J(d,f),_=h/o*Math.PI*2+(r()-.5)*.45,v=(1.1+r()*1.9)*a,m=4.6+r()*4.4,p=.5+r()*1;u.userData={x0:Math.cos(_)*(.2+r()*.45),z0:Math.sin(_)*(.2+r()*.45),vx:Math.cos(_)*v,vy:m,vz:Math.sin(_)*v,rx:(r()-.5)*12,ry:(r()-.5)*12,rz:(r()-.5)*12,baseScale:p,halfH:c*p*.65,grav:Math.abs(t.gravity??18)},s.add(u),i.userData.debris.push(u)}break}case"ice_spikes":{for(let c=0;c<o;c++){const h=new J(new ls(.22,1.35,5),this.makeShaderMat(t,this.texBeamGrad,{useFresnel:!0,fresnelPower:1.5,noiseStrength:.4})),d=c/o*Math.PI*2+r()*.35,f=(.45+r()*.6)*a;h.position.set(Math.cos(d)*f,.55,Math.sin(d)*f),h.rotation.set((r()-.5)*.4,d,(r()-.5)*.4),s.add(h)}break}case"petal_storm":{i.userData.motes=this.buildMotes(s,t,"petal",r),i.userData.noSpin=!0;break}case"sparks":case"fire_plume":case"smoke_ring":{const c=t.type==="smoke_ring"?"dust":t.type==="fire_plume"?"embers":"sparks",h=c==="dust",d=h?this.texSmokePuff:c==="embers"?this.texSoftOrb:this.texSparkStreak,f=[];for(let u=0;u<o;u++){const _=new Nn(new _n({map:d,color:new gt(h?"#6b5a4a":"#ffffff").multiplyScalar(h?1:1.35),transparent:!0,opacity:h?.52:.95,blending:h?li:pe,depthWrite:!1})),v=r()*Math.PI*2,m=(1.8+r()*3.6)*a;_.userData={vx:Math.cos(v)*m,vy:(h?.12:1.6)+r()*(h?.15:3.2),vz:Math.sin(v)*m,sz:(h?.62:.18)*(.5+r()*1),life:.45+r()*.55,delay:c==="sparks"?r()*.025:r()*.08,rot0:r()*Math.PI*2,rotSpd:h?(r()-.5)*1.4:(r()-.5)*4,drag:2.4,gravity:3.2,stretch:.08,dustAlpha:.4+r()*.2,kind:c},s.add(_),f.push(_)}i.userData.mainParticles=f;break}default:{const c=new J(new Xt(a*2.4,a*2.4),this.makeShaderMat(t,this.texSoftOrb,{ringMode:!0,scrollY:-.9}));s.add(c);break}}const l=this.buildSubEmitter(t,e);return l&&(i.add(l),i.userData.subGroup=l),i}buildMotes(t,e,i,s){const a=e.radius||1.4,o=Math.max(4,Math.min(80,Math.round(e.count||24))),r=i==="smoke"?this.texSmokePuff:i==="bubble"?this.texBubble:i==="cross"?this.texCross:i==="arrow"?this.texChevron:i==="star"?this.texStar:i==="petal"?this.texPetal:this.texSoftOrb,l=[];for(let c=0;c<o;c++){const h=new Nn(new _n({map:r,transparent:!0,blending:i==="smoke"?li:pe,depthWrite:!1})),d=s()*Math.PI*2,f=Math.sqrt(s())*a,u=i==="smoke"?1.25:i==="bubble"?.2:i==="cross"?.42:i==="arrow"?.32:i==="star"?.3:i==="petal"?.34:i==="snow"?.1:.2;l.push({sp:h,a:d,rr:f,sz:u*(.6+s()*.8),delay:s()*.62,life:i==="smoke"?.45+s()*.3:.3+s()*.18,h:.2+s()*1,rise:(i==="snow"?-1:1)*(1.4+s()*1.6),sway:.08+s()*.18,swayF:2+s()*4,spin:(s()-.5)*9,tw:s()*Math.PI*2,style:i}),t.add(h)}return l}updateMotes(t,e){for(const i of t){const s=(e-i.delay)/i.life;if(s<0||s>1){i.sp.visible=!1;continue}i.sp.visible=!0;let a,o,r;if(i.style==="smoke"){a=Math.cos(i.a)*(i.rr+s*.35),r=Math.sin(i.a)*(i.rr+s*.35),o=i.h+s*.25,i.sp.material.rotation=i.tw+s*i.spin*.08;const f=i.sz*(.8+s*.7);i.sp.position.set(a,o,r),i.sp.scale.set(f,f*.82,1),i.sp.material.opacity=Math.sin(s*Math.PI)*.55;continue}if(i.style==="bubble"){a=Math.cos(i.a)*i.rr+Math.sin(s*i.swayF+i.tw)*.05,r=Math.sin(i.a)*i.rr,o=.04+s*.35;const f=s>.85?1+(s-.85)*5:.5+s*.6;i.sp.position.set(a,o,r),i.sp.scale.set(i.sz*f,i.sz*f,1),i.sp.material.opacity=Math.min(1,s*8)*(s>.85?1-(s-.85)/.15:1);continue}if(i.style==="petal"){const f=i.a+s*5.5,u=i.rr*.4+s*i.rr*1.1+.3;a=Math.cos(f)*u,r=Math.sin(f)*u,o=.2+s*2.4+Math.sin(s*i.swayF+i.tw)*.15,i.sp.material.rotation=i.tw+s*i.spin}else i.style==="snow"?(a=Math.cos(i.a)*i.rr+Math.sin(s*i.swayF+i.tw)*i.sway,r=Math.sin(i.a)*i.rr+Math.cos(s*i.swayF+i.tw)*i.sway,o=3.4+s*i.rise*1.8):(a=Math.cos(i.a)*i.rr+Math.sin(s*i.swayF+i.tw)*i.sway,r=Math.sin(i.a)*i.rr+Math.cos(s*i.swayF+i.tw)*i.sway,o=.1+s*i.rise*(i.style==="arrow"||i.style==="cross"?1.2:1));i.sp.position.set(a,Math.max(.03,o),r);const l=i.style==="star"?.65+.35*Math.sin(s*18+i.tw):1,c=i.style==="arrow"||i.style==="cross"?Math.min(1,s*5):1,h=i.sz*c*l;i.sp.scale.set(h,h,1);const d=Math.min(1,s*6)*(1-Math.pow(s,2.2));i.sp.material.opacity=d}}rebuildLightning(t,e,i){const s=t.userData.mainGroup;for(const f of[...s.children])s.remove(f),f.geometry&&f.geometry.dispose(),f.material&&f.material.dispose();const a=t.userData.lightning,o=gr(a.seed*977+i*131+7),r=e.radius||1.4,l=5.2,c=new gt(e.colorCore||"#ffffff").multiplyScalar(2.6),h=new gt(e.colorMain||"#8fd3ff").multiplyScalar(1.6),d=(f,u,_,v,m)=>{const p=[];for(let P=0;P<=v;P++){const A=P/v,y=new U().lerpVectors(f,u,A);if(P>0&&P<v){const E=.38*_*4*Math.sin(A*Math.PI);y.x+=(o()-.5)*E*1.8,y.z+=(o()-.5)*E*1.8}p.push(y)}const b=new Or(p,!1,"catmullrom",0),w=new J(new Pa(b,v*3,_*.35,5,!1),new Ei({color:c,transparent:!0,blending:pe,depthWrite:!1})),x=new J(new Pa(b,v*3,_,6,!1),new Ei({color:h,transparent:!0,opacity:.35,blending:pe,depthWrite:!1}));if(s.add(w,x),m>0){const P=1+Math.floor(o()*2);for(let A=0;A<P;A++){const y=p[1+Math.floor(o()*(p.length-2))],E=y.clone().add(new U((o()-.5)*1.6,-.6-o()*1.2,(o()-.5)*1.6));d(y,E,_*.55,5,m-1)}}};for(let f=0;f<a.bolts;f++){const u=o()*Math.PI*2,_=a.bolts===1?0:Math.sqrt(o())*r,v=new U(Math.cos(u)*_,0,Math.sin(u)*_),m=new U(v.x+(o()-.5)*1.2,l,v.z+(o()-.5)*1.2);d(m,v,.06,12,1);const p=new J(new Xt(1.3,1.3),new Ei({map:this.texSoftOrb,color:h,transparent:!0,blending:pe,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.position.set(v.x,.04,v.z),s.add(p)}a.key=i}makeRibbonGeometry(t,e,i,s){const a=[],o=[],r=[];for(let c=0;c<=s;c++){const h=c/s,d=h*e,f=Math.cos(d)*t,u=Math.sin(d)*t;if(a.push(f,-i,u,f,i,u),o.push(h,0,h,1),c<s){const _=c*2;r.push(_,_+1,_+2,_+1,_+3,_+2)}}const l=new we;return l.setAttribute("position",new ie(a,3)),l.setAttribute("uv",new ie(o,2)),l.setAttribute("normal",new ie(new Array(a.length).fill(0).map((c,h)=>h%3===1?1:0),3)),l.setIndex(r),l}evalRockBounce(t,e){const i=t.grav,s=t.halfH,a=2*t.vy/i;if(e<=a)return{x:t.x0+t.vx*e,y:Math.max(s,s+t.vy*e-.5*i*e*e),z:t.z0+t.vz*e,spinning:!0};const o=e-a,r=t.vy*.28,l=2*r/i,c=t.x0+t.vx*a,h=t.z0+t.vz*a;return o<=l?{x:c+t.vx*.45*o,y:Math.max(s,s+r*o-.5*i*o*o),z:h+t.vz*.45*o,spinning:!0}:{x:c+t.vx*.45*l,y:s,z:h+t.vz*.45*l,spinning:!1}}updateBillboardParticles(t,e,i,s){for(const a of t){const o=a.userData,r=(i-o.delay)/Math.max(.15,o.life);if(r<0||r>1){a.visible=!1;continue}if(a.visible=!0,o.kind==="inward"){const A=r*r,y=o.startR*(1-A),E=Math.cos(o.ang)*y,M=Math.max(.08,.85+o.elev*y*.65),S=Math.sin(o.ang)*y;a.position.set(E,M,S),is.set(e.x+E,e.y+M,e.z+S).project(this.camera),ks.set(e.x,e.y+.85,e.z).project(this.camera),a.material.rotation=Math.atan2(ks.y-is.y,ks.x-is.x)-Math.PI/2,a.scale.set(o.sz,o.sz*(1.4+A*2.6),1),a.material.opacity=Math.max(0,Math.min(1,Math.sin(r*Math.PI)*.95));continue}if(o.kind==="dust"){const A=1-Math.pow(1-r,3),y=o.vx*A*1.15,E=Math.min(.5,.14+Math.sin(r*Math.PI*.7)*.36),M=o.vz*A*1.15;a.position.set(y,E,M);const S=o.sz*(.75+A*1.45);a.scale.set(S,S*.78,1),a.material.rotation=o.rot0+o.rotSpd*r,a.material.opacity=Math.max(0,Math.min(.6,o.dustAlpha*(1-r*r)));continue}if(o.kind==="embers"){const A=o.vx*r*.55+Math.sin(r*7+o.rot0)*.18,y=.2+o.vy*r*1.35,E=o.vz*r*.55+Math.cos(r*7+o.rot0)*.18;a.position.set(A,y,E);const M=o.sz*(1-r*.55);a.scale.set(M,M,1),a.material.color.copy(this._spB).lerp(this._spC,r).multiplyScalar(1.35*(1-r*.4)),a.material.opacity=Math.max(0,Math.min(1,(1-r*r)*.92));continue}const l=o.drag||2.4,c=o.gravity||3.2,h=r*1.05,d=Math.exp(-l*h),f=(1-d)/l,u=o.vx*f,_=Math.max(.05,o.vy*f-.5*c*h*h),v=o.vz*f;a.position.set(u,_,v);const m=o.vx*d,p=o.vy*d-c*h,b=o.vz*d,w=Math.hypot(m,p,b);is.set(e.x+u,e.y+_,e.z+v).project(this.camera),ks.set(e.x+u+m*.08,e.y+_+p*.08,e.z+v+b*.08).project(this.camera),a.material.rotation=Math.atan2(ks.y-is.y,ks.x-is.x)-Math.PI/2;const x=o.sz*(1-r*.55),P=Math.max(1.35,1.2+w*(o.stretch||.08)*6.5);a.scale.set(x*1.15,x*P,1),r<.3?Bo.copy(this._spA).lerp(this._spB,r/.3):Bo.copy(this._spB).lerp(this._spC,(r-.3)/.7),a.material.color.copy(Bo).multiplyScalar(1.45*(1-r*.45)),a.material.opacity=Math.max(0,Math.min(1,s*(1-r*r)))}}evaluate(t,e){const i=this.animeStep?Math.floor(e/4)*4:e,s=t.some(r=>r.solo);let a=0;this._lightCol.setRGB(0,0,0),this.vfxRoot.scale.x=this.mirror?-1:1;let o=0;for(const r of t){const l=this.layerObjects.get(r.id);if(!l)continue;const c=r.visible!==!1&&(!s||r.solo),h=r.startFrame||0,d=Math.max(h+1,r.endFrame||60),f=r.speed||1,u=(i-h)*f,_=d-h;if(!c||u<0||u>_){l.visible=!1;continue}l.visible=!0;const v=u/_,m=u/60;r.phase==="impact"?o=Math.max(o,14*(1-v*.6)):r.phase==="dissipation"&&(r.type==="spike_halo"||r.type==="beam")?o=Math.max(o,7.5*Math.pow(1-v,1.6)):r.phase==="anticipation"&&(o=Math.max(o,3*v*v));const p=Math.max(.001,Oo(r.sizeOverLife,v)),b=Oo(r.alphaOverLife,v),w=Oo(r.erosionOverLife,v);cv(r.colorOverLife,v,Ii);const x=Math.max(0,Math.min(1,(r.opacity??.95)*b));if(this._glowCol.set(r.colorGlow||r.colorMain||"#ff6611"),this._spA.set(r.colorCore||"#ffffff"),this._spB.set(r.colorMain||"#ffe266"),this._spC.set(r.colorGlow||r.colorMain||"#ff6a14"),r.additive!==!1&&r.type!=="debris"){const y=/slash|crescent_wave/.test(r.type),E=(r.phase==="impact"?1.6:r.phase==="anticipation"?.6:1)*(y?.3:1),M=x*Math.min(2.5,r.coreBoost??1.5)*E;a+=M,this._lightCol.add(this._layerCol.copy(Ii).multiplyScalar(M))}const P=l.userData.forwardMove?v*3.2:0;l.position.set((r.posX||0)+P,r.posY||0,r.posZ||0);const A=l.userData.mainGroup;if(l.userData.billboard?A.quaternion.copy(this.camera.quaternion):l.userData.noSpin?A.rotation.set((r.rotX||0)*Math.PI/180,(r.rotY||0)*Math.PI/180,(r.rotZ||0)*Math.PI/180):r.type==="spike_halo"?(A.rotation.set((r.rotX||0)*Math.PI/180,(r.rotY||0)*Math.PI/180,((r.rotZ||0)+(r.spinY||0)*v*2)*Math.PI/180),l.userData.counterRing&&(l.userData.counterRing.rotation.z=-((r.spinY||22)*v*3.4*Math.PI)/180)):A.rotation.set((r.rotX||0)*Math.PI/180,((r.rotY||0)+(r.spinY||0)*v*2)*Math.PI/180,(r.rotZ||0)*Math.PI/180),l.userData.anticipationCore){const y=l.userData.anticipationCore;y.quaternion.copy(this.camera.quaternion);const E=v>=.78?(v-.78)/.22:0,M=E*E,S=v<.78?.35+v/.78*.65:1+M*.6,R=v<.78?.7+v/.78*.3:1+M*1.5;y.scale.setScalar(S),y.material.uniforms.uCoreBoost.value=R,y.material.uniforms.uAlpha.value=Math.min(1,.15+v*v*.85),y.material.uniforms.uColorMain.value.copy(Ii)}if(l.userData.telegraph){const y=l.userData.telegraph,E=Math.min(1,v/.85);y.fill.scale.setScalar(Math.max(.02,E));const M=v>=.85?1-(v-.85)/.15:0;y.fill.material.uniforms.uCoreBoost.value=.9+M*2.2,y.rim.material.uniforms.uCoreBoost.value=1.2+M*1.5}if(l.userData.ribbons)for(const y of l.userData.ribbons)y.mesh.rotation.y=-(y.phase+m*y.speed);if(l.userData.impactGround){const y=l.userData.impactGround;y.children[0].scale.setScalar(.3+v*1.45),y.children[1].scale.setScalar(.7+v*.65),y.children.forEach(E=>{E.material.uniforms.uAlpha.value=x*.85,E.material.uniforms.uColorMain.value.copy(Ii)})}if(l.userData.lightning){const y=Math.floor(u/3);l.userData.lightning.key!==y&&this.rebuildLightning(l,r,y);const E=.55+.45*gr(y*31+5)();A.scale.setScalar(1),A.traverse(M=>{var S;M.material&&!M.material.uniforms&&(M.material.opacity=x*E*(M.material.map?.8:((S=M.geometry.parameters)==null?void 0:S.radius)>.03?.35:1))})}else if(l.userData.swords){A.scale.setScalar(1);for(const y of l.userData.swords){const E=v-y.delay,M=.09;if(E<0){y.sg.visible=!1,y.ring.visible=!1;continue}y.sg.visible=!0;const S=Math.min(1,E/M),R=(1-S*S)*6.5-(S>=1?y.sink:y.sink*S);y.sg.position.set(y.x,R,y.z),y.sg.rotation.set(y.tilt,y.yaw,y.tilt*.5);const I=Math.max(0,E-M);y.ring.visible=S>=1&&I<.22,y.ring.visible&&(y.ring.position.set(y.x,.04,y.z),y.ring.scale.setScalar(.3+I*5),y.ring.material.uniforms.uAlpha.value=x*(1-I/.22));const D=x*(S<1?1:Math.max(0,1-Math.max(0,I-.25)*3));y.sg.children.forEach(z=>{z.material.uniforms.uAlpha.value=D,z.material.uniforms.uTime.value=m,z.material.uniforms.uColorMain.value.copy(Ii),z.material.uniforms.uColorGlow.value.copy(this._glowCol),z.material.uniforms.uErosion.value=S<1?.04:w}),y.ring.material.uniforms.uColorMain.value.copy(Ii)}r.phase!=="impact"&&(o=Math.max(o,6*x))}else if(l.userData.meteor){const y=l.userData.meteor;A.scale.setScalar(1);const E=.32,M=new U(-1*4.2,5.6,-0*4.2),S=Math.min(1,v/E),R=Math.pow(S,1.6),I=new U().lerpVectors(M,new U(0,y.rockR*.4,0),R),D=v>=E;y.rock.visible=!D||v<E+.06,y.rock.position.copy(I),y.rock.rotation.set(m*4,m*3,0),y.shell.visible=!D,y.shell.position.copy(I),y.shell.quaternion.copy(this.camera.quaternion),y.shell.material.uniforms.uAlpha.value=x,y.shell.material.uniforms.uTime.value=m,y.shell.material.uniforms.uColorMain.value.copy(Ii),y.shell.material.uniforms.uColorGlow.value.copy(this._glowCol);for(let z=0;z<y.trail.length;z++){const O=y.trail[z],B=(z+1)*.035,Z=Math.max(0,R-B*(.6+S));O.visible=!D||v<E+.1,O.position.lerpVectors(M,new U(0,y.rockR*.4,0),Z);const Y=1-z/y.trail.length,nt=y.rockR*(3.2*Y+.6);O.scale.set(nt,nt,1),O.material.color.copy(z<3?Ii:this._glowCol).multiplyScalar(1.4*Y+.2),O.material.opacity=x*Y*(D?Math.max(0,1-(v-E)/.1):1)}D||(o=Math.max(o,5+8*S))}else if(l.userData.crystals){A.scale.setScalar(p);for(const y of l.userData.crystals){const E=Math.max(0,Math.min(1,(v-y.delay)/.07));y.pivot.scale.setScalar(Math.max(.001,E*(2-E)))}}else if(l.userData.projectiles){A.scale.setScalar(1);const y=.45,E=(M,S)=>{const R=Math.max(0,Math.min(1,S)),I=M.spread*(1-R)+Math.sin(R*Math.PI*3+M.phase)*M.wave*(1-R);return[-4.2*(1-R),.9+Math.sin(R*Math.PI)*.35,I]};for(const M of l.userData.projectiles){const S=(v-M.delay)/y,R=S>=0&&S<1;if(M.head.visible=R,R){const[I,D,z]=E(M,S);M.head.position.set(I,D,z);const[O,B,Z]=E(M,S+.02);M.head.lookAt(is.set(O,B,Z).applyMatrix4(A.matrixWorld)),M.head.rotateY(-Math.PI/2),M.glow.quaternion.copy(M.head.quaternion).invert().multiply(this.camera.quaternion),M.glow.material.uniforms.uAlpha.value=x,M.glow.material.uniforms.uTime.value=m,M.glow.material.uniforms.uColorMain.value.copy(Ii),M.glow.material.uniforms.uColorGlow.value.copy(this._glowCol),M.head.children.forEach(Y=>{Y!==M.glow&&Y.material.uniforms&&(Y.material.uniforms.uAlpha.value=x,Y.material.uniforms.uTime.value=m,Y.material.uniforms.uColorMain.value.copy(Ii),Y.material.uniforms.uColorGlow.value.copy(this._glowCol))}),o=Math.max(o,4)}M.trail.forEach((I,D)=>{const z=S-(D+1)*.03,O=S>=0&&z>=0&&z<1&&S<1.25;if(I.visible=O,!O)return;const[B,Z,Y]=E(M,z);I.position.set(B,Z,Y);const nt=1-D/M.trail.length,ct=(r.radius||1)*(.75*nt+.12);I.scale.set(ct,ct,1),I.material.color.copy(D<3?this._spA:D<9?this._spB:this._spC).multiplyScalar(1.5*nt+.2),I.material.opacity=x*nt*(S>=1?Math.max(0,1-(S-1)/.25):1),I.material.rotation=D*.7})}}else if(l.userData.motes){A.scale.setScalar(1),this.updateMotes(l.userData.motes,v);for(const y of l.userData.motes)y.style==="smoke"?y.sp.material.color.copy(this._glowCol).multiplyScalar(.7).addScalar(.06):y.sp.material.color.copy(Ii).multiplyScalar(1.6),y.sp.material.opacity*=x}else if(l.userData.debris&&l.userData.debris.length){A.scale.setScalar(1);const y=v*1.45,E=v>.78?Math.max(.01,1-(v-.78)/.22):1;for(const M of l.userData.debris){const S=M.userData,R=this.evalRockBounce(S,y);M.position.set(R.x,R.y,R.z),R.spinning&&M.rotation.set(S.rx*y,S.ry*y,S.rz*y),M.scale.setScalar(S.baseScale*E),M.material.emissiveIntensity=Math.max(0,1.65*(1-v))}}else l.userData.mainParticles?(A.scale.setScalar(1),this.updateBillboardParticles(l.userData.mainParticles,l.position,v,x)):r.type==="beam"||r.type==="tornado"||r.type==="helix_pillar"||r.type==="pillar_ring"?A.scale.set(p,1,p):r.type==="laser_ray"?A.scale.set(1,p,p):A.scale.setScalar(p);!l.userData.swords&&!l.userData.meteor&&!l.userData.projectiles&&A.traverse(y=>{const E=y.material;if(E)if(E.uniforms&&E.uniforms.uTime){E.uniforms.uTime.value=m;const M=y===l.userData.counterRing;E.uniforms.uAlpha.value=M?x*.5:x,E.uniforms.uErosion.value=w,E.uniforms.uColorMain.value.copy(Ii),E.uniforms.uColorGlow&&E.uniforms.uColorGlow.value.copy(this._glowCol),E.uniforms.uSweep&&(E.uniforms.uSweep.value=v)}else"opacity"in E&&!l.userData.mainParticles&&!l.userData.debris&&!l.userData.motes&&!l.userData.lightning&&!l.userData.meteor&&(E.opacity=x)}),l.userData.subGroup&&l.userData.subGroup.userData.subParts&&this.updateBillboardParticles(l.userData.subGroup.userData.subParts,l.position,v,r.opacity??.95)}this.impactLight.intensity=o,a>.001?(this.effectLight.color.copy(this._lightCol.multiplyScalar(1/a)),this.effectLight.intensity=Math.min(32,a*8)):this.effectLight.intensity=0}render(){this.controls.update();const t=this.shakeOffset,e=t.lengthSq()>1e-10;e&&(this.camera.position.add(t),this.camera.updateMatrixWorld()),this.composer.render(),e&&(this.camera.position.sub(t),this.camera.updateMatrixWorld())}}function Cr(n){const t=String(n||"#ffffff").replace("#",""),e=t.length===3?t.split("").map(o=>o+o).join(""):t.padEnd(6,"f"),i=parseInt(e.slice(0,2),16)||0,s=parseInt(e.slice(2,4),16)||0,a=parseInt(e.slice(4,6),16)||0;return`Color3.fromRGB(${i}, ${s}, ${a})`}function le(n,t=3){return Number((Number(n)||0).toFixed(t))}function Fs(n){return String(n||"").replace(/\\/g,"\\\\").replace(/"/g,'\\"')}function Vo(n,t=1,e=!1){const i=[...n||[{t:0,v:1},{t:1,v:0}]].sort((a,o)=>a.t-o.t);return i[0].t>0&&i.unshift({t:0,v:i[0].v}),i[i.length-1].t<1&&i.push({t:1,v:i[i.length-1].v}),`NumberSequence.new({ ${i.map(a=>{const o=e?Math.max(0,Math.min(1,1-a.v)):Math.max(0,a.v*t);return`NumberSequenceKeypoint.new(${le(a.t,3)}, ${le(o,3)})`}).join(", ")} })`}function dv(n){const t=[...n||[{t:0,hex:"#ffffff"},{t:1,hex:"#ffaa33"}]].sort((i,s)=>i.t-s.t);return t[0].t>0&&t.unshift({t:0,hex:t[0].hex}),t[t.length-1].t<1&&t.push({t:1,hex:t[t.length-1].hex}),`ColorSequence.new({ ${t.map(i=>`ColorSequenceKeypoint.new(${le(i.t,3)}, ${Cr(i.hex)})`).join(", ")} })`}function zh(n){const t=n.fps||60,e=n.name||"CustomVfx",i=e.replace(/[^a-zA-Z0-9_]/g,"")||"CustomVfx",a=(n.layers||[]).filter(o=>o.visible!==!1).map(o=>{const r=le((o.startFrame||0)/t),l=le(Math.max(.03,((o.endFrame||60)-(o.startFrame||0))/(t*(o.speed||1)))),c=o.subEmitter||{},h=c.kind==="dust",d=c.kind==="sparks",f=c.kind==="inward",u=[];o.type==="debris"&&(u.push("			-- NOTE (Roblox): Fresnel rim light (rimPower/rimIntensity) has no native MeshPart shader; approximate with orange Highlight OutlineTransparency or PointLight at impact."),u.push("			-- NOTE (Roblox): Crack-only emissive uses a SurfaceAppearance EmissiveMask/ColorMap texture on a MeshPart.")),(o.type==="spike_halo"||o.type==="ring")&&u.push("			-- NOTE (Roblox): Angular-noise ring gaps & tip-inward smoothstep erosion require a Flipbook Texture on ParticleEmitter (FlipbookMode.OneShot) or animated Beam texture."),o.type==="hex_shield"&&u.push("			-- NOTE (Roblox): Voronoi crack dome = hemisphere MeshPart (ForceField material or SurfaceAppearance ColorMap of the crack texture) + Highlight for the fresnel rim; base ring = ground Decal/Beam ring."),o.type==="orbit_rings"&&u.push("			-- NOTE (Roblox): Accent ribbons = Trail on 2 Attachments orbiting the centre (Trail.WidthScale tapers the tail, LightEmission = 1)."),d&&(c.stretch??.08)>0&&u.push("			-- NOTE (Roblox): Velocity-stretch maps to ParticleEmitter.Orientation = Enum.ParticleOrientation.VelocityParallel + ParticleEmitter.Squash (closest native equivalent).");const _=((c.sizeMin??.1)+(c.sizeMax??.28))*.5*3,v=h?1.5:c.kind==="embers"?8:f?0:-(Math.abs(c.gravity??3.2)*3);return`		{
${u.length?u.join(`
`)+`
`:""}			name = "${Fs(o.name)}",
			type = "${Fs(o.type)}",
			phase = "${Fs(o.phase||"dissipation")}",
			delay = ${r},
			duration = ${l},
			colorCore = ${Cr(o.colorCore)},
			colorMain = ${Cr(o.colorMain)},
			colorGlow = ${Cr(o.colorGlow)},
			opacity = ${le(o.opacity??.95,2)},
			sizeOverLife = ${Vo(o.sizeOverLife,1,!1)},
			transparencyOverLife = ${Vo(o.alphaOverLife,1,!0)},
			erosionOverLife = ${Vo(o.erosionOverLife,1,!1)}, -- NOTE: map to FlipbookLayout/Transparency in Roblox
			colorOverLife = ${dv(o.colorOverLife)},
			coreBoost = ${le(o.coreBoost??1.5,2)}, -- <= 1.0 disables Bloom in Roblox (LightEmission / Brightness)
			additive = ${o.additive!==!1?"true":"false"},
			offset = Vector3.new(${le((o.posX||0)*3)}, ${le((o.posY||0)*3)}, ${le((o.posZ||0)*3)}),
			rotation = Vector3.new(${le(o.rotX)}, ${le(o.rotY)}, ${le(o.rotZ)}),
			spinY = ${le(o.spinY)},
			radius = ${le((o.radius||1.4)*3)},
			count = ${Math.max(1,Math.round(o.count||8))},
			arcDeg = ${le(o.arcDeg??200)},
			slashThick = ${le(o.slashThick??.32)},
			projWave = ${le((o.projWave||0)*3)},
			flashStyle = "${Fs(o.flashStyle||"star_asymmetric")}",
			noiseStrength = ${le(o.noiseStrength??.55)},
			-- Debris / Rim / Physics params (mapped to Workspace gravity & Highlight rim approximation)
			gravity = ${le((o.gravity??-18)*3)},
			bounceRestitution = ${o.type==="debris"?.28:0},
			sizeVariance = 0.5, -- ±50% random size variance
			rimPower = ${le(o.rimPower??3,2)},
			rimIntensity = ${le(o.rimIntensity??.6,2)},
			subEmitter = {
				enabled = ${c.enabled?"true":"false"},
				kind = "${Fs(c.kind||"sparks")}",
				count = ${Math.round(c.count||48)},
				emberCount = ${Math.round(c.emberCount||0)},
				lightEmission = ${h?0:1}, -- 0 = Normal blending (dust), 1 = Additive (sparks/embers)
				orientation = "${d||f?"VelocityParallel":"FacingCamera"}", -- Enum.ParticleOrientation
				squash = ${d?le((c.stretch??.08)*10,2):0}, -- ParticleEmitter.Squash (approximates velocity stretch)
				drag = ${le(c.drag??(h?4.2:2.4),2)}, -- ParticleEmitter.Drag
				acceleration = Vector3.new(0, ${le(v,2)}, 0), -- ParticleEmitter.Acceleration (light gravity / ember rise)
				speed = NumberRange.new(${le((c.speedMin??1.6)*3)}, ${le((c.speedMax??4.2)*3)}),
				size = NumberRange.new(${le(_*.5)}, ${le(_*1.5)}), -- ±50% size variance
				lifetime = NumberRange.new(${le(c.lifeMin??.4)}, ${le(c.lifeMax??.95)}),
				rotSpeed = NumberRange.new(${h?-80:-180}, ${h?80:180}),
			},
		},`});return`--!strict
-- Generated by Ember VFX Studio (AAA Game-VFX Layer Lab)
-- Native Roblox NumberSequence, ColorSequence, ParticleEmitter Drag/Squash/VelocityParallel!
-- Usage in Client:
--   local VfxPlayer = require(script.Parent.VfxPlayer)
--   VfxPlayer.Play("${i}", rootPart.CFrame)

return {
	name = "${Fs(e)}",
	fps = ${t},
	totalDuration = ${le((n.totalFrames||120)/t)},${uv(n.baked,n.bakeId,t)}
	layers = {
${a.join(`
`)}
	},
}
`}function uv(n,t,e){if(!n||!t)return"";const i={ground:"g",swing:"s",upright:"u"},s=[];for(const[a,o]of Object.entries(i)){const r=n[a];r&&s.push(`		${a} = { key = "${t}_${o}", size = ${le(r.size*3)}, height = ${le(r.centerY*3)}, forward = ${le((r.forward||0)*3)}, tiltX = ${le(r.tiltX||0)}, tiltZ = ${le(r.tiltZ||0)}, delay = ${le(r.startFrame/e)}, duration = ${le(Math.max(1,r.endFrame-r.startFrame)/e)} },`)}return s.length===0?"":`
	-- 4x4 flipbooks baked from the studio render (UploadedAssets.Baked); played when uploaded
	baked = {
${s.join(`
`)}
	},`}const $t=60,Ut=Math.PI*2,qt=.55,ia=[{id:"star_verdict",name:"Star Verdict",th:"คำพิพากษาดารา",accent:"#ffc35a",note:"วงเวท → เส้นกลุ่มดาว → วงแหวนซ้อนฟ้า → ลำแสงลง"},{id:"lotus_domain",name:"Lotus Domain",th:"อาณาเขตดอกบัว",accent:"#d38bff",note:"รอยแตกลาม → ดอกบัว 3D บาน → ระเบิดเป็นโดม"},{id:"cinder_nova",name:"Cinder Nova",th:"ระเบิดถ่านเพลิง",accent:"#ff7a2a",note:"ถ่านดูดเข้า → วาบ + คลื่น 3 ชั้น + ไอร้อน + ควัน"},{id:"frost_bloom",name:"Frost Bloom",th:"ผลึกน้ำแข็งบาน",accent:"#7fd4ff",note:"ผลึกงอกเป็นวง → แตกกระจาย + หิมะประกาย"},{id:"crimson_waltz",name:"Crimson Waltz",th:"ระบำดาบโลหิต",accent:"#ff4d6d",note:"รอยฟัน 7 ครั้งหมุนรอบตัว → ฟันวงใหญ่ปิดท้าย"},{id:"sanctum_ward",name:"Sanctum Ward",th:"โล่วิหาร",accent:"#ffcf6b",note:"โดมหกเหลี่ยมงอก + คลื่นพลัง → แตกเป็นประกาย"},{id:"knell_thunder",name:"Knell Thunder",th:"ฟ้าผ่าระฆัง",accent:"#9aa4ff",note:"วงเวทบนฟ้า → สายฟ้าผ่าทีละจุด → ผ่าใหญ่"},{id:"astral_vigil",name:"Astral Vigil",th:"ฝนดาวเฝ้ายาม",accent:"#8f7bff",note:"ใหม่ · เนบิวลาบนฟ้า → ฝนแสงตกเป็นสาย → ลำแสงใหญ่"},{id:"moth_requiem",name:"Moth Requiem",th:"บทสวดผีเสื้อกลางคืน",accent:"#ff6fa8",note:"ใหม่ · ตราผีเสื้อ → ฝูงผีเสื้อหมุนเกลียว → แตกฝูง"},{id:"moonwell",name:"Moonwell",th:"บ่อจันทรา",accent:"#6fb8ff",note:"ใหม่ · ดวงจันทร์ดูดแสงเข้า → ยุบ → ระเบิดเป็นเปลือกแสง"},{id:"penitent_maelstrom",name:"Penitent Maelstrom",th:"วังวนผู้บาป",accent:"#ff2a2a",note:"ใหม่ · หมึกดำ-แดงหมุนเป็นกรวย → ระเบิดหมึก"},{id:"choir_mist",name:"Choir Mist",th:"หมอกคณะขับร้อง",accent:"#ff7ad9",tag:"หมอกสี",note:"ใหม่ · หมอกหลากสีไหลออกตามพื้น → เมฆ 3 มิติหมุนวน มีดวงไฟข้างใน → ประสานเสียงดันหมอกออก"},{id:"censer_rite",name:"Censer Rite",th:"พิธีกระถางกำยาน",accent:"#c98bff",tag:"ควัน",note:"ใหม่ · กำยานลุกเป็นถ่าน → ควันม่วงพวยเป็นเกลียว → กระถางสั่นพ่นวงควันแผ่ออก"},{id:"judgement_cut",name:"Judgement Cut",th:"ตัดสินพิพากษา (หยุดเวลา)",accent:"#bcd8ff",tag:"เล่นกับจอ",note:"ใหม่ · หยุดเวลา ภาพซีดเย็น → รอยฟันตรงพาดทั้งจอนับสิบเส้น → เก็บดาบ 'คลิก' → จอแตกเป็นเศษร่วงลง สีกลับมา"},{id:"rift_cleave",name:"Rift Cleave",th:"ฟันผ่ามิติ",accent:"#b48cff",tag:"เล่นกับจอ",note:"ใหม่ · ฟันเฉียงทั้งจอ → หยุดภาพ → จอแยกเป็นสองซีกเห็นมิติอีกฝั่ง → ปิดกลับพร้อมแรงระเบิด"},{id:"rift_maw",name:"Rift Maw",th:"ปากมิติ",accent:"#a070ff",tag:"เล่นกับจอ",note:"ใหม่ · ท่ากลาง (จุดเมาส์) · เส้นผมแสงขีดกลางอากาศ → ฉีกเป็นรูมิติ ดูดประกายเข้าไป → หุบปิดดังปัง"},{id:"rift_snap",name:"Rift Snap",th:"ดีดมิติ",accent:"#c2a2ff",tag:"เล่นกับจอ",note:"ใหม่ · ท่าเล็ก (จุดเมาส์) · รอยแยกสั้นเปิดแวบเดียว → ดีดปิดพร้อมสะเก็ด"},{id:"sky_parting",name:"Sky Parting",th:"หมัดแหวกอากาศ",accent:"#7fe8ff",tag:"เล่นกับจอ",note:"ใหม่ · ดูดลม → พุ่งหมัดแหวกภาพทั้งแนวออกสองข้าง → ปลายทางระเบิด"},{id:"glass_requiem",name:"Glass Requiem",th:"บทเพลงกระจกแตก",accent:"#ff4a5e",tag:"เล่นกับจอ",note:"ใหม่ · ฟันกากบาท → จอแตกเป็นกระจกใยแมงมุมทั้งจอ ภาพหยุดและซีด → เศษร่วงช้าๆ ทีละชิ้น ช่องที่หลุดเห็นฉากจริงสีเดิม"},{id:"vesper_gale",name:"Vesper Gale",th:"ดาบลมสนธยา",accent:"#5fffe0",tag:"ฟันดาบ",note:"ใหม่ · ง้างดาบ → ฟันคลื่นลมจันทร์เสี้ยวพุ่งไปข้างหน้า → ปะทะเป้า"},{id:"penance_slam",name:"Penance Slam",th:"ทุบพื้นไถ่บาป",accent:"#ff9a3c",tag:"กระแทกพื้น",note:"ใหม่ · กระโดดดิ่งลง → หยุดภาพ → พื้นแตก หินกระเด็น ฝุ่นวง → แรงสั่นตาม"},{id:"flash_step",name:"Flash Step",th:"ก้าวสายฟ้า",accent:"#7fb2ff",tag:"พุ่งชน",note:"ใหม่ · พุ่งทะลุเป็นเส้นฟ้าผ่า → ภาพติดตา → รอยฟันโผล่ตามทีหลัง + เฟรมกลับสี"},{id:"ember_volley",name:"Ember Volley",th:"ห่าธนูถ่านเพลิง",accent:"#ff6a1a",tag:"ยิงไกล",note:"ใหม่ · ยิงลูกไฟโค้งเป็นห่า → ตกระเบิดทีละลูก → ลูกใหญ่ปิดท้าย"},{id:"red_verdict",name:"Red Verdict",th:"ตัดสินโลหิต (คริติคอล)",accent:"#ff3048",tag:"คริติคอล",note:"ใหม่ · เส้นความเร็วรวมจุด → ฟันกากบาท → หยุดภาพ + กลับสี + จอร้าว → เศษแตก"},{id:"cmp_oath_cleave",small:1,name:"เทียบ: Oath Cleave",th:"ฟันด้วยโค้ด vs ด้วยรูป",accent:"#ffd27a",tag:"เปรียบเทียบ",note:"ท่าเดียวกัน มุมเดียวกัน ตำแหน่งเดียวกัน · ซ้าย = รอยฟันที่โค้ดสร้าง (เส้นโค้ง 3D) · ขวา = รอยฟันจากรูปวาดซ้อนหลายชั้น (แสงฟุ้ง / ตัวรอยที่สลายตามลาย / แกนขาวร้อน / ฝุ่นประกาย) — ไม่มีเส้นโค้ดปนเลย"},{id:"cmp_twin_flurry",small:1,name:"เทียบ: Twin Flurry",th:"ฟันคู่ โค้ด vs รูป",accent:"#ff6f8f",tag:"เปรียบเทียบ",note:"ฟัน 3 ครั้ง มุมเดียวกัน · ซ้าย = โค้ด · ขวา = รูปวาดซ้อนชั้น"},{id:"cmp_shield_bash",small:1,name:"เทียบ: Shield Bash",th:"กระแทกโล่ โค้ด vs รูป",accent:"#ffcf6b",tag:"เปรียบเทียบ · รูปชุดใหม่",note:"ซ้าย = วงโค้ด · ขวา = แฉกแสง impact_burst + วงคลื่น shock_ring 2 ชั้น + เศษหิน debris_chunks"},{id:"cmp_ember_bolt",small:1,name:"เทียบ: Ember Bolt",th:"ลูกไฟ โค้ด vs รูป",accent:"#ff7a2a",tag:"เปรียบเทียบ · รูปชุดใหม่",note:"จังหวะระเบิด · ขวา = แฉกแสง + ลิ้นไฟ flame_single 3 ลิ้น + ควันเส้น smoke_wisp"},{id:"cmp_parry_flash",small:1,name:"เทียบ: Parry Flash",th:"ปัดป้อง โค้ด vs รูป",accent:"#ffe7a6",tag:"เปรียบเทียบ · รูปชุดใหม่",note:"ขวา = ดาวประกาย light_star + แฉกแสง + วงคลื่น"},{id:"cmp_perfect_dodge",small:1,name:"เทียบ: Perfect Dodge",th:"หลบเฉียด โค้ด vs รูป",accent:"#7fe8ff",tag:"เปรียบเทียบ · รูปชุดใหม่",note:"ขวา = เส้นลม wind_gust 3 ชั้นแทนเส้นความเร็วโค้ด"},{id:"cmp_moth_requiem",small:1,name:"เทียบ: Moth Requiem",th:"ผีเสื้อ โค้ด vs รูป",accent:"#ff6fa8",tag:"เปรียบเทียบ · รูปชุด 3",note:"ขวา = ผีเสื้อกลางคืนวาด (ยังกระพือ/บินแยกตัวเหมือนเดิม)"},{id:"ember_bolt",small:1,name:"Ember Bolt",th:"ลูกไฟ (Pyro Lv.1)",accent:"#ff7a2a",tag:"ท่าเล็ก · ไฟ",note:"ท่าพื้นฐาน · ยิงลูกไฟตรง → ระเบิดเล็ก"},{id:"ember_split",small:1,name:"Ember Split",th:"ลูกไฟแตก 3 ลูก (อัพเกรด)",accent:"#ff7a2a",tag:"ท่าเล็ก · ไฟ",note:"การ์ดอัพเกรด · ลูกไฟเดิม แต่ยิง 3 ลูกเป็นพัด"},{id:"burn_patch",small:1,name:"Burn Patch",th:"วงไฟไหม้พื้น (อัพเกรด)",accent:"#ff7a2a",tag:"ท่าเล็ก · ไฟ",note:"การ์ดอัพเกรด · ลูกไฟตกแล้วทิ้งวงไฟเผาต่อ 2 วิ"},{id:"frost_lance",small:1,name:"Frost Lance",th:"หอกน้ำแข็ง (Cryo)",accent:"#7fd4ff",tag:"ท่าเล็ก · น้ำแข็ง",note:"ท่าพื้นฐาน · หอกน้ำแข็งพุ่งเร็ว → แตกเป็นเศษ"},{id:"chill_nova",small:1,name:"Chill Nova",th:"วงเย็นรอบตัว (Cryo)",accent:"#7fd4ff",tag:"ท่าเล็ก · น้ำแข็ง",note:"สกิลรอบตัว · คลื่นเย็นแผ่ออก ทำให้ช้า"},{id:"oath_cleave",small:1,name:"Oath Cleave",th:"ฟันหนัก (Knight)",accent:"#ffcf6b",tag:"ท่าเล็ก · ดาบ",note:"ตีหนัก · ฟันกว้าง 1 ครั้ง + หยุดภาพสั้น"},{id:"shield_bash",small:1,name:"Shield Bash",th:"กระแทกโล่ (Knight)",accent:"#ffcf6b",tag:"ท่าเล็ก · โล่",note:"กระแทกโล่ → คลื่นทองดันไปข้างหน้า"},{id:"vow_brand",small:1,name:"Vow Brand",th:"ตราคำสาบาน (Knight)",accent:"#ffcf6b",tag:"ท่าเล็ก · ศักดิ์สิทธิ์",note:"ตราใต้ศัตรู → นับถอยหลัง → เสาแสงสั้น"},{id:"twin_flurry",small:1,name:"Twin Flurry",th:"ฟันคู่รัว (Dancer)",accent:"#ff4d6d",tag:"ท่าเล็ก · มีดคู่",note:"คอมโบเบา · ฟันสลับ 3 ครั้งเร็วๆ"},{id:"backstep_knives",small:1,name:"Backstep Knives",th:"ถอยปามีด (Dancer)",accent:"#ff4d6d",tag:"ท่าเล็ก · มีดคู่",note:"ถอยหลัง (ภาพติดตา) → ปามีด 3 เล่ม"},{id:"bleed_mark",small:1,name:"Bleed Mark",th:"แผลเลือดไหล (ติดสถานะ)",accent:"#ff3048",tag:"ท่าเล็ก · เลือด",note:"เอฟเฟคตอนติดสถานะ · รอยฟันกากบาท + เลือดหยด"},{id:"note_shot",small:1,name:"Note Shot",th:"ยิงโน้ต (Bard)",accent:"#ffb45a",tag:"ท่าเล็ก · เสียง",note:"ท่าพื้นฐาน · โน้ตพุ่งเป็นคลื่นเสียง → วงเสียงที่เป้า"},{id:"chord_ring",small:1,name:"Chord Ring",th:"วงคอร์ด 3 จังหวะ (Bard)",accent:"#c98bff",tag:"ท่าเล็ก · เสียง",note:"สกิลรอบตัว · วงเสียงเต้น 3 จังหวะ"},{id:"static_chain",small:1,name:"Static Chain",th:"สายฟ้าลูกโซ่ (augment)",accent:"#7fb2ff",tag:"ท่าเล็ก · proc",note:"ตอนติด proc · ฟ้าผ่ากระโดดต่อกัน 4 เป้า"},{id:"parry_flash",small:1,name:"Parry Flash",th:"ปัดป้องสำเร็จ",accent:"#ffe7a6",tag:"ท่าเล็ก · ระบบ",note:"ทุกคลาส · วาบขาวทอง + ประกายสาด + หยุดภาพ"},{id:"perfect_dodge",small:1,name:"Perfect Dodge",th:"หลบเฉียด",accent:"#7fe8ff",tag:"ท่าเล็ก · ระบบ",note:"ทุกคลาส · ภาพติดตา + เส้นความเร็ว"},{id:"rime_trail",name:"Rime Trail",th:"รอยน้ำค้างแข็ง (Cryo พุ่ง)",accent:"#9fdcff",tag:"จากคลิป · น้ำแข็ง",note:"ใหม่ · พุ่งเป็นเส้นโค้ง ทิ้งรอยน้ำแข็ง+หมอกบนพื้น หนามน้ำแข็งโผล่ตามทาง → ปลายทางผลึกบาน → แตก"},{id:"hoarfrost_field",name:"Hoarfrost Field",th:"ทุ่งหนามน้ำแข็ง",accent:"#7fd4ff",tag:"จากคลิป · น้ำแข็ง",note:"ใหม่ · หอกน้ำแข็งตกปัก → หนามน้ำแข็งงอกเป็นวงลามออกไป + จอค่อยๆ เย็นจนเป็นฝ้าน้ำแข็ง → แตกพร้อมกัน แล้วจอคลายความเย็น"},{id:"snowbloom_field",name:"Snowbloom Field",th:"ทุ่งดอกไม้หิมะ",accent:"#bfe6ff",tag:"จากรูป · น้ำแข็ง",note:"ใหม่ · เคาะไม้เท้า → ดอกไม้น้ำแข็งงอกเป็นวงลามออกไป ไหวตามลม + กลีบหิมะปลิว + ขอบจอมีกิ่งน้ำแข็งงอก → ค่อยๆ สลายเป็นผงหิมะ"},{id:"vesper_clock",name:"Vesper Clock",th:"นาฬิกาสายัณห์ (ดาบ 12 เล่ม)",accent:"#ffcf6b",tag:"จากคลิป · ศักดิ์สิทธิ์",note:"ใหม่ · หน้าปัดเวทบนพื้น ดาบ 12 เล่มลอยเป็นวง → เข็มกวาด ดาบปักทีละเล่ม → ดาบยักษ์ตีบอกเวลาที่ 12"},{id:"storm_legs",name:"Tolling Storm",th:"พายุขาสายฟ้า",accent:"#7fb2ff",tag:"จากคลิป · สายฟ้า",note:"ใหม่ · ลูกพลังลอย มีสายฟ้าเป็นขา 8 ขาไต่บนพื้น เผาเป็นรอย → ทุกขาผ่าลงพร้อมกัน"},{id:"pyre_star",name:"Pyre Star",th:"ดาวกองไฟ",accent:"#ff6a1a",tag:"จากคลิป · ไฟ",note:"ใหม่ · หอกไฟปักกลาง → รอยแตกไฟเป็นรูปดาว 5 แฉก ลุกเป็นเปลวตามรอย + ฟันไฟที่ปลายแฉก + ขอบจอไฟลุก"},{id:"heaven_needle",name:"Heaven's Needle",th:"เข็มสวรรค์",accent:"#ff3048",tag:"จากคลิป · โลหิต",note:"ใหม่ · เป้าล็อก → เส้นแดงเส้นเดียวจากฟ้า → จุดนั้นยุบเป็นหลุมดำขอบแดง ลูกโลหิตลอยขึ้น + ขอบจอเส้นเลือด"},{id:"blood_rosary",name:"Blood Rosary",th:"ลูกประคำโลหิต",accent:"#ff4d6d",tag:"จากคลิป · โลหิต",note:"ใหม่ · ลูกเลือด 7 ลูกโคจรรอบตัว → ยิงออกทีละลูก ตราใต้เป้าเติมทีละช่อง → ระเบิดตอนครบ"},{id:"gem_prism_horizon",gemini:1,name:"Prism Singularity",th:"เอกฐานปริซึมจักรวาล",accent:"#f472b6",tag:"Gemini · จักรวาล",note:"หลุมดำขอบฟ้าเหตุการณ์สีรุ้ง + วงแหวนไจโร 3 แกนยุบตัวเป็นจานมวลสาร → ระเบิดผลึกปริซึม 18 ชิ้นยิงเลเซอร์ตัดมิติ"},{id:"singularity_mid",gemini:1,name:"Event Well",th:"บ่อขอบฟ้า (หลุมดำท่ากลาง)",accent:"#e879f9",tag:"Gemini · จักรวาล",note:"ใหม่ · ท่ากลาง (จุดเมาส์) · หลุมดำเล็กลง ม้วนภาพรอบตัวเข้าไป → ระเบิดคลื่นกระแทก 2 ลูก → จานจักรวาลก่อตัวแล้วจาง"},{id:"singularity_small",gemini:1,name:"Mote Collapse",th:"ยุบจุด (หลุมดำท่าเล็ก)",accent:"#f0abfc",tag:"Gemini · จักรวาล",note:"ใหม่ · ท่าเล็ก (จุดเมาส์) · จุดดำยุบตัวแวบเดียว บิดภาพรอบๆ → ดีดออกเป็นคลื่นเล็ก 1 ลูก"},{id:"void_starfall",gemini:1,name:"Void Starfall",th:"ดาวตกจากความว่าง",accent:"#a78bfa",tag:"Gemini · จักรวาล",note:"ใหม่ · แรงบันดาลใจจากบอสดาวแห่งความว่าง · ช่องอวกาศดำเปิดกลางฟ้า → ลูกแรงโน้มถ่วง 3 ลูกตกลงมาดูดแล้วระเบิด → ฝนดาวตก → ดาวตกลูกใหญ่ปิดท้าย"},{id:"void_blink",gemini:1,name:"Void Blink",th:"ก้าวผ่านความว่าง",accent:"#c4b5fd",tag:"Gemini · จักรวาล",note:"ใหม่ · ท่าเล็ก · รอยแยกอวกาศเปิดตรงตัว ดูดแสงเข้าไปแล้วหุบ → อีกรอยเปิดที่ปลายทาง พ่นดาวออกมา"},{id:"starcloud",gemini:1,name:"Starcloud Mines",th:"เมฆดาวระเบิด",accent:"#8b5cf6",tag:"Gemini · จักรวาล",note:"ใหม่ · ท่ากลาง · เหวี่ยงทิ้งเมฆดาวมืด 5 ก้อนเป็นแนวโค้ง ลอยระยิบ → ระเบิดไล่ทีละก้อน"},{id:"astral_beam",gemini:1,name:"Astral Beam",th:"ลำแสงดาราว่าง",accent:"#a855f7",tag:"Gemini · จักรวาล",note:"ใหม่ · ท่าใหญ่ · ลูกดำดูดดาวชาร์จ → ยิงลำแสงดวงดาวกวาดพื้น → แนวที่กวาดระเบิดไล่ตาม"},{id:"gem_origami_gale",gemini:1,name:"Thousand Origami Gale",th:"พายุกระเรียนพันปีก",accent:"#fbbf24",tag:"Gemini · พู่กันทอง",note:"นกกระเรียนกระดาษ 3D กางปีกบิน 42 ตัวหมุนวนเป็นเกลียวคู่ + แพรหมึกดำขอบทอง → พุ่งชนกลางระเบิดพัดทองคำ"},{id:"gem_abyssal_leviathan",gemini:1,name:"Abyssal Biolume Maw",th:"เขี้ยวสมุทรเรืองแสง",accent:"#2effc8",tag:"Gemini · ทะเลลึก",note:"น้ำวนทะเลลึกเรืองแสง + ฟองอากาศสีรุ้ง → มังกรทะเลโปร่งแสง 3D พุ่งม้วนตัว 360° ขึ้นจากน้ำแล้วดำลงระเบิดมงกุฎคลื่น"}];function ve(n){let t=n>>>0||1;const e=()=>{t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296};return{f:e,range:(i,s)=>i+(s-i)*e(),int:(i,s)=>i+Math.floor(e()*(s-i+1))}}const pt=(n,t,e)=>Math.min(e,Math.max(t,n)),Qe=(n,t,e)=>n+(t-n)*e,N=n=>1-Math.pow(1-pt(n,0,1),3),vt=(n,t,e)=>pt(n/Math.max(t,.001),0,1)*pt((1-n)/Math.max(e,.001),0,1),xe=(n,t,e)=>Math.max(0,1-Math.abs(n-t)/e),$=(n,t,e)=>{const i=pt((e-n)/(t-n),0,1);return i*i*(3-2*i)};function Ee(n,t){if(t<=n[0][0])return n[0][1];for(let e=0;e<n.length-1;e++){const i=n[e],s=n[e+1];if(t<=s[0]){const a=pt((t-i[0])/Math.max(.001,s[0]-i[0]),0,1);return Qe(i[1],s[1],a*a*(3-2*a))}}return n[n.length-1][1]}const g=(n,t,e)=>new U(n,t,e),T=(n,t,e)=>new gt(n,t,e),Hs={};function fv(n){if(Hs[n])return Hs[n];const t=64,e=new Uint8Array(t*t*4);for(let s=0;s<t;s++)for(let a=0;a<t;a++){const o=(a+.5)/t*2-1,r=(s+.5)/t*2-1,l=Math.hypot(o,r);let c=0;if(n==="dot")c=Math.exp(-l*l*14)+Math.exp(-l*5)*.25;else if(n==="star")c=Math.exp(-l*9)+Math.exp(-Math.abs(r)*40)*Math.exp(-Math.abs(o)*3)+Math.exp(-Math.abs(o)*40)*Math.exp(-Math.abs(r)*3);else if(n==="streak")c=Math.exp(-Math.abs(o)*9)*pt(1-Math.abs(r),0,1)*(.6+.4*(1+r)*.5);else if(n==="petal"){const d=-r,f=.55*Math.pow(Math.max(0,1-d*d),.7)*(1-.35*(d+1)*.5),u=Math.abs(o)-f;c=pt(1-u*30,0,1)*(.55+.45*pt(-u*6,0,1))}else if(n==="moth"){const d=Math.abs(o),f=(w,x,P,A,y)=>{const E=Math.cos(y),M=Math.sin(y),S=d-w,R=r-x,I=(E*S-M*R)/P,D=(M*S+E*R)/A;return Math.hypot(I,D)-1},u=f(.42,-.22,.42,.34,.5),_=f(.3,.36,.26,.22,-.4),v=Math.hypot(o/.05,r/.42)-1,m=Math.min(u,_),p=Math.exp(-Math.pow(m/.08,2)),b=m<0?.45:0;c=Math.max(b+p*.75,v<0?1:0)}c*=1-$(.7,.97,Math.max(Math.abs(o),Math.abs(r)));const h=(s*t+a)*4;e[h]=e[h+1]=e[h+2]=255,e[h+3]=Math.round(pt(c,0,1)*255)}const i=new Sh(e,t,t,Ai);return i.generateMipmaps=!0,i.minFilter=yn,i.magFilter=Ni,i.needsUpdate=!0,Hs[n]=i,i}const Go={},pv=new Set(["energy_noise","fire_tongues","frost_crystals","ward_hex","paper_fold","water_caustics","water_flow","ink_ribbon","water_dragon_skin"]);function Ze(n){if(Go[n])return Go[n];const t=new Ag().load(new URL(Object.assign({})[`../textures/gen/${n}.png`],import.meta.url).href);return t.anisotropy=4,pv.has(n)&&(t.wrapS=t.wrapT=Ci),Go[n]=t,t}const mv=`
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
}`,L0=`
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
}`,gv=`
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
}`,vv=`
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
}`,_v=`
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
}`,xv=`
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
}`,yv=`
varying vec2 vUv; varying vec3 vN; varying vec3 vV;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vN = normalize(mat3(modelMatrix) * normal);
  vV = normalize(cameraPosition - wp.xyz);
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,bv=`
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
}`,Mv=`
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
}`,Sv=`
uniform float alpha; uniform vec3 color; varying vec2 vUv;
void main() {
  vec2 p = abs(vUv - 0.5) * 2.0;
  float e = max(p.x, p.y);
  gl_FragColor = vec4(color, smoothstep(0.55, 1.0, e) * alpha);
}`,Xi={slash_crescent:{cx:-.065,cy:.009,r:.277,am:-.071,lo:-1.557,hi:1.639},slash_wisp_trail:{cx:.047,cy:0,r:.282,am:-2.69,lo:-1.75,hi:1.583},slash_thin_arc:{cx:0,cy:.5,r:.582,am:-1.564,lo:-.612,hi:.602},slash_spark_arc:{cx:-.041,cy:.023,r:.279,am:-.596,lo:-1.578,hi:1.803}},wv=`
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
}`,Ev=`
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
}`,Av=`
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
}`;function Ws(){if(Hs.noise)return Hs.noise;const n=128,t=16,e=ve(1337),i=[];for(let l=0;l<t*t;l++)i.push(e.f());const s=(l,c)=>i[(c%t+t)%t*t+(l%t+t)%t],a=(l,c)=>{const h=Math.floor(l),d=Math.floor(c),f=l-h,u=c-d,_=f*f*(3-2*f),v=u*u*(3-2*u);return Qe(Qe(s(h,d),s(h+1,d),_),Qe(s(h,d+1),s(h+1,d+1),_),v)},o=new Uint8Array(n*n*4);for(let l=0;l<n;l++)for(let c=0;c<n;c++){const h=c/n*t,d=l/n*t;let f=a(h,d)*.55+a(h*2,d*2)*.3+a(h*4,d*4)*.15;const u=(l*n+c)*4;o[u]=o[u+1]=o[u+2]=Math.round(f*255),o[u+3]=255}const r=new Sh(o,n,n,Ai);return r.wrapS=r.wrapT=Ci,r.generateMipmaps=!0,r.minFilter=yn,r.magFilter=Ni,r.needsUpdate=!0,Hs.noise=r,r}const rn=`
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
}`,Tv=`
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
}`,Pv=`
attribute float bright;
varying vec2 vUv; varying float vB;
void main() { vUv = uv; vB = bright; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,Cv=`
uniform vec3 core_col; uniform vec3 glow_col; uniform float intensity;
varying vec2 vUv; varying float vB;
void main() {
  float d = abs(vUv.y * 2.0 - 1.0);
  float aa = max(fwidth(d), 1e-4);
  float core = 1.0 - smoothstep(0.16 - aa, 0.16 + aa, d);
  float glow = exp(-d * 4.5) * (1.0 - d);
  gl_FragColor = vec4((core_col * core + glow_col * glow * 0.8) * intensity * vB, 1.0);
}`,ic=`
varying vec2 vUv; varying vec3 vN; varying vec3 vV; varying vec3 vObj;
void main() {
  vUv = uv; vObj = position;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vN = normalize(normalMatrix * normal); vV = -mv.xyz;
  gl_Position = projectionMatrix * mv;
}`,Rv=`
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
}`,Lv=`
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
}`,Br=`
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
}`,Dv=`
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
}`,kv=`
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
}`,Fv=`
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
}`,Iv=`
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
}`,Uv=`
uniform sampler2D map; uniform float uMix;
varying vec2 vUv; varying vec4 vCol;
void main() {
  float a = texture2D(map, vUv).a * vCol.a;
  if (uMix > 0.5) gl_FragColor = vec4(vCol.rgb, a);
  else gl_FragColor = vec4(vCol.rgb * a, 1.0);
}`,zv=`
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
}`,Nv=`
varying vec3 vOrigin; varying vec3 vDir;
void main() {
  vOrigin = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;
  vDir = position - vOrigin;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Ov=`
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
}`;function zi(n,t,e=rn,i=!0){return new Qt({uniforms:t,vertexShader:e,fragmentShader:n,transparent:!0,depthWrite:!1,side:Me,blending:i?pe:li,toneMapped:!1})}const k=n=>({value:n}),Bv={uniforms:{tDiffuse:k(null),uRes:k(new at(1,1)),uRingA:k(Array.from({length:8},()=>new Zt)),uRingB:k(Array.from({length:8},()=>new Zt)),uRingN:k(0),uHaze:k(Array.from({length:4},()=>new Zt)),uHazeN:k(0),uTime:k(0),uBright:k(1),uInvert:k(0),uInvTint:k(new gt(1,1,1)),uCutA:k(Array.from({length:4},()=>new Zt)),uCutB:k(Array.from({length:4},()=>new Zt)),uCutN:k(0),uPartA:k(new Zt),uPartB:k(new Zt),uAberr:k(0),uShat:k(new Zt),uRiftCol:k(new gt(.7,.45,1)),uJL:k(Array.from({length:24},()=>new Zt)),uJ:k(new Zt),uPortA:k(new Zt),uPortB:k(new Zt),uPortC:k(new Zt),uShatFall:k(0),uShatAlpha:k(1),uDesat:k(0),uWell:k(new Zt),uShock:k([new Zt,new Zt,new Zt]),uWellB:k(new Zt),uDesatTint:k(new gt(.85,.9,1.05)),uVig:k(new Zt),uVigTex:k(null),uVigCol:k(new gt(1,.4,.1))},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
uniform sampler2D tDiffuse; uniform vec2 uRes;
uniform vec4 uRingA[8]; uniform vec4 uRingB[8]; uniform int uRingN;
uniform vec4 uHaze[4]; uniform int uHazeN; uniform float uTime; uniform float uBright;
uniform float uInvert; uniform vec3 uInvTint;
uniform vec4 uCutA[4]; uniform vec4 uCutB[4]; uniform int uCutN;
uniform vec4 uPartA; uniform vec4 uPartB; uniform float uAberr; uniform vec4 uShat; uniform vec3 uRiftCol;
uniform vec4 uJL[24]; uniform vec4 uJ; // judgement cut: lines (x, y, angle, strength) | (count, fall, shift, desat)
uniform vec4 uPortA; uniform vec4 uPortB; uniform vec4 uPortC; // dimension tear: (x, y, angle, half length) | (width, blob, glow, -) | (-, blob radius, -, -)
uniform float uShatFall; uniform float uShatAlpha; uniform float uDesat; uniform vec3 uDesatTint;
uniform vec4 uShock[3];
uniform vec4 uWell; uniform vec4 uWellB; // gravity well: the whole picture is dragged and twisted into a point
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
  float wellDark = 0.0;
  if (abs(uWell.z) > 0.0001 || abs(uWell.w) > 0.0001 || uWellB.x > 0.5 || uWellB.y > 0.0001) {
    // sample farther out the closer to the well -> the picture slides into it; twist grows toward the centre
    vec2 d = px - uWell.xy;
    float r = length(d) / uRes.y;
    float fall = 1.0 / (1.0 + r * 3.0) * exp(-r * max(0.0, (uWellB.w > 0.0 ? uWellB.w : 2.4) - 2.4)); // a local well keeps the pull near the hole
    float ang = uWell.w * exp(-r * (uWellB.w > 0.0 ? uWellB.w : 2.4));
    float ca = cos(ang), sa = sin(ang);
    d = vec2(ca * d.x - sa * d.y, sa * d.x + ca * d.y);
    px = uWell.xy + d * (1.0 + uWell.z * fall) * (1.0 - uWellB.y); // y = small camera push toward the hole
    float hr = uWellB.x / uRes.y;
    wellDark = hr > 0.0 ? smoothstep(hr * 1.25, hr * 0.8, r) : 0.0;
  }
  // screen shockwaves: a ring that runs out across the screen, shoving the picture outward as it passes,
  // with a bright, colour-split front (impact)
  // a thick lens band (not a thin line): it bulges and magnifies the picture it passes over, splits colour
  float shockGlow = 0.0; vec2 shockFringe = vec2(0.0);
  for (int i = 0; i < 3; i++) {
    vec4 S = uShock[i];
    if (S.w <= 0.0001) continue;
    vec2 d = px - S.xy; float r = length(d); vec2 n = d / max(r, 0.001);
    float W = 0.07 * uRes.y + S.z * 0.22;              // wide refracting body, widens as it grows
    float x = (r - S.z) / W;
    float lens = exp(-x * x) * (1.0 - smoothstep(0.6, 1.4, -x) * 0.0);
    // sample from nearer the centre inside the band -> the picture swells outward like a glass wave
    px -= n * lens * S.w * W * 0.75;
    shockFringe += n * lens * S.w * 4.0;
    shockGlow += lens * lens * lens * lens * S.w;
  }
  vec2 wUv = px / uRes; // the well also drags the painted screen border into the hole
  vec2 off = vec2(0.0);
  // ---- dimension cuts: the picture is sliced along a line, both lips drift apart, the rift shows a void
  vec2 sp = px; float rift = 0.0; float riftIn = 0.0; vec3 add = vec3(0.0); vec2 fringe = shockFringe;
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
  if (uWellB.z > 0.001) {
    // radial smear toward the well: everything looks like it is rushing into the hole
    vec2 wc = uWell.xy / uRes; vec3 acc = c.rgb;
    for (int k = 1; k < 10; k++) acc += texture2D(tDiffuse, mix(suv, wc, uWellB.z * float(k) / 10.0)).rgb;
    c.rgb = acc / 10.0;
  }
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
      float a = texture2D(uVigTex, wUv).a;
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
  col *= 1.0 - wellDark;
  col *= 1.0 + shockGlow * 0.35; // the swollen band is a little brighter (no drawn line)
  // anime impact frame: bright shapes turn ink-black on a white (tinted) page
  float lum = dot(c.rgb, vec3(0.3, 0.59, 0.11));
  vec3 inv = uInvTint * (1.0 - smoothstep(0.04, 0.35, lum)) * 1.1;
  col = mix(col, inv, uInvert);
  gl_FragColor = vec4(col, c.a);
}`};class Ri{constructor(t,e){this.kind=t,this.camera=e,this.root=new Bt,this.total=240,this.items=[],this.paths=[],this.petals=[],this.lotus=null,this.dark=[],this.shakes=[],this.rings=[],this.hazes=[],this.light=[],this.holds=[],this.slows=[],this.inverts=[],this.cuts=[],this.parts=[],this.shatter=null,this.jcut=null,this.portal=null,this.shocks=[],this.well=null,this.desat=null,this.desatTint=T(.85,.9,1.05),this.vig=null,this.aberr=[],this.core=T(1,1,1),this.main=T(1,1,1),this.glow=T(1,1,1);const i={star_verdict:()=>this.buildStar(),lotus_domain:()=>this.buildLotus(),cinder_nova:()=>this.buildCinder(),frost_bloom:()=>this.buildFrost(),crimson_waltz:()=>this.buildWaltz(),sanctum_ward:()=>this.buildWard(),knell_thunder:()=>this.buildThunder(),astral_vigil:()=>this.buildAstral(),moth_requiem:()=>this.buildMoth(),moonwell:()=>this.buildMoonwell(),penitent_maelstrom:()=>this.buildMaelstrom(),vesper_gale:()=>this.buildGale(),rift_cleave:()=>this.buildRift(),rift_maw:()=>this.buildRiftMaw(),rift_snap:()=>this.buildRiftSnap(),judgement_cut:()=>this.buildJudgement(),sky_parting:()=>this.buildParting(),glass_requiem:()=>this.buildGlass(),choir_mist:()=>this.buildChoirMist(),censer_rite:()=>this.buildCenser(),penance_slam:()=>this.buildSlam(),flash_step:()=>this.buildFlashStep(),ember_volley:()=>this.buildVolley(),red_verdict:()=>this.buildRedVerdict(),ember_bolt:()=>this.buildEmberBolt(),ember_split:()=>this.buildEmberSplit(),burn_patch:()=>this.buildBurnPatch(),frost_lance:()=>this.buildFrostLance(),chill_nova:()=>this.buildChillNova(),oath_cleave:()=>this.buildOathCleave(),cmp_oath_cleave:()=>this.buildCompare(this.buildOathCleave),cmp_twin_flurry:()=>this.buildCompare(this.buildTwinFlurry),cmp_shield_bash:()=>this.buildCompare(this.buildShieldBash),cmp_ember_bolt:()=>this.buildCompare(this.buildEmberBolt,{at:[-7.4,.4]}),cmp_frost_lance:()=>this.buildCompare(this.buildFrostLance,{at:[-7.4,.4]}),cmp_static_chain:()=>this.buildCompare(this.buildStaticChain,{at:[-8.2,.2]}),cmp_parry_flash:()=>this.buildCompare(this.buildParryFlash),cmp_bleed_mark:()=>this.buildCompare(this.buildBleedMark),cmp_perfect_dodge:()=>this.buildCompare(this.buildPerfectDodge),cmp_vow_brand:()=>this.buildCompare(this.buildVowBrand),cmp_note_shot:()=>this.buildCompare(this.buildNoteShot,{at:[-7.4,.4]}),cmp_sanctum_ward:()=>this.buildCompare(this.buildWard,{at:[-4.6,4.2]}),cmp_frost_bloom:()=>this.buildCompare(this.buildFrost,{at:[-4.6,4.2]}),cmp_moonwell:()=>this.buildCompare(this.buildMoonwell,{at:[-5.2,4.6]}),cmp_moth_requiem:()=>this.buildCompare(this.buildMoth,{at:[-5.6,5]}),cmp_lotus_domain:()=>this.buildCompare(this.buildLotus,{at:[-5.2,4.6]}),cmp_astral_vigil:()=>this.buildCompare(this.buildAstral,{at:[-5.2,4.6]}),cmp_penitent_maelstrom:()=>this.buildCompare(this.buildMaelstrom,{at:[-5.2,4.6]}),try_penitent_maelstrom:()=>this.buildMaelstrom("image"),shield_bash:()=>this.buildShieldBash(),vow_brand:()=>this.buildVowBrand(),twin_flurry:()=>this.buildTwinFlurry(),backstep_knives:()=>this.buildBackstepKnives(),bleed_mark:()=>this.buildBleedMark(),note_shot:()=>this.buildNoteShot(),chord_ring:()=>this.buildChordRing(),static_chain:()=>this.buildStaticChain(),parry_flash:()=>this.buildParryFlash(),perfect_dodge:()=>this.buildPerfectDodge(),rime_trail:()=>this.buildRimeTrail(),hoarfrost_field:()=>this.buildHoarfrostField(),snowbloom_field:()=>this.buildSnowbloomField(),vesper_clock:()=>this.buildVesperClock(),storm_legs:()=>this.buildStormLegs(),pyre_star:()=>this.buildPyreStar(),heaven_needle:()=>this.buildHeavenNeedle(),blood_rosary:()=>this.buildBloodRosary(),gem_prism_horizon:()=>this.buildGemPrismHorizon(),singularity_mid:()=>this.buildSingularityLite(!1),void_starfall:()=>this.buildVoidStarfall(),void_blink:()=>this.buildVoidBlink(),starcloud:()=>this.buildStarcloud(),astral_beam:()=>this.buildAstralBeam(),singularity_small:()=>this.buildSingularityLite(!0),gem_origami_gale:()=>this.buildGemOrigamiGale(),gem_abyssal_leviathan:()=>this.buildGemAbyssalLeviathan()}[t]||(t.startsWith("hit:")?()=>this.buildHit(t.slice(4)):null);if(!i)throw new Error("unknown sequence "+t);i();let s=this.total;for(const o of this.items)s=Math.max(s,o.tail?o.t0+40:o.t1+4);for(const o of this.paths)s=Math.max(s,o.f1+4);this.total=s,this.holdLen=this.holds.reduce((o,r)=>o+r.len,0),this.lineCap=24e3;const a=new we;a.setAttribute("position",new Ye(new Float32Array(this.lineCap*3),3).setUsage(Ba)),a.setAttribute("uv",new Ye(new Float32Array(this.lineCap*2),2).setUsage(Ba)),a.setAttribute("bright",new Ye(new Float32Array(this.lineCap),1).setUsage(Ba)),a.setDrawRange(0,0),this.lineMat=zi(Cv,{core_col:k(this.core.clone()),glow_col:k(this.glow.clone()),intensity:k(3*.7*qt)},Pv),this.lines=new J(a,this.lineMat),this.lines.frustumCulled=!1,this.root.add(this.lines),this.tick(0)}dispose(){this.root.traverse(t=>{t.geometry&&!t.geometry.userData.shared&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(e=>{e.isSpriteMaterial&&e.map&&e.map.dispose(),e.dispose()})}),this.root.removeFromParent()}at(t,e,i,s){return t.t0=e,t.t1=i,t.fn=s,this.items.push(t),t}P(t,e,i){const s=t.mat&&t.mat.uniforms[e];s&&(e==="intensity"&&(i*=qt),s.value&&s.value.isColor?s.value.copy(i):s.value=i)}S(t,e,i,s){i===void 0?t.node.scale.setScalar(Math.max(1e-4,e)):t.node.scale.set(Math.max(1e-4,e),Math.max(1e-4,i),Math.max(1e-4,s))}tick(t){for(const e of this.items){if(t<e.t0||t>e.t1){e.node.visible=!1;continue}e.node.visible=!0,e.fn(e,(t-e.t0)/Math.max(1,e.t1-e.t0),t)}this.drawLines(t),this.lotus&&this.updateLotus(t)}warp(t){let e=t;for(const s of this.holds)e-=pt(t-s.at,0,s.len);let i=0;for(const s of[...this.slows||[]].sort((a,o)=>a.from-o.from)){const a=s.from+i,o=(s.to-s.from)/s.rate;if(e<=a)return e-i;if(e<=a+o)return s.from+(e-a)*s.rate;i+=o-(s.to-s.from)}return e-i}slowmo(t,e,i){(this.slows=this.slows||[]).push({from:t,to:e,rate:i})}slowExtra(t=1/0){let e=0;for(const i of this.slows||[])i.from<t&&(e+=(Math.min(i.to,t)-i.from)*(1/i.rate-1));return e}hold(t,e){const i=this.holds.reduce((s,a)=>s+a.len,0);this.holds.push({at:t+i+this.slowExtra(t),len:e})}invert(t,e,i=T(1,1,1)){this.inverts.push({t0:t,t1:e,tint:i})}screenCut(t,e,i,s){this.cuts.push({pos:t.clone(),ang:e*Math.PI/180,half:i,...s})}postState(t){let e=this.dark.length?Ee(this.dark,t):1;const i=e;e=e<1?1-(1-e)*.45:1+(e-1)*.2;let s=0;for(const r of this.shakes){const l=t-r.t;r.hold>0?l>=0&&l<=r.hold&&(s+=r.amount*(1-l/r.hold)*.6):l>=0&&l<24&&(s+=r.amount*Math.exp(-l/5))}let a=0,o=null;for(const r of this.inverts)t>=r.t0-.01&&t<=r.t1+.6&&(a=1,o=r.tint);return{bright:e,flash:Math.max(0,i-1),shake:s,invert:a,tint:o}}shape(t,e,i,s,a={}){const o=a.radius??.85;let r=a.intensity??2.5;(t===3||t===2)&&e>=2&&(e*=.42,r*=.5);const l=zi(Tv,{core_col:k((a.core||this.core).clone()),glow_col:k((a.glow||this.glow).clone()),intensity:k(r*qt),alpha:k(1),mode:k(t),radius:k(o),thick:k(a.thick??.006),glow_w:k(a.glow_w??.05),reveal:k(1),spin:k(0),count:k(a.count??24),skip:k(a.skip??3),dash:k(a.dash??0),billboard:k(!s)});(a.noDepth||t===6)&&(l.depthTest=!1);const c=e/o*2,h=new J(new Xt(c,c),l);return h.frustumCulled=!1,s&&(h.rotation.x=-Math.PI/2),h.position.copy(i),(a.parent||this.root).add(h),{node:h,mat:l}}beamMat(t){return zi(Rv,{core_col:k(this.core.clone()),glow_col:k(this.glow.clone()),intensity:k(2.5*qt),alpha:k(1),t:k(0),rim_mode:k(t),bands:k(3),hex:k(0)},ic)}cyl(t,e,i,s,a=!1){let o;a?o=new Be(e,64,24,0,Ut,0,Math.PI/2):(o=new Ne(t,e,i,48,1,!0),o.translate(0,i*.5,0));const r=new J(o,s);return r.frustumCulled=!1,r}sprites(t,e,i={}){const s=new Xt(1,1),a=new Il;a.index=s.index,a.setAttribute("position",s.getAttribute("position")),a.setAttribute("uv",s.getAttribute("uv")),a.instanceCount=t;const o=c=>new ss(new Float32Array(t*c),c).setUsage(Ba);a.setAttribute("iPos",o(3)),a.setAttribute("iCol",o(4)),a.setAttribute("iPar",o(4)),a.setAttribute("iVel",o(3));const r=new Qt({uniforms:{map:k(i.img?Ze(i.img):i.smoke?Ws():fv(e)),uStreak:k(i.streak?1:0),uMix:k(i.mix?1:0),uCol2:k((i.col2||T(0,0,0)).clone())},vertexShader:Iv,fragmentShader:i.img&&i.smoke?wv:i.smoke?zv:Uv,transparent:!0,depthWrite:!1,blending:i.mix?li:pe,toneMapped:!1});i.smoke&&(r.depthTest=!1);const l=new J(a,r);return l.frustumCulled=!1,i.mix&&(l.renderOrder=-1),this.root.add(l),{node:l,mat:r,n:t,pos:a.getAttribute("iPos"),col:a.getAttribute("iCol"),par:a.getAttribute("iPar"),vel:a.getAttribute("iVel")}}sparksAt(t,e,i,s,a={}){const o=ve(Math.floor(t*131+i*17+e.x*97+e.z*53+s*7)+this.items.length*31),r=!!a.streak,l=!!a.smoke,c=this.sprites(i,r?"streak":a.tex||"star",{streak:r,mix:a.mix,smoke:l,col2:a.col2,img:a.img}),h=a.burst??.9,d=a.emit_r??.3,f=(a.dir||g(0,1,0)).clone().normalize(),u=(a.spread??180)*Math.PI/180,_=a.gravity||g(0,-6,0),v=a.v0??3,m=a.v1??8,b=(a.damp??3)/Math.max(1,(v+m)*.5),w=a.radial??0,x=(a.size??.09)*1.9,P=a.c0||this.core.clone().multiplyScalar(1.8),A=a.c1||this.main.clone().multiplyScalar(1.3),y=a.c2||this.glow.clone().multiplyScalar(1.2),E=a.a0??1,M=a.a1??1,S=(a.spin??0)*Math.PI/180,R=a.lifeRand??0,I=Math.abs(f.y)<.95?g(0,1,0):g(1,0,0),D=new U().crossVectors(f,I).normalize(),z=new U().crossVectors(f,D).normalize(),O=[];for(let Kt=0;Kt<i;Kt++){let Q;if(a.shape==="ring"){const zt=o.f()*Ut,ue=Qe(d*.9,d,o.f());Q=g(Math.cos(zt)*ue,o.range(-.025,.025),Math.sin(zt)*ue)}else{const zt=o.f()*Ut,ue=o.range(-1,1),Jt=d*Math.cbrt(o.f()),Re=Math.sqrt(1-ue*ue);Q=g(Math.cos(zt)*Re*Jt,ue*Jt,Math.sin(zt)*Re*Jt)}const ot=Qe(Math.cos(u),1,o.f()),At=Math.sqrt(Math.max(0,1-ot*ot)),dt=o.f()*Ut,It=f.clone().multiplyScalar(ot).addScaledVector(D,Math.cos(dt)*At).addScaledVector(z,Math.sin(dt)*At).multiplyScalar(o.range(v,m));if(w!==0){const zt=g(Q.x,0,Q.z);zt.lengthSq()>1e-6&&It.addScaledVector(zt.normalize(),w)}O.push({p0:Q.add(e),v:It,delay:o.f()*(1-h)*s*(a.jitter??1),life:s*(1-R*o.f()),rot:o.range(-Math.PI,Math.PI),spin:o.range(-S,S),s:o.range(a.s0??.6,a.s1??1.4),seed:o.f()})}const B=a.scaleCurve||(Kt=>Kt<.12?Qe(.2,1,Kt/.12):1-(Kt-.12)/.88),Z=b>1e-4?_.clone().divideScalar(b):g(0,0,0),Y=new U,nt=new U,ct=new gt,Ct=(Kt,Q,ot)=>{const At=(ot-t)/$t;for(let dt=0;dt<O.length;dt++){const Mt=O[dt],It=At-Mt.delay;if(It<0||It>Mt.life){c.par.setX(dt,0);continue}const zt=It/Mt.life;if(b>1e-4){const Jt=Math.exp(-b*It);Y.copy(_).multiplyScalar(It/b).add(Mt.p0),nt.copy(Mt.v).sub(Z),Y.addScaledVector(nt,(1-Jt)/b),nt.multiplyScalar(Jt).addScaledVector(_,1/b)}else Y.copy(Mt.p0).addScaledVector(Mt.v,It).addScaledVector(_,.5*It*It),nt.copy(Mt.v).addScaledVector(_,It);let ue;zt<.35?(ct.copy(P).lerp(A,zt/.35),ue=Qe(E,M,zt/.35)):(ct.copy(A).lerp(y,(zt-.35)/.65),ue=l?M*(1-$(.35,1,zt)):M*(1-(zt-.35)/.65)),c.pos.setXYZ(dt,Y.x,Y.y,Y.z),l?c.vel.setXYZ(dt,Mt.seed,It+Mt.seed*10,0):c.vel.setXYZ(dt,nt.x,nt.y,nt.z),a.palette&&ct.lerp(a.palette[Math.floor(Mt.seed*a.palette.length)],.75),c.col.setXYZW(dt,ct.r,ct.g,ct.b,ue),c.par.setXYZW(dt,x*Mt.s*B(zt),Mt.rot+Mt.spin*It,a.stretch??7,1)}c.pos.needsUpdate=c.vel.needsUpdate=c.col.needsUpdate=c.par.needsUpdate=!0},Wt=this.at({node:c.node,mat:c.mat},t,t+s*$t*(1+(1-h)*(a.jitter??1))+6,Ct);return Wt.tail=!l,c}sprayAt(t,e,i,s={}){const a=s.life??.55;this.sparksAt(t,e,i,a,{streak:!0,emit_r:s.emit_r??.25,dir:s.dir||g(0,1,0),spread:s.spread??75,v0:s.v0??4,v1:s.v1??11,gravity:g(0,s.g??-14,0),damp:2,burst:.85,lifeRand:.6,s0:.5,s1:1.3,size:(s.w??.05)/1.9,stretch:s.stretch??7,scaleCurve:o=>1-o,c0:s.c0||this.core.clone().multiplyScalar(1.8),c1:s.c0||this.core.clone().multiplyScalar(1.5),c2:s.c2||this.main.clone().multiplyScalar(1.2)})}smokeAt(t,e,i,s,a,o=.8,r={}){this.sparksAt(t,e,i,s,{smoke:!0,img:r.img??"smoke_puff",col2:r.col2||a.clone().multiplyScalar(2.2),emit_r:o,v0:.8,v1:2.6,gravity:g(0,.6,0),damp:1.5,size:1.4,s0:.6,s1:1.3,tex:"dot",burst:.85,spin:40,mix:!0,c0:a,c1:a,c2:a,a0:0,a1:r.alpha??.7,s0:.8,s1:1.6,scaleCurve:l=>.45+.85*l})}mistAt(t,e,i,s,a={}){return this.sparksAt(t,e,i,s,{smoke:!0,mix:!!a.dense,shape:a.shape,emit_r:a.emit_r??1,radial:a.radial??0,dir:a.dir||g(0,1,0),spread:a.spread??60,v0:a.v0??.2,v1:a.v1??.8,gravity:a.gravity||g(0,.15,0),damp:a.damp??.8,size:a.size??1.2,s0:.8,s1:1.6,burst:a.burst??.5,spin:a.spin??25,col2:a.col2||this.glow.clone().multiplyScalar(.6),palette:a.palette,c0:a.c||this.main.clone(),c1:a.c||this.main.clone(),c2:a.c||this.main.clone(),a0:0,a1:a.alpha??.5,jitter:a.jitter??1,scaleCurve:o=>.6+.6*o})}cloud(t,e,i={}){const s=new Qt({uniforms:{colA:k((i.colA||this.glow).clone()),colB:k((i.colB||this.main).clone()),colC:k((i.colC||this.core).clone()),intensity:k((i.intensity??1.6)*qt),alpha:k(0),t:k(0),density:k(i.density??1),light:k(i.light??1),shape:k(i.shape??0),swirl:k(i.swirl??2),grow:k(1)},vertexShader:Nv,fragmentShader:Ov,transparent:!0,depthWrite:!1,side:mi,blending:W0,blendSrc:Y0,blendDst:kr,depthTest:!1,toneMapped:!1}),a=new J(new Xn(1,1,1),s);return a.scale.setScalar(e),a.position.copy(t),a.frustumCulled=!1,a.renderOrder=-1,this.root.add(a),{node:a,mat:s}}shakeAt(t,e,i=0){this.shakes.push({t,amount:e,hold:i})}distortRing(t,e,i,s,a=.03){this.rings.push({t,pos:e.clone(),maxR:i,dur:s,strength:a})}heatHaze(t,e,i,s,a=.02){this.hazes.push({t0:t,t1:e,pos:i.clone(),size:s,strength:a})}impactAt(t,e,i){this.shakeAt(t,4*i),this.distortRing(t,e,2.2+2*i,26+8*i,.012+.008*i),this.sprayAt(t,e.clone().add(g(0,.2,0)),Math.floor(18+22*i),{v1:7+5*i})}addPath(t,e,i,s,a,o,r=!1){const l={pts:t,t0:e,t1:i,f0:s,f1:a,w:o,flat:r,off:this.root.userData.cmpOffset||null};return this.paths.push(l),l}drawLines(t){const e=this.lines.geometry,i=e.getAttribute("position"),s=e.getAttribute("uv"),a=e.getAttribute("bright"),o=this.camera?this.camera.position:g(0,20,10);let r=0;const l=new U,c=new U,h=new U,d=new U,f=(u,_,v)=>{r>=this.lineCap||(i.setXYZ(r,u.x,u.y,u.z),s.setXY(r,.5,_),a.setX(r,v),r++)};for(const u of this.paths){if(t<u.t0||t>u.f1||!u.pts.length)continue;const _=u.off?u.pts.map(b=>b.clone().add(u.off)):u.pts,v=u.instant?1:N((t-u.t0)/Math.max(1,u.t1-u.t0)),m=(1-pt((t-u.f0)/Math.max(1,u.f1-u.f0),0,1))*(u.gain??1),p=v*(_.length-1);for(let b=0;b<_.length-1&&!(b>=p);b++){l.copy(_[b]);const w=Math.min(1,p-b);c.copy(l).lerp(_[b+1],w);const x=u.w*(u.taper===!1?1:1-b/_.length*.55);if(d.subVectors(c,l),u.flat?h.crossVectors(d,g(0,1,0)):h.crossVectors(d,o.clone().sub(l)),h.lengthSq()<1e-10)continue;h.normalize().multiplyScalar(x);const P=m,A=m*(w<1&&!u.noHead?3:1),y=l.clone().sub(h),E=l.clone().add(h),M=c.clone().sub(h),S=c.clone().add(h);f(y,0,P),f(E,1,P),f(S,1,A),f(y,0,P),f(S,1,A),f(M,0,A)}}i.needsUpdate=s.needsUpdate=a.needsUpdate=!0,e.setDrawRange(0,r)}bolt(t,e,i,s=7,a=.07,o=1){const r=this.addPath([],e,e+2,i-6,i,a),l=new Bt;this.root.add(l);const c=(h,d,f)=>{const u=Math.floor(f/3);if(h.step===u)return;h.step=u;const _=ve(o*977+u*131),v=t.clone().add(g(_.range(-1.2,1.2),s,_.range(-1.2,1.2))),m=[],p=14;for(let b=0;b<=p;b++){const w=b/p,x=v.clone().lerp(t,w);if(b>0&&b<p){const P=.55*Math.sin(w*Math.PI);x.add(g(_.range(-P,P),0,_.range(-P,P)))}m.push(x)}r.pts=m};this.at({node:l},e,i,c)}crack(t,e,i,s,a,o,r=6,l=80,c=215,h=250){const d=[g(e.x,.03,e.z)],f=8,u=e.clone();for(let v=0;v<f;v++)if(i+=t.range(-.5,.5),u.add(g(Math.cos(i),0,Math.sin(i)).multiplyScalar(s/f*t.range(.7,1.2))),d.push(g(u.x,.03,u.z)),o>0&&v>=1&&v<f-1&&t.f()<.32){const m=a+(v+1)*(l/f)*(s/5.6);this.crack(t,u.clone(),i+t.range(.5,1.1)*(t.f()<.5?1:-1),s*.45,m,o-1,r,l,c,h)}const _=r+a;this.addPath(d,_,_+l*(s/5.6),c,h,o===2?.07:.045,!0)}burnCracks(t,e,i,s,a,o=.5,r=.05,l=g(0,0,0)){const c=ve(t);for(let h=0;h<e;h++){const d=h/e*Ut+c.range(-.2,.2),f=[g(l.x,.03,l.z)],u=g(l.x,0,l.z);let _=d;for(let v=0;v<6;v++)_+=c.range(-.5,.5),u.add(g(Math.cos(_),0,Math.sin(_)).multiplyScalar(c.range(o*.7,o*1.2))),f.push(g(u.x,.03,u.z));this.addPath(f,i,i+14,s,a,r,!0)}}static arcGeo(t,e,i,s=64){const a=[],o=[],r=[];for(let c=0;c<=s;c++){const h=c/s,d=h*i,f=Math.cos(d),u=Math.sin(d);if(a.push(f*(t-e),0,u*(t-e),f*t,0,u*t),o.push(h,0,h,1),c<s){const _=c*2;r.push(_,_+1,_+2,_+1,_+3,_+2)}}const l=new we;return l.setAttribute("position",new ie(a,3)),l.setAttribute("uv",new ie(o,2)),l.setIndex(r),l}slashArc(t,e,i,s,a,o,r,l,c,h,d=3.2){const f=zi(Br,{core_col:k(c.clone()),glow_col:k(h.clone()),intensity:k(d*qt),alpha:k(1),head:k(0),tail_len:k(.55)},rn.replace("uniform bool billboard;","const bool billboard = false;")),u=new J(Ri.arcGeo(t,e,i*Math.PI/180),f);u.frustumCulled=!1;const _=new Bt;_.position.y=s,_.rotation.set(o,a,0,"YXZ"),_.add(u),this.root.add(_),this.at({node:_,mat:f},r,l,(v,m)=>{this.P(v,"head",N(m/.55)*1.15),this.P(v,"tail_len",.55),this.P(v,"alpha",pt((1-m)/.35,0,1))})}shards(t,e,i,s,a,o,r,l,c,h=4){const d=this.beamMat(!0);d.uniforms.core_col.value.copy(l),d.uniforms.glow_col.value.copy(c),d.uniforms.intensity.value=3*qt;const f=new Bt;f.position.copy(t),this.root.add(f);const u=ve(Math.floor(o*13)+e*7),_=Ca(),v=[];for(let m=0;m<e;m++){const p=new J(_,d);p.frustumCulled=!1,f.add(p);const b=u.f()*Ut,w=u.range(i,s);v.push({mesh:p,v:g(Math.cos(b)*w,u.range(h*.4,h),Math.sin(b)*w),rot:g(u.range(-9,9),u.range(-9,9),u.range(-9,9)),s:a*u.range(.5,1.3)})}this.at({node:f,mat:d},o,o+r,(m,p)=>{const b=p*r/$t;for(const w of v){const x=w.v.clone().multiplyScalar(b*(1-b*.35)).add(g(0,-6*b*b,0));x.y=Math.max(.05-t.y,x.y),w.mesh.position.copy(x),w.mesh.rotation.set(w.rot.x*b,w.rot.y*b,w.rot.z*b);const P=w.s*1.8*(1-Math.pow(p,3));w.mesh.scale.set(P*.45,P,P*.45)}this.P(m,"alpha",1-Math.pow(p,2))})}rocks(t,e,i,s,a,o,r,l={}){const c=ve(Math.floor(o*17)+e*11+5),h=new Bt;h.position.copy(t),this.root.add(h);const d=l.hot||T(1,.4,.08),f=[];for(let _=0;_<e;_++){const v=new an({color:l.color||"#3b3129",roughness:.92,metalness:.02,emissive:d,emissiveIntensity:1.5,flatShading:!0,transparent:!0}),m=new jr(1,0),p=new J(m,v);p.frustumCulled=!1,h.add(p);const b=c.f()*Ut,w=c.range(i,s);f.push({mesh:p,m:v,v:g(Math.cos(b)*w,c.range(l.up0??3,l.up1??8),Math.sin(b)*w),rot:g(c.range(-8,8),c.range(-8,8),c.range(-8,8)),s:g(c.range(.6,1.2),c.range(.5,1),c.range(.6,1.2)).multiplyScalar(a*c.range(.5,1.4)),p0:g(Math.cos(b)*c.f()*.6,.1,Math.sin(b)*c.f()*.6)})}const u=16;this.at({node:h},o,o+r,(_,v)=>{const m=v*r/$t;for(const p of f){const b=2*p.v.y/u;let w,x,P=m;if(m<b)w=m,x=p.v.y*m-.5*u*m*m;else{const A=p.v.y*.3,y=m-b,E=2*A/u;w=b+Math.min(y,E)*.4+Math.max(0,y-E)*0,x=y<E?A*y-.5*u*y*y:0,P=b+Math.min(y,E)*.4}p.mesh.position.set(p.p0.x+p.v.x*w,p.p0.y+Math.max(0,x)+p.s.y*.4-t.y*0,p.p0.z+p.v.z*w),p.mesh.rotation.set(p.rot.x*P,p.rot.y*P,p.rot.z*P),p.mesh.scale.copy(p.s).multiplyScalar(1-$(.75,1,v)),p.m.emissiveIntensity=1.6*Math.exp(-m*2.2)}})}fireBolt(t,e,i,s,a,o,r={}){const l=t.clone().lerp(e,.5).add(g(0,a,0)).add(o),c=v=>t.clone().lerp(l,v).lerp(l.clone().lerp(e,v),v),h=this.addPath([],i,i+1,i+s,i+s+10,r.w??.07);h.instant=!0,h.noHead=!0;const d=this.shape(3,r.head??.55,t.clone(),!1,{intensity:3.4}),f=this.shape(2,r.head?r.head*1.6:.9,t.clone(),!1,{intensity:2.2}),u=(v,m,p)=>{const b=pt((p-i)/s,0,1),w=c(b);v.node.position.copy(w);const x=[];for(let P=10;P>=0;P--)x.push(c(Math.max(0,b-P*.025)));v===_&&(h.pts=b<1?x:[]),this.P(v,"alpha",b<1?1:0),this.P(v,"spin",p*.2)},_=this.at(d,i,i+s,u);return this.at(f,i,i+s,u),this.sparksAt(i+s*.5,c(.5),14,.6,{v0:.3,v1:1,gravity:g(0,-2,0),damp:1,tex:"dot",size:.06,burst:.1}),i+s}burstAt(t,e,i=1,s={}){this.at(this.shape(3,1.4*i,e.clone().add(g(0,.35,0)),!1,{intensity:3.6}),t,t+16,(a,o)=>{this.S(a,.4+1.2*N(o/.25)),this.P(a,"alpha",Math.pow(1-o,1.4)),this.P(a,"spin",o*.6)}),this.at(this.shape(0,1,g(e.x,.06,e.z),!0,{thick:.012,glow_w:.08,intensity:3}),t,t+26,(a,o)=>{this.S(a,.3+1.8*i*N(o)),this.P(a,"alpha",Math.pow(1-o,1.6))}),this.sparksAt(t,e.clone().add(g(0,.3,0)),Math.floor(26*i),.8,{v0:2,v1:6*i,gravity:g(0,-7,0),damp:2,size:.07}),this.sprayAt(t,e.clone().add(g(0,.1,0)),Math.floor(9*i),{v0:3,v1:7*i,spread:60,life:.45}),this.shakeAt(t,(s.shake??1.4)*i)}cutLine(t,e,i,s,a=.07){const o=this.addPath([t,e],i,i+3,i+4,i+s,a);return o.taper=!1,o}dustRing(t,e,i,s,a,o={}){this.sparksAt(t,e,i,o.life??1.6,{shape:"ring",emit_r:s,radial:o.radial??4,spread:20,v0:.3,v1:1.2,gravity:g(0,.5,0),damp:3,tex:"dot",smoke:!0,img:"smoke_puff",col2:a.clone().multiplyScalar(.6),size:o.size??1,s0:.7,s1:1.4,burst:.95,spin:30,mix:!0,c0:a,c1:a,c2:a,a0:.2,a1:o.alpha??.6})}ink(t={}){return zi(Dv,{ink_col:k((t.col||T(.02,.01,.012)).clone()),edge_col:k((t.edge||T(1.8,.22,.12)).clone()),alpha:k(1),head:k(1),tail_len:k(1),t:k(0),mode:k(t.mode??0),spread:k(t.spread??.6),noise_tex:k(Ws())},rn.replace("uniform bool billboard;","const bool billboard = false;"),!1)}}let vr=null;function Ca(){return vr||(vr=new us(1,0),vr.userData.shared=!0),vr}function Vv(n,t,e){const a=[],o=[],r=[];for(let c=0;c<=14;c++){const h=c/14,d=n*.5*Math.pow(Math.sin(Math.PI*Math.pow(h,.8)),.75)*(1-.25*h)+.02*(1-h),f=h*h*.35*t;for(let u=0;u<=8;u++){const _=u/8*2-1;a.push(_*d,h*t,-.2*_*_*(d/(n*.5))+f),o.push(u/8,h)}}for(let c=0;c<14;c++)for(let h=0;h<8;h++){const d=c*9+h,f=d+1,u=d+8+1,_=u+1;r.push(d,u,f,f,u,_)}const l=new we;return l.setAttribute("position",new ie(a,3)),l.setAttribute("uv",new ie(o,2)),l.setIndex(r),l}function Ho(n,t,e,i,s,a,o,r=160){const l=[],c=[],h=[];for(let f=0;f<=r;f++){const u=f/r,_=o+u*n*Ut,v=Qe(t,e,u),m=u*i,p=Qe(s,a,u),b=Math.cos(_),w=Math.sin(_);if(l.push(b*(v-p*.3),m-p*.95,w*(v-p*.3),b*v,m,w*v),c.push(u,0,u,1),f<r){const x=f*2;h.push(x,x+1,x+2,x+1,x+3,x+2)}}const d=new we;return d.setAttribute("position",new ie(l,3)),d.setAttribute("uv",new ie(c,2)),d.setIndex(h),d}Object.assign(Ri.prototype,{buildStar(){this.core=T(1,.9,.6),this.main=T(1,.75,.3),this.glow=T(1,.55,.12),this.total=260;const n=3.6;this.at(this.sigil(0,5.6,g(0,.04,0),{intensity:2.4}),0,210,(o,r,l)=>{this.P(o,"reveal",N(r/.18)),this.P(o,"spin",l*.004),this.P(o,"alpha",vt(r,.02,.2)*(1+.8*xe(l,102,10)))}),this.at(this.shape(0,2.9,g(0,.05,0),!0,{thick:.004,dash:48,intensity:1.8}),8,210,(o,r,l)=>{this.P(o,"reveal",N(r/.15)),this.P(o,"spin",-l*.006),this.P(o,"alpha",vt(r,.02,.2))}),this.sparksAt(2,g(0,.6,0),90,1.1,{shape:"ring",emit_r:3.2,radial:-3.2,v0:0,v1:.3,gravity:g(0,.6,0),damp:.5,burst:.2,tex:"dot",size:.08}),this.at(this.shape(3,1.6,g(0,n,0),!1,{intensity:3}),14,200,(o,r,l)=>{this.P(o,"alpha",vt(r,.08,.2)*(.85+.15*Math.sin(l*.3))),this.P(o,"spin",l*.01)});const t=ve(7711),e=7;for(let o=0;o<e;o++){const r=o/e*Ut+t.range(-.2,.2),l=[g(0,n,0)],c=t.int(3,5);for(let d=0;d<c;d++){const f=5*(d+1)/c*t.range(.85,1.05),u=r+t.range(-.38,.38);l.push(g(Math.cos(u)*f,n+t.range(-.7,.5),Math.sin(u)*f))}const h=20+o*3.5;this.addPath(l,h,h+50,180,220,.09);for(let d=1;d<l.length;d++){const f=h+50*(d/(l.length-1))*.6,u=.35+t.f()*.3,_=t.f()*Ut;this.at(this.shape(3,u,l[d],!1,{intensity:3.2}),f,225,(v,m,p)=>{const b=pt((p-v.t0)/8,0,1),w=1+2*Math.max(0,1-(p-v.t0)/10);this.S(v,b*(2-b)*w*(.8+.2*Math.sin(p*.25+_))),this.P(v,"alpha",pt((v.t1-p)/30,0,1))})}}[.9,1.9,2.9,3.9].forEach((o,r)=>{const l=40+r*12,c=2.5-r*.35,h=r%2===0?1:-1;this.at(this.shape(0,c,g(0,o,0),!0,{thick:.007,intensity:3}),l,l+140,(d,f,u)=>{this.P(d,"reveal",N(f/.12)),this.P(d,"spin",u*.02*h),this.S(d,(.6+.4*N(f/.2))*(1+.25*xe(u,102,14))),this.P(d,"alpha",vt(f,.02,.25))}),this.at(this.shape(0,c*1.12,g(0,o+.04,0),!0,{thick:.005,dash:20+r*6,intensity:2}),l+4,l+140,(d,f,u)=>{this.P(d,"reveal",N(f/.12)),this.P(d,"spin",-u*.03*h),this.P(d,"alpha",vt(f,.02,.25))})});const s=this.beamMat(!1),a=this.cyl(.7,1.1,10,s);this.root.add(a),this.at({node:a,mat:s},98,175,(o,r,l)=>{const c=(.2+1.3*N(r/.08)-.6*pt((r-.15)/.85,0,1))*.5;this.S(o,c,1,c),this.P(o,"t",l/$t),this.P(o,"intensity",1.7),this.P(o,"alpha",vt(r,.03,.4))}),this.at(this.shape(3,4,g(0,1,0),!1,{intensity:4}),100,128,(o,r)=>{this.S(o,.4+1.2*N(r/.25)),this.P(o,"alpha",1-r),this.P(o,"spin",r*.3)});for(let o=0;o<2;o++)this.at(this.shape(0,1,g(0,.07,0),!0,{thick:.012-o*.005,glow_w:.08,intensity:3}),100+o*8,150+o*10,(r,l)=>{this.S(r,.4+5.5*N(l)),this.P(r,"alpha",Math.pow(1-l,1.5))});this.sparksAt(100,g(0,.5,0),260,1.2,{v0:4,v1:11,gravity:g(0,-7,0),damp:2.5,size:.1}),this.sparksAt(104,g(0,.2,0),120,2.6,{emit_r:3.2,spread:15,v0:.6,v1:1.6,gravity:g(0,.4,0),damp:.2,burst:.6,tex:"star",size:.16}),this.sparksAt(106,g(0,6,0),140,2.4,{emit_r:4,dir:g(0,-1,0),spread:20,v0:1,v1:2.5,gravity:g(0,-1.2,0),damp:.3,burst:.4,tex:"dot",size:.07}),this.impactAt(100,g(0,0,0),1.6),this.shakeAt(102,3,55),this.sprayAt(104,g(0,.3,0),30,{v0:6,v1:14,spread:50,life:.7}),this.dark=[[0,1],[40,.5],[98,.45],[102,1.45],[130,.85],[210,1]]},buildLotus(n="image"){this.core=T(1,.75,1),this.main=T(.85,.4,1),this.glow=T(.45,.1,1),this.total=280;const t=T(1,.45,.85),e=ve(4242);for(let a=0;a<10;a++)this.crack(e,g(0,0,0),a/10*Ut+e.range(-.2,.2),5.6,0,2);this.at(this.shape(4,5.4,g(0,.03,0),!0,{thick:.004,intensity:1.8}),15,250,(a,o)=>{this.S(a,.3+.7*N(o/.25)),this.P(a,"alpha",vt(o,.05,.15))}),this.at(this.shape(1,3,g(0,.05,0),!0,{count:30,skip:3,thick:.005,intensity:2.4,glow:t}),30,240,(a,o,r)=>{this.P(a,"reveal",N(o/.2)),this.P(a,"spin",-r*.005),this.P(a,"alpha",vt(o,.02,.15)*(1+xe(r,165,12)))}),this.at(this.shape(0,5.6,g(0,.06,0),!0,{thick:.004,dash:64,intensity:1.8}),25,245,(a,o,r)=>{this.P(a,"reveal",N(o/.15)),this.P(a,"spin",r*.004),this.P(a,"alpha",vt(o,.02,.15))}),this.sparksAt(40,g(0,.4,0),120,1.6,{shape:"ring",emit_r:5,radial:-2.8,v0:0,v1:.4,gravity:g(0,.5,0),damp:.3,burst:.15,tex:"dot",size:.08}),this.at(this.shape(3,.9,g(0,.7,0),!1,{intensity:3.2}),45,185,(a,o,r)=>{this.S(a,(.4+.6*N(o/.4))*(1+.15*Math.sin(r*.3))*(1+1.5*xe(r,160,10))),this.P(a,"alpha",vt(o,.1,.15))}),this.lotus=new Bt,this.lotus.position.y=.12,this.root.add(this.lotus);for(let a=0;a<2;a++){const o=a===0?9:7,r=a===0?1.7:1.2,l=Vv(r*.48,r);for(let c=0;c<o;c++){const h=new Bt;h.rotation.y=c/o*Ut+(a===0?0:Math.PI/o),this.lotus.add(h);const d=new Bt;d.position.z=a===0?.06:.03,h.add(d);const f=zi(Lv,{core_col:k(T(1,.8,1)),edge_col:k(a===0?t.clone():T(1,.7,.95)),base_col:k(this.glow.clone()),intensity:k(2),alpha:k(1),dissolve:k(0),noise_tex:k(Ws())},rn.replace("uniform bool billboard;","const bool billboard = false;")),u=new J(l,f);u.frustumCulled=!1,d.add(u),this.petals.push({hinge:d,mat:f,ring:a,i:c})}}this.at(this.shape(3,5,g(0,1,0),!1,{intensity:4}),160,190,(a,o)=>{this.S(a,.4+1.2*N(o/.25)),this.P(a,"alpha",1-o),this.P(a,"spin",-o*.4)});const i=this.beamMat(!0),s=this.cyl(0,1,1,i,!0);this.root.add(s),this.at({node:s,mat:i},160,215,(a,o,r)=>{this.S(a,.5+4.2*N(o/.7)),this.P(a,"t",r/$t),this.P(a,"intensity",1.3),this.P(a,"alpha",Math.pow(1-o,1.4))});for(let a=0;a<2;a++)this.at(this.shape(0,1,g(0,.08,0),!0,{thick:.012-a*.005,glow_w:.09,intensity:3,glow:a===1?t:this.glow}),160+a*7,215+a*8,(o,r)=>{this.S(o,.5+6*N(r)),this.P(o,"alpha",Math.pow(1-r,1.5))});this.sparksAt(160,g(0,.8,0),280,1.3,{v0:4,v1:12,gravity:g(0,-5,0),damp:2.2,size:.1,c0:T(1.6,1.1,1.7),c1:T(1.3,.45,1.3),c2:this.glow}),this.sparksAt(161,g(0,.6,0),90,2.6,{img:n==="image"?"lotus_petal":void 0,v0:2,v1:6,gravity:g(0,-.8,0),damp:1.2,spin:360,tex:"petal",size:.34,s0:.7,s1:1.3,c0:T(1.4,.6,1.4),c1:T(1,.3,1.1),c2:this.glow}),this.sparksAt(175,g(0,.3,0),80,2.6,{emit_r:3,spread:25,v0:.4,v1:1.2,gravity:g(0,.3,0),damp:.2,burst:.3,tex:"dot",size:.07}),this.shakeAt(45,1,110),this.impactAt(160,g(0,0,0),1.5),this.dark=[[0,1],[40,.5],[158,.42],[162,1.5],[190,.85],[260,1]]},updateLotus(n){const t=N((n-45)/25);let e=t;if(n>=158){const a=pt((n-158)/6,0,1),o=N((n-166)/24);e=Qe(Qe(1,1.3,a),.45,o)}this.lotus.scale.setScalar(Math.max(.001,e)),this.lotus.rotation.y=n*.003,this.lotus.visible=n>=45;const i=pt((this.total-n)/20,0,1),s=1+2*xe(n,160,10);for(const a of this.petals){const o=a.ring===1,r=(o?25:0)+a.i*2;let l=pt((n-55-r)/80,0,1);l=l*l*(3-2*l),a.hinge.rotation.x=Qe(o?.12:.2,o?.85:1.2,l)+.03*Math.sin(n*.08+a.i),a.mat.uniforms.intensity.value=2.2*s*qt*1.3,a.mat.uniforms.alpha.value=t*i,a.mat.uniforms.dissolve.value=pt((n-240)/35,0,1)}},buildCinder(){this.core=T(1,.85,.55),this.main=T(1,.55,.15),this.glow=T(1,.28,.05),this.total=170;const n=32;this.at(this.shape(1,2.2,g(0,.04,0),!0,{count:24,skip:5,thick:.006,intensity:2.6}),0,120,(t,e,i)=>{this.P(t,"reveal",N(e/.25)),this.P(t,"spin",i*.012),this.P(t,"alpha",vt(e,.02,.4)*(1+1.5*xe(i,n,8)))}),this.sparksAt(0,g(0,.5,0),70,.55,{shape:"ring",emit_r:2.6,radial:-4.5,v0:0,v1:.2,gravity:g(0,0,0),damp:.2,burst:.3,tex:"dot",size:.08}),this.at(this.shape(3,1,g(0,.9,0),!1,{intensity:3}),4,n,(t,e)=>{this.S(t,.3+.7*e*e),this.P(t,"alpha",.6+.4*e)}),this.at(this.shape(3,4.2,g(0,.9,0),!1,{intensity:4.5}),n,n+26,(t,e)=>{this.S(t,.4+1.4*N(e/.2)),this.P(t,"alpha",Math.pow(1-e,1.5)),this.P(t,"spin",e*.5)}),this.at(this.shape(2,3,g(0,.9,0),!1,{intensity:2.5}),n,n+30,(t,e)=>{this.S(t,.5+.8*N(e)),this.P(t,"alpha",Math.pow(1-e,2))});for(let t=0;t<3;t++)this.at(this.shape(0,1,g(0,.06+t*.01,0),!0,{thick:.014-t*.004,glow_w:.09,intensity:3.2}),n+t*5,n+45+t*8,(e,i)=>{this.S(e,.3+5*N(i)),this.P(e,"alpha",Math.pow(1-i,1.6))});this.at(this.shape(4,2.8,g(0,.03,0),!0,{thick:.004,intensity:2.2}),n,n+120,(t,e)=>{this.S(t,.4+.6*N(e/.1)),this.P(t,"alpha",Math.pow(1-e,1.2))}),this.burnCracks(99,12,n,n+70,n+120),this.shards(g(0,.5,0),26,3,8,.32,n,70,this.core,this.main),this.sparksAt(n,g(0,.6,0),320,1.1,{v0:5,v1:14,gravity:g(0,-9,0),damp:2.6,size:.09}),this.sparksAt(n+4,g(0,.3,0),120,2.4,{emit_r:1.6,spread:30,v0:.6,v1:2,gravity:g(0,.8,0),damp:.4,burst:.5,tex:"dot",size:.07}),this.smokeAt(n+2,g(0,.4,0),36,2.2,T(.08,.05,.045),.8),this.heatHaze(4,n,g(0,.9,0),2.6,.006),this.impactAt(n,g(0,0,0),1.8),this.heatHaze(n,n+120,g(0,1.3,0),5,.01),this.dark=[[0,1],[25,.6],[n,.55],[n+2,1.5],[n+25,.9],[150,1]]},buildFrost(n="image"){this.core=T(.75,.95,1),this.main=T(.45,.8,1),this.glow=T(.15,.5,1),this.total=200;const t=105;this.at(this.shape(1,3.2,g(0,.04,0),!0,{count:42,skip:5,thick:.005,intensity:2.4}),0,160,(o,r,l)=>{this.P(o,"reveal",N(r/.2)),this.P(o,"spin",-l*.006),this.P(o,"alpha",vt(r,.02,.25)*(1+1.2*xe(l,t,10)))});const e=ve(314);if(n==="image"){const o=this.groundTex("frost_crystals",7.2,g(0,.03,0),{tile:1.6,intensity:1.7,color:this.main});this.at(o,8,t+50,(r,l,c)=>{this.P(r,"reveal",.05+1*N((c-8)/70)),this.P(r,"alpha",1+.8*xe(c,t,10)),this.P(r,"erode",$(t,t+50,c))})}else for(let o=0;o<8;o++){let r=o/8*Ut+.2;const l=[g(0,.03,0)],c=g(0,0,0);for(let h=0;h<8;h++)r+=e.range(-.3,.3),c.add(g(Math.cos(r),0,Math.sin(r)).multiplyScalar(.5)),l.push(g(c.x,.03,c.z));this.addPath(l,8,70,t,t+40,.045,!0)}const i=this.beamMat(!0);i.uniforms.intensity.value=2.8*qt;const s=new Bt;this.root.add(s);const a=[];for(let o=0;o<34;o++){const r=e.f()*Ut,l=Math.sqrt(e.f())*3+.4,c=new J(Ca(),i);c.frustumCulled=!1;const h=new Bt;h.position.set(Math.cos(r)*l,0,Math.sin(r)*l),h.rotation.set(Math.sin(r)*.5*l/3.4,e.f()*Math.PI,-Math.cos(r)*.5*l/3.4),h.add(c),s.add(h);const d=e.range(.9,2.2)*(1.25-l/4.2);a.push({mesh:c,h:d,w:d*e.range(.18,.28),t:15+l*18+e.f()*6})}this.at({node:s,mat:i},0,t+10,(o,r,l)=>{for(const h of a){let d=pt((l-h.t)/8,0,1);d=d*(2-d);const f=h.h*Math.max(.001,d);h.mesh.scale.set(h.w*Math.max(.001,d),f,h.w*Math.max(.001,d)),h.mesh.position.y=f*.55}const c=pt((l-t)/10,0,1);this.S(o,1+.15*c),this.P(o,"alpha",(1+1.5*xe(l,t-4,8))*(1-c))}),this.sparksAt(10,g(0,.5,0),80,1.4,{shape:"ring",emit_r:3.6,radial:-2.4,v0:0,v1:.3,gravity:g(0,0,0),damp:.2,burst:.2,tex:"star",size:.1}),this.at(this.shape(3,4.5,g(0,.8,0),!1,{intensity:4}),t,t+26,(o,r)=>{this.S(o,.4+1.3*N(r/.2)),this.P(o,"alpha",Math.pow(1-r,1.5)),this.P(o,"spin",-r*.4)});for(let o=0;o<2;o++)this.at(this.shape(0,1,g(0,.06,0),!0,{thick:.012-o*.005,glow_w:.08,intensity:3}),t+o*6,t+45+o*8,(r,l)=>{this.S(r,.6+5.5*N(l)),this.P(r,"alpha",Math.pow(1-l,1.6))});this.shards(g(0,.4,0),40,2,7,.38,t,75,this.core,this.main,5),this.sparksAt(t,g(0,.6,0),240,1.2,{v0:4,v1:10,gravity:g(0,-6,0),damp:2.4,size:.09}),this.sparksAt(t+5,g(0,4.5,0),160,2.6,{emit_r:3.5,dir:g(0,-1,0),spread:25,v0:.5,v1:1.4,gravity:g(0,-.9,0),damp:.3,burst:.5,tex:"dot",size:.06}),this.smokeAt(t,g(0,.3,0),18,1.6,T(.12,.18,.26),1.6),this.shakeAt(15,.8,85),this.impactAt(t,g(0,0,0),1.3),this.dark=[[0,1],[30,.6],[t-2,.55],[t+2,1.45],[t+25,.9],[185,1]]},buildWaltz(){this.core=T(1,.7,.75),this.main=T(1,.25,.4),this.glow=T(.85,.05,.25),this.total=150;const n=T(1,.5,.7);this.at(this.shape(0,2.6,g(0,.05,0),!0,{thick:.004,dash:40,intensity:2}),0,130,(i,s,a)=>{this.P(i,"reveal",N(s/.15)),this.P(i,"spin",a*.03),this.P(i,"alpha",vt(s,.02,.3))});const t=[.25,-.35,.5,-.15,.4,-.5,.1];for(let i=0;i<7;i++){const s=6+i*9;this.slashArc(2.6+i%3*.3,1.25,230,.7+i%3*.35,i*2.2,t[i],s,s+26,this.core,i%2===0?this.main:n,3.6),this.sparksAt(s+6,g(0,.8,0),40,.6,{v0:3,v1:7,gravity:g(0,-4,0),damp:3,size:.07});const a=i*2.2+1.2;this.sprayAt(s+8,g(Math.cos(a)*2.4,.7,Math.sin(a)*2.4),14,{v0:3,v1:8,spread:60,life:.45}),this.shakeAt(s+8,1.6)}const e=76;this.slashArc(4,1.6,340,.6,0,0,e,e+34,this.core,this.main,4),this.at(this.shape(3,3.5,g(0,.9,0),!1,{intensity:4}),e+10,e+34,(i,s)=>{this.S(i,.4+1.2*N(s/.2)),this.P(i,"alpha",Math.pow(1-s,1.5))}),this.at(this.shape(0,1,g(0,.06,0),!0,{thick:.012,glow_w:.08,intensity:3}),e+10,e+55,(i,s)=>{this.S(i,.6+5*N(s)),this.P(i,"alpha",Math.pow(1-s,1.6))}),this.sparksAt(e+10,g(0,.7,0),260,1.1,{v0:5,v1:12,gravity:g(0,-7,0),damp:2.4,size:.09}),this.sparksAt(e+10,g(0,.6,0),80,2.2,{v0:2,v1:6,gravity:g(0,-.8,0),damp:1.2,spin:360,tex:"petal",size:.3,c0:T(1.5,.5,.6),c1:T(1.2,.2,.35),c2:this.glow}),this.impactAt(e+10,g(0,0,0),1.4),this.dark=[[0,1],[20,.65],[e+8,.6],[e+11,1.4],[e+35,.9],[140,1]]},buildWard(n="image"){this.core=T(1,.9,.6),this.main=T(1,.75,.35),this.glow=T(.95,.5,.12),this.total=240,this.at(this.shape(1,3.4,g(0,.04,0),!0,{count:48,skip:7,thick:.005,intensity:2.4}),0,230,(i,s,a)=>{this.P(i,"reveal",N(s/.12)),this.P(i,"spin",a*.005),this.P(i,"alpha",vt(s,.02,.15))});let t=this.beamMat(!0);t.uniforms.hex.value=9,t.uniforms.bands.value=2,n==="image"&&(t=new Qt({uniforms:{map:k(Ze("ward_hex")),col:k(this.main.clone()),core:k(this.core.clone()),intensity:k(3*qt),alpha:k(1),t:k(0),tile:k(new at(2,.5)),pulseY:k(-1)},vertexShader:yv,fragmentShader:bv,transparent:!0,depthWrite:!1,blending:pe,side:Me,toneMapped:!1}));const e=this.cyl(0,1,1,t,!0);this.root.add(e),this.at({node:e,mat:t},10,228,(i,s,a)=>{const o=N(s/.12),r=1+.03*Math.sin(a*.12);this.S(i,3.2*(.9+.1*o)*r,3.2*o*r,3.2*(.9+.1*o)*r),this.P(i,"t",a/$t);const l=pt((a-203)/24,0,1);l>0&&this.S(i,3.2*(1+.18*N(l))),this.P(i,"intensity",1+1.5*xe(a,200,10)),this.P(i,"alpha",N(s/.02)*Math.pow(1-l,1.6)),t.uniforms.pulseY&&(t.uniforms.pulseY.value=(a-10)/45%1.4-.2)});for(let i=0;i<4;i++)this.at(this.shape(0,1,g(0,.08,0),!0,{thick:.01,glow_w:.07,intensity:3}),12+i*30,60+i*30,(s,a)=>{this.S(s,.2+3.4*N(a)),this.P(s,"alpha",Math.pow(1-a,1.3))});this.sparksAt(20,g(0,.2,0),120,3,{emit_r:3,spread:10,v0:.6,v1:1.4,gravity:g(0,.3,0),damp:.1,burst:.1,tex:"star",size:.14}),this.at(this.shape(3,4,g(0,1.6,0),!1,{intensity:3.5}),205,230,(i,s)=>{this.S(i,.4+1.2*N(s/.2)),this.P(i,"alpha",Math.pow(1-s,1.5))}),this.shards(g(0,1.6,0),34,2.5,6,.3,205,34,this.core,this.main,2),this.sparksAt(205,g(0,1.6,0),260,1,{emit_r:2.8,v0:2,v1:6,gravity:g(0,-5,0),damp:2,size:.08}),this.shakeAt(10,3),this.distortRing(10,g(0,0,0),4.5,30,.02),this.impactAt(205,g(0,.6,0),1.2),this.dark=[[0,1],[20,.7],[200,.7],[205,1.35],[225,1]]},buildThunder(){this.core=T(.85,.9,1),this.main=T(.55,.65,1),this.glow=T(.35,.35,1),this.total=220,this.at(this.sigil(1,8.6,g(0,4.2,0),{intensity:2}),0,200,(s,a,o)=>{this.P(s,"reveal",N(a/.2)),this.P(s,"spin",o*.006),this.P(s,"alpha",vt(a,.03,.2))});const n=ve(2024),t=(s,a)=>{this.S(s,.4+1.2*N(a/.25)),this.P(s,"alpha",Math.pow(1-a,1.4))},e=(s,a)=>{this.S(s,.3+2.6*N(a)),this.P(s,"alpha",Math.pow(1-a,1.6))};[40,54,64,80,92,104].forEach((s,a)=>{const o=n.f()*Ut,r=n.range(1.8,4),l=g(Math.cos(o)*r,0,Math.sin(o)*r);this.bolt(l,s,s+14,6.5,.07,a+3),this.at(this.shape(3,2,l.clone().add(g(0,.4,0)),!1,{intensity:4}),s,s+16,t),this.at(this.shape(0,1,l.clone().add(g(0,.06,0)),!0,{thick:.012,glow_w:.08,intensity:3}),s,s+30,e),this.sparksAt(s,l.clone().add(g(0,.3,0)),50,.8,{v0:3,v1:8,gravity:g(0,-8,0),damp:2.5,size:.07}),this.impactAt(s,l,1)});const i=130;for(let s=0;s<3;s++)this.bolt(g(0,0,0),i+s*2,i+26,7.5,.12,50+s);this.at(this.shape(3,5,g(0,.8,0),!1,{intensity:4.5}),i,i+28,t);for(let s=0;s<2;s++)this.at(this.shape(0,1,g(0,.06,0),!0,{thick:.014-s*.005,glow_w:.09,intensity:3.2}),i+s*6,i+50+s*8,(a,o)=>{this.S(a,.5+6*N(o)),this.P(a,"alpha",Math.pow(1-o,1.5))});this.burnCracks(77,10,i,i+40,i+80,.55,.045),this.sparksAt(i,g(0,.6,0),300,1.1,{v0:5,v1:13,gravity:g(0,-8,0),damp:2.6,size:.09}),this.smokeAt(i+2,g(0,.3,0),30,2,T(.06,.06,.1),.9),this.shakeAt(30,.7,95),this.impactAt(i,g(0,0,0),2.2),this.shakeAt(i+2,5,30),this.dark=[[0,1],[30,.45],[i-2,.42],[i+1,1.6],[i+6,.6],[i+9,1.3],[i+30,.85],[210,1]]},buildAstral(){this.core=T(.88,.9,1),this.main=T(.6,.55,1),this.glow=T(.4,.22,1),this.total=270;const n=4.9,t=200;this.at(this.shape(1,3.6,g(0,.04,0),!0,{count:40,skip:7,thick:.005,intensity:2.3}),0,250,(l,c,h)=>{this.P(l,"reveal",N(c/.15)),this.P(l,"spin",-h*.004),this.P(l,"alpha",vt(c,.02,.15)*(1+xe(h,t,12)))}),this.at(this.shape(4,4.6,g(0,.03,0),!0,{thick:.004,intensity:1.6}),40,250,(l,c,h)=>{this.S(l,.4+.6*N(c/.3)),this.P(l,"alpha",vt(c,.05,.2)*(.6+.6*$(60,180,h)))}),this.sparksAt(4,g(0,.3,0),110,2.2,{shape:"ring",emit_r:3.8,spread:12,v0:.4,v1:1.2,gravity:g(0,.7,0),damp:.2,burst:.2,tex:"dot",size:.06});const e=zi(kv,{core_col:k(this.core.clone()),main_col:k(this.main.clone()),glow_col:k(this.glow.clone()),intensity:k(2.2*qt),alpha:k(0),t:k(0),noise_tex:k(Ws()),billboard:k(!1)}),i=new J(new Xt(11.5,11.5),e);i.rotation.x=-Math.PI/2,i.position.y=n,i.frustumCulled=!1,this.root.add(i),this.at({node:i,mat:e},8,255,(l,c,h)=>{this.S(l,.55+.45*N(c/.25)),this.P(l,"t",h/$t),this.P(l,"alpha",vt(c,.18,.22)*(1+.6*xe(h,t,14))),l.node.rotation.z=h*.002});const s=ve(9001),a=(l,c)=>{this.S(l,.15+.9*N(c)),this.P(l,"alpha",Math.pow(1-c,1.6))};for(let l=0;l<48;l++){const c=s.f()*Ut,h=Math.sqrt(s.f())*4.4,d=g(Math.cos(c)*h,0,Math.sin(c)*h),f=50+s.f()*135,u=g(d.x+s.range(-.3,.3),n-.2,d.z+s.range(-.3,.3)),_=this.addPath([u,d.clone().add(g(0,.02,0))],f,f+5,f+7,f+22,.03+s.f()*.02);_.taper=!1,_.gain=.9,this.at(this.shape(0,.6,d.clone().add(g(0,.05,0)),!0,{thick:.012,glow_w:.07,intensity:3}),f+5,f+28,a),this.at(this.shape(3,.45,d.clone().add(g(0,.15,0)),!1,{intensity:3}),f+5,f+18,(v,m)=>{this.S(v,.5+.8*N(m/.3)),this.P(v,"alpha",Math.pow(1-m,1.4))}),l%3===0&&this.sprayAt(f+5,d.clone().add(g(0,.05,0)),6,{v0:2,v1:5,spread:55,life:.4,w:.035}),l%4===0&&this.shakeAt(f+5,.5)}for(let l=0;l<5;l++)this.sparksAt(70+l*24,g(0,.1,0),40,2,{emit_r:4.2,spread:15,v0:.1,v1:.5,gravity:g(0,.15,0),damp:.1,burst:.3,tex:"star",size:.12});const o=this.beamMat(!1);o.uniforms.bands.value=4;const r=this.cyl(.55,.9,n,o);this.root.add(r),this.at({node:r,mat:o},t-4,t+60,(l,c,h)=>{const d=.25+1.1*N(c/.1)-.7*pt((c-.2)/.8,0,1);this.S(l,d,1,d),this.P(l,"t",h/$t),this.P(l,"intensity",1.8),this.P(l,"alpha",vt(c,.04,.45))}),this.at(this.shape(3,4.6,g(0,.9,0),!1,{intensity:4.2}),t,t+28,(l,c)=>{this.S(l,.4+1.3*N(c/.2)),this.P(l,"alpha",Math.pow(1-c,1.5)),this.P(l,"spin",c*.4)});for(let l=0;l<3;l++)this.at(this.shape(0,1,g(0,.06+l*.01,0),!0,{thick:.013-l*.004,glow_w:.09,intensity:3.1}),t+l*6,t+48+l*8,(c,h)=>{this.S(c,.4+5.6*N(h)),this.P(c,"alpha",Math.pow(1-h,1.5))});this.sparksAt(t,g(0,.5,0),280,1.2,{v0:4,v1:12,gravity:g(0,-7,0),damp:2.4,size:.09}),this.sparksAt(t+4,g(0,.2,0),140,2.6,{emit_r:3.6,spread:18,v0:.5,v1:1.6,gravity:g(0,.4,0),damp:.2,burst:.5,tex:"star",size:.15}),this.impactAt(t,g(0,0,0),1.9),this.shakeAt(t+2,2.5,40),this.dark=[[0,1],[30,.5],[t-3,.45],[t+1,1.5],[t+30,.85],[255,1]]},buildMoth(n="code"){this.core=T(1,.86,.92),this.main=T(1,.42,.68),this.glow=T(.9,.12,.45),this.total=280;const t=165;this.at(this.shape(1,3,g(0,.04,0),!0,{count:30,skip:4,thick:.005,intensity:2.3}),0,250,(r,l,c)=>{this.P(r,"reveal",N(l/.18)),this.P(r,"spin",c*.005),this.P(r,"alpha",vt(l,.02,.15)*(1+xe(c,t,12)))}),this.at(this.shape(5,2.8,g(0,2.1,-.6),!1,{radius:.85,thick:.006,glow_w:.06,intensity:2.8}),4,84,(r,l,c)=>{this.P(r,"reveal",N(l/.35));const h=.72+.28*Math.cos(c*.09),d=1+.5*N((c-62)/20);this.S(r,h*d,d,1),this.P(r,"alpha",vt(l,.05,.28)*(1+1.2*xe(c,64,8)))}),this.at(this.shape(2,1.8,g(0,1.9,-.6),!1,{intensity:2}),20,90,(r,l)=>{this.P(r,"alpha",vt(l,.3,.3)*.8)});for(let r=0;r<4;r++){const l=this.addPath([],40,46,215,245,.06);l.instant=!0,l.noHead=!0;const c=new Bt;this.root.add(c),this.at({node:c},40,245,(h,d,f)=>{const u=[],v=N((f-40)/45),m=1+1.4*N((f-t)/40);for(let p=0;p<=34;p++){const b=p/34;if(b>v)break;const w=r*(Ut/4)+b*1.6*Ut+f*.05,x=(2.6-b*1.2)*m;u.push(g(Math.cos(w)*x,.2+b*3.2+.15*Math.sin(f*.07+r),Math.sin(w)*x))}l.pts=u})}const e=130,i=this.sprites(e,"moth",n==="image"?{img:"moth_single"}:{}),s=ve(808),a=[];for(let r=0;r<e;r++)a.push({t0:58+s.f()*50,a0:s.f()*Ut,w:s.range(.035,.06)*(s.f()<.5?1:-1),r0:s.range(1.1,2.8),y0:s.range(.3,1.2),vy:s.range(.012,.028),s:s.range(.2,.42),ph:s.f()*Ut,out:s.range(2.5,6),up:s.range(-.5,2.5),hue:s.f()});const o=new gt;this.at({node:i.node,mat:i.mat},58,262,(r,l,c)=>{for(let h=0;h<e;h++){const d=a[h],f=c-d.t0;if(f<0){i.par.setX(h,0);continue}const u=N(f/14),_=N((c-t)/45),v=d.a0+d.w*f+_*d.w*18,m=d.r0*(1+.15*Math.sin(f*.05+d.ph))+_*d.out,p=d.y0+d.vy*Math.min(f,t-d.t0)+.18*Math.sin(f*.11+d.ph)+_*d.up;i.pos.setXYZ(h,Math.cos(v)*m,p,Math.sin(v)*m);const b=1-pt((c-(t+50+d.hue*40))/30,0,1);o.copy(this.core).lerp(this.main,.3+.6*d.hue).multiplyScalar(1.6+1.5*xe(c,t,10)),i.col.setXYZW(h,o.r,o.g,o.b,u*b);const w=.25+.75*Math.abs(Math.cos(c*.45+d.ph));i.par.setXYZW(h,d.s*u,Math.sin(f*.07+d.ph)*.4,1,w)}i.pos.needsUpdate=i.col.needsUpdate=i.par.needsUpdate=!0}),this.sparksAt(70,g(0,1.2,0),26,3.2,{emit_r:2.4,v0:.2,v1:.6,gravity:g(0,.15,0),damp:.3,burst:.4,tex:"dot",size:1.1,s0:.8,s1:1.4,c0:T(.22,.04,.12),c1:T(.3,.06,.16),c2:T(.15,.02,.1)}),this.at(this.shape(3,4.4,g(0,1.2,0),!1,{intensity:4}),t,t+26,(r,l)=>{this.S(r,.4+1.3*N(l/.2)),this.P(r,"alpha",Math.pow(1-l,1.5)),this.P(r,"spin",-l*.4)});for(let r=0;r<2;r++)this.at(this.shape(0,1,g(0,.07,0),!0,{thick:.012-r*.005,glow_w:.09,intensity:3}),t+r*7,t+50+r*8,(l,c)=>{this.S(l,.5+5.8*N(c)),this.P(l,"alpha",Math.pow(1-c,1.5))});this.sparksAt(t,g(0,1.2,0),220,1.3,{v0:3,v1:10,gravity:g(0,-4,0),damp:2,size:.09}),this.sparksAt(t+2,g(0,1.2,0),60,2.6,{img:n==="image"?"moth_single":void 0,v0:2,v1:5,gravity:g(0,.4,0),damp:1,spin:200,tex:"moth",size:.26,s0:.7,s1:1.3,c0:T(1.6,.9,1.2),c1:T(1.3,.45,.8),c2:this.glow}),this.impactAt(t,g(0,0,0),1.5),this.dark=[[0,1],[30,.55],[t-3,.5],[t+1,1.45],[t+30,.85],[265,1]]},buildMoonwell(n="image"){this.core=T(.86,.95,1),this.main=T(.45,.75,1),this.glow=T(.18,.42,1),this.total=240;const t=1.6,e=118,i=132;if(this.at(this.shape(1,3,g(0,.04,0),!0,{count:36,skip:5,thick:.005,intensity:2.2}),0,220,(m,p,b)=>{this.P(m,"reveal",N(p/.2)),this.P(m,"spin",b*.006),this.P(m,"alpha",vt(p,.02,.2)*(1+xe(b,i,10)))}),n==="image"){const m=this.groundTex("water_ripple",6,g(0,.035,0),{intensity:1.3,color:this.main});this.at(m,12,i+40,(p,b,w)=>{this.S(p,.85+.1*Math.sin(w*.05)+.25*N((w-e)/(i-e))),this.P(p,"reveal",.1+1*N((w-12)/50)),this.P(p,"spin",w*.002),this.P(p,"alpha",(1+1.5*$(e,i,w))*(1-$(i,i+40,w)))})}const s=zi(Fv,{core_col:k(this.core.clone()),main_col:k(this.main.clone()),glow_col:k(this.glow.clone()),intensity:k(2*qt),alpha:k(1),t:k(0),noise_tex:k(Ws())},ic),a=new J(new Be(1,48,32),s);a.position.y=t,a.frustumCulled=!1,this.root.add(a),this.at({node:a,mat:s},8,i+2,(m,p,b)=>{let w=.95*N((b-8)/60)*(1+.03*Math.sin(b*.2));w*=1-.7*N((b-e)/(i-e)),this.S(m,w),this.P(m,"t",b/$t),this.P(m,"intensity",2+3*$(e,i,b)),m.node.rotation.y=b*.004}),this.at(this.shape(2,2.4,g(0,t,0),!1,{intensity:1.6}),10,i+2,(m,p,b)=>{this.S(m,.6+.4*N(p/.4)),this.P(m,"alpha",vt(p,.2,.02)*(1+1.5*$(e,i,b)))}),[[.5,.2],[-.35,1.3],[.2,2.4]].forEach(([m,p],b)=>{const w=new Bt;w.position.y=t,w.rotation.set(m,p,0,"YXZ"),this.root.add(w),this.at(this.shape(0,1.7+b*.35,g(0,0,0),!0,{thick:.005,dash:b===1?36:0,intensity:2.4,parent:w}),20+b*8,i+2,(x,P,A)=>{this.P(x,"reveal",N(P/.2)),this.P(x,"spin",A*(.02+b*.008)*(b%2?-1:1)),this.S(x,1-.75*N((A-e)/(i-e))),this.P(x,"alpha",vt(P,.05,.02))})});const r=170,l=this.sprites(r,"dot"),c=ve(4422),h=[];for(let m=0;m<r;m++)h.push({ph:c.f(),a0:c.f()*Ut,R:c.range(2.4,5),per:c.range(70,110),s:c.range(.05,.12),y:c.range(-.6,.6)});const d=new Ce().makeRotationX(.35),f=new U,u=new gt;this.at({node:l.node,mat:l.mat},10,i+2,(m,p,b)=>{const w=$(10,40,b);for(let x=0;x<r;x++){const P=h[x],A=((b/P.per+P.ph)%1+1)%1,y=P.R*Math.pow(1-A,1.4)+.9,E=P.a0+(1-y/(P.R+.9))*6;f.set(Math.cos(E)*y,P.y*(1-A),Math.sin(E)*y).applyMatrix4(d),l.pos.setXYZ(x,f.x,f.y+t,f.z),u.copy(this.main).lerp(this.core,A).multiplyScalar(1.4+1.6*A),l.col.setXYZW(x,u.r,u.g,u.b,w*Math.sin(Math.PI*Math.min(1,A*1.15))),l.par.setXYZW(x,P.s*1.9*(1+A),0,1,1)}l.pos.needsUpdate=l.col.needsUpdate=l.par.needsUpdate=!0}),this.at(this.shape(3,1.5,g(0,t,0),!1,{intensity:3.2}),e,i+1,(m,p)=>{this.S(m,.5+.9*p*p),this.P(m,"alpha",.5+.5*p)}),this.shakeAt(e,1.2,i-e),this.at(this.shape(3,5,g(0,t,0),!1,{intensity:4.5}),i,i+30,(m,p)=>{this.S(m,.4+1.4*N(p/.2)),this.P(m,"alpha",Math.pow(1-p,1.5)),this.P(m,"spin",p*.5)});const _=this.beamMat(!0),v=new J(new Be(1,64,32),_);if(v.position.y=t,v.frustumCulled=!1,this.root.add(v),this.at({node:v,mat:_},i,i+60,(m,p,b)=>{this.S(m,.3+4.6*N(p/.75)),this.P(m,"t",b/$t),this.P(m,"intensity",1.6),this.P(m,"alpha",Math.pow(1-p,1.3))}),n==="image")for(let m=0;m<2;m++){const p=this.groundTex("water_ripple",4,g(0,.05+m*.01,0),{intensity:2.6-m,color:m?this.main:this.core});this.at(p,i+m*8,i+60+m*8,(b,w)=>{this.S(b,.4+3.2*N(w)),this.P(b,"alpha",Math.pow(1-w,1.4)),this.P(b,"erode",$(.5,1,w)*.8)})}else for(let m=0;m<3;m++)this.at(this.shape(0,1,g(0,.06+m*.01,0),!0,{thick:.013-m*.004,glow_w:.09,intensity:3}),i+m*6,i+50+m*8,(p,b)=>{this.S(p,.4+6*N(b)),this.P(p,"alpha",Math.pow(1-b,1.5))});this.shards(g(0,t,0),30,3,8,.3,i,70,this.core,this.main,3),this.sparksAt(i,g(0,t,0),320,1.3,{v0:4,v1:13,gravity:g(0,-4,0),damp:2.2,size:.09}),this.sparksAt(i+6,g(0,t,0),160,2.8,{emit_r:2.5,v0:.3,v1:1.2,gravity:g(0,.15,0),damp:.2,burst:.5,tex:"star",size:.13}),this.sprayAt(i,g(0,t,0),60,{v0:6,v1:15,spread:180,life:.6,g:-6}),this.shakeAt(i,9),this.distortRing(i,g(0,0,0),7,40,.035),this.distortRing(i+6,g(0,0,0),4.5,34,.02),this.dark=[[0,1],[20,.6],[e,.5],[i-1,.35],[i+1,1.6],[i+30,.85],[225,1]]},buildMaelstrom(n="image"){this.core=T(1,.72,.62),this.main=T(1,.18,.12),this.glow=T(.85,.02,.04),this.total=250;const t=168,e=this.ink({mode:1,spread:.1}),i=new J(new Xt(9,9),e);i.rotation.x=-Math.PI/2,i.position.y=.015,i.renderOrder=-2,i.frustumCulled=!1,this.root.add(i),this.at({node:i,mat:e},0,245,(o,r,l)=>{this.P(o,"spread",.12+.5*N(l/60)+.3*N((l-t)/20)),this.P(o,"alpha",.85*pt((245-l)/40,0,1))}),this.at(this.shape(1,2.8,g(0,.05,0),!0,{count:27,skip:4,thick:.006,intensity:2.6}),0,230,(o,r,l)=>{this.P(o,"reveal",N(r/.15)),this.P(o,"spin",-l*.01),this.P(o,"alpha",vt(r,.02,.15)*(1+1.2*xe(l,t,10)))});const s=new Bt;this.root.add(s);const a=[];for(let o=0;o<3;o++){const r=o/3*Ut,l=Ho(.85,3.4,.9+o*.05,3.6,1.25,.5,r),c=this.ink(),h=new J(l,c);h.renderOrder=-1,h.frustumCulled=!1;const d=zi(Br,{core_col:k(this.core.clone()),glow_col:k((o%2?this.glow:this.main).clone()),intensity:k(3.2*qt),alpha:k(1),head:k(0),tail_len:k(1)},rn.replace("uniform bool billboard;","const bool billboard = false;")),f=new J(Ho(.85,3.42,.92+o*.05,3.6,.3,.12,r),d);f.position.y=.02,f.frustumCulled=!1;const u=zi(Br,{core_col:k(this.main.clone()),glow_col:k(this.glow.clone()),intensity:k(2.4*qt),alpha:k(1),head:k(0),tail_len:k(1)},rn.replace("uniform bool billboard;","const bool billboard = false;")),_=new J(Ho(.85,3.5,1+o*.05,3.6,1.6,.65,r),u);_.renderOrder=-3,_.position.y=-.04,_.frustumCulled=!1,s.add(_,h,f),a.push({im:c,em:d,gm:u,i:o})}this.at({node:s},14,t+34,(o,r,l)=>{const c=N((l-14-0)/70);s.rotation.y=-(l*.03+Math.pow(Math.max(0,l-100)/60,2)*2.5);const h=N((l-t)/30);s.scale.set(1+h*1.2,(.4+.6*c)*(1-.4*h),1+h*1.2);for(const d of a){const f=pt(c*1.3-d.i*.06,0,1.15);d.im.uniforms.head.value=f,d.im.uniforms.tail_len.value=1.2,d.im.uniforms.t.value=l/$t,d.im.uniforms.alpha.value=1-h,d.em.uniforms.head.value=f,d.em.uniforms.tail_len.value=1,d.em.uniforms.alpha.value=(1-h)*(1+1.2*xe(l,t,8)),d.gm.uniforms.head.value=f,d.gm.uniforms.alpha.value=(1-h)*(.8+.6*$(60,t,l))}}),this.sparksAt(40,g(0,.4,0),120,2.2,{shape:"ring",emit_r:2.6,radial:-.8,spread:20,v0:1.2,v1:2.6,gravity:g(0,.4,0),damp:.4,burst:.1,tex:"dot",size:.07,jitter:2.5}),this.heatHaze(60,t,g(0,1.6,0),4.5,.006),this.shakeAt(80,1,t-80),this.at(this.shape(3,4.6,g(0,1,0),!1,{intensity:4.3}),t,t+26,(o,r)=>{this.S(o,.4+1.3*N(r/.2)),this.P(o,"alpha",Math.pow(1-r,1.5)),this.P(o,"spin",r*.6)});for(let o=0;o<2;o++)this.at(this.shape(0,1,g(0,.06,0),!0,{thick:.013-o*.005,glow_w:.09,intensity:3.1}),t+o*6,t+48+o*8,(r,l)=>{this.S(r,.5+6*N(l)),this.P(r,"alpha",Math.pow(1-l,1.5))});if(this.shards(g(0,.8,0),34,3,9,.3,t,70,this.core,this.main,4),this.sparksAt(t,g(0,.8,0),300,1.2,{v0:5,v1:14,gravity:g(0,-8,0),damp:2.5,size:.09}),this.smokeAt(t+1,g(0,.6,0),40,2.4,T(.05,.012,.015),1.2),this.burnCracks(66,11,t,t+50,t+95,.6,.05),this.impactAt(t,g(0,0,0),2),n==="image"){const o=this.groundTex("energy_swirl",6.5,g(0,.03,0),{intensity:1.4,color:this.main});this.at(o,20,t+30,(r,l,c)=>{this.P(r,"reveal",.1+N((c-20)/60)),this.P(r,"spin",-c*.02-2*N((c-t)/30)),this.P(r,"alpha",(1+1.5*xe(c,t,8))*(1-$(t,t+30,c)))});for(let r=0;r<6;r++){const l=r/6*Ut+.3;this.imgFx("thorn_vine",g(Math.cos(l)*2.4,1.1,Math.sin(l)*2.4),50+r*8,t+20-(50+r*8),{size:2.6,s0:.2,s1:1,grow:.35,intensity:2,color:T(1,.3,.22),fin:.05,fout:.15,erode:.95,erodeAt:.7,spin0:r%2?.12:-.12})}this.inCompare||this.vignette(3,T(.5,.03,.04),[[0,0],[60,0],[140,1.2],[t+4,1.6],[t+50,0]],"thorn_border")}this.dark=[[0,1],[30,.55],[t-2,.45],[t+1,1.45],[t+28,.85],[235,1]]}});Object.assign(Ri.prototype,{buildGale(){this.core=T(.85,1,.97),this.main=T(.35,.95,.85),this.glow=T(.03,.55,.65),this.total=150;const n=16,t=n+26,e=g(6.2,0,0);this.slashArc(1.3,.35,200,1,0,.2,0,14,this.core,this.glow,2.4),this.slashArc(1.6,.3,220,.6,2,-.3,3,17,this.core,this.main,2.2),this.sparksAt(0,g(0,1,0),50,.35,{shape:"ring",emit_r:2.2,radial:-6,v0:0,v1:.2,gravity:g(0,0,0),damp:.1,burst:.3,tex:"dot",size:.06});for(let s=0;s<3;s++){const a=zi(Br,{core_col:k(this.core.clone()),glow_col:k((s?this.glow:this.main).clone()),intensity:k((s?2.2:3.6)*qt),alpha:k(1),head:k(0),tail_len:k(1)},rn.replace("uniform bool billboard;","const bool billboard = false;")),o=new J(Ri.arcGeo(2.3-s*.25,.95-s*.25,150*Math.PI/180),a);o.frustumCulled=!1;const r=new Bt;r.position.y=.9+s*.08,r.rotation.set(.12-s*.1,75*Math.PI/180,0,"YXZ"),r.add(o),this.root.add(r),this.at({node:r,mat:a},n+s*2,n+44,(l,c)=>{r.position.x=-2+7*(1-Math.pow(1-c,1.7))-s*.35,r.scale.setScalar(1+.35*c),this.P(l,"head",N(c/.12)*1.1),this.P(l,"tail_len",1),this.P(l,"alpha",(1-$(.62,1,c))*(s?.75:1))})}const i=this.addPath([g(.4,.03,0),g(6.8,.03,0)],n,n+26,n+40,n+110,.035,!0);i.taper=!1;for(const s of[-.45,.5]){const a=this.addPath([g(1.2,.03,s),g(5.8,.03,s*1.4)],n+3,n+26,n+30,n+80,.018,!0);a.taper=!1}this.sprayAt(n,g(.6,.9,0),28,{dir:g(1,.12,0),spread:14,v0:10,v1:20,life:.5,g:-2}),this.sparksAt(n+6,g(2.5,1,0),32,1.2,{dir:g(1,.3,0),spread:30,v0:3,v1:7,gravity:g(0,-1,0),damp:1.5,spin:420,tex:"petal",size:.16,burst:.4});for(let s=1;s<=6;s++)this.sparksAt(n+s/7*24,g(s,.15,0),5,1.3,{emit_r:.4,dir:g(.4,1,0),spread:30,v0:.6,v1:1.6,gravity:g(0,.3,0),damp:2,tex:"dot",size:.8,mix:!0,c0:T(.2,.26,.28),c1:T(.2,.26,.28),c2:T(.2,.26,.28),a0:.1,a1:.45,burst:.8});this.shakeAt(n,2),this.distortRing(n,g(.5,0,0),3,22,.015),this.burstAt(t,e,1.4,{shake:2.2}),this.shards(e.clone().add(g(0,.8,0)),14,2,6,.22,t,50,this.core,this.main,3),this.distortRing(t,e,3.5,26,.02),this.hold(t+1,4),this.dark=[[0,1],[10,.7],[n,.6],[n+2,1.3],[t,1.2],[t+30,.9],[140,1]]},buildSlam(){this.core=T(1,.86,.6),this.main=T(1,.52,.16),this.glow=T(.85,.25,.04),this.total=190;const n=34;this.at(this.shape(0,3,g(0,.05,0),!0,{thick:.005,dash:36,intensity:2.2}),0,n+2,(s,a,o)=>{this.S(s,1.25-.3*N(a)),this.P(s,"spin",o*.03),this.P(s,"alpha",vt(a,.1,.02))}),this.sparksAt(12,g(0,.1,0),18,1,{emit_r:1.4,spread:30,v0:.5,v1:1.5,gravity:g(0,.2,0),damp:2,tex:"dot",size:.8,mix:!0,c0:T(.2,.17,.14),c1:T(.2,.17,.14),c2:T(.2,.17,.14),a0:0,a1:.4,burst:.4});const t=this.addPath([g(.4,7.5,.2),g(0,.4,0)],22,n,n+1,n+10,.16);t.taper=!1,this.at(this.shape(3,.9,g(0,.4,0),!1,{intensity:3}),26,n,(s,a)=>{s.node.position.set(.4*(1-a),7.5-7.1*a*a,.2*(1-a)),this.P(s,"alpha",a)}),this.hold(n+2,7),this.at(this.shape(3,3.6,g(0,.7,0),!1,{intensity:4.4}),n,n+24,(s,a)=>{this.S(s,.4+1.3*N(a/.2)),this.P(s,"alpha",Math.pow(1-a,1.5))});for(let s=0;s<3;s++)this.at(this.shape(0,1,g(0,.06+s*.01,0),!0,{thick:.014-s*.004,glow_w:.09,intensity:3}),n+s*5,n+44+s*8,(a,o)=>{this.S(a,.3+5.2*N(o)),this.P(a,"alpha",Math.pow(1-o,1.6))});const e=this.ink({mode:1,spread:.1,col:T(.045,.03,.024),edge:T(1.6,.5,.1)}),i=new J(new Xt(5,5),e);i.rotation.x=-Math.PI/2,i.position.y=.014,i.renderOrder=-2,i.frustumCulled=!1,this.root.add(i),this.at({node:i,mat:e},n,185,(s,a,o)=>{this.P(s,"spread",.2+.4*N((o-n)/8)),this.P(s,"alpha",pt((185-o)/40,0,1))}),this.burnCracks(4242,8,n,n+50,n+150,.75,.05),this.at(this.decal("ground_cracks",6.5,g(0,.02,0),{intensity:2.4,spin:.7}),n,n+150,(s,a,o)=>{this.S(s,.55+.45*N((o-n)/6)),this.P(s,"intensity",1+3*Math.exp(-(o-n)/18)),this.P(s,"alpha",1-$(.6,1,a))}),this.rocks(g(0,0,0),22,1.5,6,.22,n,110),this.dustRing(n+1,g(0,.25,0),44,.8,T(.24,.2,.17),{radial:6,size:1.3,life:1.9}),this.sparksAt(n,g(0,.4,0),200,1.1,{v0:4,v1:11,gravity:g(0,-9,0),damp:2.5,size:.08}),this.impactAt(n,g(0,0,0),2.4),this.shakeAt(n,6,24),this.smokeAt(n+4,g(0,.3,0),22,2.2,T(.1,.08,.07),1.2);for(const[s,a]of[[n+28,3.2],[n+54,4.4]])this.at(this.shape(0,1,g(0,.06,0),!0,{thick:.008,glow_w:.07,intensity:2.2}),s,s+36,(o,r)=>{this.S(o,.6+a*N(r)),this.P(o,"alpha",Math.pow(1-r,1.6))}),this.dustRing(s,g(0,.15,0),20,1.4,T(.22,.18,.15),{radial:3,size:.9,life:1.2,alpha:.4}),this.shakeAt(s,2.5);this.dark=[[0,1],[20,.7],[n-1,.6],[n+1,1.4],[n+25,.9],[170,1]]},buildFlashStep(){this.core=T(.9,.95,1),this.main=T(.5,.72,1),this.glow=T(.2,.35,1),this.total=170;const n=g(-4.6,.9,0),t=g(4.6,.9,0),e=14,i=19;for(let d=0;d<3;d++){const f=this.addPath([],0,1,e-2,e+2,.03);f.instant=!0,f.noHead=!0;const u=new Bt;this.root.add(u),this.at({node:u},0,e+2,(_,v,m)=>{const p=Math.floor(m/2);if(_.step===p)return;_.step=p;const b=ve(p*37+d*101),w=[],x=n.clone().add(g(b.range(-.3,.3),b.range(-.6,.4),b.range(-.3,.3)));for(let P=0;P<6;P++)w.push(x.clone().add(g(b.range(-.7,.7),b.range(-.7,.7),b.range(-.4,.4))));f.pts=w})}this.sparksAt(0,n,40,.5,{shape:"ring",emit_r:1.6,radial:-3,v0:0,v1:.3,gravity:g(0,0,0),damp:.2,burst:.2,tex:"dot",size:.05});const s=this.addPath([n.clone(),t.clone()],e,i,i+2,i+26,.16);s.taper=!1;const a=this.addPath([n.clone().add(g(0,.02,0)),t.clone().add(g(0,.02,0))],e,i,i+10,i+40,.05);a.taper=!1;const o=this.addPath([],e,e+1,i+6,i+22,.045);o.instant=!0,o.noHead=!0;const r=new Bt;this.root.add(r),this.at({node:r},e,i+22,(d,f,u)=>{const _=Math.floor(u/2);if(d.step===_)return;d.step=_;const v=ve(_*53+9),m=pt((u-e)/(i-e),0,1),p=[];for(let b=0;b<=18;b++){const w=b/18;if(w>m)break;p.push(n.clone().lerp(t,w).add(g(0,v.range(-.35,.35),v.range(-.35,.35))))}o.pts=p});const l=this.addPath([g(n.x,.03,0),g(t.x,.03,0)],e,i,i+30,i+110,.05,!0);l.taper=!1;for(let d=0;d<6;d++){const f=d/5,u=e+f*(i-e);this.at(this.shape(2,.7,n.clone().lerp(t,f),!1,{intensity:2.2,glow:this.main}),u,u+34,(_,v)=>{this.S(_,.55*(1+.3*v),1.6,1),this.P(_,"alpha",Math.pow(1-v,1.5)*.8)})}this.sprayAt(i,t,26,{dir:g(1,.15,0),spread:25,v0:6,v1:14,life:.5,g:-4}),this.dustRing(i,g(t.x,.15,0),12,.6,T(.16,.18,.24),{radial:3,size:.8,life:1,alpha:.4}),this.shakeAt(e,1.5),this.distortRing(i,g(t.x,0,0),2.5,20,.015);const c=[-2.3,.2,2.6];let h=0;c.forEach((d,f)=>{const u=i+18+f*6;h=u;const _=g(d,1,0),v=1.2;this.cutLine(_.clone().add(g(-v,v*.8,0)),_.clone().add(g(v,-v*.8,0)),u,22,.07),this.cutLine(_.clone().add(g(-v,-v*.7,.2)),_.clone().add(g(v,v*.7,-.2)),u+2,22,.06),this.burstAt(u+1,g(d,0,0),.9,{shake:2.4}),this.at(this.shape(3,1.3,_,!1,{intensity:3.8}),u+1,u+14,(m,p)=>{this.S(m,.5+1.2*N(p/.25)),this.P(m,"alpha",Math.pow(1-p,1.3))}),f===0&&this.hold(u+2,4)}),this.invert(h+3,h+5,T(.92,.95,1)),this.hold(h+3,3),this.at(this.shape(6,6,g(.2,1,0),!1,{radius:.85,count:90,thick:.0018,glow_w:.014,intensity:2}),h+3,h+22,(d,f)=>{this.P(d,"radius",.25+.5*N(f)),this.P(d,"alpha",Math.pow(1-f,1.3))}),this.sparksAt(h+3,g(.2,1,0),140,1,{emit_r:2.6,v0:2,v1:8,gravity:g(0,-5,0),damp:2,size:.07}),this.shakeAt(h+3,7),this.dark=[[0,1],[e-1,.6],[e+1,1.25],[i+10,.8],[h+2,.5],[h+4,1.4],[h+30,.95],[160,1]]},buildVolley(){this.core=T(1,.86,.55),this.main=T(1,.5,.12),this.glow=T(1,.25,.04),this.total=210;const n=g(3.6,0,0),t=ve(5150);this.at(this.shape(1,1.6,g(0,.04,0),!0,{count:21,skip:5,thick:.006,intensity:2.4}),0,120,(i,s,a)=>{this.P(i,"reveal",N(s/.2)),this.P(i,"spin",a*.02),this.P(i,"alpha",vt(s,.02,.25))}),this.at(this.shape(0,2.6,g(n.x,.05,0),!0,{thick:.005,dash:40,intensity:1.9}),10,170,(i,s,a)=>{this.P(i,"reveal",N(s/.15)),this.P(i,"spin",-a*.01),this.P(i,"alpha",vt(s,.03,.2))}),this.sparksAt(0,g(0,1.2,0),50,.5,{emit_r:1.4,radial:-3,v0:0,v1:.4,gravity:g(0,0,0),damp:.2,burst:.2,tex:"dot",size:.06});for(let i=0;i<14;i++){const s=22+i*4,a=t.f()*Ut,o=Math.sqrt(t.f())*2.4,r=n.clone().add(g(Math.cos(a)*o,.05,Math.sin(a)*o)),l=g(.3,1.3+t.range(-.15,.15),t.range(-.2,.2)),c=this.fireBolt(l,r,s,t.range(28,36),t.range(2.6,4.2),g(0,0,t.range(-1.6,1.6)));this.at(this.shape(3,.6,l.clone(),!1,{intensity:3}),s,s+8,(h,d)=>this.P(h,"alpha",1-d)),this.burstAt(c,r,.8,{shake:1.1}),i%3===0&&this.burnCracks(70+i,5,c,c+30,c+70,.3,.035,r)}const e=this.fireBolt(g(.3,1.5,0),n.clone().add(g(0,.05,0)),98,40,5.5,g(0,0,0),{w:.13,head:1});this.at(this.shape(3,1.1,g(.3,1.5,0),!1,{intensity:3.4}),98,110,(i,s)=>this.P(i,"alpha",1-s)),this.at(this.shape(3,4.2,n.clone().add(g(0,.9,0)),!1,{intensity:4.4}),e,e+26,(i,s)=>{this.S(i,.4+1.3*N(s/.2)),this.P(i,"alpha",Math.pow(1-s,1.5))});for(let i=0;i<2;i++)this.at(this.shape(0,1,g(n.x,.06,0),!0,{thick:.013-i*.005,glow_w:.09,intensity:3}),e+i*6,e+44+i*8,(s,a)=>{this.S(s,.4+4.6*N(a)),this.P(s,"alpha",Math.pow(1-a,1.5))});this.burnCracks(321,12,e,e+40,e+90,.5,.05,n),this.sparksAt(e,n.clone().add(g(0,.5,0)),220,1.1,{v0:4,v1:12,gravity:g(0,-9,0),damp:2.4,size:.09}),this.smokeAt(e+2,n.clone().add(g(0,.4,0)),26,2,T(.09,.06,.05),1),this.impactAt(e,n,1.8),this.heatHaze(50,e+60,n.clone().add(g(0,1,0)),5,.008),this.dark=[[0,1],[20,.75],[e-2,.6],[e+1,1.4],[e+28,.9],[200,1]]},buildRedVerdict(){this.core=T(1,.86,.86),this.main=T(1,.18,.25),this.glow=T(.8,.02,.1),this.total=170;const n=40,t=g(0,1.2,0);this.at(this.shape(6,7,t,!1,{count:120,thick:.0014,glow_w:.012,intensity:1.3}),0,n,(e,i)=>{this.P(e,"radius",.8-.55*N(i)),this.P(e,"alpha",vt(i,.25,.02)*.8)}),this.at(this.shape(1,2.2,g(0,.04,0),!0,{count:24,skip:7,thick:.006,intensity:2.2}),0,150,(e,i,s)=>{this.P(e,"reveal",N(i/.2)),this.P(e,"spin",-s*.01),this.P(e,"alpha",vt(i,.02,.2)*(1+1.5*xe(s,n,8)))}),this.smokeAt(6,g(0,.3,0),18,2.2,T(.06,.01,.015),2),this.slashArc(1.8,.5,150,1.1,.5,.9,n-16,n-2,this.core,this.main,3),this.slashArc(1.9,.5,150,1.3,3.6,-.9,n-10,n+2,this.core,this.glow,3),this.slashArc(3.2,1,130,1.2,.3,1.25,n-4,n+26,this.core,this.main,4),this.slashArc(3.2,1,130,1.2,3.4,-1.25,n-2,n+28,this.core,this.main,4),this.hold(n+1,6),this.invert(n+1,n+1,T(1,.88,.88)),this.at(this.shape(7,2.6,t.clone().add(g(0,0,.3)),!1,{thick:.005,glow_w:.04,intensity:3.2,noDepth:!0}),n,n+42,(e,i,s)=>{this.P(e,"alpha",(1-$(.6,1,i))*(.8+.2*Math.sin(s*1.7)))}),this.shards(t,40,.8,4,.26,n+40,60,this.core,this.main,1.5),this.at(this.shape(6,7,t,!1,{count:100,thick:.0018,glow_w:.014,intensity:2}),n,n+26,(e,i)=>{this.P(e,"radius",.15+.75*N(i)),this.P(e,"alpha",Math.pow(1-i,1.2))}),this.at(this.shape(3,4.4,t,!1,{intensity:4.6}),n,n+26,(e,i)=>{this.S(e,.4+1.3*N(i/.2)),this.P(e,"alpha",Math.pow(1-i,1.5)),this.P(e,"spin",i*.3)});for(let e=0;e<2;e++)this.at(this.shape(0,1,g(0,.06,0),!0,{thick:.013-e*.005,glow_w:.09,intensity:3}),n+e*6,n+46+e*8,(i,s)=>{this.S(i,.4+5.4*N(s)),this.P(i,"alpha",Math.pow(1-s,1.5))});this.sparksAt(n,t,260,1.1,{v0:4,v1:13,gravity:g(0,-6,0),damp:2.2,size:.09}),this.sparksAt(n+2,t,60,2.2,{v0:2,v1:6,gravity:g(0,-1,0),damp:1.2,spin:360,tex:"petal",size:.24,c0:T(1.5,.4,.5),c1:T(1.2,.15,.25),c2:this.glow}),this.sprayAt(n,t,50,{v0:6,v1:15,spread:180,life:.55,g:-6}),this.shakeAt(n,10),this.shakeAt(n+2,4,30),this.distortRing(n,g(0,0,0),6,34,.03),this.dark=[[0,1],[10,.55],[n-1,.4],[n+1,1.5],[n+30,.85],[150,1]]}});Object.assign(Ri.prototype,{buildChoirMist(){this.core=T(1,.92,1),this.main=T(1,.45,.85),this.glow=T(.45,.3,1),this.total=270;const n=150,t=[T(1,.35,.8),T(.55,.35,1),T(.25,.85,1),T(1,.55,.45)];for(let l=0;l<4;l++)this.mistAt(4+l*14,g(0,.25,0),22,3.4,{dense:!0,shape:"ring",emit_r:.6,radial:1.6,spread:15,v0:.05,v1:.2,gravity:g(0,.02,0),damp:.35,size:1.6,alpha:.38,palette:t,burst:.3,col2:T(.12,.06,.2)});this.at(this.shape(1,3.2,g(0,.04,0),!0,{count:36,skip:5,thick:.004,intensity:1.6}),10,250,(l,c,h)=>{this.P(l,"reveal",N(c/.2)),this.P(l,"spin",h*.004),this.P(l,"alpha",vt(c,.03,.2)*(1+xe(h,n,12)))});const e=this.cloud(g(0,1.7,0),4.6,{colA:T(.9,.2,.75),colB:T(.25,.7,1),colC:T(1,.85,1),intensity:.75,light:.6,swirl:2.5,density:.85});this.at(e,20,258,(l,c,h)=>{this.P(l,"t",h/$t),this.P(l,"alpha",vt(c,.25,.3)),this.P(l,"grow",.55+.45*N((h-20)/90)+.35*N((h-n)/30)),this.P(l,"light",.6+2.2*xe(h,n,14)+.2*Math.sin(h*.15))});const i=9,s=this.sprites(i,"dot"),a=ve(1212),o=[];for(let l=0;l<i;l++)o.push({a:a.f()*Ut,r:a.range(.4,1.4),y:a.range(.9,2.6),w:a.range(.008,.02),c:t[l%t.length],s:a.range(.35,.6),ph:a.f()*Ut});const r=new gt;this.at({node:s.node,mat:s.mat},40,250,(l,c,h)=>{for(let d=0;d<i;d++){const f=o[d],u=f.a+h*f.w,_=1+1.2*N((h-n)/40);s.pos.setXYZ(d,Math.cos(u)*f.r*_,f.y+.25*Math.sin(h*.04+f.ph),Math.sin(u)*f.r*_),r.copy(f.c).multiplyScalar(2.2+2*xe(h,n,10)),s.col.setXYZW(d,r.r,r.g,r.b,vt(c,.15,.25)*(.75+.25*Math.sin(h*.2+f.ph))),s.par.setXYZW(d,f.s,0,1,1)}s.pos.needsUpdate=s.col.needsUpdate=s.par.needsUpdate=!0}),this.sparksAt(50,g(0,1.4,0),120,3,{emit_r:2.2,v0:.1,v1:.4,gravity:g(0,.12,0),damp:.2,burst:.1,tex:"star",size:.08,jitter:2}),this.at(this.shape(2,3.6,g(0,1.7,0),!1,{intensity:1.4}),n-6,n+40,(l,c)=>{this.S(l,.6+.8*N(c/.3)),this.P(l,"alpha",Math.sin(Math.PI*pt(c,0,1)))});for(let l=0;l<3;l++)this.at(this.shape(0,1,g(0,.08,0),!0,{thick:.01,glow_w:.09,intensity:2.6,glow:t[l]}),n+l*8,n+60+l*8,(c,h)=>{this.S(c,.5+6*N(h)),this.P(c,"alpha",Math.pow(1-h,1.5))});this.mistAt(n,g(0,.4,0),36,2.8,{dense:!0,shape:"ring",emit_r:1.2,radial:4.5,spread:25,v0:.2,v1:.6,damp:1.4,size:1.5,alpha:.45,palette:t,burst:.9,col2:T(.15,.08,.25)}),this.sparksAt(n,g(0,1.6,0),160,1.8,{v0:2,v1:6,gravity:g(0,-.6,0),damp:1.2,tex:"star",size:.1,palette:t}),this.shakeAt(n,2.5),this.distortRing(n,g(0,0,0),5,36,.02),this.dark=[[0,1],[30,.7],[n-2,.6],[n+4,1.3],[n+40,.9],[260,1]]},buildCenser(){this.core=T(1,.82,.55),this.main=T(1,.45,.12),this.glow=T(.55,.25,.85),this.total=250;const n=140,t=g(0,.9,0);this.at(this.shape(2,1.3,t,!1,{intensity:2.6}),0,235,(i,s,a)=>{this.S(i,.8+.12*Math.sin(a*.37)+.08*Math.sin(a*.91)+.6*xe(a,n,10)),this.P(i,"alpha",vt(s,.06,.12))}),this.at(this.shape(1,1.4,g(0,.04,0),!0,{count:21,skip:4,thick:.005,intensity:2}),0,235,(i,s,a)=>{this.P(i,"reveal",N(s/.2)),this.P(i,"spin",-a*.008),this.P(i,"alpha",vt(s,.03,.15))});const e=this.cloud(g(0,2.9,0),4.4,{shape:1,colA:T(.75,.3,.12),colB:T(.45,.22,.85),colC:T(1,.55,.2),intensity:1.5,light:.9,swirl:1.5,density:1.1});this.at(e,10,240,(i,s,a)=>{this.P(i,"t",a/$t),this.P(i,"alpha",vt(s,.2,.25)*(1-.6*N((a-n)/20)*(1-N((a-n-30)/60)))),this.P(i,"grow",.6+.4*N((a-10)/80)),i.node.rotation.y=a*.004});for(let i=0;i<6;i++)this.smokeAt(8+i*18,g(0,1.1,0),10,3.4,T(.26,.16,.34),.25,{col2:T(.9,.45,.25),alpha:.55});this.mistAt(20,g(0,1.1,0),30,3.6,{emit_r:.3,spread:18,v0:.6,v1:1.1,gravity:g(0,.1,0),damp:.25,size:.8,alpha:.35,c:T(1,.5,.18),col2:T(.5,.2,.9),burst:.05,jitter:1.5}),this.sparksAt(12,t,90,2.6,{emit_r:.3,spread:25,v0:.6,v1:1.6,gravity:g(0,.4,0),damp:.3,burst:.05,tex:"dot",size:.05,jitter:2.5}),this.at(this.shape(3,2.6,t,!1,{intensity:4}),n,n+22,(i,s)=>{this.S(i,.4+1.2*N(s/.2)),this.P(i,"alpha",Math.pow(1-s,1.5))}),this.sparksAt(n,g(0,.45,0),44,2.6,{smoke:!0,mix:!0,shape:"ring",emit_r:.7,radial:5.5,spread:8,v0:0,v1:.2,gravity:g(0,.25,0),damp:2,size:1.3,s0:.8,s1:1.4,burst:.97,spin:30,col2:T(.95,.5,.25),c0:T(.3,.17,.4),c1:T(.3,.17,.4),c2:T(.2,.12,.3),a0:.3,a1:.75,scaleCurve:i=>.7+.9*i}),this.mistAt(n+2,g(0,.5,0),24,2.2,{shape:"ring",emit_r:.8,radial:5,spread:10,damp:2,size:1.1,alpha:.4,c:T(1,.5,.15),col2:T(.55,.2,.9),burst:.95});for(let i=0;i<2;i++)this.at(this.shape(0,1,g(0,.06,0),!0,{thick:.011-i*.004,glow_w:.09,intensity:2.6,glow:i?this.glow:this.main}),n+i*6,n+50+i*8,(s,a)=>{this.S(s,.4+5*N(a)),this.P(s,"alpha",Math.pow(1-a,1.5))});this.sparksAt(n,t,120,1.4,{v0:2,v1:6,gravity:g(0,-2,0),damp:1.4,size:.07}),this.heatHaze(20,n+60,g(0,2.2,0),3,.006),this.shakeAt(n,2.2),this.dark=[[0,1],[30,.7],[n-2,.62],[n+2,1.3],[n+30,.9],[240,1]]}});Object.assign(Ri.prototype,{buildRift(){this.core=T(.97,.9,1),this.main=T(.72,.4,1),this.glow=T(.4,.12,.9),this.total=250;const n=g(.4,1.5,0),t=22,e=64,i=176;this.at(this.shape(3,.8,g(-.9,1.4,.3),!1,{intensity:3.4}),6,20,(s,a)=>{this.S(s,.3+1.2*Math.sin(Math.PI*a)),this.P(s,"alpha",Math.sin(Math.PI*a)),this.P(s,"spin",a*1.4)}),this.sparksAt(0,n,50,.4,{emit_r:2.2,radial:-5,v0:0,v1:.2,gravity:g(0,0,0),damp:.1,burst:.3,tex:"dot",size:.05}),this.slashArc(2.2,.55,120,1.5,.4,-.95,t-4,t+14,this.core,this.main,3.6),this.hold(t+1,4),this.shakeAt(t,4),this.portal={pos:n,ang:-38,half:[[0,0],[t-1,0],[t+3,.3],[e,.34],[i,.36],[i+10,.3],[i+11,0]],hair:[[0,0],[t,1.6],[t+10,.6],[i+6,.6],[i+9,2.5],[i+14,0]],width:[[0,0],[t+2,0],[t+14,.09],[e-6,.12],[i-6,.12],[i+8,0],[i+14,0]],blob:[[0,0],[e,0],[e+30,1],[i-14,1],[i+2,0],[i+14,0]],radius:[[0,.06],[e,.08],[e+30,.36],[i-14,.38],[i+2,.04]],glow:[[0,0],[t,0],[t+1,1.6],[t+14,1],[e+10,1.3],[i,1.5],[i+10,0]]},this.desatTint=T(1.02,.92,1.05),this.desat=[[0,0],[8,0],[t+10,.45],[i+10,.45],[i+40,0]],this.sparksAt(t+6,n,40,1.6,{emit_r:1.2,v0:.2,v1:.8,gravity:g(0,.1,0),damp:.4,burst:.2,tex:"star",size:.08,jitter:2}),this.mistAt(e,n.clone().add(g(0,-.6,0)),18,3,{emit_r:1.6,v0:.1,v1:.4,damp:.5,size:1.3,alpha:.25,c:T(.6,.3,.95),col2:T(.3,.1,.5),burst:.3}),this.sparksAt(e+6,n,60,3,{emit_r:1.8,v0:.1,v1:.5,gravity:g(0,.15,0),damp:.3,burst:.1,tex:"dot",size:.06,palette:[T(.3,1,.5),T(1,.35,.75),T(.75,.5,1)],jitter:2}),this.shakeAt(e,1,30),this.distortRing(e,g(n.x,0,0),4,34,.015),this.at(this.shape(3,4.4,n,!1,{intensity:3.6}),i+8,i+32,(s,a)=>{this.S(s,.4+1.4*N(a/.2)),this.P(s,"alpha",Math.pow(1-a,1.5)),this.P(s,"spin",a*.5)}),this.shards(n,26,1.5,6,.22,i+8,60,this.core,this.main,2.5),this.sparksAt(i+8,n,220,1.2,{v0:4,v1:11,gravity:g(0,-5,0),damp:2.2,size:.08}),this.impactAt(i+8,g(n.x,0,0),1.8),this.aberr=[[0,0],[t,0],[t+2,.02],[t+14,.005],[i+6,.005],[i+9,.035],[i+30,0]],this.dark=[[0,1],[12,.75],[t+1,1.2],[t+12,.85],[i+8,1.35],[i+30,1]]},buildRiftMaw(){this.core=T(.97,.9,1),this.main=T(.68,.42,1),this.glow=T(.38,.12,.9),this.total=165;const n=g(0,1.3,0),t=14,e=36,i=112;this.at(this.shape(3,.7,n,!1,{intensity:3}),0,t+4,(s,a)=>{this.S(s,.3+1*Math.sin(Math.PI*a)),this.P(s,"alpha",Math.sin(Math.PI*a)),this.P(s,"spin",a*1.2)}),this.at(this.shape(0,2.4,g(0,.05,0),!0,{thick:.005,dash:30,intensity:2}),2,i+4,(s,a,o)=>{this.S(s,1.15-.15*N(a/.3)),this.P(s,"spin",-o*.01),this.P(s,"alpha",vt(a,.08,.04))}),this.sparksAt(0,n,40,.5,{emit_r:2,radial:-5,v0:0,v1:.2,gravity:g(0,0,0),damp:.1,burst:.3,tex:"dot",size:.05}),this.portal={pos:n,ang:-72,half:[[0,0],[t-2,0],[t+4,.15],[e,.16],[i-4,.17],[i+2,.19],[i+3,0]],hair:[[0,0],[t,1.8],[t+10,.6],[i-6,.6],[i+1,2.6],[i+7,0]],width:[[0,0],[t+6,0],[e,.08],[i-10,.09],[i+1,0],[i+7,0]],blob:[[0,0],[e,0],[e+26,1],[i-12,1],[i,0],[i+7,0]],radius:[[0,.04],[e,.05],[e+26,.12],[i-12,.13],[i,.02]],glow:[[0,0],[t,1.4],[t+12,1],[e+10,1.3],[i-4,1.6],[i+8,0]]},this.desatTint=T(1.02,.92,1.05),this.desat=[[0,0],[t,0],[e,.35],[i+6,.35],[i+34,0]],this.sparksAt(e,n,90,1.5,{emit_r:2.6,radial:-4.5,v0:0,v1:.3,gravity:g(0,0,0),damp:.2,burst:.15,tex:"dot",size:.06,jitter:3,palette:[T(.75,.5,1),T(1,.4,.8),T(.45,.9,1)]}),this.mistAt(e+4,n.clone().add(g(0,-.4,0)),16,2.4,{emit_r:2.2,radial:-1.2,v0:0,v1:.2,damp:.4,size:1.1,alpha:.22,c:T(.55,.28,.9),burst:.3}),this.shakeAt(e,1,i-e),this.distortRing(e+4,g(0,0,0),3.2,30,.014),this.sparksAt(i-10,n,70,.4,{emit_r:2.4,radial:-14,v0:0,v1:.2,gravity:g(0,0,0),damp:.1,burst:.9,tex:"streak",size:.07}),this.hold(i+1,3),this.at(this.shape(3,3.2,n,!1,{intensity:3.4}),i+1,i+22,(s,a)=>{this.S(s,.4+1.3*N(a/.2)),this.P(s,"alpha",Math.pow(1-a,1.5)),this.P(s,"spin",a*.6)}),this.at(this.shape(0,1,g(0,.06,0),!0,{thick:.012,glow_w:.08,intensity:2.6}),i+2,i+34,(s,a)=>{this.S(s,.4+3*N(a)),this.P(s,"alpha",Math.pow(1-a,1.5))}),this.shards(n,20,1.5,5.5,.2,i+1,50,this.core,this.main,2.2),this.sparksAt(i+1,n,160,1.1,{v0:3.5,v1:9,gravity:g(0,-5,0),damp:2.2,size:.07}),this.impactAt(i+2,g(0,0,0),1.4),this.aberr=[[0,0],[t,0],[t+2,.012],[t+12,.004],[i-2,.004],[i+2,.03],[i+24,0]],this.dark=[[0,1],[10,.8],[e,.75],[i,.7],[i+2,1.25],[i+24,1]]},buildRiftSnap(){this.core=T(.98,.93,1),this.main=T(.76,.58,1),this.glow=T(.42,.18,.92),this.total=80;const n=g(0,1.1,0),t=8,e=30;this.at(this.shape(3,.5,n,!1,{intensity:3}),0,t+2,(i,s)=>{this.S(i,.3+.9*Math.sin(Math.PI*s)),this.P(i,"alpha",Math.sin(Math.PI*s))}),this.portal={pos:n,ang:-24,half:[[0,0],[t-1,0],[t+2,.12],[e,.13],[e+1,.14],[e+2,0]],hair:[[0,0],[t-1,1.4],[t+4,.5],[e-3,.5],[e,2.2],[e+6,0]],width:[[0,0],[t,0],[t+7,.045],[e-4,.05],[e,0],[e+6,0]],blob:[[0,0]],radius:[[0,.04]],glow:[[0,0],[t,1.4],[t+8,1],[e,1.5],[e+7,0]]},this.sparksAt(t+2,n,26,.9,{emit_r:.5,v0:.2,v1:.8,gravity:g(0,.2,0),damp:.5,burst:.3,tex:"star",size:.06}),this.at(this.shape(3,1.6,n,!1,{intensity:3.2}),e,e+14,(i,s)=>{this.S(i,.4+1.1*N(s/.2)),this.P(i,"alpha",Math.pow(1-s,1.6))}),this.shards(n,9,1.4,4.5,.16,e,36,this.core,this.main,1.8),this.sparksAt(e,n,70,.8,{v0:2.5,v1:7,gravity:g(0,-5,0),damp:2.4,size:.06}),this.impactAt(e+1,g(0,0,0),.6),this.aberr=[[0,0],[t,0],[t+1,.01],[t+8,0],[e,0],[e+1,.018],[e+12,0]],this.dark=[[0,1],[t,.9],[e,.88],[e+1,1.12],[e+14,1]]},buildParting(){this.core=T(.9,1,1),this.main=T(.5,.9,1),this.glow=T(.15,.55,.9),this.total=200;const n=20,t=g(4.4,1.1,0);this.sparksAt(0,g(0,1,0),70,.45,{emit_r:2.8,radial:-7,v0:0,v1:.2,gravity:g(0,0,0),damp:.1,burst:.2,tex:"dot",size:.05}),this.at(this.shape(2,1.2,g(.4,1,0),!1,{intensity:2.2}),4,n+2,(s,a)=>{this.S(s,.4+.8*a*a),this.P(s,"alpha",a)}),this.distortRing(2,g(0,0,0),2.5,18,-.012),this.parts.push({from:g(.3,1,0),to:t,width:.07,str:[[n,0],[n+5,.06],[n+18,.075],[n+50,.03],[n+90,0]],glow:[[n,0],[n+3,2.5],[n+20,1.2],[n+90,0]]});for(let s=0;s<7;s++){const a=.55+s*.17,o=(s%2?1:-1)*(.15+s*.05),r=this.addPath([g(.3,a,o),g(t.x,a,o)],n+s*.6,n+6,n+10,n+34,.025+(s===3?.03:0));r.taper=!1}for(const s of[-1,1])this.sparksAt(n+2,g(3,.5,0),40,1.2,{emit_r:2.6,dir:g(.3,.2,s),spread:25,v0:3,v1:8,gravity:g(0,-1,0),damp:2,tex:"dot",size:.8,mix:!0,c0:T(.18,.22,.24),c1:T(.18,.22,.24),c2:T(.18,.22,.24),a0:.1,a1:.45,burst:.8});const e=this.addPath([g(.5,.03,0),g(t.x,.03,0)],n,n+8,n+20,n+100,.04,!0);e.taper=!1,this.sprayAt(n,g(.6,1,0),30,{dir:g(1,.1,0),spread:12,v0:12,v1:22,life:.45,g:-1}),this.shakeAt(n,5),this.hold(n+2,4);const i=n+10;this.burstAt(i,g(t.x,0,0),1.6,{shake:3}),this.distortRing(i,g(t.x,0,0),4,30,.03),this.at(this.shape(0,1,t,!1,{thick:.012,glow_w:.09,intensity:3}),i,i+26,(s,a)=>{this.S(s,.4+2.8*N(a)),this.P(s,"alpha",Math.pow(1-a,1.5))}),this.shatter={pos:t.clone(),edge:[[0,0],[i-1,0],[i,.06],[i+4,.3],[i+10,.34]],prog:[[0,0],[i,0],[i+2,1],[i+20,.45]],alpha:[[0,0],[i-1,0],[i,1],[i+26,1],[i+95,0]]},this.hold(i+1,5),this.aberr=[[0,0],[n,0],[n+2,.035],[n+20,.01],[i+30,0]],this.dark=[[0,1],[12,.65],[n-1,.55],[n+1,1.35],[n+30,.9],[170,1]]},buildGlass(){this.core=T(1,.86,.86),this.main=T(1,.2,.28),this.glow=T(.8,.03,.1),this.total=280;const n=g(0,1.2,0),t=34,e=100;this.at(this.shape(6,7,n,!1,{count:110,thick:.0016,glow_w:.012,intensity:1.4}),0,t,(i,s)=>{this.P(i,"radius",.8-.55*N(s)),this.P(i,"alpha",vt(s,.25,.02)*.8)}),this.slashArc(3,1,130,1.2,.3,1.25,t-4,t+24,this.core,this.main,4),this.slashArc(3,1,130,1.2,3.4,-1.25,t-2,t+26,this.core,this.main,4),this.shatter={pos:n,edge:[[0,0],[t-16,0],[t-2,.1],[t+4,1.4],[e+146,1.4],[e+150,0]],prog:[[0,0],[t,0],[t+4,1],[t+30,.55],[e+150,.55]],fall:[[0,0],[e,0],[e+40,.3],[e+115,1.2],[e+150,1.85]]},this.desat=[[0,0],[t-2,0],[t+2,.85],[e+20,.85],[e+110,0]],this.desatTint=T(1.05,.88,.9),this.hold(t+1,6),this.invert(t+1,t+1,T(1,.9,.9)),this.shakeAt(t,9),this.shakeAt(t+2,1.2,e-t),this.sparksAt(t,n,240,1.2,{v0:4,v1:12,gravity:g(0,-5,0),damp:2.2,size:.08}),this.sparksAt(t+2,n,60,2.2,{v0:2,v1:6,gravity:g(0,-1,0),damp:1.2,spin:360,tex:"petal",size:.24,c0:T(1.5,.4,.5),c1:T(1.2,.15,.25),c2:this.glow}),this.at(this.shape(3,4.4,n,!1,{intensity:4.4}),e+6,e+30,(i,s)=>{this.S(i,.4+1.3*N(s/.2)),this.P(i,"alpha",Math.pow(1-s,1.5))}),this.at(this.shape(0,1,g(0,.06,0),!0,{thick:.012,glow_w:.09,intensity:3}),e+6,e+50,(i,s)=>{this.S(i,.4+5.5*N(s)),this.P(i,"alpha",Math.pow(1-s,1.5))}),this.impactAt(e+6,g(0,0,0),1.8),this.aberr=[[0,0],[t,0],[t+2,.03],[t+30,.01],[e,.01],[e+6,.04],[e+24,0]],this.dark=[[0,1],[10,.55],[t-1,.45],[t+1,1.4],[t+30,.8],[e+6,1.35],[e+40,1]]}});Object.assign(Ri.prototype,{buildJudgement(){this.core=T(.9,.95,1),this.main=T(.55,.75,1),this.glow=T(.25,.45,1),this.total=220;const n=g(0,1.2,0),t=22,e=22,i=96,s=ve(2019);this.at(this.shape(3,1,g(-.8,1.3,.3),!1,{intensity:3.6}),8,20,(l,c)=>{this.S(l,.3+1.3*Math.sin(Math.PI*c)),this.P(l,"alpha",Math.sin(Math.PI*c)),this.P(l,"spin",c*1.2)}),this.sparksAt(0,n,60,.4,{emit_r:2.6,radial:-6,v0:0,v1:.2,gravity:g(0,0,0),damp:.1,burst:.3,tex:"dot",size:.05});const a=[];let o=t;for(let l=0;l<e;l++){const c=s.f()*Math.PI;a.push({x:s.range(-.32,.32),y:s.range(-.22,.22),ang:c,t:o}),this.slashArc(s.range(1.2,2.4),.35,s.range(90,160),s.range(.6,2),s.f()*Ut,s.range(-1.3,1.3),o-1,o+6,this.core,this.main,3.2),l%2===0&&this.sprayAt(o,n.clone().add(g(s.range(-1,1),s.range(-.6,.8),s.range(-1,1))),6,{v0:3,v1:8,spread:180,life:.35,g:-3}),this.shakeAt(o,.9),o+=Math.max(1.2,3.4-l*.12)}const r=o;this.jcut={lines:a,fade0:i+46,fade1:i+60,fall:[[0,0],[i,0],[i+50,1.15],[i+60,1.4]],shift:[[0,0],[t,0],[r,1],[i,1.2],[i+60,1.2]],desat:[[0,0],[10,0],[t,1],[i+8,1],[i+50,0]]},this.sparksAt(r,n,140,(i-r+20)/$t,{emit_r:3.2,v0:.02,v1:.12,gravity:g(0,-.05,0),damp:.2,burst:1,tex:"star",size:.06,c0:T(1.6,1.7,1.9),c1:T(1.2,1.3,1.6),c2:T(.6,.7,1)}),this.at(this.shape(3,5,n,!1,{intensity:3}),i,i+28,(l,c)=>{this.S(l,.4+1.4*N(c/.2)),this.P(l,"alpha",Math.pow(1-c,1.5)),this.P(l,"spin",c*.4)});for(let l=0;l<3;l++)this.at(this.shape(0,1,g(0,.06+l*.01,0),!0,{thick:.012-l*.003,glow_w:.09,intensity:3}),i+l*5,i+50+l*8,(c,h)=>{this.S(c,.4+6*N(h)),this.P(c,"alpha",Math.pow(1-h,1.5))});this.shards(n,44,1.5,7,.28,i,80,this.core,this.main,3),this.sparksAt(i,n,320,1.4,{v0:4,v1:13,gravity:g(0,-6,0),damp:2,size:.08}),this.sparksAt(i+4,g(0,4,0),160,2.2,{emit_r:4,dir:g(0,-1,0),spread:25,v0:.5,v1:2,gravity:g(0,-3,0),damp:.3,burst:.4,tex:"star",size:.08}),this.impactAt(i,g(0,0,0),2.4),this.shakeAt(i+2,4,40),this.aberr=[[0,0],[t,0],[t+2,.012],[i-1,.006],[i,.04],[i+30,.01],[i+60,0]],this.dark=[[0,1],[t-2,.85],[i-1,.8],[i+1,1.15],[i+30,.95],[210,1]]}});const Rr=[T(1,.86,.55),T(1,.5,.12),T(1,.25,.04)],Sa=[T(.9,.97,1),T(.5,.85,1),T(.15,.45,1)],Lr=[T(1,.94,.78),T(1,.76,.35),T(.85,.45,.1)],Dr=[T(1,.88,.9),T(1,.3,.42),T(.75,.04,.2)],D0=[T(1,.95,.85),T(1,.72,.4),T(.7,.35,1)],Nh=[T(.9,.95,1),T(.55,.72,1),T(.3,.35,1)];Object.assign(Ri.prototype,{pal(n){this.core=n[0].clone(),this.main=n[1].clone(),this.glow=n[2].clone()},pop(n,t,e,i=10,s=3){this.at(this.shape(3,e,t.clone(),!1,{intensity:s}),n,n+i,(a,o)=>{this.S(a,.5+.7*N(o/.3)),this.P(a,"alpha",Math.pow(1-o,1.4)),this.P(a,"spin",o*.5)})},groundRing(n,t,e,i=26,s={}){this.at(this.shape(0,1,g(t.x,.05+(s.y??0),t.z),!0,{thick:s.thick??.012,glow_w:.08,intensity:s.intensity??2.4,glow:s.glow}),n,n+i,(a,o)=>{this.S(a,.2+e*N(o)),this.P(a,"alpha",Math.pow(1-o,1.5))})},shot(n,t,e,i,s={}){return this.fireBolt(n,t,e,i,s.lift??0,s.side||g(0,0,0),{w:s.w??.05,head:s.head??.4})},zap(n,t,e,i,s,a=.04,o=.35){const r=ve(s),l=[],c=9;for(let d=0;d<=c;d++){const f=n.clone().lerp(t,d/c);d>0&&d<c&&f.add(g(r.range(-o,o)*.4,r.range(-o,o),r.range(-o,o))),l.push(f)}const h=this.addPath(l,e,e+2,e+4,e+i,a);return h.taper=!1,h},buildEmberBolt(n="code"){this.pal(Rr),this.total=80;const t=g(.5,1.1,0),e=g(5,.9,0);this.sparksAt(0,t,18,.3,{emit_r:.7,radial:-3,v0:0,v1:.2,gravity:g(0,0,0),damp:.1,burst:.4,tex:"dot",size:.05}),this.pop(5,t,.55,8);const i=this.shot(t,e,6,14,{w:.06,head:.45});n==="image"?(this.imgFx("impact_burst",g(e.x,.8,0),i,12,{size:1.8,s0:.3,s1:1.1,grow:.3,intensity:2.6,color:this.core,erodeAt:.2}),[[-.25,-.25,0],[.2,.3,2],[0,0,4]].forEach(([s,a,o])=>this.imgFx("flame_single",g(e.x+s,.75,0),i+o,26,{size:1.5,s0:.4,s1:1,grow:.4,intensity:2.2,spin0:a,vel:g(0,.012,0),erodeAt:.3})),this.imgFx("smoke_wisp",g(e.x,1.5,0),i+8,50,{size:2.2,s0:.6,s1:1.1,intensity:.45,color:T(.55,.5,.48),vel:g(0,.01,0),fin:.25,fout:.6,erode:.8,erodeAt:.3}),this.sparksAt(i,g(e.x,.8,0),22,.8,{v0:2,v1:5,gravity:g(0,-7,0),damp:2,size:.07}),this.shakeAt(i,.8)):(this.burstAt(i,g(e.x,.55,0),.7,{shake:.8}),this.smokeAt(i+2,e,6,1,T(.08,.05,.04),.3,{alpha:.45})),this.dark=[[0,1],[i,1.08],[i+16,1]]},buildEmberSplit(){this.pal(Rr),this.total=90;const n=g(.5,1.1,0);this.pop(4,n,.7,10),[-1.4,0,1.4].forEach((t,e)=>{const i=g(4.6-Math.abs(t)*.3,.8,t),s=this.shot(n,i,6+e*2,15,{w:.05,head:.38,lift:.6,side:g(0,0,t*.4)});this.burstAt(s,g(i.x,.5,i.z),.55,{shake:.6})}),this.dark=[[0,1],[24,1.08],[40,1]]},buildBurnPatch(){this.pal(Rr),this.total=150;const n=g(3,0,0),t=this.shot(g(.5,1.1,0),g(3,.1,0),0,18,{lift:1.6,w:.05,head:.4});this.pop(t,g(3,.4,0),.9,12),this.groundRing(t,n,1.7,22),this.at(this.shape(1,1.5,g(3,.04,0),!0,{count:18,skip:4,thick:.006,intensity:1.8}),t,140,(e,i,s)=>{this.P(e,"reveal",N(i/.15)),this.P(e,"spin",s*.01),this.P(e,"alpha",vt(i,.05,.2)*(.8+.2*Math.sin(s*.3)))});for(let e=0;e<4;e++)this.sparksAt(t+4+e*24,g(3,.1,0),26,.7,{emit_r:1.2,dir:g(0,1,0),spread:15,v0:.6,v1:1.6,gravity:g(0,1.2,0),damp:.5,burst:.05,tex:"dot",size:.11});this.burnCracks(91,6,t,t+30,140,.25,.03,n),this.mistAt(t+2,g(3,.4,0),10,1.6,{emit_r:1,v0:.1,v1:.4,gravity:g(0,.4,0),damp:.3,size:.8,alpha:.3,c:T(1,.45,.12),burst:.2}),this.heatHaze(t,140,g(3,.9,0),2.6,.01),this.dark=[[0,1],[t,1.06],[t+20,1]]},buildFrostLance(n="code"){this.pal(Sa),this.total=90;const t=g(.5,1.1,0),e=g(5,1,0);this.sparksAt(0,t,14,.4,{emit_r:.6,radial:-2,v0:0,v1:.2,gravity:g(0,0,0),damp:.1,burst:.4,tex:"star",size:.05});const i=this.shot(t,e,6,9,{w:.08,head:.5});this.pop(i,e,.8,10),n==="image"?(this.imgFx("ice_glass_cracks",e.clone(),i,26,{size:1.8,s0:.25,s1:1,grow:.15,intensity:2.2,color:this.core,erodeAt:.35}),this.imgFx("glass_shards",e.clone(),i+2,32,{size:2.2,s0:.4,s1:1.7,intensity:1.6,spinV:.01,grav:8e-4,vel:g(0,0,0),erodeAt:.4}),this.imgFx("snowflake_single",e.clone().add(g(.2,.3,0)),i+4,46,{size:.45,s0:.5,s1:1,intensity:1.8,spinV:.03,vel:g(.004,.006,0),fin:.15,fout:.5,erode:.6})):this.shards(e,10,1.5,4,.15,i,40,this.core,this.main,2.5),this.mistAt(i,e,8,1.2,{emit_r:.4,v0:.3,v1:.8,gravity:g(0,-.1,0),damp:1,size:.6,alpha:.35,c:T(.7,.85,1),burst:.8}),this.sparksAt(i,e,30,1.2,{v0:.5,v1:2,gravity:g(0,-1.5,0),damp:1.5,tex:"star",size:.06}),this.shakeAt(i,.8),this.dark=[[0,1],[i,1.08],[i+16,1]]},buildChillNova(){this.pal(Sa),this.total=110;const n=8;this.pop(n,g(0,1,0),1,12),this.groundRing(n,g(0,0,0),3.2,30,{thick:.016}),this.groundRing(n+5,g(0,0,0),2.4,30,{thick:.008}),this.at(this.shape(1,1.6,g(0,.04,0),!0,{count:24,skip:5,thick:.005,intensity:1.8}),0,70,(t,e,i)=>{this.P(t,"reveal",N(e/.15)),this.P(t,"spin",-i*.01),this.P(t,"alpha",vt(e,.05,.4))}),this.mistAt(n,g(0,.3,0),22,1.6,{dense:!0,shape:"ring",emit_r:.5,radial:3.5,spread:15,v0:0,v1:.2,damp:1.6,size:.8,alpha:.35,c:T(.75,.88,1),burst:.95}),this.sparksAt(n,g(0,.4,0),50,.9,{shape:"ring",emit_r:.5,radial:5,spread:25,v0:.2,v1:1,gravity:g(0,-1,0),damp:1.5,tex:"star",size:.07}),this.shards(g(0,.2,0),8,2,4,.12,n,36,this.core,this.main,2),this.shakeAt(n,1),this.dark=[[0,1],[n,1.1],[n+20,1]]},buildOathCleave(n="image"){this.pal(Lr),this.total=90,this.cut(n,2.3,.75,170,1,-.4,.55,6,22,this.core,this.main,3.8),n==="code"&&this.slashArc(2,.4,150,1.05,-.2,.55,8,24,this.core,this.glow,2.6),this.sprayAt(12,g(1.5,1,0),16,{dir:g(1,.2,0),spread:40,v0:4,v1:9,life:.4}),this.dustRing(12,g(1.6,.15,0),10,.4,T(.2,.17,.14),{radial:2.5,size:.7,life:.9,alpha:.4}),this.shakeAt(12,1.6),this.hold(12,3),this.dark=[[0,1],[12,1.08],[30,1]]},buildCompare(n,t={}){this.inCompare=!0;const e=this.root,i=g(.84,0,-.54),s=(r,l,c)=>{const h=new Bt;h.position.copy(i).multiplyScalar(r),h.userData.cmpOffset=h.position.clone(),e.add(h),this.root=h,n.call(this,l?"code":"image"),this.root=e;const d=document.createElement("canvas");d.width=256,d.height=96;const f=d.getContext("2d");f.font='800 54px "Noto Sans Thai", Inter, system-ui, sans-serif',f.textAlign="center",f.textBaseline="middle",f.fillStyle=l?"#d8d8e4":"#ffd27a",f.fillText(c,128,50);const u=new Li(d),_=new Ei({map:u,transparent:!0,depthWrite:!1,toneMapped:!1}),v=new J(new Xt(2.2,.82),_);v.rotation.x=-Math.PI/2,v.position.copy(i).multiplyScalar(r).add(g(.6,.03,2.4)),e.add(v)},[a,o]=t.at||[-3.3,2.6];s(a,!0,"โค้ด"),s(o,!1,"รูปภาพ"),this.lightPos=g(0,2.2,1)},buildShieldBash(n="code"){this.pal(Lr),this.total=80;const t=g(.9,1,0);if(this.pop(6,t,.9,10,3.4),n==="image")this.imgFx("impact_burst",t.clone().add(g(.3,0,0)),6,14,{size:2.2,s0:.35,s1:1.1,grow:.3,intensity:2.4,color:this.core,erodeAt:.2,spin0:.3}),this.imgFx("shock_ring",t.clone().add(g(.5,0,0)),6,22,{size:3.4,s0:.2,s1:1.6,intensity:2.2,vel:g(.05,0,0)}),this.imgFx("shock_ring",t.clone().add(g(.8,0,0)),9,22,{size:3,s0:.2,s1:1.4,intensity:1.3,color:this.glow,vel:g(.06,0,0),spin0:1.2}),this.imgFx("debris_chunks",g(1.6,.6,0),7,30,{size:2.2,s0:.3,s1:1.4,intensity:.9,color:T(.75,.68,.6),vel:g(.02,.01,0),grav:.0012,erode:.7,erodeAt:.5});else for(let e=0;e<2;e++)this.at(this.shape(0,1,t.clone().add(g(e*.3,0,0)),!1,{thick:.02-e*.008,glow_w:.1,intensity:2.6,noDepth:!0}),6+e*3,28+e*3,(i,s)=>{this.S(i,.2+1.5*N(s)),i.node.position.x=t.x+e*.3+1.4*N(s),this.P(i,"alpha",Math.pow(1-s,1.5))});this.sprayAt(6,t,18,{dir:g(1,.15,0),spread:35,v0:5,v1:10,life:.35}),this.dustRing(7,g(1.6,.1,0),10,.4,T(.2,.17,.14),{radial:3,size:.7,life:.8,alpha:.4}),this.distortRing(6,g(1.4,0,0),2,18,.012),this.shakeAt(6,2),this.hold(7,4),this.dark=[[0,1],[6,1.1],[24,1]]},buildVowBrand(n="code"){this.pal(Lr),this.total=120;const t=g(3,0,0),e=34;this.at(this.shape(1,1.1,g(3,.04,0),!0,{count:12,skip:3,thick:.007,intensity:2.4}),0,e+30,(a,o,r)=>{this.P(a,"reveal",N(o/.35)),this.P(a,"spin",r*.02),this.P(a,"alpha",vt(o,.05,.3)*(1+1.5*xe(r,e,6)))}),this.groundRing(0,t,1.2,e,{thick:.006,intensity:1.6}),n==="image"&&(this.imgFx("light_rays",g(3,1.55,0),e-3,30,{size:3,s0:.85,s1:1,intensity:1.5,fin:.12,fout:.55,erode:.6,erodeAt:.5,distort:.01}),this.imgFx("light_star",g(3,.5,0),e,18,{size:1.8,s0:.3,s1:1,grow:.3,intensity:2.6,color:this.core,erode:.4}));const i=this.beamMat(!1);i.uniforms.intensity.value=1.3*qt;const s=this.cyl(.14,.26,3.2,i);s.position.x=3,n!=="image"&&this.root.add(s),this.at({node:s,mat:i},e-2,e+22,(a,o,r)=>{const l=.3+.9*N(o/.15)-.8*o;this.S(a,l,1,l),this.P(a,"t",r/$t),this.P(a,"intensity",1.3),this.P(a,"alpha",vt(o,.05,.5)*.8)}),this.pop(e,g(3,.6,0),1,14),this.sparksAt(e,g(3,.2,0),40,1,{emit_r:.4,dir:g(0,1,0),spread:20,v0:2,v1:5,gravity:g(0,-1,0),damp:1,tex:"star",size:.07}),this.groundRing(e,t,2,24),this.shakeAt(e,1.2),this.dark=[[0,1],[e,1.1],[e+20,1]]},buildTwinFlurry(n="image"){this.pal(Dr),this.total=80,[[4,.3,.5],[10,3.3,-.6],[16,.9,.05]].forEach(([e,i,s],a)=>{this.cut(n,1.8+a*.15,.5,150,1,i,s*1.4+.25,e,e+12,this.core,a%2?this.glow:this.main,3.6),this.sprayAt(e+3,g(1.3,1,0),8,{dir:g(1,.2,0),spread:50,v0:3,v1:7,life:.3}),this.shakeAt(e+3,.6)}),this.sparksAt(20,g(1.3,1,0),18,.8,{v0:1,v1:4,gravity:g(0,-2,0),damp:1.5,spin:360,tex:"petal",size:.12}),this.dark=[[0,1],[10,1.05],[30,1]]},buildBackstepKnives(){this.pal(Dr),this.total=90;const n=this.addPath([g(0,.05,0),g(-1.6,.05,0)],0,6,8,30,.05,!0);n.taper=!1;for(let t=0;t<4;t++)this.at(this.shape(2,.6,g(-t*.45,1,0),!1,{intensity:1.4,glow:this.main}),t*1.5,20+t*2,(e,i)=>{this.S(e,.6,1.7,1),this.P(e,"alpha",Math.pow(1-i,1.5)*.7)});this.dustRing(0,g(0,.1,0),8,.3,T(.18,.15,.14),{radial:2,size:.6,life:.7,alpha:.35}),[-.7,0,.7].forEach((t,e)=>{const i=g(-1.4,1.05,0),s=g(4.2,1,t*1.6),a=this.shot(i,s,10+e*3,9,{w:.03,head:.22});this.burstAt(a,g(s.x,.6,s.z),.4,{shake:.5})}),this.dark=[[0,1],[20,1.05],[40,1]]},buildBleedMark(n="code"){this.pal(Dr),this.total=100;const t=g(2.2,1.1,0);this.cutLine(t.clone().add(g(-.5,.5,.2)),t.clone().add(g(.5,-.5,-.2)),4,22,.05),this.cutLine(t.clone().add(g(-.5,-.45,-.2)),t.clone().add(g(.5,.45,.2)),7,22,.05),this.pop(6,t,.5,8);const e=T(.55,.02,.06);if(n==="image"){this.imgFx("blood_droplets",t.clone(),7,26,{size:2.4,s0:.3,s1:1.3,grow:.5,intensity:1.8,color:T(1,.12,.16),grav:.0016,vel:g(0,.01,0),erodeAt:.4});const i=this.decal("blood_splatter",2,g(2.3,.02,0),{dark:!0,color:T(.22,0,.02)});this.at(i,14,96,(s,a)=>{this.S(s,.3+.7*N(a/.15)),this.P(s,"alpha",.85*vt(a,.05,.35))}),this.at(this.decal("blood_splatter",2,g(2.3,.025,0),{intensity:.5,color:T(.8,.05,.1)}),14,96,(s,a)=>{this.S(s,.3+.7*N(a/.15)),this.P(s,"alpha",vt(a,.05,.35)*.6)})}else this.sparksAt(7,t,36,.9,{dir:g(.3,1,0),spread:70,v0:1.5,v1:4,gravity:g(0,-10,0),damp:.5,tex:"dot",size:.06,c0:T(1.4,.2,.25),c1:e,c2:e}),this.at(this.shape(2,.9,g(2.4,.02,0),!0,{intensity:.8,glow:e,core:T(.6,.05,.08)}),18,96,(i,s)=>{this.S(i,.4+.6*N(s/.2)),this.P(i,"alpha",vt(s,.1,.4))});this.shakeAt(6,.7),this.dark=[[0,1],[100,1]]},buildNoteShot(n="image"){this.pal(D0),this.total=90;const t=g(.5,1.1,0),e=g(5,1,0),i=4,s=18,a=this.shot(t,e,i,s,{w:.035,head:.35});if(n==="image")for(let o=0;o<4;o++){const r=this.layer("note_"+o,.8,t.clone(),{intensity:2.2,color:o%2?this.main:this.core,distort:.01});this.at(r,i+o*3,i+s+o*3,(l,c,h)=>{r.node.position.copy(t).lerp(e,Math.min(1,c*1.05)),r.node.position.y+=.14*Math.sin(c*9+o),this.S(r,.7+.4*Math.sin(c*Math.PI)),this.P(r,"spin",.25*Math.sin(h*.25+o)),this.P(r,"alpha",.95*$(0,.1,c)*(1-$(.7,1,c)))})}else for(let o=0;o<4;o++)this.at(this.shape(0,.35,t.clone(),!1,{thick:.02,glow_w:.1,intensity:2.2}),i+o*3,i+s+o*3,(r,l)=>{r.node.position.copy(t).lerp(e,Math.min(1,l*1.05)),r.node.position.y+=.12*Math.sin(l*9+o),this.S(r,.6+.5*Math.sin(l*Math.PI)),this.P(r,"alpha",.9*(1-l))});this.pop(a,e,.7,10);for(let o=0;o<3;o++)this.at(this.shape(0,1,e.clone(),!1,{thick:.012,glow_w:.08,intensity:2.2,glow:o===1?this.main:this.glow,noDepth:!0}),a+o*4,a+24+o*4,(r,l)=>{this.S(r,.2+1.3*N(l)),this.P(r,"alpha",Math.pow(1-l,1.5))});this.sparksAt(a,e,14,1.1,{v0:.5,v1:1.6,gravity:g(0,.4,0),damp:1,tex:"star",size:.08,palette:[this.main,this.glow]}),n==="image"&&[0,2,4].forEach((o,r)=>this.imgFx("note_"+o,e.clone().add(g(-.3+r*.3,.2,0)),a+r*3,50,{size:.7,s0:.6,s1:1,intensity:1.8,color:r===1?this.core:this.main,vel:g(.002*(r-1),.014,0),spin0:.3*(r-1),fin:.15,fout:.5,erode:.7,erodeAt:.5})),this.shakeAt(a,.5),this.dark=[[0,1],[90,1]]},buildChordRing(){this.pal(D0),this.total=110,this.at(this.sigil(1,3.2,g(0,.04,0),{intensity:1.8}),0,80,(n,t,e)=>{this.P(n,"reveal",N(t/.15)),this.P(n,"spin",e*.015),this.P(n,"alpha",vt(t,.05,.3)*(1+.8*(xe(e,8,4)+xe(e,22,4)+xe(e,36,4))))}),[8,22,36].forEach((n,t)=>{this.groundRing(n,g(0,0,0),2.2+t*.5,30,{thick:.012,glow:t===2?this.glow:this.main}),this.sparksAt(n,g(0,.3,0),14,1.2,{shape:"ring",emit_r:.6,radial:2,spread:20,v0:.5,v1:1.2,gravity:g(0,.6,0),damp:.6,tex:"star",size:.07}),this.shakeAt(n,.4)}),this.dark=[[0,1],[110,1]]},buildStaticChain(n="code"){this.pal(Nh),this.total=90;const t=[g(.6,1.1,0),g(2.6,1,-.8),g(3.8,1,.9),g(5.2,1,-.3),g(6.2,1,1.1)];for(let e=0;e<t.length-1;e++){const i=4+e*4;n==="image"?(this.boltTex(t[e],t[e+1],i,14,{w:.8,intensity:4}),this.boltTex(t[e],t[e+1],i+1,10,{w:.5,intensity:2.2,color:this.glow}),this.imgFx("lightning_small",t[e+1].clone(),i+2,16,{size:1.1,s0:.5,s1:1,intensity:2.2,flicker:!0,spin0:e,erodeAt:.3})):(this.zap(t[e],t[e+1],i,12,77+e*13,.045),this.zap(t[e],t[e+1],i+1,9,191+e*7,.02,.5)),this.pop(i+2,t[e+1],.6,10),this.sparksAt(i+2,t[e+1],14,.4,{v0:2,v1:5,gravity:g(0,-4,0),damp:2,tex:"dot",size:.05})}this.shakeAt(6,.6),this.dark=[[0,1],[8,1.08],[30,1]]},buildParryFlash(n="code"){this.core=T(1,.98,.9),this.main=T(1,.86,.5),this.glow=T(.95,.65,.2),this.total=80;const t=g(.7,1.2,0);this.pop(2,t,1.3,14,4),n==="image"?(this.imgFx("light_star",t.clone(),2,22,{size:2.6,s0:.3,s1:1,grow:.25,intensity:3.2,color:this.core,spin0:.12,spinV:.004,noDepth:!0,erode:.5,erodeAt:.5}),this.imgFx("impact_burst",t.clone(),2,14,{size:1.6,s0:.3,s1:1.2,grow:.3,intensity:2.2,color:this.main,noDepth:!0,erodeAt:.2}),this.imgFx("shock_ring",t.clone(),3,22,{size:3.6,s0:.2,s1:1.4,intensity:1.8,color:this.glow,noDepth:!0})):(this.at(this.shape(0,1,t.clone(),!1,{thick:.016,glow_w:.1,intensity:3,noDepth:!0}),2,24,(e,i)=>{this.S(e,.2+1.6*N(i)),this.P(e,"alpha",Math.pow(1-i,1.5))}),this.cutLine(t.clone().add(g(0,.9,-.3)),t.clone().add(g(0,-.9,.3)),2,14,.04)),this.sprayAt(2,t,30,{spread:90,dir:g(1,.3,0),v0:5,v1:12,life:.4}),this.hold(3,7),this.shakeAt(3,2.2),this.distortRing(3,g(.7,0,0),2.4,20,.015),this.dark=[[0,1],[2,1.15],[20,1]]},buildPerfectDodge(n="code"){this.core=T(.88,1,1),this.main=T(.45,.9,1),this.glow=T(.2,.55,1),this.total=80;for(let t=0;t<6;t++)this.at(this.shape(2,.65,g(-t*.35,1,t*.12),!1,{intensity:1.3,glow:this.main}),t*1.5,26+t,(e,i)=>{this.S(e,.55,1.75,1),this.P(e,"alpha",Math.pow(1-i,1.6)*(.75-t*.08))});n==="image"?[[g(.2,1.25,.1),0,1],[g(-.4,.8,-.1),2,.6],[g(-.9,1.5,.2),4,.45]].forEach(([t,e,i])=>this.imgFx("wind_gust",t,e,24,{size:2.6,s0:.7,s1:1.1,intensity:1.6,alpha:i,vel:g(-.05,0,0),spin0:3.1416,fin:.1,fout:.6,erodeAt:.25})):this.at(this.shape(6,3,g(0,1,0),!1,{radius:.85,count:60,thick:.0016,glow_w:.012,intensity:1.4}),0,18,(t,e)=>{this.P(t,"radius",.45+.35*N(e)),this.P(t,"alpha",Math.pow(1-e,1.3)*.8)}),this.groundRing(2,g(0,0,0),1.6,22,{thick:.01}),this.sparksAt(2,g(0,1,0),20,.7,{emit_r:.5,v0:.3,v1:1.2,gravity:g(0,.3,0),damp:1,tex:"star",size:.06}),this.dark=[[0,1],[80,1]]}});const Wo={};function Yo(n){if(Wo[n])return Wo[n];const t=128,e=document.createElement("canvas");e.width=e.height=t;const i=e.getContext("2d"),s=i.createImageData(t,t),a={steel:{dark:[18,20,26],mid:[112,118,130],hi:[235,240,248],rim:[150,170,205],warm:[255,190,110]},gold:{dark:[40,22,6],mid:[170,110,35],hi:[255,236,170],rim:[255,170,70],warm:[255,210,120]},leather:{dark:[14,8,6],mid:[60,36,26],hi:[130,90,70],rim:[90,50,40],warm:[150,90,60]}}[n],o=(l,c,h)=>l.map((d,f)=>d+(c[f]-d)*h);for(let l=0;l<t;l++)for(let c=0;c<t;c++){const h=(c+.5)/t*2-1,d=1-(l+.5)/t*2,f=h*h+d*d,u=(l*t+c)*4;if(f>1){s.data[u+3]=255;continue}const _=Math.sqrt(1-f),v=Math.max(0,d*.8+_*.25);let m=o(a.dark,a.mid,Math.min(1,v*1.1));const p=Math.exp(-Math.pow((d+.05)/.06,2))*.5;m=o(m,a.hi,p);const b=Math.pow(Math.max(0,-h*.45+d*.55+_*.7),40);m=o(m,a.hi,Math.min(1,b*1.4));const w=Math.pow(Math.max(0,h*.7-d*.5+_*.5),18);m=o(m,a.warm,Math.min(1,w*.8));const x=Math.pow(1-_,3);m=o(m,a.rim,x*.7),s.data[u]=m[0],s.data[u+1]=m[1],s.data[u+2]=m[2],s.data[u+3]=255}i.putImageData(s,0,0);const r=new Li(e);return r.colorSpace=ui,Wo[n]=r,r}let ga=null;function Gv(){return ga||(ga=new ls(1,1,5,1),ga.translate(0,.5,0),ga.userData.shared=!0),ga}Object.assign(Ri.prototype,{vignette(n,t,e,i=null){this.vig={kind:n,col:t.clone(),keys:e,tex:i}},sigil(n,t,e,i={}){const s=zi(Ev,{core_col:k((i.core||this.core).clone()),glow_col:k((i.glow||this.main).clone()),intensity:k((i.intensity??2)*qt),alpha:k(1),reveal:k(1),spin:k(0),t:k(0),kind:k(n),hand:k(i.hand??.6)},"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }");s.extensions={derivatives:!0};const a=new J(new Xt(t,t),s);return a.rotation.x=-Math.PI/2,a.position.copy(e),a.frustumCulled=!1,(i.parent||this.root).add(a),{node:a,mat:s}},groundTex(n,t,e,i={}){const s=new Qt({uniforms:{map:k(Ze(n)),noise_tex:k(Ws()),col:k((i.color||this.main).clone()),intensity:k((i.intensity??1.5)*qt),alpha:k(1),reveal:k(1.2),tile:k(i.tile??1),spin:k(i.spin??0),erode:k(0)},vertexShader:ic,fragmentShader:Mv,transparent:!0,depthWrite:!1,blending:pe,toneMapped:!1}),a=new J(new Xt(t,t),s);return a.rotation.x=-Math.PI/2,a.position.copy(e),a.frustumCulled=!1,this.root.add(a),{node:a,mat:s}},imgFx(n,t,e,i,s={}){const a=this.layer(n,s.size??1,t,{color:s.color,intensity:s.intensity??2,flat:s.flat,noDepth:s.noDepth,gamma:s.gamma,distort:s.distort??.02,spin:s.spin0??0,parent:s.parent}),o=s.s0??.3,r=s.s1??1,l=s.fin??.08,c=s.fout??.45,h=t.clone();return this.at(a,e,e+i,(d,f,u)=>{const _=Math.min(1,f/(s.grow??1));if(this.S(a,o+(r-o)*N(_)),s.spinV&&this.P(a,"spin",(s.spin0??0)+s.spinV*(u-e)),s.vel){const m=u-e;a.node.position.copy(h).addScaledVector(s.vel,m),s.grav&&(a.node.position.y-=.5*s.grav*m*m)}const v=s.flicker?.65+.35*Math.sin(u*2.9+h.x*7):1;this.P(a,"alpha",$(0,l,f)*(1-$(1-c,1,f))*(s.alpha??1)*v),this.P(a,"erode",(s.erode??.9)*$(s.erodeAt??.45,1,f))}),a},boltTex(n,t,e,i,s={}){const a=n.clone().lerp(t,.5),o=this.layer(s.key||"lightning_branch",1,a,{flat:!0,color:s.color,intensity:s.intensity??3,distort:.01,spin:Math.PI/2,noDepth:!0}),r=t.clone().sub(n),l=r.length();r.normalize();const c=this.camera?this.camera.position.clone().sub(a).normalize():g(.5,.8,1).normalize(),h=new U().crossVectors(c,r).normalize(),d=new U().crossVectors(r,h);o.node.quaternion.setFromRotationMatrix(new Ce().makeBasis(r,h,d));const f=s.w??.5;return this.at(o,e,e+i,(u,_,v)=>{const m=Math.floor(v/3)%2?-1:1;o.node.scale.set(l*1.05,l*f*m,1);const p=.7+.3*Math.sin(v*4.1+l);this.P(o,"alpha",$(0,.06,_)*(1-$(.4,1,_))*p),this.P(o,"erode",.8*$(.5,1,_))}),o},layer(n,t,e,i={}){const s=new Qt({uniforms:{map:k(Ze(n)),noise:k(Ze("energy_noise")),color:k((i.color||this.main).clone()),intensity:k((i.intensity??2)*qt),alpha:k(1),spin:k(i.spin??0),gamma:k(i.gamma??1),erode:k(0),distort:k(i.distort??.04),pan:k(new at),nscale:k(i.nscale??1.2),wipe:k(1),stretch:k(i.stretch??1),arcA:k(new Zt((Xi[n]||Xi.slash_crescent).cx,(Xi[n]||Xi.slash_crescent).cy,(Xi[n]||Xi.slash_crescent).am,(Xi[n]||Xi.slash_crescent).lo)),arcHi:k((Xi[n]||Xi.slash_crescent).hi)},vertexShader:i.flat?"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }":rn.replace("uniform bool billboard;","const bool billboard = true;"),fragmentShader:Av,transparent:!0,depthWrite:!1,depthTest:!i.noDepth,blending:pe,side:Me,toneMapped:!1}),a=new J(new Xt(t*(i.stretch??1),t),s);return i.flat&&(a.rotation.x=-Math.PI/2),a.position.copy(e),a.frustumCulled=!1,(i.parent||this.root).add(a),{node:a,mat:s}},slashFX(n,t,e,i,s={}){if(s.arc)return this.slashFXArc(s.arc,i,s);const a=s.len??18,o=s.color||this.main,r=s.core||this.core,l=s.glow||this.glow;this.at(this.layer("slash_crescent",t*1.35,n,{spin:e,gamma:.55,color:l,intensity:1.1,distort:.06,noDepth:!0}),i,i+a*.7,(c,h)=>{this.S(c,.85+.25*N(h)),this.P(c,"alpha",Math.pow(1-h,1.3))}),this.at(this.layer("slash_crescent",t,n,{spin:e,gamma:1,color:o,intensity:2.6,distort:.07,nscale:1.6,noDepth:!0}),i,i+a*1.4,(c,h,d)=>{this.S(c,.9+.2*N(h)),this.P(c,"wipe",Math.min(1,N(h/.18))),this.P(c,"erode",$(.25,1,h)*.95),c.mat.uniforms.pan.value.set(d*.02,d*-.013),this.P(c,"alpha",1)}),this.at(this.layer("slash_crescent",t*.96,n,{spin:e,gamma:3.2,color:r,intensity:4,distort:.015,noDepth:!0}),i,i+a*.55,(c,h)=>{this.S(c,.92+.15*N(h)),this.P(c,"wipe",Math.min(1,N(h/.3))),this.P(c,"alpha",Math.pow(1-h,1.8))}),s.streak!==!1&&this.at(this.layer("slash_streaks",t*.55,n,{spin:e+(s.streakAng??.35),stretch:2.2,gamma:1.2,color:r,intensity:2,distort:.03,noDepth:!0}),i+1,i+a*.5,(c,h,d)=>{this.S(c,.7+.6*N(h),1-.5*h,1),c.mat.uniforms.pan.value.set(d*.05,0),this.P(c,"erode",h*.8),this.P(c,"alpha",Math.pow(1-h,1.4))}),this.at(this.layer("ember_sparks",t*.9,n,{spin:e*.5,gamma:.8,color:o,intensity:2.2,distort:.02,noDepth:!0}),i+2,i+a*1.8,(c,h)=>{this.S(c,.7+.5*N(h)),this.P(c,"erode",h*.9),this.P(c,"alpha",vt(h,.1,.6))})},slashFXArc(n,t,e={}){const i=e.len??18,s=new Bt;s.position.y=n.y,s.rotation.set(n.tilt,n.yaw0,0,"YXZ"),this.root.add(s);const a=n.arcDeg*Math.PI/180,o=n.r-n.w*.5,r=e.color||this.main,l=e.core||this.core,c=e.glow||this.glow,h=(f,u,_)=>{const v=Xi[f],m=u/v.r,p=new Bt;p.rotation.y=-(a*.5-(v.am+(v.lo+v.hi)*.5)),s.add(p);const b=new Bt;b.scale.z=-1,p.add(b);const w=this.layer(f,m,g(-v.cx*m,0,-v.cy*m),{..._,flat:!0,parent:b,noDepth:!0});return w.turn=p,w.baseTurn=p.rotation.y,w};this.at(h("slash_wisp_trail",o*1.06,{gamma:.9,color:c,intensity:1.2,distort:.06,nscale:1.3}),t,t+i*1.7,(f,u,_)=>{this.P(f,"wipe",Math.min(1,N(u/.3))),this.P(f,"erode",$(.2,1,u)*.9),f.mat.uniforms.pan.value.set(_*.012,_*.008),this.P(f,"alpha",.9)}),this.at(h("slash_crescent",o*1.04,{gamma:.55,color:c,intensity:1,distort:.05}),t,t+i*.7,(f,u)=>{this.P(f,"wipe",Math.min(1,N(u/.25)*1.05)),this.P(f,"alpha",Math.pow(1-u,1.3))}),this.at(h("slash_crescent",o,{gamma:1,color:r,intensity:2.4,distort:.06,nscale:1.6}),t,t+i*1.4,(f,u,_)=>{this.P(f,"wipe",Math.min(1,N(u/.18))),this.P(f,"erode",$(.25,1,u)*.95),f.mat.uniforms.pan.value.set(_*.02,_*-.013)}),this.at(h("slash_spark_arc",o*1.02,{gamma:.8,color:l,intensity:2.6,distort:.03,nscale:2}),t+2,t+i*1.3,(f,u,_)=>{this.P(f,"wipe",Math.min(1,N(u/.22))),this.P(f,"erode",$(.3,1,u)*.95),f.mat.uniforms.pan.value.set(_*.03,0),f.node.scale.setScalar(1+.12*N(u))}),this.at(h("slash_thin_arc",n.r*.98,{gamma:1.4,color:l,intensity:4.5,distort:.004}),t,t+i*.6,(f,u)=>{const _=N(Math.min(1,u/.55));f.turn.rotation.y=f.baseTurn-(_-.5)*a*.85,this.P(f,"alpha",(1-$(.55,1,u))*Math.min(1,u*6))}),this.at(h("slash_crescent",o*.99,{gamma:3.2,color:l,intensity:3.2,distort:.012}),t,t+i*.5,(f,u)=>{this.P(f,"wipe",Math.min(1,N(u/.3))),this.P(f,"alpha",Math.pow(1-u,1.8))});const d=this.layer("ember_sparks",o*1.4,g(o*Math.cos(a*.5),0,o*Math.sin(a*.5)),{flat:!0,parent:s,gamma:.8,color:r,intensity:2,distort:.02,noDepth:!0});this.at(d,t+2,t+i*1.8,(f,u)=>{this.S(f,.8+.4*N(u)),this.P(f,"erode",u*.9),this.P(f,"alpha",vt(u,.1,.6))})},frostScreen(n,t,e={}){const i=this.camera;if(!i)return;const s=ve(e.seed??4321),a=e.color||T(.62,.82,1),o=1,r=new Bt;this.root.add(r);const l=Ze("energy_noise"),c=(x,P,A,y)=>new Qt({uniforms:{map:k(Ze(x)),noise:k(l),color:k(a.clone()),intensity:k(y*qt),alpha:k(1),root:k(new at(P[0],P[1])),span:k(A),grow:k(0),erode:k(0),twinkle:k(0),time:k(0),phase:k(s.f()*6.283),wind:k(e.wind??1),bendDir:k(P[1]<.1&&P[0]<.1?new at(.707,-.707):new at(1,0))},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:L0,transparent:!0,depthWrite:!1,depthTest:!1,blending:li,side:Me,toneMapped:!1}),h=new Qt({uniforms:{alpha:k(0),color:k(T(.01,.025,.05))},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Sv,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1}),d=new J(new Xt(1,1),h);d.renderOrder=9990,d.frustumCulled=!1,r.add(d);const f=[],u=(x,P,A,y,E)=>{const M=E==="frost_corner",I=c(E,M?[.02,.02]:[.5,0],M?1.25:.98,y===0?1.1:.75);I.uniforms.alpha.value=y===0?.92:.6;const D=new J(new Xt(1,1),I);D.renderOrder=9992+(y===0?2:0),D.frustumCulled=!1,r.add(D);const z=[0,Math.PI,-Math.PI/2,Math.PI/2][x],O=M?0:s.range(-.45,.45),B=s.f()<.5?-1:1,Z=1-Math.abs(P),Y=n+(y===0?0:16)+Z*30+s.range(0,6),nt=s.range(26,44)*(y===0?.85:1.15);f.push({mesh:D,m:I,edge:x,s:P,size:A,rot:z+O,mirror:B,corner:M,start:Y,dur:nt,ring:y})};[[0,-1],[0,1],[1,-1],[1,1]].forEach(([x,P],A)=>{u(x,P,s.range(.32,.38),0,"frost_corner");const y=f[f.length-1];y.cornerFlip=[P>0?-1:1,x===1?-1:1],y.rot=0,y.mirror=1});const _=["frost_sprig_a","frost_sprig_b","frost_sprig_c"];for(const[x,P,A,y]of[[0,.17,.08,.14],[1,.34,.13,.22]])for(let E=0;E<4;E++){const M=Math.round(2/P);for(let S=0;S<=M;S++){const R=-1+(S+(x?.5:0))/M*2+s.range(-P*.15,P*.15);if(Math.abs(R)>(E>=2?.62:.72))continue;const I=x===0&&s.f()<.35?"frost_sprig_c":_[Math.floor(s.f()*2.999)];u(E,R,s.range(A,y)*(E>=2?.9:1),x,I)}}const v=[];for(let x=0;x<9;x++){const P=new Qt({uniforms:{map:k(Ze("ice_crystal_star")),noise:k(l),color:k(T(.85,.95,1)),intensity:k(1.8*qt),alpha:k(1),root:k(new at(.5,.5)),span:k(.75),grow:k(0),erode:k(0),twinkle:k(0),time:k(0),phase:k(0),wind:k(0),bendDir:k(new at(1,0))},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:L0,transparent:!0,depthWrite:!1,depthTest:!1,blending:li,side:Me,toneMapped:!1}),A=new J(new Xt(1,1),P);A.renderOrder=9998,A.frustumCulled=!1,r.add(A);const y=Math.floor(s.f()*3.999);v.push({mesh:A,m:P,e:y,s:s.range(-.9,.9),depth:s.range(.04,.16),size:s.range(.025,.05),start:n+s.range(24,60),spin:s.range(-.02,.02)})}const m=new U,p=new U,b=t+f.length*.6+34,w=(x,P,A,y)=>[[P*A,-y],[P*A,y],[-A,P*y],[A,P*y]][x];this.at({node:r},n,b,(x,P,A)=>{i.getWorldDirection(m),r.position.copy(i.position).addScaledVector(m,o),r.quaternion.copy(i.quaternion);const y=o*Math.tan((i.fov||50)*Math.PI/360),E=y*(i.aspect||1.6);d.scale.set(E*2,y*2,1),h.uniforms.alpha.value=.45*$(n,n+30,A)*(1-$(t,t+f.length*.6+30,A));const M=[...f].sort((S,R)=>R.start-S.start);for(const S of f){const R=S.size*y*2,I=A-S.start,D=pt(I/S.dur,0,1),z=t+M.indexOf(S)*.6,O=pt((A-z)/26,0,1);S.m.uniforms.grow.value=D*D*(3-2*D)*1.05,S.m.uniforms.erode.value=O,S.m.uniforms.time.value=A/$t,S.m.uniforms.twinkle.value=D>=1?.6:0,S.mesh.visible=I>0&&O<1;const B=R*(.55+.45*N(D))*(1+.04*Math.sin(Math.min(1,D*1.2)*Math.PI)),[Z,Y]=w(S.edge,S.s,E,y);if(S.corner){const[nt,ct]=S.cornerFlip;S.mesh.scale.set(B*nt,B*ct,1),S.mesh.rotation.z=0;const Ct=(nt>0?-E:E)+nt*B*.48,Wt=(ct>0?-y:y)+ct*B*.48;S.mesh.position.set(Ct,Wt,0)}else S.mesh.scale.set(B*S.mirror,B,1),S.mesh.rotation.z=S.rot,p.set(0,B*.5-B*.04,0).applyAxisAngle(g(0,0,1),S.rot),S.mesh.position.set(Z+p.x,Y+p.y,0)}for(const S of v){const R=A-S.start,I=pt(R/14,0,1),D=$(t,t+28,A);S.mesh.visible=R>0&&D<1;const[z,O]=w(S.e,S.s,E,y),B=[[0,1],[0,-1],[1,0],[-1,0]][S.e];S.mesh.position.set(z+B[0]*S.depth*y,O+B[1]*S.depth*y,.001);const Z=S.size*y*2*(.2+.8*N(I))*(1+.15*Math.sin(A*.3+S.s*9));S.mesh.scale.set(Z,Z,1),S.mesh.rotation.z=A*S.spin,S.m.uniforms.grow.value=1.2,S.m.uniforms.erode.value=D,S.m.uniforms.alpha.value=N(I)*(1-D),S.m.uniforms.intensity.value=(1.4+1.2*Math.max(0,Math.sin(A*.25+S.s*13)))*qt}})},cut(n,t,e,i,s,a,o,r,l,c,h,d){n==="code"?this.slashArc(t,e,i,s,a,o,r,l,c,h,d):this.slashFX(null,0,0,r,{arc:{r:t,w:e,arcDeg:i,y:s,yaw0:a,tilt:o},len:(l-r)*1.1,core:c,glow:this.glow,color:h})},decal(n,t,e,i={}){const s=new Qt({uniforms:{map:k(Ze(n)),color:k((i.color||this.main).clone()),intensity:k((i.intensity??2)*qt),alpha:k(1),spin:k(i.spin??0),reveal:k(1),dark:k(i.dark?1:0),gamma:k(i.gamma??1)},vertexShader:i.flat===!1?rn.replace("uniform bool billboard;","const bool billboard = true;"):"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:mv,transparent:!0,depthWrite:!1,depthTest:!i.noDepth,blending:i.dark?li:pe,side:Me,toneMapped:!1}),a=new J(new Xt(t,t),s);return i.flat!==!1&&(a.rotation.x=-Math.PI/2),a.position.copy(e),a.frustumCulled=!1,i.dark&&(a.renderOrder=-2),(i.parent||this.root).add(a),{node:a,mat:s}},spikes(n,t,e={}){const i=this.beamMat(!0);i.uniforms.core_col.value.copy(e.core||this.core),i.uniforms.glow_col.value.copy(e.glow||this.main),i.uniforms.intensity.value=(e.intensity??1.8)*.7*qt;const s=new an({color:e.solid||"#9fc4dd",metalness:.1,roughness:.15,emissive:(e.glow||this.main).clone(),emissiveIntensity:.25,flatShading:!0,transparent:!0,opacity:.88}),a=new Bt;this.root.add(a);const o=Gv();for(const h of n){const d=new J(o,s);d.frustumCulled=!1,d.position.copy(h.p),d.rotation.copy(h.tilt),d.scale.set(.001,.001,.001);const f=new J(o,i);f.frustumCulled=!1,f.scale.set(1.12,1.03,1.12),d.add(f),a.add(d),h.mesh=d}const r=Math.min(...n.map(h=>h.t)),l=t+24;this.at({node:a,mat:i},r,l,(h,d,f)=>{const u=1-$(t+2,t+22,f);s.opacity=.88*u,i.uniforms.alpha.value=u;for(const _ of n){const v=f-_.t;if(v<0){_.mesh.visible=!1;continue}_.mesh.visible=!0;const m=v<5?N(v/5)*1.18:1.18-.18*$(5,11,v),p=1-$(t-1,t+18,f+_.h*1.5);_.mesh.scale.set(_.r*(.6+.4*m)*p,_.h*m*p,_.r*(.6+.4*m)*p)}});const c=[...n].sort((h,d)=>d.h-h.h).slice(0,e.breakN??6);for(const h of c){const d=h.p.clone().add(g(0,h.h*.6,0));this.shards(d,5,1.5,3.5,.1+h.h*.04,t+2,34,this.core,this.main,2.5)}},blade(n=1.5,t={}){const e=new Bt,i=new Fo({matcap:Yo("steel"),transparent:!0,flatShading:!0}),s=new Fo({matcap:Yo("gold"),transparent:!0,flatShading:!0}),a=new Fo({matcap:Yo("leather"),transparent:!0}),o=(t.glow||this.main).clone(),r=new Ei({color:o.clone(),transparent:!0,blending:pe,depthWrite:!1,toneMapped:!1,side:Me}),l=.085*Math.sqrt(n/1.4),c=l*.24,h=16,d=[],f=[],u=D=>{const z=D/n,O=l*(1-.22*z);return z<.8?O:O*Math.pow(1-(z-.8)/.2,.75)};for(let D=0;D<=h;D++){const z=D/h*n,O=Math.max(5e-4,u(z)),B=c*(O/l),Z=[[O,0],[O*.42,B],[-O*.42,B],[-O,0],[-O*.42,-B],[O*.42,-B]];for(const[Y,nt]of Z)d.push(Y,-z,nt)}for(let D=0;D<h;D++)for(let z=0;z<6;z++){const O=(z+1)%6,B=D*6+z,Z=D*6+O,Y=(D+1)*6+z,nt=(D+1)*6+O;f.push(B,Y,Z,Z,Y,nt)}for(let D=1;D<5;D++)f.push(0,D+1,D);const _=new we;_.setAttribute("position",new ie(d,3)),_.setIndex(f),_.computeVertexNormals();const v=new J(_,i),m=n*.62,p=new Xt(l*.16,m);p.translate(0,-.12-m/2,0);const b=new J(p,r);b.position.z=c*1.02;const w=new J(p,r);w.position.z=-c*1.02;const x=new Or([g(-l*4.2,-.09,0),g(-l*2.6,0,0),g(-l*.8,.02,0),g(l*.8,.02,0),g(l*2.6,0,0),g(l*4.2,-.09,0)]),P=new J(new Pa(x,24,l*.3,6,!1),s),A=new J(new Xn(l*1.9,l*1.1,c*3.2),s);A.position.y=0;const y=new J(Ca(),r);y.scale.set(l*.45,l*.55,c*2.2),y.position.y=0;for(const D of[-1,1]){const z=new J(Ca(),s);z.scale.setScalar(l*.42),z.position.set(D*l*4.25,-.1,0),e.add(z)}const E=n*.2,M=[];for(let D=0;D<=12;D++)M.push(new at(l*(.34+.06*(D%2)),D/12*E));const S=new J(new $r(M,8),a);S.position.y=l*.5;const R=new J(new Be(l*.62,6,4),s);R.scale.set(1,1.25,.8),R.position.y=l*.5+E+l*.55;for(const D of[v,b,w,P,A,y,S,R])e.add(D);e.traverse(D=>D.frustumCulled=!1),this.root.add(e);const I=[i,s,a];return{node:e,setFade:D=>{for(const z of I)z.opacity=D;r.opacity=D,e.visible=D>.01},setGlow:D=>r.color.copy(o).multiplyScalar(.5+D)}},crawlZap(n,t,e,i,s,a=.04,o=.35,r=2){const l=this.addPath([],e,e+1,i-4,i,a);l.instant=!0,l.noHead=!0,l.taper=!1;const c=new Bt;return this.root.add(c),this.at({node:c},e,i,(h,d,f)=>{const u=n(f),_=t(f),v=ve(s+Math.floor(f/r)*7919),m=[],p=10,b=u.distanceTo(_);for(let w=0;w<=p;w++){const x=u.clone().lerp(_,w/p);if(w>0&&w<p){const P=Math.sin(w/p*Math.PI)*o*Math.min(1,b/3);x.add(g(v.range(-P,P),v.range(-P,P)*.6,v.range(-P,P)))}m.push(x)}l.pts=m}),l},buildRimeTrail(){this.pal(Sa),this.total=170;const n=new Or([g(-3.5,0,2.2),g(-1.2,0,1.6),g(.8,0,-.4),g(2.2,0,-1.6),g(4.2,0,-.6)]),t=4,e=34,i=46,s=ve(2468);for(let c=0;c<i;c++){const h=c/(i-1),d=n.getPoint(h),f=Qe(t,e,h);this.at(this.shape(2,s.range(.55,.9),g(d.x+s.range(-.15,.15),.02,d.z+s.range(-.15,.15)),!0,{intensity:.9,glow:this.main,core:T(.7,.85,1)}),f,150,(u,_)=>{this.S(u,.6+.4*N(_/.06)),this.P(u,"alpha",vt(_,.04,.35)*.8)})}const a=[];for(let c=0;c<26;c++){const h=s.range(.05,1),d=n.getPoint(h),f=n.getTangent(h),u=s.range(-.5,.5);a.push({p:g(d.x-f.z*u,0,d.z+f.x*u),h:s.range(.25,.7),r:s.range(.06,.13),tilt:new fi(s.range(-.5,.5),0,s.range(-.5,.5)),t:Qe(t,e,h)+2})}this.spikes(a,128,{intensity:1.4,breakN:4});const o=this.shape(3,.8,n.getPoint(0).add(g(0,.5,0)),!1,{intensity:3});this.at(o,t,e,(c,h)=>{c.node.position.copy(n.getPoint(h)).add(g(0,.5,0)),this.P(c,"alpha",1-$(.85,1,h)),this.P(c,"spin",h*3)});for(let c=0;c<8;c++){const h=c/7,d=n.getPoint(h);this.mistAt(Qe(t,e,h),g(d.x,.15,d.z),6,1.8,{dense:!0,emit_r:.4,v0:.05,v1:.3,gravity:g(0,.05,0),damp:.8,size:.7,alpha:.2,c:T(.5,.62,.76),burst:.6}),this.sparksAt(Qe(t,e,h),g(d.x,.4,d.z),14,1.4,{emit_r:.4,v0:.2,v1:1,gravity:g(0,-.4,0),damp:1,tex:"star",size:.06,burst:.4})}const r=n.getPoint(1);this.pop(e,r.clone().add(g(0,.8,0)),1.3,18),this.groundRing(e,r,2.6,30,{thick:.014});const l=[];for(let c=0;c<9;c++){const h=c/9*Ut;l.push({p:g(r.x+Math.cos(h)*.25,0,r.z+Math.sin(h)*.25),h:s.range(.9,1.6),r:s.range(.12,.2),tilt:new fi(Math.sin(h)*.55,0,-Math.cos(h)*.55),t:e+1+c*.4})}l.push({p:r.clone(),h:2,r:.22,tilt:new fi(0,0,0),t:e}),this.spikes(l,128,{intensity:2,breakN:6}),this.shakeAt(e,2.2),this.sparksAt(e,r.clone().add(g(0,.6,0)),60,1.3,{v0:1,v1:4,gravity:g(0,-1.5,0),damp:1.4,tex:"star",size:.07}),this.shakeAt(130,1.2),this.lightPos=r.clone().add(g(0,1.4,0)),this.dark=[[0,1],[6,.8],[e,1.25],[e+20,.9],[160,1]]},buildHoarfrostField(){this.pal(Sa),this.total=245;const n=g(.8,0,0),t=30,e=ve(1357),i=this.addPath([n.clone().add(g(.3,7,0)),n.clone().add(g(0,.3,0))],16,t,t+1,t+12,.12);i.taper=!1,this.at(this.shape(1,1.8,g(n.x,.04,n.z),!0,{count:24,skip:5,thick:.005,intensity:1.6}),0,t+8,(r,l,c)=>{this.P(r,"reveal",N(l/.3)),this.P(r,"spin",c*.01),this.P(r,"alpha",vt(l,.1,.05))}),this.hold(t+1,6),this.pop(t,n.clone().add(g(0,.7,0)),2.4,20,4),this.at(this.shape(2,5,g(n.x,.02,n.z),!0,{intensity:.7,glow:this.main,core:T(.75,.88,1)}),t,200,(r,l)=>{this.S(r,.15+.85*N(l/.2)),this.P(r,"alpha",vt(l,.02,.3))});for(let r=0;r<3;r++)this.groundRing(t+r*6,n,5.6-r,40,{thick:.014-r*.004});const s=[];[[.6,7,2.2],[1.3,12,1.7],[2.1,17,1.25],[2.9,22,.9],[3.7,26,.6]].forEach(([r,l,c],h)=>{for(let d=0;d<l;d++){const f=d/l*Ut+e.range(-.15,.15)+h*.4,u=r+e.range(-.25,.25),_=.25+h*.12;s.push({p:g(n.x+Math.cos(f)*u,0,n.z+Math.sin(f)*u),h:c*e.range(.7,1.2),r:.1+c*.06,tilt:new fi(Math.sin(f)*_,0,-Math.cos(f)*_),t:t+2+h*4+e.range(0,2)})}}),s.push({p:n.clone(),h:3,r:.3,tilt:new fi(0,0,0),t:t+1});const o=178;this.spikes(s,o,{intensity:1.7,breakN:10}),this.mistAt(t+2,g(n.x,.3,n.z),34,2.6,{dense:!0,shape:"ring",emit_r:.8,radial:4.5,spread:15,v0:0,v1:.2,damp:1.3,size:1.3,alpha:.35,c:T(.6,.72,.86),burst:.9}),this.sparksAt(t,n.clone().add(g(0,.6,0)),160,1.6,{v0:2,v1:8,gravity:g(0,-3,0),damp:1.6,tex:"star",size:.07}),this.sparksAt(t+10,n.clone().add(g(0,1.4,0)),90,3,{emit_r:3.5,v0:0,v1:.3,gravity:g(0,-.15,0),damp:.3,burst:.3,tex:"star",size:.05}),this.shakeAt(t,7),this.shakeAt(t+6,2,20),this.distortRing(t,n,6,34,.03),this.pop(o+2,n.clone().add(g(0,1.2,0)),3,18,3),this.sparksAt(o+2,n.clone().add(g(0,.8,0)),200,1.4,{emit_r:2.5,v0:1,v1:5,gravity:g(0,-4,0),damp:1.2,tex:"star",size:.07}),this.shakeAt(o+2,4),this.desatTint=T(.8,.92,1.12),this.desat=[[0,0],[t,0],[t+50,.42],[o,.5],[o+55,0]],this.vignette(1,T(.72,.9,1),[[0,0],[t,0],[t+20,.35],[t+90,1],[o,1.1],[o+50,0]]),this.at(this.decal("ground_cracks",10,g(n.x,.025,n.z),{intensity:2,color:T(.6,.85,1)}),t,o+30,(r,l,c)=>{this.S(r,.3+.7*N((c-t)/14)),this.P(r,"alpha",1-$(o,o+30,c))}),this.lightPos=n.clone().add(g(0,2,0)),this.dark=[[0,1],[10,.6],[t-1,.5],[t+1,1.45],[t+30,.9],[o+2,1.3],[o+30,1]]},buildSnowbloomField(){this.pal(Sa),this.total=340;const n=16,t=3.7,e=ve(2468),i=228;this.sparksAt(2,g(0,1.3,0),30,.5,{emit_r:.9,v0:0,v1:.1,gravity:g(0,0,0),damp:.5,tex:"star",size:.05,burst:.3}),this.pop(n,g(0,.25,0),1,14,2),this.groundRing(n,g(0,0,0),t+.4,48,{thick:.01}),this.groundRing(n+8,g(0,0,0),t-.6,48,{thick:.006}),this.at(this.shape(2,t*2.2,g(0,.015,0),!0,{intensity:.22,glow:this.main,core:T(.75,.88,1)}),n,300,(_,v,m)=>{this.S(_,.1+.9*N((m-n)/60)),this.P(_,"alpha",(1-$(i,300,m))*$(n,n+10,m))});const s=460,a=new Xt(1,1.6,1,6);a.translate(0,.8,0);const o=new Il;o.index=a.index,o.setAttribute("position",a.getAttribute("position")),o.setAttribute("uv",a.getAttribute("uv"));const r=new Float32Array(s*3),l=new Float32Array(s*4),c=new Float32Array(s),h=[];for(let _=0;_<s;_++){const v=.35+(t-.35)*Math.pow(e.f(),.75),m=e.f()*Ut;h.push({x:Math.cos(m)*v,z:Math.sin(m)*v,r:v})}h.forEach((_,v)=>{const m=_.r/t;r.set([_.x,0,_.z],v*3),l.set([n+4+m*52+e.range(0,10),e.range(.2,.32)*(1.15-.35*m),e.f(),e.f()],v*4),c[v]=i+m*34+e.range(0,12)}),o.setAttribute("iPos",new ss(r,3)),o.setAttribute("iData",new ss(l,4)),o.setAttribute("iEnd",new ss(c,1)),o.instanceCount=s;const d=new Qt({uniforms:{uFrame:k(0),uTime:k(0),uWind:k(1),intensity:k(.8*qt*2)},vertexShader:gv,fragmentShader:vv,side:Me,toneMapped:!1}),f=new J(o,d);f.frustumCulled=!1,this.root.add(f),this.at({node:f,mat:d},n,330,(_,v,m)=>{d.uniforms.uFrame.value=m,d.uniforms.uTime.value=m/$t,d.uniforms.uWind.value=1+.8*$(i-20,i+40,m)});const u=(_,v,m)=>{const p=new Il,b=new Xt(1,1);p.index=b.index,p.setAttribute("position",b.getAttribute("position")),p.setAttribute("uv",b.getAttribute("uv"));const w=new Float32Array(_*3),x=new Float32Array(_*3),P=new Float32Array(_*4);for(let E=0;E<_;E++){const M=m(E);w.set(M.p,E*3),x.set(M.v,E*3),P.set(M.d,E*4)}p.setAttribute("iPos",new ss(w,3)),p.setAttribute("iVel",new ss(x,3)),p.setAttribute("iData",new ss(P,4)),p.instanceCount=_;const A=new Qt({uniforms:{uFrame:k(0),uTime:k(0),uAir:k(v?1:0),intensity:k((v?1.1:.7)*qt*2),alpha:k(v?.9:.7)},vertexShader:_v,fragmentShader:xv,transparent:!0,depthWrite:!1,side:Me,toneMapped:!1}),y=new J(p,A);y.frustumCulled=!1,y.renderOrder=v?30:1,this.root.add(y),this.at({node:y,mat:A},0,this.total,(E,M,S)=>{A.uniforms.uFrame.value=S,A.uniforms.uTime.value=S/$t})};u(520,!1,()=>{const _=t*(.25+.95*Math.sqrt(e.f())),v=e.f()*Ut,m=n+8+_/t*50+e.range(0,10),p=i+40+_/t*30-m+e.range(0,10);return{p:[Math.cos(v)*_,.012+e.f()*.004,Math.sin(v)*_],v:[0,0,0],d:[m,p,e.range(.05,.085),e.f()]}}),u(170,!0,_=>{const v=_>60,m=t*Math.sqrt(e.f()),p=e.f()*Ut,b=v?e.range(i-10,i+50):e.range(n+20,i-20),w=Math.min(v?e.range(50,80):e.range(70,120),328-b),x=v?[e.range(.012,.03),e.range(.012,.026),e.range(-.012,.006)]:[e.range(.002,.01),e.range(.004,.012),e.range(-.006,.006)];return{p:[Math.cos(p)*m,e.range(.15,v?.4:1.2),Math.sin(p)*m],v:x,d:[b,w,e.range(.07,.11),e.f()]}}),this.sparksAt(n+30,g(0,.6,0),80,3.4,{emit_r:t*.9,v0:0,v1:.15,gravity:g(0,.05,0),damp:.3,burst:.25,tex:"star",size:.05}),this.sparksAt(i,g(0,.5,0),70,1.6,{emit_r:t*.9,v0:.1,v1:.6,gravity:g(.2,.25,0),damp:.5,burst:.5,tex:"star",size:.045}),this.mistAt(n+4,g(0,.1,0),26,4,{dense:!0,shape:"ring",emit_r:1.2,radial:2.2,spread:25,v0:0,v1:.1,damp:1.2,size:1.4,alpha:.07,c:T(.6,.72,.88),burst:.8}),this.frostScreen(n+10,i+10),this.lightPos=g(0,1.6,0),this.dark=[[0,1],[10,.8],[n+30,.7],[i+40,.7],[320,1]]},buildVesperClock(){this.pal(Lr),this.total=230;const n=g(2.2,0,0),t=2.5,e=12;this.at(this.sigil(2,6.4,g(n.x,.04,n.z),{intensity:1.7}),0,200,(r,l,c)=>{this.P(r,"reveal",N(l/.12)),this.P(r,"spin",-c*.002),this.P(r,"intensity",1.7+2.5*xe(c,160,10)),this.P(r,"t",c/$t),this.P(r,"hand",-(c<70?0:Math.min(1,(c-70)/84))*(Math.PI*2)/12*11-0),this.P(r,"alpha",vt(l,.03,.15))}),this.at(this.shape(0,3,g(n.x,.045,n.z),!0,{thick:.004,intensity:1.6}),6,200,(r,l)=>this.P(r,"alpha",vt(l,.05,.15)));const i=70,s=7;for(let r=0;r<e;r++){const l=this.blade(1.5),c=-Math.PI/2+r/e*Ut,h=g(n.x+Math.cos(c)*2.2,t,n.z+Math.sin(c)*2.2),d=g(n.x+Math.cos(c)*1.1,0,n.z+Math.sin(c)*1.1),f=14+r*2.5,u=i+r*s;this.at(l,f,u+40,(v,m,p)=>{const b=N((p-f)/18),w=Math.sin(p*.08+r)*.08,x=g(n.x+Math.cos(c)*2.2*b,.2+(t-.2)*b+w,n.z+Math.sin(c)*2.2*b);if(p>=u){const P=Math.min(1,(p-u)/5);x.lerpVectors(h,d.clone().add(g(0,.75,0)),P*P)}v.node.position.copy(x),v.node.rotation.set(0,-c,p<u?Math.sin(p*.05+r)*.06:0),v.node.scale.setScalar(.4+.6*b),l.setFade(1-$(u+20,u+40,p)),l.setGlow(.6*$(u-14,u,p)+2.5*xe(p,u+5,6))});const _=this.addPath([h.clone(),d.clone().add(g(0,.2,0))],u,u+5,u+6,u+16,.05);_.taper=!1,this.pop(u+5,d.clone().add(g(0,.3,0)),.7,10),this.groundRing(u+5,d,.9,18,{thick:.012}),this.sprayAt(u+5,d.clone().add(g(0,.1,0)),8,{v0:2,v1:5,spread:55,life:.35}),this.shakeAt(u+5,.9)}const a=i+e*s+6,o=this.blade(3.4);this.at(o,a-14,a+50,(r,l,c)=>{const h=pt((c-(a-14))/14,0,1);r.node.position.set(n.x,9-7.4*h*h*h,n.z),r.node.scale.setScalar(1.3),o.setFade(1-$(a+30,a+50,c)),o.setGlow(1+3*xe(c,a,8))}),this.hold(a+1,6),this.pop(a,n.clone().add(g(0,.8,0)),3.6,24,4.2);for(let r=0;r<3;r++)this.groundRing(a+r*5,n,5.4-r*.8,44,{thick:.014-r*.003});this.sparksAt(a,n.clone().add(g(0,.5,0)),220,1.3,{v0:3,v1:10,gravity:g(0,-6,0),damp:2.2,size:.08}),this.sparksAt(a+2,n.clone().add(g(0,.2,0)),80,2.4,{emit_r:2.6,dir:g(0,1,0),spread:20,v0:.5,v1:1.6,gravity:g(0,.4,0),damp:.4,burst:.4,tex:"star",size:.1}),this.impactAt(a,n,2),this.dustRing(a+1,g(n.x,.2,n.z),30,1,T(.22,.19,.15),{radial:6,size:1.1,life:1.6,alpha:.45}),this.lightPos=n.clone().add(g(0,2.4,0)),this.dark=[[0,1],[12,.6],[a-1,.5],[a+1,1.45],[a+30,.9],[220,1]]},buildStormLegs(){this.pal(Nh),this.total=200;const n=g(1.6,0,0),t=r=>g(n.x+Math.sin(r*.03)*.3,3+Math.sin(r*.11)*.12,n.z+Math.cos(r*.025)*.2),e=132;this.at(this.shape(3,1.4,t(0),!1,{intensity:3.4}),6,e+4,(r,l,c)=>{r.node.position.copy(t(c)),this.S(r,.4+.6*N(l/.2)+.12*Math.sin(c*.9)),this.P(r,"spin",c*.05),this.P(r,"alpha",1)}),this.at(this.shape(2,2.4,t(0),!1,{intensity:1.8}),6,e+4,(r,l,c)=>{r.node.position.copy(t(c)),this.S(r,.5+.5*N(l/.3)+.4*$(e-30,e,c)),this.P(r,"alpha",.8)}),this.sparksAt(4,g(n.x,3,n.z),60,.6,{emit_r:2.2,radial:-6,v0:0,v1:.2,gravity:g(0,0,0),damp:.1,burst:.3,tex:"dot",size:.05});const i=ve(9090),s=8;for(let r=0;r<s;r++){const l=r/s*Ut+i.range(-.2,.2),c=i.range(1.6,2.8),h=i.f()*Ut,d=18+r*3,f=u=>{const _=l+Math.sin(u*.035+h)*.45,v=c+Math.sin(u*.05+h*2)*.5;return g(n.x+Math.cos(_)*v,.02,n.z+Math.sin(_)*v)};this.crawlZap(t,f,d,e+2,300+r*17,.04,.5,2),this.crawlZap(t,f,d+1,e+2,900+r*31,.018,.8,3),this.at(this.shape(2,.9,f(d),!0,{intensity:1.6}),d,e+2,(u,_,v)=>{const m=f(v);u.node.position.set(m.x,.03,m.z),this.S(u,.7+.3*Math.sin(v*1.3+r)),this.P(u,"alpha",vt(_,.05,.02))});for(let u=0;u<4;u++){const _=d+8+u*26+i.range(0,8);if(_>e-4)break;const v=f(_);this.sparksAt(_,g(v.x,.1,v.z),10,.4,{v0:2,v1:5,gravity:g(0,-6,0),damp:2,tex:"dot",size:.05}),this.burnCracks(500+r*9+u,4,_,_+20,_+60,.18,.025,v)}}this.hold(e+1,5);const a=this.beamMat(!1);a.uniforms.intensity.value=2.2*qt;const o=this.cyl(.35,.6,3.2,a);o.position.x=n.x,o.position.z=n.z,this.root.add(o),this.at({node:o,mat:a},e,e+26,(r,l,c)=>{const h=.3+1.4*N(l/.1)-1.2*l;this.S(r,h,1,h),this.P(r,"t",c/$t),this.P(r,"alpha",Math.pow(1-l,1.4))});for(let r=0;r<10;r++){const l=r/10*Ut;this.zap(g(n.x,.05,n.z),g(n.x+Math.cos(l)*3.4,.05,n.z+Math.sin(l)*3.4),e+1,22,4e3+r,.045,.5)}this.pop(e,g(n.x,.6,n.z),3.4,22,4);for(let r=0;r<2;r++)this.groundRing(e+r*5,n,4.8-r,40,{thick:.014-r*.004});this.sparksAt(e,g(n.x,.4,n.z),220,1,{v0:4,v1:12,gravity:g(0,-8,0),damp:2.4,size:.07}),this.impactAt(e,n,2),this.burnCracks(777,12,e,e+40,e+70,.5,.04,n),this.lightPos=g(n.x,2.6,n.z),this.dark=[[0,1],[10,.5],[e-1,.45],[e+1,1.5],[e+30,.9],[190,1]]},buildPyreStar(){this.pal(Rr),this.total=230;const n=g(1.8,0,0),t=40,e=4.4;this.sparksAt(0,g(n.x,.8,n.z),70,.6,{emit_r:2.6,radial:-6,v0:0,v1:.2,gravity:g(0,0,0),damp:.1,burst:.2,tex:"dot",size:.06});const i=this.addPath([g(n.x+.4,6.5,n.z),g(n.x,.2,n.z)],26,t,t+1,t+12,.11);i.taper=!1,this.hold(t+1,5),this.pop(t,g(n.x,.6,n.z),2.6,18,4);const s=ve(5555),a=[];for(let l=0;l<5;l++){const c=l/5*Ut-Math.PI/2;a.push(g(n.x+Math.cos(c)*e,.03,n.z+Math.sin(c)*e))}const o=(l,c,h,d)=>{const f=[];for(let u=0;u<=h;u++){const _=l.clone().lerp(c,u/h);u>0&&u<h&&_.add(g(s.range(-d,d),0,s.range(-d,d))),f.push(_)}return f},r=[];for(let l=0;l<5;l++)r.push({pts:o(g(n.x,.03,n.z),a[l],12,.12),t0:t,t1:t+12});for(let l=0;l<5;l++)r.push({pts:o(a[l],a[(l+2)%5],18,.1),t0:t+10,t1:t+30});for(const l of r){this.addPath(l.pts,l.t0,l.t1,175,215,.075,!0),this.addPath(l.pts.map(h=>h.clone().add(g(0,.005,0))),l.t0,l.t1,120,200,.32,!0).gain=.5;const c=6;for(let h=0;h<c;h++){const d=(h+.5)/c,f=Math.min(l.pts.length-1,Math.floor(d*(l.pts.length-1))),u=l.pts[f],_=Qe(l.t0,l.t1,d);this.sparksAt(_,g(u.x,.05,u.z),22,.6,{streak:!0,emit_r:.3,dir:g(0,1,0),spread:12,v0:1.6,v1:3.6,gravity:g(0,1.5,0),damp:.4,burst:.05,jitter:6,size:.085,stretch:7,c0:T(1.8,1.2,.5),c1:T(1.6,.55,.1),c2:T(.9,.18,.02)}),h%2===0&&this.sparksAt(_+2,g(u.x,.1,u.z),10,1,{emit_r:.3,dir:g(0,1,0),spread:35,v0:1,v1:3,gravity:g(0,.8,0),damp:.6,burst:.1,jitter:4,tex:"dot",size:.06})}}this.at(this.decal("scorch_mark",e*2.3,g(n.x,.012,n.z),{dark:!0,color:T(.02,.01,.006)}),t,225,(l,c,h)=>{this.S(l,.4+.6*N((h-t)/12)),this.P(l,"alpha",.9*(1-$(190,225,h)))}),this.at(this.decal("scorch_mark",e*2.3,g(n.x,.016,n.z),{intensity:2.2,gamma:3,color:T(1,.42,.08)}),t,225,(l,c,h)=>{this.S(l,.4+.6*N((h-t)/12)),this.P(l,"alpha",(.7+.3*Math.sin(h*.4))*(1-$(170,225,h)))}),a.forEach((l,c)=>{const h=Math.atan2(-(l.z-n.z),l.x-n.x);this.slashArc(1.1,.4,150,.25,h-1.2,1.35,t+12+c,t+30+c,this.core,this.main,3),this.burstAt(t+12+c,g(l.x,.3,l.z),.6,{shake:.6})}),this.groundRing(t,n,5.5,40,{thick:.016}),this.rocks(n,16,1.5,5,.18,t,90),this.sparksAt(t,g(n.x,.4,n.z),220,1.2,{v0:4,v1:12,gravity:g(0,-8,0),damp:2.2,size:.08}),this.smokeAt(t+14,g(n.x,.4,n.z),30,2.6,T(.08,.05,.04),2.6,{alpha:.55}),this.heatHaze(t,200,g(n.x,1,n.z),7,.012),this.impactAt(t,n,2),this.shakeAt(t+2,2,50),this.vignette(0,T(1,.38,.08),[[0,0],[t,0],[t+6,1],[150,.7],[210,0]]),this.lightPos=g(n.x,1.6,n.z),this.dark=[[0,1],[10,.6],[t-1,.5],[t+1,1.45],[t+40,.95],[220,1]]},buildHeavenNeedle(){this.core=T(1,.82,.8),this.main=T(1,.15,.18),this.glow=T(.75,.02,.06),this.total=230;const n=g(2.4,0,0),t=54,e=96;this.at(this.shape(0,1.6,g(n.x,.05,n.z),!0,{thick:.01,dash:24,intensity:2.2}),0,e+6,(r,l,c)=>{this.S(r,1.8-.8*N(c/t)),this.P(r,"spin",c*.02),this.P(r,"alpha",vt(l,.05,.05))});const i=this.beamMat(!1);i.uniforms.intensity.value=2.4*qt;const s=this.cyl(.04,.04,14,i);s.position.set(n.x,0,n.z),this.root.add(s),this.at({node:s,mat:i},16,e+4,(r,l,c)=>{const h=c<t?.4+.6*$(16,t,c):1+3.5*Math.exp(-(c-t)/6)+1.2*$(t+10,e,c);this.S(r,h,1,h),this.P(r,"t",c/$t),this.P(r,"alpha",(c<22?(c-16)/6:1)*(1-$(e,e+4,c)))}),this.pop(t,g(n.x,.3,n.z),1.6,14,4),this.sprayAt(t,g(n.x,.1,n.z),30,{v0:4,v1:10,spread:70,life:.4}),this.burnCracks(321,8,t,t+20,e+10,.3,.035,n),this.shakeAt(t,2.5),this.shakeAt(t+2,.8,e-t);const a=this.ink({mode:1,spread:.1,col:T(.004,0,.004),edge:T(2.2,.15,.18)}),o=new J(new Xt(4.4,4.4),a);o.rotation.x=-Math.PI/2,o.position.set(n.x,.015,n.z),o.frustumCulled=!1,this.root.add(o),this.at({node:o,mat:a},e,220,(r,l,c)=>{this.P(r,"spread",.12+.48*N((c-e)/10)-.5*$(180,215,c)),this.P(r,"alpha",1-$(200,220,c))}),this.at(this.shape(0,1,g(n.x,.06,n.z),!0,{thick:.02,glow_w:.14,intensity:3}),e,210,(r,l,c)=>{this.S(r,1.6+.6*N((c-e)/10)-1.8*$(180,210,c)+.05*Math.sin(c*.5)),this.P(r,"alpha",1-$(196,210,c))}),this.hold(e+1,5),this.pop(e,g(n.x,.4,n.z),2.8,18,4),this.distortRing(e,n,5,30,-.035),this.shakeAt(e,6),this.at(this.shape(3,1,g(n.x,.4,n.z),!1,{intensity:3.2}),e+6,205,(r,l,c)=>{r.node.position.y=.4+1.6*N((c-e-6)/40),this.S(r,.6+.1*Math.sin(c*.6)),this.P(r,"spin",c*.05),this.P(r,"alpha",1-$(190,205,c))}),this.mistAt(e+4,g(n.x,.3,n.z),14,1.5,{dense:!0,emit_r:1.2,v0:0,v1:.3,gravity:g(0,.4,0),damp:.5,size:.8,alpha:.3,c:T(.25,.01,.04),burst:.7}),this.sparksAt(e+4,g(n.x,.2,n.z),120,2.2,{shape:"ring",emit_r:1.8,radial:-.8,v0:.5,v1:1.6,gravity:g(0,1.2,0),damp:.4,burst:.2,tex:"dot",size:.06}),this.vignette(2,T(.9,.05,.1),[[0,0],[e,0],[e+4,1],[180,.8],[215,0]]),this.lightPos=g(n.x,1.5,n.z),this.dark=[[0,1],[10,.55],[t-1,.5],[t+1,1.3],[e-1,.6],[e+1,1.35],[e+20,.6],[215,1]]},buildBloodRosary(){this.pal(Dr),this.total=170,g(0,1.2,0);const n=g(5,1,.3),t=7,e=50;this.at(this.shape(1,1.3,g(n.x,.04,n.z),!0,{count:14,skip:2,thick:.007,intensity:2.2}),30,150,(s,a,o)=>{this.P(s,"reveal",N(a/.15)),this.P(s,"spin",-o*.02),this.P(s,"alpha",vt(a,.05,.2)*(.35+.65*pt((o-e)/(t*6+10),0,1)))});for(let s=0;s<t;s++){const a=s/t*Ut,o=4+s*3,r=e+s*6,l=f=>{const u=a+f*.08;return g(Math.cos(u)*1.1,1.2+Math.sin(u*2)*.15,Math.sin(u)*1.1)};this.at(this.shape(3,.45,l(o),!1,{intensity:3}),o,r,(f,u,_)=>{f.node.position.copy(l(_)),this.S(f,N((_-o)/8)*(.9+.1*Math.sin(_*.7+s))),this.P(f,"spin",_*.1),this.P(f,"alpha",1)});const c=this.addPath([],o,o+1,r,r+2,.03);c.instant=!0,c.noHead=!0;const h=new Bt;this.root.add(h),this.at({node:h},o,r,(f,u,_)=>{const v=[];for(let m=8;m>=0;m--)v.push(l(_-m*1.2));c.pts=v});const d=this.shot(l(r),n.clone().add(g(0,.1*Math.sin(s),.15*Math.cos(s*2))),r,9,{w:.045,head:.38,lift:.5,side:g(0,0,(s%2?1:-1)*.8)});this.pop(d,n,.7,10),this.sparksAt(d,n,14,.7,{v0:1,v1:4,gravity:g(0,-8,0),damp:.8,tex:"dot",size:.06,c0:T(1.4,.2,.25),c1:T(.6,.02,.06),c2:T(.4,.01,.04)}),this.shakeAt(d,.8)}const i=e+(t-1)*6+9;this.pop(i+2,n.clone().add(g(0,.2,0)),1.8,18,4),this.groundRing(i+2,n,2.2,30,{thick:.014}),this.sparksAt(i+2,n,80,1.2,{v0:2,v1:7,gravity:g(0,-6,0),damp:1.5,size:.07}),this.mistAt(i+3,g(n.x,.4,n.z),8,1.1,{dense:!0,emit_r:.5,v0:.2,v1:.6,damp:.8,size:.6,alpha:.28,c:T(.25,.01,.04),burst:.8}),this.hold(i+3,4),this.shakeAt(i+2,3),this.lightPos=g(2.5,1.6,0),this.dark=[[0,1],[10,.7],[i+1,.6],[i+3,1.3],[i+25,1]]},buildVoidStarfall(){this.pal([T(.96,.92,1),T(.66,.42,1),T(.32,.12,.72)]),this.total=196;const n=g(.8,0,0),t=g(.6,4.3,-1.2),e=this.camera,i=ve(9113),s=new Qt({uniforms:{time:k(0),alpha:k(0),open:k(0),noise:k(Ze("energy_noise"))},vertexShader:`varying vec2 vUv; void main(){ vUv = uv;
        vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        mv.xy += position.xy * vec2(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz));
        gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform float time, alpha, open; uniform sampler2D noise; varying vec2 vUv;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float stars(vec2 p, float sc){ vec2 g = floor(p * sc), f = fract(p * sc) - 0.5; float r = h(g);
          float tw = 0.6 + 0.4 * sin(time * (2.0 + r * 5.0) + r * 40.0);
          return step(0.93, r) * smoothstep(0.09, 0.0, length(f)) * tw; }
        void main(){
          vec2 p = vUv - 0.5; p.y *= 1.35;                     // a wide ellipse
          float r = length(p);
          float n = texture2D(noise, vUv * 1.3 + vec2(time * 0.03, -time * 0.02)).a;
          float edge = 0.36 * open + (n - 0.5) * 0.09 * open;  // frayed, breathing edge
          float inside = smoothstep(edge, edge - 0.03, r);
          float a = atan(p.y, p.x);
          vec2 q = vec2(cos(a + time * 0.05), sin(a + time * 0.05)) * r;   // the star field turns slowly
          float st = stars(q + 3.0, 18.0) + stars(q + 7.0, 34.0) * 0.7 + stars(q + 11.0, 60.0) * 0.45;
          vec3 deep = mix(vec3(0.02, 0.0, 0.05), vec3(0.12, 0.04, 0.22), smoothstep(0.0, edge, r) * n);
          // a nebula glow deep inside + many stars, so it reads as a window onto space, not a ring
          float neb = texture2D(noise, q * 1.6 + 0.5 + vec2(time * 0.01, 0.0)).a;
          vec3 col = deep + vec3(0.3, 0.12, 0.55) * neb * neb * 0.9 * inside + vec3(0.9, 0.85, 1.0) * st * 2.6;
          float rim = exp(-pow((r - edge) / (0.012 + 0.014 * n), 2.0)) * step(0.001, open);
          col += vec3(0.7, 0.45, 1.0) * rim * 1.1 + vec3(0.35, 0.15, 0.8) * exp(-max(r - edge, 0.0) / 0.035) * 0.25 * (1.0 - inside);
          float aa = max(inside * 0.96, rim * 0.9) * alpha;
          gl_FragColor = vec4(col, aa);
        }`,transparent:!0,depthWrite:!1,toneMapped:!1}),a=new J(new Xt(6.4,6.4),s);a.position.copy(t),a.frustumCulled=!1,a.renderOrder=1,this.root.add(a);const o=160;this.at({node:a,mat:s},2,186,(p,b,w)=>{s.uniforms.time.value=w/$t,s.uniforms.open.value=N(pt((w-2)/22,0,1))*(1-$(o,184,w)),s.uniforms.alpha.value=1});for(let p=0;p<3;p++)this.at(this.layer("nebula_wisp",6.8-p*.6,t,{color:[T(.5,.25,1),T(.3,.12,.7),T(.85,.5,1)][p],intensity:.55,distort:.05,noDepth:!1}),6+p*4,184,(b,w,x)=>{this.P(b,"spin",x*.008*(p%2?-1:1)+p),this.S(b,.6+.45*N(pt((x-6)/26,0,1)),.62+.3*N(pt((x-6)/26,0,1)),1),this.P(b,"alpha",$(6,26,x)*(1-$(o,182,x))*.75)});this.sparksAt(4,t,40,1.2,{emit_r:2.6,radial:-1.2,v0:.1,v1:.4,gravity:g(0,0,0),damp:.3,burst:.4,img:"light_star",size:.09,palette:[T(1,.95,1),T(.7,.55,1)]});const r=()=>new Qt({uniforms:{time:k(0),alpha:k(0),intensity:k(2.4*qt)},vertexShader:"varying vec3 vN, vV; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float time, alpha, intensity; varying vec3 vN, vV;
        void main(){ float fres = pow(1.0 - max(0.0, dot(normalize(vN), normalize(vV))), 2.6);
          vec3 irid = 0.55 + 0.45 * cos(fres * 3.0 + time * 1.6 + vec3(0.6, 2.4, 4.4));
          vec3 col = mix(vec3(0.7, 0.45, 1.0), irid, 0.45) * fres * intensity;
          gl_FragColor = vec4(col * alpha, fres * alpha); }`,transparent:!0,depthWrite:!1,blending:pe,toneMapped:!1}),l=p=>{const b=new Bt,w=new J(new Be(p,24,24),new Ei({color:196872,transparent:!0,opacity:1})),x=r(),P=new J(new Be(p*1.14,24,24),x);return b.add(w,P),b.visible=!1,this.root.add(b),{g:b,core:w,rm:x}};[g(n.x-1.9,.9,n.z+.6),g(n.x+2,1,n.z-.3),g(n.x-.1,.95,n.z-1.6)].forEach((p,b)=>{const w=26+b*14,x=12,P=18,A=w+x+P+4,y=t.clone().add(g((b-1)*1.2,-.4,.3)),E=l(.36);this.at({node:E.g},w,A+1,(M,S,R)=>{E.g.visible=!0;const I=pt((R-w)/x,0,1),D=y.clone().lerp(p,I*I*(3-2*I));D.y+=Math.sin(R*.3+b)*.05*$(w+x,w+x+4,R),E.g.position.copy(D);const z=.5+.5*I+.25*$(w+x,A-4,R),O=1-.85*$(A-4,A,R);E.g.scale.setScalar(z*O),E.rm.uniforms.time.value=R/$t,E.rm.uniforms.alpha.value=$(w,w+3,R),E.core.material.opacity=1}),this.addPath([y.clone(),y.clone().lerp(p,.5),p.clone()],w,w+x,w+x+2,w+x+10,.03),this.at(this.layer("photon_ring",1.6,p,{color:T(.75,.55,1),intensity:1.8,distort:.01,gamma:1.4,noDepth:!0}),w+x,A,(M,S,R)=>{this.S(M,(.6+.5*N(pt(S/.3,0,1)))*(1-.6*$(A-5,A,R))),this.P(M,"spin",R*.05),this.P(M,"alpha",$(0,.2,S))}),this.at(this.layer("slash_wisp_trail",3.2,p,{color:T(.6,.35,1),intensity:1.1,distort:.05,noDepth:!0}),w+x,A,(M,S,R)=>{this.S(M,1-.75*S),this.P(M,"spin",(b%2?-1:1)*(R-w)*.12),this.P(M,"alpha",$(0,.25,S)*.8)}),this.sparksAt(w+x+1,p,34,.7,{emit_r:1.8,radial:-2.6,v0:0,v1:.3,gravity:g(0,0,0),damp:.05,burst:.5,img:"light_star",size:.07,palette:[T(1,.95,1),T(.75,.55,1)]}),this.at(this.decal("ground_cracks",2.6,g(p.x,.02,p.z),{intensity:1.4,color:T(.55,.3,1),spin:b}),w+x+4,A+40,(M,S,R)=>{this.S(M,.5+.5*$(w+x+4,A,R)),this.P(M,"alpha",$(0,.15,S)*(1-$(.6,1,S)))}),this.pop(A,p,1.5,12,3),this.voidAura(A,p,1.6),this.sparksAt(A,p,50,.8,{emit_r:.2,v0:2,v1:5.5,gravity:g(0,-2,0),damp:1.6,tex:"dot",size:.05}),this.groundRing(A+1,g(p.x,0,p.z),2.6,24,{thick:.012}),this.shakeAt(A,1.6),this.shocks.push({pos:p.clone(),t0:A,dur:20,reach:.3,amp:.85})});const h=92;for(let p=0;p<9;p++){const b=h+p*4+p%3,w=i.range(0,Ut),x=i.range(.8,2.8),P=g(n.x+Math.cos(w)*x*1.2,.05,n.z+Math.sin(w)*x*.8),A=t.clone().add(g(i.range(-1.6,1.6),i.range(-.4,.5),.4)),y=this.shot(A,P,b,9,{w:.04,head:.32});this.pop(y,g(P.x,.25,P.z),.8,10,2.4),this.voidAura(y,g(P.x,.35,P.z),.8,{life:34,k:.8}),this.sparksAt(y,g(P.x,.15,P.z),18,.6,{emit_r:.15,v0:1.4,v1:3.6,gravity:g(0,-5,0),damp:1.2,tex:"dot",size:.045}),this.groundRing(y+1,P,1.1,16,{thick:.01}),p%3===2&&this.shakeAt(y,.6)}const d=132,f=16,u=d+f,_=l(.55),v=t.clone().add(g(0,-.2,.3)),m=g(n.x,.6,n.z);this.at({node:_.g},d-10,u+1,(p,b,w)=>{_.g.visible=!0;const x=pt((w-d)/f,0,1);_.g.position.copy(v.clone().lerp(m,x*x)),_.g.scale.setScalar(N(pt((w-(d-10))/10,0,1))*(1+.3*x)),_.rm.uniforms.time.value=w/$t,_.rm.uniforms.alpha.value=1}),this.addPath([v.clone(),v.clone().lerp(m,.5),m.clone()],d,u,u,u+14,.09),this.at(this.layer("smoke_wisp",3.4,v,{color:T(.6,.38,1),intensity:1.2,distort:.06,noDepth:!0}),d,u,(p,b,w)=>{const x=pt((w-d)/f,0,1),P=v.clone().lerp(m,x*x);p.node.position.copy(P.clone().lerp(v,.25));const A=P.clone().project(e),y=v.clone().project(e);this.P(p,"spin",Math.atan2(y.y-A.y,(y.x-A.x)*(e.aspect||1.6))-Math.PI/2),this.P(p,"alpha",$(0,.2,b)*.8)}),this.hold(u,4),this.shakeAt(u,5),this.pop(u,g(n.x,.6,n.z),3.2,20,3.2),this.voidAura(u,g(n.x,.8,n.z),3.4,{life:70}),this.shocks.push({pos:g(n.x,.6,n.z),t0:u,dur:32,reach:.85,amp:1}),this.shocks.push({pos:g(n.x,.6,n.z),t0:u+7,dur:32,reach:.6,amp:.5}),this.groundRing(u+1,n,5,36,{thick:.016}),this.groundRing(u+7,n,3.4,30,{thick:.01}),this.at(this.decal("ground_cracks",6,g(n.x,.022,n.z),{intensity:2,color:T(.6,.35,1),spin:.4}),u,194,(p,b,w)=>{this.S(p,.55+.45*N((w-u)/6)),this.P(p,"intensity",.9+2.6*Math.exp(-(w-u)/16)),this.P(p,"alpha",1-$(.55,1,b))}),this.rocks(g(n.x,0,n.z),18,1.4,5,.18,u,100,{color:"#241c33",hot:T(.55,.3,1)}),this.sparksAt(u+1,g(n.x,.5,n.z),120,1.3,{emit_r:.6,v0:2.5,v1:8,gravity:g(0,-5,0),damp:1.4,tex:"dot",size:.06}),this.sparksAt(u+2,g(n.x,1.2,n.z),40,1.8,{emit_r:2.2,v0:.2,v1:.8,gravity:g(0,.2,0),damp:.4,burst:.4,img:"light_star",size:.1,palette:[T(1,.95,1),T(.7,.55,1),T(.5,.8,1)]}),this.aberr=[[0,0],[u-1,.002],[u+1,.03],[u+16,0]],this.lightPos=g(n.x,1.5,n.z),this.dark=[[0,1],[10,.55],[u-1,.45],[u+1,1.35],[u+24,.6],[194,1]]},voidAura(n,t,e,i={}){const s=i.life??46,a=i.cols||[T(.45,.2,.9),T(.75,.4,1),T(.25,.1,.6)];this.at(this.layer("smoke_puff",e*1.7,t,{color:a[0],intensity:.55*(i.k??1),distort:.08,gamma:.8,noDepth:!0}),n,n+s,(o,r,l)=>{this.S(o,.55+.75*N(r)),this.P(o,"spin",(l-n)*.012),this.P(o,"alpha",$(0,.08,r)*(1-$(.35,1,r))),this.P(o,"erode",.85*$(.3,1,r))}),[[a[1],1.5,1],[a[2],1.9,-1]].forEach(([o,r,l],c)=>{this.at(this.layer("nebula_wisp",e*r,t,{color:o,intensity:.7*(i.k??1),distort:.06,gamma:.9,noDepth:!0,spin:c*2}),n+c*2,n+s+8,(h,d,f)=>{this.S(h,.5+.7*N(d)),this.P(h,"spin",c*2+l*(f-n)*.03),this.P(h,"alpha",$(0,.1,d)*(1-$(.4,1,d))*.9),this.P(h,"erode",.8*$(.35,1,d))})}),this.at(this.shape(2,e*.9,t.clone(),!1,{intensity:1.6*(i.k??1)}),n,n+Math.round(s*.6),(o,r)=>{this.S(o,.7+.5*N(r)),this.P(o,"alpha",Math.pow(1-r,1.6)*.8)}),this.sparksAt(n+1,t,Math.round(10+e*10),1.8,{emit_r:e*.25,v0:.2,v1:.9+e*.3,gravity:g(0,.1,0),damp:.7,burst:.3,img:"light_star",size:.07,palette:[T(1,.95,1),T(.78,.58,1),T(.55,.82,1)]})},voidPatch(n,t,e,i={}){const s=new Qt({uniforms:{time:k(0),alpha:k(0),open:k(0),noise:k(Ze("energy_noise")),rimCol:k(i.rim||T(.7,.45,1)),soft:k(i.soft??0),seed:k(i.seed??0),spin:k(i.spin??0)},vertexShader:`uniform float spin; varying vec2 vUv; void main(){ vUv = uv;
        vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        vec2 p = position.xy * vec2(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz));
        float c = cos(spin), s = sin(spin); mv.xy += vec2(c * p.x - s * p.y, s * p.x + c * p.y);
        gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform float time, alpha, open, soft, seed; uniform sampler2D noise; uniform vec3 rimCol; varying vec2 vUv;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float stars(vec2 p, float sc){ vec2 g = floor(p * sc), f = fract(p * sc) - 0.5; float r = h(g + seed);
          float tw = 0.6 + 0.4 * sin(time * (2.0 + r * 5.0) + r * 40.0);
          return step(0.92, r) * smoothstep(0.1, 0.0, length(f)) * tw; }
        void main(){
          vec2 p = vUv - 0.5; float r = length(p);
          float n = texture2D(noise, vUv * 1.2 + vec2(seed * 0.37 + time * 0.03, -time * 0.02)).a;
          float edge = 0.4 * open + (n - 0.5) * (0.08 + 0.18 * soft) * open;
          float inside = smoothstep(edge, edge - 0.03 - 0.12 * soft, r);
          float neb = texture2D(noise, p * 1.7 + 0.5 + seed + vec2(time * 0.01, 0.0)).a;
          float st = stars(p + 3.0, 16.0) + stars(p + 7.0, 30.0) * 0.7 + stars(p + 11.0, 54.0) * 0.45;
          vec3 col = vec3(0.02, 0.0, 0.05) + vec3(0.3, 0.12, 0.55) * neb * neb * 0.8 + vec3(0.9, 0.85, 1.0) * st * 2.6;
          float rim = exp(-pow((r - edge) / (0.012 + 0.014 * n + 0.03 * soft), 2.0)) * step(0.001, open) * (1.0 - 0.3 * soft);
          col += rimCol * rim * 1.2;
          gl_FragColor = vec4(col, max(inside * 0.95, rim * 0.9) * alpha);
        }`,transparent:!0,depthWrite:!1,toneMapped:!1}),a=new J(new Xt(1,1),s);return a.scale.set(t,e,1),a.position.copy(n),a.frustumCulled=!1,a.renderOrder=1,this.root.add(a),{node:a,mat:s}},buildVoidBlink(){this.pal([T(.97,.94,1),T(.72,.52,1),T(.36,.14,.78)]),this.total=74;const n=g(-1.4,1,0),t=g(1.9,1,.2),e=22,i=26,s=this.voidPatch(n,1.1,2.6,{seed:1});this.at(s,0,e+4,(o,r,l)=>{o.mat.uniforms.time.value=l/$t,o.mat.uniforms.open.value=N(pt(l/7,0,1))*(1-$(e-5,e,l)),o.mat.uniforms.alpha.value=1,o.node.scale.set(1.1*(1-.7*$(e-6,e,l)),2.6,1)}),this.sparksAt(1,n,36,.6,{emit_r:1.6,radial:-3.2,v0:0,v1:.3,gravity:g(0,0,0),damp:.05,burst:.4,img:"light_star",size:.07,palette:[T(1,.95,1),T(.75,.55,1)]}),this.at(this.layer("slash_wisp_trail",2.4,n,{color:T(.6,.38,1),intensity:1.1,distort:.05,noDepth:!0}),2,e,(o,r,l)=>{this.S(o,1-.6*r),this.P(o,"spin",-l*.18),this.P(o,"alpha",$(0,.2,r)*.8)}),this.pop(e,n,.9,8,2.6),this.voidAura(e,n,.9,{life:30,k:.8}),this.addPath([n.clone(),n.clone().lerp(t,.5).add(g(0,.35,0)),t.clone()],e-1,e+4,e+4,e+14,.02);const a=this.voidPatch(t,1.3,2.8,{seed:5});this.at(a,i-2,this.total-10,(o,r,l)=>{o.mat.uniforms.time.value=l/$t,o.mat.uniforms.open.value=N(pt((l-(i-2))/5,0,1))*(1-$(i+18,i+32,l)),o.mat.uniforms.alpha.value=1}),this.pop(i+2,t,1.1,10,2.8),this.voidAura(i+2,t,1.3,{life:40}),this.sparksAt(i+2,t,50,.9,{emit_r:.4,v0:1.6,v1:4.5,gravity:g(0,-1,0),damp:1.4,img:"light_star",size:.08,palette:[T(1,.95,1),T(.75,.55,1),T(.5,.8,1)]}),this.shocks.push({pos:t.clone(),t0:i+2,dur:20,reach:.3,amp:.85}),this.groundRing(i+3,g(t.x,0,t.z),1.8,18,{thick:.01}),this.shakeAt(i+2,1.2),this.aberr=[[0,0],[i+1,0],[i+3,.016],[i+14,0]],this.lightPos=t.clone(),this.dark=[[0,1],[3,.7],[i+1,.65],[i+3,1.2],[i+16,1]]},buildStarcloud(){this.pal([T(.97,.94,1),T(.66,.42,1),T(.32,.12,.72)]),this.total=132;const n=g(.8,0,0),t=5,e=8,i=64,s=[];for(let a=0;a<t;a++){const o=-1+a/(t-1)*2;s.push(g(n.x-.6+Math.sin(o)*2.6,1+.25*Math.cos(a*1.7),n.z+Math.cos(o)*1.4-1))}this.addPath(s.map(a=>a.clone()),e,e+10,e+10,e+22,.05),s.forEach((a,o)=>{const r=e+o*2,l=i+o*6,c=1.5+.3*(o*7%3),h=this.voidPatch(a,c,c,{soft:1,seed:o*3.1,spin:o});this.at(h,r,l+2,(d,f,u)=>{d.mat.uniforms.time.value=u/$t,d.mat.uniforms.open.value=N(pt((u-r)/8,0,1))*(1+.05*Math.sin(u*.2+o))*(1-.6*$(l-6,l,u)),d.mat.uniforms.alpha.value=1,d.mat.uniforms.spin.value=o+u*.01,d.node.position.y=a.y+Math.sin(u*.08+o)*.06}),this.at(this.layer("smoke_puff",c*1.3,a,{color:T(.42,.2,.85),intensity:.22,distort:.06,noDepth:!1}),r,l+1,(d,f,u)=>{this.S(d,.7+.3*N(pt((u-r)/10,0,1))),this.P(d,"spin",u*.01+o),this.P(d,"alpha",$(r,r+8,u)*.7)}),this.sparksAt(r+4,a,10,1.4,{emit_r:c*.35,v0:.05,v1:.25,gravity:g(0,.15,0),damp:.2,burst:.2,img:"light_star",size:.06,palette:[T(1,.95,1),T(.75,.55,1)]}),this.pop(l,a,1.5,12,3),this.voidAura(l,a,1.5,{life:o===t-1?56:42}),this.sparksAt(l,a,40,.8,{emit_r:.3,v0:1.8,v1:5,gravity:g(0,-2,0),damp:1.5,tex:"dot",size:.05}),this.sparksAt(l+1,a,14,1,{emit_r:.4,v0:.6,v1:1.8,gravity:g(0,-.5,0),damp:.8,img:"light_star",size:.09,palette:[T(1,.95,1),T(.6,.85,1)]}),this.groundRing(l+1,g(a.x,0,a.z),1.6,18,{thick:.01}),this.shocks.push({pos:a.clone(),t0:l,dur:16,reach:.25,amp:.8}),this.shakeAt(l,o===t-1?2.2:1)}),this.aberr=[[0,0],[i-1,0],[i+1,.012],[i+30,.012],[i+44,0]],this.lightPos=g(n.x,1.2,n.z-.6),this.dark=[[0,1],[6,.62],[i-1,.55],[i+1,1.15],[i+28,1.1],[i+50,1]]},buildAstralBeam(){this.pal([T(.97,.94,1),T(.7,.45,1),T(.34,.12,.78)]),this.total=178;const n=g(-2.2,2.6,-.6),t=50,e=46,i=t+e,s=g(-.6,.02,1.4),a=g(3.4,.02,-1.2);this.camera;const o=new J(new Be(.5,28,28),new Ei({color:196872,transparent:!0,opacity:1})),r=new Qt({uniforms:{time:k(0),alpha:k(0),intensity:k(2.5*qt)},vertexShader:"varying vec3 vN, vV; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float time, alpha, intensity; varying vec3 vN, vV;
        void main(){ float fres = pow(1.0 - max(0.0, dot(normalize(vN), normalize(vV))), 2.6);
          vec3 irid = 0.55 + 0.45 * cos(fres * 3.0 + time * 1.6 + vec3(0.6, 2.4, 4.4));
          gl_FragColor = vec4(mix(vec3(0.7, 0.45, 1.0), irid, 0.45) * fres * intensity * alpha, fres * alpha); }`,transparent:!0,depthWrite:!1,blending:pe,toneMapped:!1}),l=new J(new Be(.58,28,28),r),c=new Bt;c.add(o,l),c.position.copy(n),this.root.add(c),this.at({node:c},2,i+14,(w,x,P)=>{const A=N(pt((P-2)/18,0,1))*(1+.15*$(t-12,t,P))*(1-$(i,i+12,P));c.scale.setScalar(Math.max(.001,A*(1+.04*Math.sin(P*.9)))),r.uniforms.time.value=P/$t,r.uniforms.alpha.value=1}),[[T(.85,.7,1),2.4,2.2],[T(.5,.85,1),2.9,1.3]].forEach(([w,x,P],A)=>{this.at(this.layer("photon_ring",x,n,{color:w,intensity:P,distort:.01,gamma:1.4,noDepth:!0}),6+A*3,i+8,(y,E,M)=>{this.S(y,N(pt((M-6)/14,0,1))*(1-.25*$(t-10,t,M))),this.P(y,"spin",M*.03*(A?-1:1)),this.P(y,"alpha",vt(E,.1,.2))})});for(let w=0;w<3;w++)this.at(this.layer("slash_wisp_trail",5.5-w*.6,n,{color:[T(.6,.35,1),T(.4,.2,.9),T(.85,.55,1)][w],intensity:1,distort:.05,noDepth:!0,spin:w*2}),8+w*6,t,(x,P,A)=>{this.S(x,1-.75*P),this.P(x,"spin",w*2+(w%2?-1:1)*(A*.06+2.5*P*P)),this.P(x,"alpha",$(0,.25,P)*(1-$(.9,1,P))*.75)});this.sparksAt(6,n,70,1,{emit_r:3.6,radial:-4.5,v0:.1,v1:.4,gravity:g(0,0,0),damp:.05,burst:.6,img:"light_star",size:.08,palette:[T(1,.95,1),T(.75,.55,1),T(.5,.85,1)]}),this.well={pos:n.clone(),reach:3.2,pull:[[0,0],[8,.1],[t-4,.45],[t,-.25],[t+8,0]],swirl:[[0,0],[8,.6],[t-4,2.4],[t,0]]};const h=new Qt({uniforms:{time:k(0),alpha:k(0),intensity:k(2.6*qt)},vertexShader:"varying vec2 vUv; varying vec3 vN, vV; void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float time, alpha, intensity; varying vec2 vUv; varying vec3 vN, vV;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        void main(){
          float ndv = abs(dot(normalize(vN), normalize(vV)));
          float core = pow(ndv, 3.0), edge = pow(1.0 - ndv, 2.0);
          vec2 g = floor(vec2(vUv.x * 18.0, vUv.y * 40.0 + time * 30.0));
          float st = step(0.9, h(g)) * (0.5 + 0.5 * sin(time * 20.0 + h(g) * 30.0));
          vec3 col = vec3(1.0, 0.96, 1.0) * core * 1.4 + vec3(0.62, 0.36, 1.0) * (edge * 1.2 + 0.25) + vec3(0.85, 0.9, 1.0) * st * 1.5;
          float a = (0.35 + 0.65 * core + 0.4 * edge) * alpha;
          gl_FragColor = vec4(col * intensity * a, a);
        }`,transparent:!0,depthWrite:!1,blending:pe,side:Me,toneMapped:!1}),d=new Ne(1,1,1,18,1,!0);d.translate(0,.5,0);const f=new Bt;this.root.add(f);const u=new J(d,h);u.frustumCulled=!1,f.add(u);const _=h.clone();_.uniforms.intensity.value=.9*qt;const v=new J(d,_);v.frustumCulled=!1,f.add(v);const m=w=>s.clone().lerp(a,$(t,i,w)),p=g(0,1,0);this.at({node:f,mat:h},t-1,i+8,(w,x,P)=>{const y=m(P).clone().sub(n),E=y.length(),M=new Wn().setFromUnitVectors(p,y.clone().normalize()),S=(.16+.05*Math.sin(P*1.3))*N(pt((P-t+1)/4,0,1))*(1-$(i,i+8,P));for(const[I,D]of[[u,1],[v,2.8]])I.position.copy(n),I.quaternion.copy(M),I.scale.set(Math.max(.001,S*D),E,Math.max(.001,S*D));h.uniforms.time.value=_.uniforms.time.value=P/$t;const R=1-$(i,i+8,P);h.uniforms.alpha.value=R,_.uniforms.alpha.value=.45*R}),this.at(this.shape(3,1.1,s.clone(),!1,{intensity:3.2}),t,i+2,(w,x,P)=>{w.node.position.copy(m(P)).add(g(0,.25,0)),this.S(w,.9+.2*Math.sin(P*1.7)),this.P(w,"alpha",1)}),this.shakeAt(t,1.2,e);const b=9;for(let w=0;w<b;w++){const x=w/(b-1),P=s.clone().lerp(a,x),A=t+Math.round(e*x);this.at(this.decal("ground_cracks",1.8,g(P.x,.02+w*5e-4,P.z),{intensity:1.6,color:T(.6,.35,1),spin:w*1.3}),A,A+90,(E,M,S)=>{this.S(E,.6+.4*N(pt((S-A)/6,0,1))),this.P(E,"alpha",1-$(.5,1,M))}),this.sparksAt(A,g(P.x,.2,P.z),14,.6,{emit_r:.2,v0:1,v1:3,gravity:g(0,-4,0),damp:1.2,tex:"dot",size:.045});const y=i+6+w*4;this.pop(y,g(P.x,.5,P.z),1.2,12,2.2),this.voidAura(y,g(P.x,.6,P.z),1.3,{life:44,k:.55}),this.sparksAt(y,g(P.x,.4,P.z),26,.8,{emit_r:.25,v0:1.6,v1:4.6,gravity:g(0,-3,0),damp:1.4,tex:"dot",size:.05}),this.sparksAt(y+1,g(P.x,.6,P.z),6,1.2,{emit_r:.4,v0:.4,v1:1.4,gravity:g(0,.2,0),damp:.6,img:"light_star",size:.09,palette:[T(1,.95,1),T(.7,.55,1)]}),this.groundRing(y+1,P,1.4,16,{thick:.01}),w%3===0&&this.shocks.push({pos:g(P.x,.5,P.z),t0:y,dur:18,reach:.28,amp:.8}),w%2===0&&this.shakeAt(y,1.4)}this.aberr=[[0,0],[t-1,0],[t+1,.014],[i,.01],[i+50,0]],this.lightPos=g(1.2,1.2,0),this.dark=[[0,1],[6,.6],[t-1,.5],[t+1,1],[i,.9],[i+40,1.15],[this.total-4,1]]},buildSingularityLite(n){this.pal([T(1,.94,1),T(.95,.42,.78),T(.28,.78,1)]);const t=n?.4:.65,e=n?g(.6,1.2,0):g(.8,1.5,0),i=n?16:36,s=n?21:44;this.total=n?76:128;const a=this.total-8,o=new J(new Be(.82*t,28,28),new Ei({color:131334,transparent:!0,opacity:1}));o.position.copy(e),o.renderOrder=2,this.root.add(o);const r=new Qt({uniforms:{time:k(0),alpha:k(0),intensity:k(2.3*qt)},vertexShader:"varying vec3 vN, vV; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`
        uniform float time, alpha, intensity; varying vec3 vN, vV;
        void main(){
          float fres = pow(1.0 - max(0.0, dot(normalize(vN), normalize(vV))), 2.8);
          vec3 irid = 0.55 + 0.45 * cos(fres * 3.8 + time * 1.4 + vec3(0.0, 2.094, 4.188));
          vec3 col = mix(vec3(1.0, 0.88, 0.55), irid, 0.72) * fres * intensity;
          gl_FragColor = vec4(col * alpha, fres * alpha);
        }`,transparent:!0,depthWrite:!1,blending:pe,toneMapped:!1}),l=new J(new Be(.96*t,28,28),r);l.position.copy(e),this.root.add(l),this.at({node:o},1,s+14,(m,p,b)=>{const w=N(pt((b-1)/(n?6:14),0,1)),x=1-.35*$(i,s,b),P=1-$(s,s+(n?6:12),b),A=Math.max(.001,w*x*(.25+.75*P));o.scale.setScalar(A),o.material.opacity=P,l.scale.setScalar(A*(1.02+.08*Math.sin(b*.4))),r.uniforms.time.value=b/$t,r.uniforms.alpha.value=w*P});const c=new Bt;c.position.copy(e),c.rotation.set(Math.PI*.06,0,.18),this.root.add(c);const h=m=>m<s?$(2,n?8:14,m)*(1-.8*$(i,s-1,m)):n?0:$(s+6,s+30,m)*(1-$(a-26,a,m)),d=m=>m<s?1-.3*$(i,s,m):.5+.7*N(pt((m-s)/34,0,1));(n?[[T(1,.74,.32),4.6,.07,2,0]]:[[T(1,.74,.32),5.2,.05,2.2,0],[T(.98,.3,.72),6,.034,1.6,1.3],[T(.3,.86,1),6.9,.022,1.3,2.6]]).forEach(([m,p,b,w,x],P)=>{this.at(this.layer("accretion_disk",p*t,g(0,.01*P,0),{flat:!0,parent:c,color:m,intensity:w,distort:.03,gamma:1.2+.3*P}),1,a,(A,y,E)=>{this.P(A,"spin",x+E*b*1.6),this.S(A,d(E)),this.P(A,"alpha",h(E)*(P===0?1:.75)*(E<s?1:.6)),this.P(A,"erode",.6*$(.75,1,y))})}),n||this.at(this.layer("nebula_wisp",6.2*t,g(0,-.02,0),{flat:!0,parent:c,color:T(.42,.18,.75),intensity:1,distort:.05,gamma:.8}),4,a,(m,p,b)=>{this.P(m,"spin",b*.006-$(i-8,s,b)*1.2),this.S(m,d(b)),this.P(m,"alpha",h(b)*.8)}),[[T(1,.93,.78),2.25,2.6],[T(.35,.85,1),2.6,1.4]].slice(0,n?1:2).forEach(([m,p,b],w)=>{this.at(this.layer("photon_ring",p*t,e,{color:m,intensity:b,distort:.01,gamma:1.4,noDepth:!0}),2+w*2,s+10,(x,P,A)=>{this.S(x,N(pt((A-2)/10,0,1))*(1-.3*$(i,s,A))*(1+.8*$(s,s+10,A))),this.P(x,"spin",A*.02*(w?-1:1)),this.P(x,"alpha",vt(P,.15,.25)*(1-$(s,s+10,A)))})}),this.sparksAt(2,e,n?30:70,n?.5:1,{emit_r:4*t+1.2,radial:-(4*t+1.2)*(n?2.2:1.2),v0:.1,v1:.5,gravity:g(0,0,0),damp:.05,burst:.3,img:"light_star",size:.09,palette:[T(1,.9,1),T(.8,.6,1),T(.5,.9,1)]});const u=this.camera,_=[T(.75,.5,1),T(1,.55,.85),T(.45,.85,1)],v=n?0:8;for(let m=0;m<v;m++){const p=3+m*23%26,b=14+m%3*3,w=m*2.399+.3,x=-.1+m*.618%1*1,P=4.2+m%3*.7,A=g(e.x+Math.cos(w)*Math.cos(x)*P,e.y+Math.sin(x)*P*.7,e.z+Math.sin(w)*Math.cos(x)*P*.6),y=this.layer("smoke_wisp",4+m%3*.8,A,{color:_[m%3],intensity:1.15,distort:.06,noDepth:!0,gamma:1.1}),E=m%2?1:-1;this.at(y,p,Math.min(p+b,s),(M,S)=>{const R=S*S,I=A.clone().sub(e).applyAxisAngle(g(0,1,0),E*R*1.6),D=e.clone().addScaledVector(I,1-R*.97);y.node.position.copy(D);const z=D.clone().project(u),O=e.clone().project(u);this.P(y,"spin",Math.atan2(O.y-z.y,(O.x-z.x)*(u.aspect||1.6))-Math.PI/2),this.S(y,(1-.75*R)*(1+.5*S)),this.P(y,"alpha",$(0,.2,S)*(1-$(.85,1,S))*.75),this.P(y,"erode",.5*$(.6,1,S))})}for(let m=0;m<(n?2:4);m++){const p=3+m*(n?3:6),b=this.layer("slash_wisp_trail",(7-m*.5)*t,e,{color:_[(m+1)%3],intensity:1.05,distort:.05,noDepth:!0,spin:m*1.4});this.at(b,p,s,(w,x,P)=>{const A=$(0,1,x);this.S(b,1-.8*A),this.P(b,"spin",m*1.4+(m%2?-1:1)*(.06*(P-p)+3*A*A)),this.P(b,"alpha",$(0,.25,x)*(1-$(.9,1,x))*.7)})}this.well=n?{pos:e.clone(),reach:9,pull:[[0,0],[4,.1],[i,.45],[s-1,.7],[s,-.4],[s+8,0]],swirl:[[0,0],[4,.4],[i,2],[s-1,3.2],[s,0]],horizon:[[0,0],[4,.01],[s-1,.025],[s,0]]}:{pos:e.clone(),reach:5,pull:[[0,0],[6,.08],[i-8,.4],[i,.7],[s-1,1],[s,-.5],[s+12,0]],swirl:[[0,0],[6,.5],[i-10,2.2],[i,3.8],[s-1,5.2],[s,0]],horizon:[[0,0],[8,.015],[i,.03],[s-1,.04],[s,0]],zoom:[[0,0],[i,.03],[s-1,.05],[s,-.04],[s+10,0]],blur:[[0,0],[i-8,.04],[s-1,.1],[s,.05],[s+5,0]]},this.aberr=[[0,0],[i,.003],[s-1,.008],[s+1,n?.015:.028],[s+14,0]],this.hold(s,n?2:4),this.shakeAt(s,n?1.4:2.8),this.pop(s,e,n?1.2:2.2,n?10:16,n?2.4:3),this.sparksAt(s+1,e,n?40:90,n?.8:1.1,{emit_r:.3*t+.1,v0:1.6,v1:n?5:7.5,gravity:g(0,-1.5,0),damp:1.6,tex:"dot",size:.055}),n?this.shocks.push({pos:e.clone(),t0:s,dur:22,reach:.32,amp:.9}):(this.shocks.push({pos:e.clone(),t0:s,dur:30,reach:.6,amp:1}),this.shocks.push({pos:e.clone(),t0:s+7,dur:30,reach:.45,amp:.55}));for(let m=0;m<(n?3:5);m++){const p=m/(n?3:5)*Ut+.4,b=(n?.7:1.4)+m%2*.4,w=g(e.x+Math.cos(p)*b,e.y+.4*Math.sin(m*2.3),e.z+Math.sin(p)*b);this.imgFx("prism_sparkle",w,s+3+m*3,n?18:28,{size:n?.6:1,color:[T(1,.85,1),T(.6,.95,1),T(1,.9,.6)][m%3],intensity:2,s0:.5,s1:1.1,fin:.15,fout:.6,spinV:.01,flicker:!0,erode:.3})}this.lightPos=e.clone(),this.dark=n?[[0,1],[4,.8],[s-1,.72],[s+1,1.25],[s+14,1]]:[[0,1],[6,.6],[s-1,.48],[s+1,1.35],[s+20,.75],[a,1]]},buildGemPrismHorizon(){this.pal([T(1,.94,1),T(.95,.42,.78),T(.28,.78,1)]),this.total=176;const n=g(.8,1.85,0),t=46,e=54;this.slowmo(8,t,.55),this.slowmo(e,e+22,.45);const i=y=>y<e?1-.8*$(t,e-1,y):.2*(1-$(e,e+6,y))+$(e+4,e+34,y),s=y=>y<e?1:.45+.55*N(pt((y-e)/34,0,1));this.total+=this.slowExtra();const a=new J(new Be(.82,32,32),new Ei({color:131334,transparent:!0,opacity:1}));a.position.copy(n),a.renderOrder=2,this.root.add(a);const o=new Qt({uniforms:{time:k(0),alpha:k(0),intensity:k(2.3*qt)},vertexShader:"varying vec3 vN, vV; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`
        uniform float time, alpha, intensity;
        varying vec3 vN, vV;
        void main(){
          float fres = pow(1.0 - max(0.0, dot(normalize(vN), normalize(vV))), 2.8);
          float h = fres * 3.8 + time * 1.4;
          vec3 irid = 0.55 + 0.45 * cos(h + vec3(0.0, 2.094, 4.188));
          vec3 col = mix(vec3(1.0, 0.88, 0.55), irid, 0.72) * fres * intensity;
          gl_FragColor = vec4(col * alpha, fres * alpha);
        }`,transparent:!0,depthWrite:!1,blending:pe,toneMapped:!1}),r=new J(new Be(.96,32,32),o);r.position.copy(n),this.root.add(r),this.at({node:a},2,e+26,(y,E,M)=>{const S=N(pt((M-2)/18,0,1)),R=M>t?1-.35*$(t,e,M):1,I=1-$(e,e+22,M),D=Math.max(.001,S*R*(.25+.75*I));a.scale.setScalar(D),a.material.opacity=I,r.scale.setScalar(D*(1.02+.08*Math.sin(M*.4))),o.uniforms.time.value=M/$t,o.uniforms.alpha.value=S*I});const l=[],c=[{r:2.35,tube:.055,tilt:[.55,.2,.35],col:[1,.78,.35],spd:.09},{r:1.95,tube:.048,tilt:[-.8,.5,-.45],col:[.98,.32,.75],spd:-.12},{r:1.55,tube:.042,tilt:[.3,-.9,.85],col:[.25,.88,1],spd:.15}];for(let y=0;y<c.length;y++){const E=c[y],M=new Qt({uniforms:{time:k(0),alpha:k(0),col:k(new gt(...E.col)),intensity:k(2.2*qt)},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
          uniform float time, alpha, intensity; uniform vec3 col; varying vec2 vUv;
          void main(){
            float band = 0.45 + 0.55 * sin(vUv.x * 25.13 + time * 8.0);
            float pulse = 0.65 + 0.35 * sin(vUv.x * 6.283 - time * 4.5);
            float a = band * pulse * alpha;
            gl_FragColor = vec4(mix(col, vec3(1.0), band * 0.45) * intensity * a, a);
          }`,transparent:!0,depthWrite:!1,blending:pe,toneMapped:!1}),S=new J(new Ta(E.r,E.tube,12,72),M);S.position.copy(n),this.root.add(S),l.push({mesh:S,d:E,gm:M})}this.at({node:new Bt},4,e+28,(y,E,M)=>{const S=$(t-6,t+2,M),R=1-.38*$(t,e,M)+.85*N(pt((M-e)/14,0,1)),I=vt(pt((M-4)/(e+24),0,1),.12,.25);for(const D of l)D.mesh.visible=I>.01,D.mesh.rotation.set(D.d.tilt[0]*(1-S)+Math.PI*.46*S+M*D.d.spd*(1-S),D.d.tilt[1]*(1-S)+M*D.d.spd*1.4,D.d.tilt[2]*(1-S)+.18*S),D.mesh.scale.setScalar(R),D.gm.uniforms.time.value=M/$t,D.gm.uniforms.alpha.value=I});const h=new Qt({uniforms:{time:k(0),alpha:k(0),intensity:k(2.1*qt)},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
        uniform float time, alpha, intensity; varying vec2 vUv;
        void main(){
          vec2 p = vUv * 2.0 - 1.0;
          float r = length(p);
          float ang = atan(p.y, p.x);
          float ringMask = smoothstep(0.26, 0.36, r) * (1.0 - smoothstep(0.62, 0.98, r));
          float spiral = 0.5 + 0.5 * sin(ang * 5.0 - r * 14.0 + time * 9.0);
          float spiral2 = 0.5 + 0.5 * cos(ang * 8.0 + r * 9.0 - time * 6.5);
          float hot = exp(-pow((r - 0.38) * 7.5, 2.0));
          vec3 c1 = vec3(1.0, 0.72, 0.28);
          vec3 c2 = vec3(0.95, 0.28, 0.78);
          vec3 c3 = vec3(0.22, 0.85, 1.0);
          vec3 col = mix(mix(c2, c3, spiral2), c1, hot) * (0.45 + 0.75 * spiral + hot * 0.9);
          float a = ringMask * (0.35 + 0.65 * spiral) * alpha;
          gl_FragColor = vec4(col * intensity * a, a);
        }`,transparent:!0,depthWrite:!1,blending:pe,side:Me,toneMapped:!1}),d=new J(new Xt(7.2,7.2),h);d.position.copy(n),d.rotation.set(-Math.PI*.44,0,.18),this.root.add(d),this.at({node:d,mat:h},t-4,152,(y,E,M)=>{const S=.35+.85*N(pt((M-(t-4))/14,0,1))+.25*$(e,152,M);d.scale.setScalar(S*s(M)),h.uniforms.time.value=M/$t,h.uniforms.alpha.value=vt(E,.08,.32)*i(M)}),this.sparksAt(2,n,85,.75,{emit_r:3.1,radial:-5.8,v0:0,v1:.4,gravity:g(0,0,0),damp:.12,burst:.25,tex:"dot",size:.055}),this.hold(e,5),this.shakeAt(e,3.8),this.shocks.push({pos:n.clone(),t0:e,dur:36,reach:.95,amp:1.1}),this.shocks.push({pos:n.clone(),t0:e+7,dur:36,reach:.8,amp:.65}),this.shocks.push({pos:n.clone(),t0:e+15,dur:36,reach:.65,amp:.4}),this.pop(e,n,3.2,20,3.2);const f=new Qt({uniforms:{time:k(0),alpha:k(0),intensity:k(1.9*qt)},vertexShader:"varying vec3 vN, vV, vW; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vW = (modelMatrix * vec4(position,1.0)).xyz; gl_Position = projectionMatrix * mv; }",fragmentShader:`
        uniform float time, alpha, intensity; varying vec3 vN, vV, vW;
        void main(){
          float ndv = max(0.0, dot(normalize(vN), normalize(vV)));
          float fres = pow(1.0 - ndv, 2.0);
          vec3 rainbow = 0.55 + 0.45 * cos(fres * 4.5 + vW.y * 1.8 + time * 2.5 + vec3(0.0, 2.1, 4.2));
          vec3 col = mix(rainbow * 0.6, vec3(1.0, 0.96, 1.0), fres * 0.65) * intensity;
          gl_FragColor = vec4(col * alpha, (0.55 + 0.45 * fres) * alpha);
        }`,transparent:!0,depthWrite:!1,blending:pe,toneMapped:!1}),u=new us(.2,0),_=new Bt,v=ve(4207),m=[];for(let y=0;y<18;y++){const E=y/18*Ut+v.range(-.1,.1),M=2+y%3*.72,S=v.range(-.95,1.15),R=new J(u,f);R.scale.set(v.range(.65,1.15),v.range(1.25,2.1),v.range(.65,1.15)),_.add(R);const I=g(n.x+Math.cos(E)*M,Math.max(.35,n.y+S),n.z+Math.sin(E)*M);m.push({mesh:R,a:E,rad:M,yOff:S,endPos:I,spin:v.range(-.12,.12)})}this.at({node:_,mat:f},e,162,(y,E,M)=>{const S=N(pt((M-e)/18,0,1)),R=1-$(128,160,M);f.uniforms.time.value=M/$t,f.uniforms.alpha.value=R;for(const I of m){const D=I.a+(M-e)*.012,z=I.rad*S;I.mesh.position.set(n.x+Math.cos(D)*z,Math.max(.3,n.y+I.yOff*S+Math.sin(M*.1+I.a)*.12),n.z+Math.sin(D)*z),I.mesh.rotation.set(M*I.spin,M*I.spin*1.4,D)}}),this.sparksAt(e+1,n,130,1.25,{emit_r:.5,v0:2.2,v1:8.5,gravity:g(0,-1.5,0),damp:1.5,tex:"dot",size:.06}),h.uniforms.intensity.value=.8*qt;const p=new Bt;p.position.copy(n),p.rotation.set(Math.PI*.06,0,.18),this.root.add(p),[[T(.42,.18,.75),7.8,.004,0],[T(.12,.42,.62),6.6,-.006,2.1]].forEach(([y,E,M,S],R)=>{this.at(this.layer("nebula_wisp",E,g(0,-.02*R,0),{flat:!0,parent:p,color:y,intensity:1.1,distort:.05,gamma:.8}),8+R*6,160,(I,D,z)=>{this.P(I,"spin",S+z*M-$(t-10,e,z)*1.2*(R?-1:1)),this.S(I,(1.15-.3*$(10,e,z)+.45*N(pt((z-e)/30,0,1)))*s(z)),this.P(I,"alpha",vt(D,.15,.3)*.8*i(z))})}),[[T(1,.74,.32),5.2,.05,1.6,0],[T(.98,.3,.72),6,.034,1.2,1.3],[T(.3,.86,1),6.9,.022,1,2.6]].forEach(([y,E,M,S,R],I)=>{this.at(this.layer("accretion_disk",E,g(0,.01*I,0),{flat:!0,parent:p,color:y,intensity:S,distort:.03,gamma:1.2+.3*I}),t-8+I*2,156,(D,z,O)=>{this.P(D,"spin",R+(O-t)*M);const B=N(pt((O-(t-8))/16,0,1));this.S(D,(.35+.65*B+.35*$(e,156,O))*s(O)),this.P(D,"alpha",vt(z,.1,.35)*(I===0?1:.75)*(O<e?1:.5)*i(O)),this.P(D,"erode",.85*$(.65,1,z))})}),[[T(1,.93,.78),2.25,3,0],[T(.35,.85,1),2.6,1.6,.7],[T(1,.4,.8),2.95,1.2,1.9]].forEach(([y,E,M,S],R)=>{this.at(this.layer("photon_ring",E,n,{color:y,intensity:M,distort:.01,gamma:1.4,noDepth:!0}),4+R*3,e+22,(I,D,z)=>{const O=z>t?1-.3*$(t,e,z):1;this.S(I,(.6+.4*N(pt((z-4)/20,0,1)))*O*(1+.03*Math.sin(z*.35+S))*(1+1.6*N(pt((z-e)/18,0,1)))),this.P(I,"spin",z*.01*(R%2?-1:1)),this.P(I,"alpha",vt(D,.12,.28)*(z>e?1-$(e,e+22,z):1))})}),this.sparksAt(12,n,60,1.4,{emit_r:3.6,radial:-3.6,v0:.2,v1:.8,gravity:g(0,0,0),damp:.1,burst:.1,img:"light_star",size:.12,palette:[T(1,.9,.7),T(1,.5,.85),T(.5,.9,1)]});for(let y=0;y<7;y++){const E=y/7*Ut+.4,M=g(n.x+Math.cos(E)*(2.2+y%3*.6),n.y+.5*Math.sin(y*2.3),n.z+Math.sin(E)*(2.2+y%3*.6));this.imgFx("prism_sparkle",M,e+6+y*5,34,{size:1.3,color:[T(1,.85,1),T(.6,.95,1),T(1,.9,.6)][y%3],intensity:2.2,s0:.5,s1:1.1,fin:.15,fout:.6,spinV:.01,flicker:!0,erode:.3})}this.aberr=[[0,0],[t-6,.004],[e-1,.012],[e+1,.04],[e+20,.006],[e+50,0]],this.distortRing(t-10,n,3,22,.02),this.well={pos:n.clone(),pull:[[0,0],[8,.05],[t-10,.4],[t,.8],[e-1,1.25],[e,-.6],[e+6,-.25],[e+16,0]],swirl:[[0,0],[8,.6],[t-16,3.4],[t,6.4],[e-1,9],[e,0]],reach:1.1,horizon:[[0,0],[10,.02],[t,.045],[e-1,.06],[e,0]],zoom:[[0,0],[12,.02],[t,.07],[e-1,.1],[e,-.08],[e+12,0]],blur:[[0,0],[10,.03],[t-8,.09],[t,.14],[e-1,.2],[e,.12],[e+8,0]]};const w=this.camera,x=y=>y.clone().project(w),P=[T(.75,.5,1),T(1,.55,.85),T(.45,.85,1),T(.95,.85,1)];for(let y=0;y<18;y++){const E=3+y*37%41,M=16+y%4*3,S=y*2.399+.3,R=-.15+y*.618%1*1.2,I=7+y%5*1.1,D=g(n.x+Math.cos(S)*Math.cos(R)*I,n.y+Math.sin(R)*I*.75,n.z+Math.sin(S)*Math.cos(R)*I*.6),z=this.layer("smoke_wisp",6.5+y%3*1.5,D,{color:P[y%4],intensity:1.25,distort:.06,noDepth:!0,gamma:1.1}),O=y%2?1:-1;this.at(z,E,Math.min(E+M,e),(B,Z,Y)=>{const nt=Z*Z,ct=O*nt*1.6,Ct=D.clone().sub(n);Ct.applyAxisAngle(g(0,1,0),ct);const Wt=n.clone().addScaledVector(Ct,1-nt*.97);z.node.position.copy(Wt);const Kt=x(Wt),Q=x(n),ot=Math.atan2(Q.y-Kt.y,(Q.x-Kt.x)*(w.aspect||1.6));this.P(z,"spin",ot-Math.PI/2);const At=1-.75*nt;this.S(z,At*(1+.5*Z)),this.P(z,"alpha",$(0,.2,Z)*(1-$(.85,1,Z))*.8),this.P(z,"erode",.5*$(.6,1,Z))})}for(let y=0;y<6;y++){const E=6+y*6,M=this.layer("slash_wisp_trail",7.5-y*.4,n,{color:P[(y+1)%4],intensity:1.1,distort:.05,noDepth:!0,spin:y*1.1});this.at(M,E,e,(S,R,I)=>{const D=$(0,1,R);this.S(M,1-.8*D),this.P(M,"spin",y*1.1+(y%2?-1:1)*(.05*(I-E)+3*D*D)),this.P(M,"alpha",$(0,.25,R)*(1-$(.9,1,R))*.75),this.P(M,"erode",.4*$(.5,1,R))})}const A=g(n.x,.05,n.z);for(let y=0;y<14;y++){const E=y*(Ut/14)+.2,M=8+y%5*6,S=5.5+y%3,R=this.layer("slash_streaks",2.4,A,{flat:!0,stretch:1.6,color:P[y%3],intensity:.6,distort:.03});R.node.rotation.set(-Math.PI/2,0,-E),this.at(R,M,Math.min(M+24,e),(I,D)=>{const z=D*D,O=S*(1-.92*z);R.node.position.set(A.x+Math.cos(E)*O,.05,A.z+Math.sin(E)*O),this.S(R,.6+.6*D,.5,1),this.P(R,"alpha",$(0,.2,D)*(1-$(.8,1,D))*.7)})}this.sparksAt(6,n,120,1.2,{emit_r:7.5,radial:-7.5,v0:.2,v1:.6,gravity:g(0,0,0),damp:.05,burst:.4,img:"light_star",size:.1,palette:[T(1,.9,1),T(.8,.6,1),T(.5,.9,1)]}),this.lightPos=n.clone(),this.dark=[[0,1],[10,.45],[e-1,.35],[e+1,1.45],[e+24,.65],[166,1]]},buildGemOrigamiGale(){this.pal([T(1,.96,.85),T(.98,.72,.22),T(.88,.18,.16)]),this.total=172;const n=g(1.1,.04,0),t=82,e=new we;e.setAttribute("position",new Ye(new Float32Array([0,0,.34,-.07,.04,0,.07,.04,0,0,0,-.32,.07,.04,0,-.07,.04,0,0,.11,.24,0,0,.34,0,.04,0]),3)),e.computeVertexNormals();const i=new we;i.setAttribute("position",new Ye(new Float32Array([0,.02,.14,-.44,.06,-.04,0,.02,-.16]),3)),i.computeVertexNormals();const s=new we;s.setAttribute("position",new Ye(new Float32Array([0,.02,.14,0,.02,-.16,.44,.06,-.04]),3)),s.computeVertexNormals();const a=new an({color:"#fff5e4",emissive:T(.95,.62,.18),emissiveIntensity:.45,roughness:.55,side:Me,transparent:!0,opacity:1,flatShading:!0}),o=new an({color:"#ffe8c8",emissive:T(.95,.26,.16),emissiveIntensity:.65,roughness:.45,side:Me,transparent:!0,opacity:1,flatShading:!0}),r=Ze("paper_fold"),l=(b,w,x)=>new Qt({uniforms:{paper:k(r),base:k(b),tip:k(w),rim:k(x),alpha:k(1),intensity:k(1)},vertexShader:"varying vec3 vP, vN, vV; void main(){ vP = position; vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`
        uniform sampler2D paper; uniform vec3 base, tip, rim; uniform float alpha, intensity;
        varying vec3 vP, vN, vV;
        void main(){
          vec3 n = normalize(vN);
          float tipK = smoothstep(0.04, 0.34, abs(vP.x));
          vec3 c = mix(base, tip, tipK);
          float fib = texture2D(paper, vP.xz * 2.6 + vec2(0.31, 0.17)).a;
          float shade = 0.42 + 0.48 * abs(dot(n, normalize(vec3(0.4, 0.9, 0.3))));      // the folds catch the light differently
          vec3 col = c * shade * (0.9 + 0.25 * fib);
          col += rim * smoothstep(0.55, 0.95, fib) * 1.4;                            // gold-leaf flecks
          float fres = pow(1.0 - abs(dot(n, normalize(vV))), 2.5);
          col += rim * fres * 0.7;                                                   // thin gold edge
          col += rim * smoothstep(0.85, 1.0, tipK) * 0.35;                           // gilded wing tips
          gl_FragColor = vec4(col * intensity, alpha);
        }`,side:Me,transparent:!0,depthWrite:!0}),c=[l(T(1,.86,.68),T(.82,.1,.08),T(1,.72,.26)),l(T(.98,.72,.3),T(.85,.32,.06),T(1,.9,.55)),l(T(.09,.07,.1),T(.16,.08,.12),T(1,.72,.26))],h=new Bt;this.root.add(h);const d=ve(5190),f=[];for(let b=0;b<42;b++){const w=new Bt,x=c[b%7===3?2:b%3===1?1:0],P=new J(e,x),A=new J(i,x),y=new J(s,x);w.add(P,A,y);const E=d.range(.75,1.35);w.scale.setScalar(E),h.add(w),f.push({g:w,wL:A,wR:y,helix:b%2,a0:b/42*Ut*2,rad0:d.range(1.6,3.2),h0:d.range(.25,2.8),ph:d.range(0,Ut),flapSpd:d.range(.45,.72),burstDir:g(Math.cos(b*2.399),d.range(.2,1.1),Math.sin(b*2.399)).normalize(),burstSpd:d.range(2.2,5.4),spd:d.range(.82,1.2),wob:d.range(.6,1.4),prev:g(),has:!1})}this.at({node:h},2,160,(b,w,x)=>{const P=N(pt((x-2)/14,0,1)),A=$(t-14,t,x),y=Math.max(0,(x-t)/$t),E=1-$(126,158,x);a.opacity=P*E,o.opacity=P*E;for(const O of c)O.uniforms.alpha.value=P*E;const M=(O,B,Z)=>{const Y=N(pt((B-2)/14,0,1)),nt=$(t-14,t,B);if(B<t){const Kt=O.a0+B*(.065+.05*nt)*O.spd+O.helix*Math.PI,Q=Math.sin(B*.07*O.spd+O.ph)*.45*O.wob,ot=(O.rad0+Q)*(.4+.6*Y)*(1-.88*nt),At=.2+O.h0*(1-.55*nt)+Math.sin(B*.09*O.spd+O.ph*1.7)*.35+B/t*.8*(1-nt);return Z.set(n.x+Math.cos(Kt)*ot,At,n.z+Math.sin(Kt)*ot)}const ct=(B-t)/$t,Ct=N(pt(ct/1.1,0,1))*O.burstSpd,Wt=Math.sin(ct*3+O.ph)*.35*Math.min(1,ct);return Z.set(n.x+O.burstDir.x*Ct+O.burstDir.z*Wt,Math.max(.15,1.15+O.burstDir.y*Ct*.8-ct*ct*.45+Math.sin(ct*4+O.ph)*.12),n.z+O.burstDir.z*Ct-O.burstDir.x*Wt)},S=g(),R=g(),I=g(),D=g(),z=g();for(const O of f){const Z=((x*O.flapSpd*O.spd+O.ph)%Ut+Ut)%Ut,Y=Z<Ut*.4?Math.cos(Z/(Ut*.4)*Math.PI):-Math.cos((Z-Ut*.4)/(Ut*.6)*Math.PI),nt=x<t?.75+.25*A:.35+.5*Math.exp(-y*1.5);M(O,x,S),M(O,x-1,R),M(O,x-2,I),D.copy(S).sub(R),z.copy(R).sub(I);const ct=Math.atan2(D.x,D.z),Ct=Math.atan2(z.x,z.z),Wt=(ct-Ct+Math.PI*3)%Ut-Math.PI,Kt=-Math.atan2(D.y,Math.hypot(D.x,D.z)+1e-4)*.8,Q=pt(-Wt*8,-.85,.85);O.g.position.copy(S),O.g.rotation.set(Kt,ct,Q+Math.sin(x*.05+O.ph)*.1,"YXZ");const ot=Y*nt;O.wL.rotation.z=ot,O.wR.rotation.z=-ot}});const u=(b,w,x)=>{const A=[],y=[],E=[];for(let S=0;S<=96;S++){const R=S/96,I=b+R*Ut*2.2,D=w*(1.15-.55*R),z=.15+R*x,O=.34*Math.sin(R*Math.PI),B=Math.cos(I)*D,Z=Math.sin(I)*D;if(A.push(B,z-O,Z,B,z+O,Z),y.push(R,0,R,1),S<96){const Y=S*2;E.push(Y,Y+1,Y+2,Y+1,Y+3,Y+2)}}const M=new we;return M.setAttribute("position",new ie(A,3)),M.setAttribute("uv",new ie(y,2)),M.setIndex(E),M},_=new Qt({uniforms:{time:k(0),alpha:k(0),reveal:k(0),intensity:k(2*qt),brushTex:k(Ze("ink_ribbon"))},vertexShader:`uniform float time; varying vec2 vUv; void main(){ vUv = uv;
        vec3 p = position;
        // silk: a travelling wave along the ribbon + the free edge flutters more than the inner edge
        p.y += sin(uv.x * 14.0 - time * 7.0) * 0.16 + sin(uv.x * 31.0 - time * 11.0) * 0.05 * uv.y;
        p.xz *= 1.0 + sin(uv.x * 9.0 - time * 5.0) * 0.06;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }`,fragmentShader:`
        uniform float time, alpha, reveal, intensity; uniform sampler2D brushTex; varying vec2 vUv;
        void main(){
          float head = smoothstep(reveal, reveal - 0.15, vUv.x);
          float tail = smoothstep(0.0, 0.18, vUv.x);
          float edge = sin(vUv.y * 3.14159);
          // painted dry-brush stroke: split bristles and ragged edges instead of a smooth sine band
          float brush = texture2D(brushTex, vec2(vUv.x * 2.5 - time * 0.35, 0.2 + vUv.y * 0.6)).a;
          float vein = exp(-pow((vUv.y - 0.5) * 7.0, 2.0));
          vec3 ink = vec3(0.06, 0.04, 0.07);
          vec3 gold = vec3(1.0, 0.74, 0.22) * intensity;
          vec3 verm = vec3(0.95, 0.2, 0.14) * intensity * 0.85;
          vec3 col = mix(ink, mix(verm, gold, vein), vein * 0.92 + 0.18);
          float a = head * tail * smoothstep(0.05, 0.45, edge) * brush * alpha;
          gl_FragColor = vec4(col, a * 0.92);
        }`,transparent:!0,depthWrite:!1,side:Me,toneMapped:!1}),v=new Bt;v.position.set(n.x,0,n.z),v.add(new J(u(0,2.35,3.6),_)),v.add(new J(u(Math.PI,2.15,3.4),_)),this.root.add(v),this.at({node:v,mat:_},8,t+18,(b,w,x)=>{const P=$(t-14,t,x);v.rotation.y=x*.075,v.scale.set(1-.72*P,1-.3*P,1-.72*P),_.uniforms.time.value=x/$t,_.uniforms.reveal.value=N(pt((x-8)/26,0,1)),_.uniforms.alpha.value=1-$(t-2,t+16,x)});for(let b=0;b<6;b++){const w=b*1.05,x=this.layer("wind_gust",2.2,g(n.x+Math.cos(w)*2,.8+b%3*.8,n.z+Math.sin(w)*2),{color:b%2?T(.95,.35,.18):T(1,.8,.4),intensity:1.2,distort:.05,noDepth:!0,stretch:1.8}),P=x.node.position.clone();this.at(x,10+b*10,10+b*10+34,(A,y,E)=>{const M=w+(E-10)*.07;x.node.position.set(n.x+Math.cos(M)*2,P.y+y*.6,n.z+Math.sin(M)*2),this.P(x,"spin",-.3+.2*Math.sin(E*.1+b)),this.S(x,.7+.5*y,1,1),this.P(x,"alpha",Math.sin(Math.PI*y)*.55),this.P(x,"erode",.85*$(.5,1,y))})}this.hold(t,5),this.shakeAt(t,3.5),this.distortRing(t,g(n.x,1,n.z),5,26,-.03),this.pop(t,g(n.x,1.05,n.z),2.8,18,3);const m=new Qt({uniforms:{time:k(0),alpha:k(0),expand:k(0),intensity:k(2*qt)},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
        uniform float time, alpha, expand, intensity; varying vec2 vUv;
        void main(){
          vec2 p = vUv * 2.0 - 1.0;
          float r = length(p);
          float ang = atan(p.y, p.x);
          float pleats = 0.55 + 0.45 * abs(sin(ang * 14.0));
          float ring = smoothstep(0.08, 0.22, r) * (1.0 - smoothstep(0.72, 0.98, r));
          float rim = exp(-pow((r - 0.86) * 14.0, 2.0));
          vec3 col = mix(vec3(0.95, 0.22, 0.14), vec3(1.0, 0.82, 0.32), pleats * 0.75 + rim * 0.6);
          float a = (ring * pleats * 0.68 + rim * 0.9) * alpha;
          gl_FragColor = vec4(col * intensity * a, a);
        }`,transparent:!0,depthWrite:!1,blending:pe,side:Me,toneMapped:!1}),p=new J(new Xt(7,7),m);p.rotation.x=-Math.PI/2,p.position.set(n.x,.04,n.z),this.root.add(p),this.at({node:p,mat:m},t,162,(b,w,x)=>{const P=.18+.92*N(pt((x-t)/16,0,1));p.scale.setScalar(P),p.rotation.z=(x-t)*.012,m.uniforms.time.value=x/$t,m.uniforms.expand.value=P,m.uniforms.alpha.value=vt(w,.04,.38)}),this.sparksAt(t+1,g(n.x,1,n.z),120,1.3,{emit_r:.6,v0:2,v1:7.5,gravity:g(0,-2.5,0),damp:1.4,tex:"dot",size:.06}),m.uniforms.intensity.value=.55*qt,[[T(1,.74,.28),6.2,.012,.55],[T(.9,.16,.1),7,-.008,.45]].forEach(([b,w,x,P],A)=>{const y=this.groundTex("gold_fan_sigil",w,g(n.x,.05+.01*A,n.z),{color:b,intensity:P});this.at(y,t+A*2,160,(E,M,S)=>{this.S(y,.2+.85*N(pt((S-t)/14,0,1))),this.P(y,"spin",(S-t)*x),this.P(y,"reveal",1.2),this.P(y,"alpha",vt(M,.05,.4)*(A?.7:1)),this.P(y,"erode",.9*$(.6,1,M))})}),this.imgFx("ink_splash",g(n.x,.07,n.z),t,40,{size:4.2,flat:!0,color:T(.9,.18,.12),intensity:1.8,s0:.3,s1:1.15,grow:.25,fin:.03,fout:.55,spin0:.6}),this.imgFx("ink_splash",g(n.x,1.1,n.z),t+1,22,{size:3,color:T(1,.8,.35),intensity:2.2,s0:.25,s1:1.2,grow:.3,fin:.03,fout:.6,noDepth:!0}),this.sparksAt(t+1,g(n.x,1,n.z),46,2.6,{emit_r:.6,v0:2.5,v1:6,gravity:g(0,-1.2,0),damp:1.8,img:"paper_scraps",size:.3,spin:160,mix:!0,c0:T(1,.95,.86),c1:T(.98,.9,.78),c2:T(.9,.78,.62),a0:1,a1:.9}),this.sparksAt(t+2,g(n.x,1.2,n.z),60,2.4,{emit_r:.8,v0:1.5,v1:5.5,gravity:g(0,-.9,0),damp:1.6,img:"gold_leaf_flakes",size:.26,spin:200,c0:T(1.6,1.25,.6),c1:T(1.2,.85,.3),c2:T(.8,.45,.12)}),this.sparksAt(14,g(n.x,1.4,n.z),40,3,{shape:"ring",emit_r:2.4,v0:.2,v1:.8,gravity:g(0,.15,0),damp:.3,burst:.1,img:"gold_leaf_flakes",size:.18,spin:120,c0:T(1.4,1.1,.5),c1:T(1.1,.8,.3),c2:T(.7,.4,.1)}),this.lightPos=g(n.x,2,n.z),this.dark=[[0,1],[10,.65],[t-1,.52],[t+1,1.42],[t+26,.82],[164,1]]},buildGemAbyssalLeviathan(){this.pal([T(.88,1,.98),T(.18,1,.78),T(.05,.48,.92)]),this.total=176;const n=g(1.1,.03,0),t=34,e=88,i=new Qt({uniforms:{time:k(0),alpha:k(0),intensity:k(1.95*qt)},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
        uniform float time, alpha, intensity; varying vec2 vUv;
        void main(){
          vec2 p = vUv * 2.0 - 1.0;
          float r = length(p);
          float ang = atan(p.y, p.x);
          float mask = 1.0 - smoothstep(0.68, 0.98, r);
          float swirl = sin(ang * 4.0 + r * 12.0 - time * 5.2) * 0.5 + 0.5;
          float caustic = pow(abs(sin(ang * 7.0 - r * 16.0 + time * 4.0) * cos(r * 10.0 - time * 3.0)), 1.6);
          float rim = exp(-pow((r - 0.78) * 10.0, 2.0));
          vec3 abyss = vec3(0.01, 0.09, 0.16);
          vec3 mint = vec3(0.18, 1.0, 0.78) * intensity;
          vec3 cyan = vec3(0.1, 0.65, 1.0) * intensity;
          vec3 col = abyss + mix(cyan, mint, swirl) * (caustic * 0.95 + rim * 0.85);
          float a = mask * (0.45 + 0.55 * (caustic + rim)) * alpha;
          gl_FragColor = vec4(col, clamp(a, 0.0, 0.95));
        }`,transparent:!0,depthWrite:!1,side:Me,toneMapped:!1}),s=new J(new Xt(6.4,6.4),i);s.rotation.x=-Math.PI/2,s.position.copy(n),this.root.add(s),this.at({node:s,mat:i},2,166,(Nt,yt,lt)=>{const mt=N(pt((lt-2)/18,0,1)),wt=1-$(136,166,lt);s.scale.setScalar(Math.max(.01,mt*(.25+.75*wt))),i.uniforms.time.value=lt/$t,i.uniforms.alpha.value=mt*wt});const a=new Qt({uniforms:{time:k(0),alpha:k(0),intensity:k(2*qt)},vertexShader:"varying vec3 vN, vV; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`
        uniform float time, alpha, intensity; varying vec3 vN, vV;
        void main(){
          float fres = pow(1.0 - max(0.0, dot(normalize(vN), normalize(vV))), 2.4);
          vec3 col = mix(vec3(0.15, 0.85, 1.0), vec3(0.4, 1.0, 0.85), 0.5 + 0.5 * sin(fres * 6.0 + time * 3.0)) * intensity;
          gl_FragColor = vec4(col * fres * alpha, fres * alpha);
        }`,transparent:!0,depthWrite:!1,blending:pe,toneMapped:!1}),o=new Be(.16,16,16),r=new Bt;this.root.add(r);const l=ve(6621),c=[];for(let Nt=0;Nt<16;Nt++){const yt=new J(o,a);yt.scale.setScalar(l.range(.55,1.65)),r.add(yt),c.push({m:yt,a:l.range(0,Ut),r:l.range(.4,2.3),vy:l.range(.8,2.1),ph:l.range(0,3)})}this.at({node:r,mat:a},6,155,(Nt,yt,lt)=>{a.uniforms.time.value=lt/$t,a.uniforms.alpha.value=vt(yt,.1,.28);const mt=(lt-6)/$t;for(const wt of c){const ut=(mt*wt.vy+wt.ph)%3.4;wt.m.position.set(n.x+Math.cos(wt.a+mt)*wt.r,ut,n.z+Math.sin(wt.a+mt)*wt.r)}});const h=new Qt({uniforms:{time:k(0),alpha:k(0),intensity:k(2.2*qt)},vertexShader:"varying vec3 vN, vV; varying vec2 vUv; void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`
        uniform float time, alpha, intensity; varying vec3 vN, vV; varying vec2 vUv;
        void main(){
          float fres = pow(1.0 - max(0.0, dot(normalize(vN), normalize(vV))), 1.8);
          float scaleWave = 0.55 + 0.45 * sin(vUv.y * 26.0 - time * 11.0);
          vec3 deep = vec3(0.04, 0.42, 0.88);
          vec3 bio = vec3(0.24, 1.0, 0.82);
          vec3 col = mix(deep, bio, fres * 0.75 + scaleWave * 0.35) * intensity;
          gl_FragColor = vec4(col * alpha, (0.48 + 0.52 * fres) * alpha);
        }`,transparent:!0,depthWrite:!1,blending:pe,toneMapped:!1}),d=new Bt;this.root.add(d);const f=26,u=[],_=new us(.36,1),v=new ls(.14,.58,4);for(let Nt=0;Nt<f;Nt++){const yt=Nt/(f-1),lt=Nt===0?1.25:Math.sin(Math.pow(1-yt,.75)*Math.PI*.88)*1.05+.18,mt=new Bt,wt=new J(_,h);if(wt.scale.set(lt,lt*.9,lt*1.45),mt.add(wt),Nt>0&&Nt<f-2&&Nt%2===1){const ut=new J(v,h);ut.position.set(0,lt*.42,0),ut.rotation.x=-.55,ut.scale.setScalar(lt*.85),mt.add(ut)}if(Nt===0){const ut=new J(v,h);ut.position.set(-.22,.25,-.2),ut.rotation.set(-.9,0,.35);const F=new J(v,h);F.position.set(.22,.25,-.2),F.rotation.set(-.9,0,-.35),mt.add(ut,F)}d.add(mt),u.push({g:mt,lag:Nt*.032})}const m=Nt=>{const yt=pt(Nt,-.2,1.2),lt=.6,mt=4.7;let wt;yt<=lt?wt=Math.sin(pt(yt,0,lt)/lt*Math.PI*.5):wt=Math.cos((pt(yt,lt,1)-lt)/(1-lt)*Math.PI*.5),wt=-.9+wt*mt+(yt<0?yt*4:0)+(yt>1?-(yt-1)*4:0);const ut=2.2+yt*Ut*1.55,F=.45+1*$(0,.3,yt)-1.05*$(.7,1,yt);return g(n.x+Math.cos(ut)*F*1.15,wt,n.z+Math.sin(ut)*F)},p=64,b=14,w=.8,x=new we,P=new Float32Array((p+1)*(b+1)*3),A=[],y=[];for(let Nt=0;Nt<=p;Nt++)for(let yt=0;yt<=b;yt++)if(A.push(Nt/p,yt/b),Nt<p&&yt<b){const lt=Nt*(b+1)+yt,mt=lt+b+1;y.push(lt,mt,lt+1,mt,mt+1,lt+1)}x.setAttribute("position",new Ye(P,3)),x.setAttribute("uv",new ie(A,2)),x.setIndex(y);const E=new Qt({uniforms:{time:k(0),alpha:k(0),intensity:k(1.9*qt),skin:k(Ze("water_dragon_skin")),flow:k(Ze("water_flow"))},vertexShader:"varying vec3 vN, vV, vW; varying vec2 vUv; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; vec4 mv = viewMatrix * w; vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`
        uniform float time, alpha, intensity; uniform sampler2D skin, flow;
        varying vec3 vN, vV, vW; varying vec2 vUv;
        void main(){
          float fres = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 1.6);
          float sc = texture2D(skin, vec2(vUv.x * 7.0 - time * 0.25, vUv.y)).a;           // scales ride along the body
          float fl = texture2D(flow, vec2(vUv.x * 5.0 - time * 1.4, vUv.y * 1.3)).a;       // water rushing tail-wards
          float fl2 = texture2D(flow, vec2(vUv.x * 3.0 - time * 0.8 + 0.37, vUv.y * 0.9 + 0.5)).a;
          vec3 deep = vec3(0.02, 0.26, 0.62), bio = vec3(0.2, 1.0, 0.8), foam = vec3(0.85, 1.0, 1.0);
          vec3 col = deep * 0.35 + bio * (sc * 0.55 + fres * 0.85) + foam * (fl * 0.55 + fl2 * 0.25) * (0.4 + fres);
          float tail = smoothstep(1.0, 0.72, vUv.x);                                     // tail dissolves into water
          float under = smoothstep(-0.25, 0.15, vW.y);                                   // rises out of the pool
          float a = (0.16 + 0.42 * sc + 0.7 * fres + 0.35 * fl) * tail * under * alpha;
          gl_FragColor = vec4(col * intensity * a, a);
        }`,transparent:!0,depthWrite:!1,blending:pe,side:Me,toneMapped:!1}),M=E.clone();M.fragmentShader=E.fragmentShader.replace("float tail = smoothstep(1.0, 0.72, vUv.x);","float tail = 1.0;"),M.uniforms.skin.value=E.uniforms.skin.value,M.uniforms.flow.value=E.uniforms.flow.value;const S=new Bt,R=(Nt,yt,lt,mt,wt,ut,F,C=0,q=0,et=0)=>{const st=new J(Nt,M);return st.position.set(yt,lt,mt),st.scale.set(wt,ut,F),st.rotation.set(C,q,et),S.add(st),st};R(new Be(.3,18,14),0,.02,-.05,1,.8,1.35),R(new Ne(.1,.2,.55,14),0,0,.4,1.1,1,.7,Math.PI/2),R(new Be(.11,12,10),0,0,.67,1.15,.75,.8);const I=new Bt;I.position.set(0,-.1,.08),S.add(I);const D=new J(new Ne(.07,.15,.55,12),M);D.position.set(0,-.02,.3),D.rotation.x=Math.PI/2,D.scale.set(1,1,.55),I.add(D);const z=new ls(.05,.75,8);z.translate(0,.37,0),R(z,-.14,.2,-.12,1,1,1,-1.15,0,.32),R(z,.14,.2,-.12,1,1,1,-1.15,0,-.32);const O=new ls(.07,.4,6);O.translate(0,.2,0);for(let Nt=0;Nt<3;Nt++)R(O,0,.22-Nt*.02,-.18-Nt*.16,1,1.1-Nt*.2,1,-.9,0,0);const B=[],Z=new Ne(.008,.02,.9,5);Z.translate(0,-.45,0),[[-1,.3],[1,1.7]].forEach(([Nt,yt])=>{const lt=new J(Z,M);lt.position.set(.12*Nt,-.02,.5),S.add(lt),B.push({m:lt,rx:-1.9,ry:.5*Nt,ph:yt})});const Y=new Qt({uniforms:{alpha:k(0)},vertexShader:"void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform float alpha; void main(){ gl_FragColor = vec4(vec3(0.7, 1.0, 0.9) * 3.0 * alpha, alpha); }",transparent:!0,depthWrite:!1,blending:pe,toneMapped:!1});[-1,1].forEach(Nt=>{const yt=new J(new Be(.045,10,8),Y);yt.position.set(.15*Nt,.1,.16),S.add(yt)}),S.visible=!1;const nt=new Qt({uniforms:{map:k(Ze("water_dragon_head")),flow:k(Ze("water_flow")),time:k(0),alpha:k(0),ang:k(0),flip:k(1),col:k(T(.45,.9,1)),intensity:k(2.8*qt)},vertexShader:`uniform float ang, flip; varying vec2 vUv; void main(){ vUv = uv;
        vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        vec2 p = position.xy * vec2(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz));
        p.y *= flip;
        float c = cos(ang), s = sin(ang);
        mv.xy += vec2(c * p.x - s * p.y, s * p.x + c * p.y);
        gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D map, flow; uniform float time, alpha, intensity; uniform vec3 col; varying vec2 vUv;
        void main(){
          vec2 w = vec2(texture2D(flow, vUv * 1.4 + vec2(-time * 0.4, time * 0.12)).a, texture2D(flow, vUv * 1.4 + vec2(0.37 - time * 0.3, 0.71)).a) - 0.5;
          float a = texture2D(map, vUv + w * 0.012).a;
          float hi = smoothstep(0.5, 1.0, a);
          float shimmer = 0.85 + 0.3 * texture2D(flow, vUv * 2.0 + vec2(-time * 0.6, 0.0)).a;
          vec3 c = mix(col, vec3(0.85, 1.0, 1.0), hi * 0.75) * intensity * shimmer;
          gl_FragColor = vec4(c * a * alpha, a * alpha);
        }`,transparent:!0,depthWrite:!1,blending:pe,side:Me,toneMapped:!1}),ct=4.2,Ct=new Xt(ct,ct);Ct.translate(ct*(.5-.36),ct*(.5-.52),0);const Wt=new J(Ct,nt);Wt.frustumCulled=!1,Wt.renderOrder=3,Wt.visible=!1,this.root.add(Wt);const Kt=this.camera,Q=new J(x,E);Q.frustumCulled=!1,this.root.add(Q);const ot=g(0,1,0),At=g(),dt=g(),Mt=g(),It=g();this.at({node:d,mat:h},t-2,e+26,(Nt,yt,lt)=>{const mt=(lt-t)/(e-t),wt=mt+.075*Math.sin(pt(mt,0,1)*Ut),ut=1-$(e+14,e+26,lt);h.uniforms.time.value=lt/$t,h.uniforms.alpha.value=ut,E.uniforms.time.value=lt/$t,E.uniforms.alpha.value=ut;for(const C of u)C.g.visible=!1;const F=m(wt);S.visible=!1,Wt.visible=wt>-.04&&wt<1.06&&F.y>-.3,Wt.position.copy(m(wt-.01));{const C=m(wt-.035).project(Kt),q=m(wt+.045).project(Kt),et=(q.x-C.x)*(Kt.aspect||1.6),st=q.y-C.y,it=Math.hypot(et,st)+1e-5,kt=pt(et/it*3,-1,1);nt.uniforms.flip.value=Math.sign(kt||1)*(.25+.75*Math.abs(kt)),nt.uniforms.ang.value=Math.atan2(st,et)+Math.sin(lt*.21)*.08,Wt.scale.setScalar(1+.04*Math.sin(lt*.17))}nt.uniforms.time.value=lt/$t,nt.uniforms.alpha.value=ut,S.position.copy(F),S.lookAt(m(wt+.02)),S.scale.setScalar(2.2),S.rotateZ(Math.sin(lt*.21)*.25),I.rotation.x=.12+.28*Math.max(0,Math.sin(lt*.17));for(const C of B)C.m.rotation.set(C.rx+Math.sin(lt*.25+C.ph)*.35,C.ry+Math.cos(lt*.2+C.ph)*.3,0);Y.uniforms.alpha.value=ut,M.uniforms.time.value=lt/$t,M.uniforms.alpha.value=ut;for(let C=0;C<=p;C++){const q=C/p,et=wt-.03-q*w,st=m(pt(et,-.05,1.05));At.copy(m(pt(et+.01,-.05,1.06))).sub(st).normalize(),Mt.crossVectors(At,ot).normalize(),Mt.lengthSq()<1e-4&&Mt.set(1,0,0),dt.crossVectors(Mt,At).normalize();const it=Math.sin(q*11-lt*.42)*.22*q;It.copy(st).addScaledVector(Mt,it);const kt=(.55*Math.pow(1-q,.6)+.05)*(1+.12*Math.sin(q*18-lt*.3));for(let _t=0;_t<=b;_t++){const Lt=_t/b*Ut,fe=Math.cos(Lt),ht=Math.sin(Lt),Dt=(C*(b+1)+_t)*3;P[Dt]=It.x+(dt.x*fe+Mt.x*ht)*kt,P[Dt+1]=It.y+(dt.y*fe+Mt.y*ht)*kt,P[Dt+2]=It.z+(dt.z*fe+Mt.z*ht)*kt}}x.attributes.position.needsUpdate=!0,x.computeVertexNormals()}),this.sparksAt(t+6,g(n.x,2.4,n.z),50,1.4,{emit_r:1.6,v0:.8,v1:3,gravity:g(0,-6,0),damp:.6,burst:.1,img:"water_droplets",size:.22,spin:40,c0:T(.8,1.6,1.6),c1:T(.3,1.1,1.2),c2:T(.1,.5,.9)});const zt=new Qt({uniforms:{time:k(0),alpha:k(0),intensity:k(2.1*qt)},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
        uniform float time, alpha, intensity; varying vec2 vUv;
        void main(){
          float crown = 0.5 + 0.5 * sin(vUv.x * 50.26 + time * 4.0);
          float tips = smoothstep(vUv.y, vUv.y - 0.18, 0.35 + 0.62 * crown);
          float baseFade = smoothstep(0.0, 0.15, vUv.y);
          vec3 col = mix(vec3(0.08, 0.58, 0.96), vec3(0.75, 1.0, 0.96), vUv.y * 0.8 + crown * 0.25) * intensity;
          float a = tips * baseFade * alpha;
          gl_FragColor = vec4(col * a, a * 0.9);
        }`,transparent:!0,depthWrite:!1,blending:pe,side:Me,toneMapped:!1}),ue=new Ne(2.3,1,2.2,40,1,!0);ue.translate(0,1.1,0);const Jt=new J(ue,zt);Jt.position.set(n.x,.02,n.z),this.root.add(Jt),this.at({node:Jt,mat:zt},t,e+38,(Nt,yt,lt)=>{const mt=lt>=t&&lt<t+24?(lt-t)/24:-1,wt=lt>=e&&lt<e+36?(lt-e)/36:-1,ut=wt>=0?wt:mt,F=wt>=0?1.35:.85;if(Jt.visible=!1,Jt.visible){const C=(.45+.95*N(ut))*F,q=Math.sin(ut*Math.PI)*1.25*F;Jt.scale.set(C,Math.max(.05,q),C),zt.uniforms.time.value=lt/$t,zt.uniforms.alpha.value=Math.sin(ut*Math.PI)}}),zt.uniforms.intensity.value=.1*qt;const Re=(Nt,yt,lt)=>{[[T(.08,.45,1),1.25,1.2],[T(.25,1,.85),1,1.8],[T(.9,1,1),.8,2.4]].forEach(([mt,wt,ut],F)=>{const C=this.layer("water_crown_splash",4.2*wt*lt,g(n.x,1*lt*wt,n.z),{color:mt,intensity:ut,distort:.03+.02*F,gamma:1+.3*F,noDepth:F===2});this.at(C,Nt+F,Nt+yt,(q,et,st)=>{const it=N(pt(et/.35,0,1));C.node.scale.set(.5+.6*it,.25+.85*it-.25*$(.6,1,et),1),C.node.position.y=.95*lt*wt*(.3+.7*it)-.4*$(.55,1,et),this.P(C,"alpha",$(0,.06,et)*(1-$(.45,1,et))),this.P(C,"erode",.9*$(.4,1,et))})})};Re(t,26,.7),Re(e,40,1.15),this.sparksAt(e+1,g(n.x,.6,n.z),70,1.6,{emit_r:1.2,v0:3,v1:7,gravity:g(0,-7,0),damp:.8,img:"water_droplets",size:.26,spin:60,c0:T(.9,1.6,1.6),c1:T(.3,1.1,1.2),c2:T(.1,.5,.9)}),i.uniforms.intensity.value=1.4*qt,[[T(.25,1,.85),.006,2],[T(.15,.6,1),-.004,1.4]].forEach(([Nt,yt,lt],mt)=>{const wt=this.groundTex("water_caustics",5.6,g(n.x,.05+.01*mt,n.z),{color:Nt,intensity:1.3-.3*mt,tile:lt});this.at(wt,4+mt*4,164,(ut,F,C)=>{this.S(wt,Math.max(.01,N(pt((C-4)/18,0,1))*(.25+.75*(1-$(136,166,C))))),this.P(wt,"spin",C*yt),this.P(wt,"alpha",vt(F,.1,.2)*.8)})});const G=(Nt,yt,lt,mt,wt)=>{const ut=this.groundTex("foam_ring",5.4,g(n.x,.07,n.z),{color:T(.85,1,1),intensity:1.2});this.at(ut,Nt,Nt+yt,(F,C,q)=>{this.S(ut,lt+(mt-lt)*N(C)),this.P(ut,"spin",(q-Nt)*wt),this.P(ut,"alpha",vt(C,.08,.4)),this.P(ut,"erode",.8*$(.55,1,C))})};G(6,150,.85,1,.004),G(t+1,34,.6,1.25,.01),G(e+1,50,.5,1.8,-.008),this.aberr=[[0,0],[e-1,0],[e+1,.02],[e+20,0]],this.shakeAt(t+2,2),this.groundRing(t+1,n,3.6,28,{thick:.01}),this.hold(e,5),this.shakeAt(e,4),this.distortRing(e+1,n,5.2,28,-.032),this.pop(e,g(n.x,.65,n.z),3,20,3),this.groundRing(e+1,n,5.2,38,{thick:.014}),this.groundRing(e+8,n,3.8,34,{thick:.009}),this.sparksAt(e+1,g(n.x,.4,n.z),130,1.35,{emit_r:1.4,v0:2,v1:7.5,gravity:g(0,-5.5,0),damp:1.5,tex:"dot",size:.06}),this.lightPos=g(n.x,2.2,n.z),this.dark=[[0,1],[8,.58],[e-1,.48],[e+1,1.42],[e+28,.8],[168,1]]}});const Oh={cmp_oath_cleave:{type:"slash",hits:[12],cue:"slashes"},cmp_twin_flurry:{type:"slash",hits:[7,13,19],cue:"slashes"},cmp_note_shot:{type:"arcane",hits:[22],cue:"mist"},cmp_sanctum_ward:{type:"blunt",hits:[40],cue:"holypush"},cmp_frost_bloom:{type:"frost",hits:[40],cue:"icewave"},cmp_moonwell:{type:"frost",hits:[44],cue:"orb"},cmp_moth_requiem:{type:"arcane",hits:[44],cue:"moths"},cmp_lotus_domain:{type:"arcane",hits:[44],cue:"petals"},cmp_astral_vigil:{type:"holy",hits:[30,38,47,55,64,90],cue:"rain"},cmp_penitent_maelstrom:{type:"ink",hits:[40],cue:"ink"},try_penitent_maelstrom:{type:"ink",hits:[40],cue:"ink"},cmp_shield_bash:{type:"blunt",hits:[8],cue:"holypush"},cmp_ember_bolt:{type:"fire",hits:[20],cue:"fireball"},cmp_frost_lance:{type:"frost",hits:[16],cue:"icewave"},cmp_static_chain:{type:"shock",hits:[10],cue:"bolt"},cmp_parry_flash:{type:"blunt",hits:[3],cue:"dash"},cmp_bleed_mark:{type:"slash",hits:[6],cue:"slashes"},cmp_perfect_dodge:{type:"slash",hits:[10],cue:"dash"},cmp_vow_brand:{type:"holy",hits:[34],cue:"beam"},rime_trail:{type:"frost",hits:[34],cue:"icewave"},hoarfrost_field:{type:"frost",hits:[32],cue:"icewave"},snowbloom_field:{type:"frost",hits:[16],cue:"icewave"},vesper_clock:{type:"holy",hits:[75,96,117,160],cue:"beam"},storm_legs:{type:"shock",hits:[60,100,133],cue:"bolt"},pyre_star:{type:"fire",hits:[40],cue:"fireball"},heaven_needle:{type:"crit",hits:[54,96],cue:"speed"},blood_rosary:{type:"slash",hits:[59,65,71,77,83,89,95],cue:"arrows"},gem_prism_horizon:{type:"arcane",hits:[85,112,135],cue:"orb"},gem_origami_gale:{type:"slash",hits:[34,58,82],cue:"petals"},gem_abyssal_leviathan:{type:"frost",hits:[36,88],cue:"wave"},ember_bolt:{type:"fire",hits:[20],cue:"fireball"},ember_split:{type:"fire",hits:[22],cue:"fireball"},burn_patch:{type:"fire",hits:[20],cue:"fireball"},frost_lance:{type:"frost",hits:[16],cue:"icewave"},chill_nova:{type:"frost",hits:[12],cue:"icewave"},oath_cleave:{type:"slash",hits:[12],cue:"slashes"},shield_bash:{type:"blunt",hits:[8],cue:"holypush"},vow_brand:{type:"holy",hits:[34],cue:"beam"},twin_flurry:{type:"slash",hits:[7,13,19],cue:"slashes"},backstep_knives:{type:"pierce",hits:[20,23,26],cue:"arrows"},bleed_mark:{type:"slash",hits:[6],cue:"slashes"},note_shot:{type:"arcane",hits:[22],cue:"mist"},chord_ring:{type:"arcane",hits:[8,22,36],cue:"mist"},static_chain:{type:"shock",hits:[10],cue:"bolt"},parry_flash:{type:"blunt",hits:[3],cue:"dash"},perfect_dodge:{type:"slash",hits:[10],cue:"dash"},star_verdict:{type:"holy",hits:[44],cue:"beam"},lotus_domain:{type:"arcane",hits:[44],cue:"petals"},cinder_nova:{type:"fire",hits:[36],cue:"fireball"},frost_bloom:{type:"frost",hits:[40],cue:"icewave"},crimson_waltz:{type:"slash",hits:[22,31,40,49,58,67,80],cue:"slashes"},sanctum_ward:{type:"blunt",hits:[40],cue:"holypush"},knell_thunder:{type:"shock",hits:[30,54,78],cue:"bolt"},astral_vigil:{type:"holy",hits:[30,38,47,55,64,90],cue:"rain"},moth_requiem:{type:"arcane",hits:[44],cue:"moths"},moonwell:{type:"frost",hits:[44],cue:"orb"},penitent_maelstrom:{type:"ink",hits:[40],cue:"ink"},vesper_gale:{type:"slash",hits:[30],cue:"wave"},penance_slam:{type:"blunt",hits:[36],cue:"fall"},flash_step:{type:"shock",hits:[24,44,50,56],cue:"dash",cuts:!0},ember_volley:{type:"pierce",hits:[32,38,44,50],cue:"arrows"},red_verdict:{type:"crit",hits:[40],cue:"speed"},choir_mist:{type:"arcane",hits:[44],cue:"mist"},censer_rite:{type:"smoke",hits:[36],cue:"smoke"},rift_cleave:{type:"slash",hits:[30],cue:"slashes"},rift_maw:{type:"arcane",hits:[116],cue:"orb"},singularity_mid:{type:"arcane",hits:[52],cue:"orb"},void_starfall:{type:"arcane",hits:[62,76,90,150],cue:"orb"},void_blink:{type:"arcane",hits:[34],cue:"orb"},starcloud:{type:"arcane",hits:[70,76,82,88,94],cue:"orb"},astral_beam:{type:"arcane",hits:[64,80,96,112,128],cue:"orb"},singularity_small:{type:"arcane",hits:[24],cue:"orb"},rift_snap:{type:"slash",hits:[31],cue:"slashes"},judgement_cut:{type:"slash",hits:[24,30,35,40,44,48,52,70],cue:"slashes"},sky_parting:{type:"blunt",hits:[30],cue:"dash"},glass_requiem:{type:"crit",hits:[40],cue:"speed"}},Hv={slash:"รอยฟัน",blunt:"กระแทก",pierce:"ปักทะลุ + ติดไฟ",fire:"ติดไฟ (เผาต่อเนื่อง)",frost:"แช่แข็ง → แตก",shock:"ช็อตไฟฟ้า (กระตุก)",holy:"ตราศักดิ์สิทธิ์",arcane:"ตราเวท + กลีบลอยวน",ink:"คำสาปหมึก",crit:"คริติคอล",smoke:"ควันพิษ (ดาเมจต่อเนื่อง)"},Wv=n=>{var t;return Hv[(t=Oh[n])==null?void 0:t.type]||""};function k0(n,t,e){const i=document.createElement("canvas");i.width=256,i.height=128;const s=i.getContext("2d");s.font=`900 ${e?74:58}px "Noto Sans Thai", Inter, system-ui, sans-serif`,s.textAlign="center",s.textBaseline="middle",s.lineWidth=e?12:9,s.strokeStyle="rgba(10,6,8,0.95)",s.strokeText(n,128,66),s.fillStyle=t,s.fillText(n,128,66);const a=new Li(i);return a.colorSpace=ui,a}Object.assign(Ri.prototype,{buildHit(n){const t=Oh[n]||{type:"slash",hits:[30],cue:"slashes"},e=new Ri(n,null);this.core=e.core.clone(),this.main=e.main.clone(),this.glow=e.glow.clone(),e.dispose();const i=t.type,s=t.hits,a=s[0],o=s[s.length-1];this.total=o+150;const r=ve(n.length*977+13),l=g(0,1.35,0),c=g(-.36,1.35,.05),h=g(-4.2,1.2,0);this.lightPos=g(-1.4,2.2,1.4);const d=new Bt;this.root.add(d);const f=new an({color:"#4a3426",roughness:.85}),u=new an({color:"#8f7a58",roughness:.95,emissive:new gt(0,0,0)}),_=(y,E,M,S,R,I=0,D=0)=>{const z=new J(y,E);return z.position.set(M,S,R),z.rotation.set(I,0,D),d.add(z),z};_(new Ne(.5,.56,.12,24),f,0,.06,0),_(new Ne(.07,.08,1,10),f,0,.6,0),_(new Kl(.33,.62,6,16),u,0,1.38,0),_(new Be(.25,20,14),u,0,2.08,0),_(new Ne(.05,.05,1.45,8),f,0,1.62,0,Math.PI/2),_(new Ta(.335,.025,6,24),f,0,1.12,0,Math.PI/2),_(new Ta(.31,.025,6,24),f,0,1.66,0,Math.PI/2);const v=u.color.clone(),m={fire:T(.16,.1,.07),frost:T(.32,.5,.75),ink:T(.12,.08,.1),smoke:T(.35,.3,.42),shock:v,holy:v,arcane:v,slash:v,blunt:v,pierce:T(.3,.2,.14),crit:v}[i]||v,p=i==="frost",b=this.core.clone(),w=new gt;this.at({node:d},0,this.total,(y,E,M)=>{let S=0,R=0;for(const D of s){const z=M-D;if(z<0)continue;const O=i==="crit"?2.2:i==="blunt"?2:1;p&&M>a+4||(S+=O*Math.exp(-z/8)*Math.cos(z*.45)),R+=Math.exp(-z/3)}i==="shock"&&M>a&&M<o+70&&(S+=(Math.sin(M*3.1)*.5+Math.sin(M*5.7)*.5)*.35*(1-(M-a)/(o+70-a))),d.position.x=Math.max(0,S)*.16,d.rotation.z=-S*.14;const I=$(a,a+25,M)*(1-$(this.total-50,this.total-10,M));w.copy(v).lerp(m,I),u.color.copy(w),u.emissive.copy(b).multiplyScalar(Math.min(2.5,R*1.6)),(i==="fire"||i==="pierce")&&u.emissive.add(w.setRGB(1,.35,.05).multiplyScalar(I*(.25+.12*Math.sin(M*.6)))),i==="shock"&&u.emissive.add(w.setRGB(.3,.45,1).multiplyScalar(I*(Math.sin(M*2.3)>.4?.8:.05))),i==="frost"&&u.emissive.add(w.setRGB(.04,.1,.2).multiplyScalar(I))}),this.at(this.shape(0,1.1,g(0,.04,0),!0,{thick:.004,dash:24,intensity:1.2}),0,this.total,(y,E,M)=>{this.P(y,"spin",M*.01),this.P(y,"alpha",vt(E,.05,.1)*.7)});const x=t.cue;if(x==="slashes"||x==="wave")s.forEach((y,E)=>{const M=E===s.length-1&&s.length>1;this.slashArc(M?1.6:1.1,M?.6:.42,160,1+E%3*.3,E*2.1+2.4,(E%2*2-1)*.5,y-5,y+16,this.core,this.main,3.4)}),x==="wave"&&this.sprayAt(a-6,h.clone().add(g(2,0,0)),16,{dir:g(1,.1,0),spread:10,v0:12,v1:18,life:.35,g:-1});else if(x==="fireball")this.fireBolt(h.clone(),c.clone(),a-18,18,1.2,g(0,0,.4),{head:.7,w:.1});else if(x==="arrows")s.forEach((y,E)=>this.fireBolt(h.clone().add(g(0,.2*E,0)),c.clone().add(g(0,(E-1.5)*.18,E%2*.12)),y-14,14,1.6,g(0,0,0),{head:.4,w:.05}));else if(x==="bolt")s.forEach((y,E)=>this.bolt(g(0,.4,0),y-1,y+12,6,.08,7+E));else if(x==="beam"||x==="rain")if(x==="beam"){const y=this.beamMat(!1),E=this.cyl(.35,.6,7,y);this.root.add(E),this.at({node:E,mat:y},a-4,a+46,(M,S,R)=>{const I=.3+1.1*N(S/.1)-.8*pt((S-.2)/.8,0,1);this.S(M,I,1,I),this.P(M,"t",R/$t),this.P(M,"intensity",1.6),this.P(M,"alpha",vt(S,.05,.4))})}else s.forEach(y=>{const E=this.addPath([g(r.range(-.3,.3),6,r.range(-.3,.3)),g(0,1.6,0)],y-4,y,y+2,y+14,.04);E.taper=!1});else if(x==="icewave"||x==="orb")this.at(this.shape(0,1,g(0,.06,0),!0,{thick:.012,glow_w:.08,intensity:3}),a-20,a+2,(y,E)=>{this.S(y,5-4.3*N(E)),this.P(y,"alpha",E)}),x==="orb"&&this.sparksAt(a-24,l,70,.45,{emit_r:2.6,radial:-5.5,v0:0,v1:.2,gravity:g(0,0,0),damp:.1,burst:.3,tex:"dot",size:.06});else if(x==="holypush"||x==="fall"){const y=this.addPath([g(-.6,6.5,0),g(-.6,.5,0)],a-10,a,a+1,a+10,.14);if(y.taper=!1,x==="holypush"){const E=this.beamMat(!0);E.uniforms.hex.value=7;const M=this.cyl(0,1,1,E,!0);M.position.x=-1.6,this.root.add(M),this.at({node:M,mat:E},a-16,a+30,(S,R,I)=>{this.S(S,1.8*N(R/.3)),this.P(S,"t",I/$t),this.P(S,"alpha",vt(R,.05,.5))})}}else if(x==="ink"||x==="petals"||x==="moths"||x==="mist"||x==="smoke"){const y=x==="moths"?"moth":x==="petals"?"petal":"dot";x==="ink"||x==="smoke"||x==="mist"?this.mistAt(a-24,l,18,1.4,{dense:x!=="mist",emit_r:2.4,radial:-2,v0:0,v1:.2,gravity:g(0,0,0),damp:.2,size:1.1,alpha:.5,c:x==="ink"?T(.08,.02,.03):this.main,col2:this.glow.clone().multiplyScalar(.5),burst:.4}):this.sparksAt(a-24,l,50,.5,{emit_r:2.4,radial:-5,v0:0,v1:.3,gravity:g(0,0,0),damp:.2,burst:.3,tex:y,size:.22,spin:300})}else if(x==="dash"){const y=this.addPath([g(-4.5,1.1,.4),g(3.5,1.1,.4)],a-4,a,a+2,a+20,.1);y.taper=!1,this.bolt(g(0,.2,0),a-3,a+6,3,.05,9)}else x==="speed"&&(this.at(this.shape(6,6,l,!1,{count:110,thick:.0016,glow_w:.012,intensity:1.4}),0,a,(y,E)=>{this.P(y,"radius",.8-.55*N(E)),this.P(y,"alpha",vt(E,.25,.02)*.8)}),this.slashArc(1.8,.7,130,1.3,.3,1.25,a-4,a+20,this.core,this.main,4),this.slashArc(1.8,.7,130,1.3,3.4,-1.25,a-2,a+22,this.core,this.main,4));const P={fire:"#ffb347",pierce:"#ffb347",frost:"#9fe3ff",shock:"#b9c8ff",holy:"#ffe28a",arcane:"#f0a8ff",ink:"#ff5a5a",crit:"#ff2f4b",smoke:"#d4a8ff",slash:"#ffffff",blunt:"#ffffff"}[i];s.forEach((y,E)=>{const M=i==="crit"||t.cuts&&E===s.length-1||s.length>3&&E===s.length-1,S=c.clone().add(g(0,r.range(-.25,.3),r.range(-.15,.15)));this.at(this.shape(3,M?1.6:.9,S,!1,{intensity:M?4:3.4}),y,y+12,(B,Z)=>{this.S(B,.5+1.2*N(Z/.25)),this.P(B,"alpha",Math.pow(1-Z,1.4)),this.P(B,"spin",Z*.6)}),this.sprayAt(y,S,M?26:12,{dir:g(-1,.4,0),spread:55,v0:3,v1:M?10:7,life:.45}),this.shakeAt(y,M?5:i==="blunt"?4:1.6);const R=Math.round((M?2.6:1)*r.range(180,260)*(i==="blunt"?1.8:1)),I=(M?"!":"")+R.toLocaleString("en-US"),D=new _n({map:k0(I,M?"#ff2f4b":P,M),transparent:!0,depthTest:!1,depthWrite:!1}),z=new Nn(D);z.renderOrder=10,this.root.add(z);const O=r.range(-.5,.5);this.at({node:z},y+1,y+60,(B,Z)=>{const Y=Z<.08?1.6-.6*(Z/.08):1,nt=(M?1.25:.8)*Y;z.scale.set(nt*1.4,nt*.7,1),z.position.set(-.2+O*.4,2+.5*N(Z)+E%3*.12,.3+O),D.opacity=1-$(.6,1,Z)}),M&&(this.hold(y+1,5),this.invert(y+1,y+1,T(1,.9,.9)))});const A=o+110;if((i==="slash"||i==="crit"||t.cuts)&&((t.cuts?s.slice(1):s).forEach((E,M)=>{const S=r.range(-.9,.9),R=i==="crit"?.75:.5,I=c.clone().add(g(-.04,r.range(-.25,.3),r.range(-.1,.1))),D=g(0,Math.sin(S)*R,Math.cos(S)*R);this.cutLine(I.clone().sub(D),I.clone().add(D),E,20,i==="crit"?.06:.045);const z=this.addPath([I.clone().sub(D.clone().multiplyScalar(.8)),I.clone().add(D.clone().multiplyScalar(.8))],E+2,E+4,E+20,A,.016);z.taper=!1,z.gain=.55,i==="crit"&&this.cutLine(I.clone().sub(g(0,D.z,-D.y)),I.clone().add(g(0,D.z,-D.y)),E+2,22,.06),this.sparksAt(E,I,16,.9,{dir:g(-.6,.6,0),spread:50,v0:1,v1:3,gravity:g(0,-6,0),damp:1,tex:"dot",size:.05,c0:T(.5,.05,.06),c1:T(.35,.03,.04),c2:T(.15,.01,.02)})}),i==="crit"&&(this.at(this.shape(7,1.3,c.clone().add(g(-.1,0,0)),!1,{thick:.006,glow_w:.04,intensity:3,noDepth:!0}),a,a+50,(E,M)=>this.P(E,"alpha",1-$(.6,1,M))),this.shards(c,22,.6,3,.18,a+50,50,this.core,this.main,1.5))),i==="blunt"&&(this.at(this.shape(0,1,c,!1,{thick:.012,glow_w:.09,intensity:3}),a,a+22,(y,E)=>{this.S(y,.3+2.2*N(E)),this.P(y,"alpha",Math.pow(1-E,1.5))}),this.dustRing(a,g(0,.2,0),18,.5,T(.24,.2,.17),{radial:4,size:.9,life:1.4,alpha:.5}),this.rocks(g(.1,1.2,0),9,1.5,4,.08,a,70,{color:"#6b5a44",hot:T(.2,.12,.05),up0:1,up1:4}),this.at(this.shape(3,.5,g(0,2.5,0),!1,{intensity:2.4}),a+6,a+80,(y,E,M)=>{y.node.position.set(Math.cos(M*.15)*.35,2.45,Math.sin(M*.15)*.35),this.P(y,"alpha",vt(E,.1,.3))}),this.at(this.shape(3,.45,g(0,2.5,0),!1,{intensity:2.4}),a+6,a+80,(y,E,M)=>{y.node.position.set(Math.cos(M*.15+Math.PI)*.35,2.5,Math.sin(M*.15+Math.PI)*.35),this.P(y,"alpha",vt(E,.1,.3))})),i==="pierce"&&s.forEach((y,E)=>{const M=new Ei({color:T(1.6,.7,.2),transparent:!0}),S=new J(new Ne(.018,.018,.6,6),M);S.rotation.z=Math.PI/2+(E-1.5)*.12,S.position.copy(c).add(g(-.22,(E-1.5)*.18,E%2*.12)),this.root.add(S),this.at({node:S},y,A,(R,I)=>M.opacity=1-$(.7,1,I))}),i==="fire"||i==="pierce"){for(let y=0;y<5;y++)this.mistAt(a+4+y*18,l.clone().add(g(0,-.2,0)),9,1.1,{emit_r:.32,spread:15,v0:.8,v1:1.6,gravity:g(0,1,0),damp:.4,size:.42,alpha:.22,c:T(.9,.28,.04),col2:T(1,.62,.15),burst:.2});this.sparksAt(a+2,l,60,2,{emit_r:.35,spread:25,v0:.6,v1:1.6,gravity:g(0,.6,0),damp:.3,burst:.05,tex:"dot",size:.05,jitter:1.5}),this.smokeAt(a+30,g(0,2.1,0),10,2.4,T(.12,.09,.08),.3,{alpha:.5}),this.heatHaze(a,A,g(0,1.8,0),1.8,.006)}if(i==="frost"){const y=this.beamMat(!0);y.uniforms.intensity.value=1.5*qt;const E=new Bt;this.root.add(E);const M=[];for(let R=0;R<22;R++){const I=r.range(.25,2.05),D=r.range(Math.PI*.5,Math.PI*1.5)+r.range(-.6,.6),z=I>1.85?.22:I<.9?.1:.32,O=new J(Ca(),y);O.position.set(Math.cos(D)*z,I,Math.sin(D)*z),O.lookAt(g(Math.cos(D)*3,I+r.range(-.5,1),Math.sin(D)*3)),O.rotateX(Math.PI/2),E.add(O),M.push({mesh:O,h:r.range(.15,.38),t:a+2+r.f()*14})}const S=A-30;this.at({node:E,mat:y},a,S+8,(R,I,D)=>{for(const O of M){const B=N((D-O.t)/8);O.mesh.scale.set(O.h*.35*Math.max(.001,B),O.h*Math.max(.001,B),O.h*.35*Math.max(.001,B))}const z=pt((D-S)/8,0,1);this.P(R,"alpha",(1+1.2*xe(D,a+6,8))*(1-z))}),this.mistAt(a+4,l,12,2.4,{dense:!0,emit_r:.5,spread:40,v0:.1,v1:.3,gravity:g(0,-.05,0),damp:.5,size:.8,alpha:.3,c:T(.6,.8,.95),col2:T(.25,.4,.6),burst:.3}),this.shards(l,26,1,4,.12,S,50,this.core,this.main,2.5),this.sparksAt(S,l,80,1,{v0:2,v1:5,gravity:g(0,-5,0),damp:1.5,size:.06}),this.shakeAt(S,2)}if(i==="shock"){for(let y=0;y<3;y++){const E=this.addPath([],a,a+1,A-30,A-10,.025);E.instant=!0,E.noHead=!0;const M=new Bt;this.root.add(M),this.at({node:M},a,A-10,(S,R,I)=>{const D=Math.floor(I/2);if(S.step===D)return;S.step=D;const z=ve(D*41+y*7),O=[];let B=z.range(.6,2),Z=z.f()*Ut;for(let Y=0;Y<7;Y++){Z+=z.range(.3,.8),B+=z.range(-.25,.25);const nt=B>1.85?.28:.37;O.push(g(Math.cos(Z)*nt+d.position.x,pt(B,.3,2.3),Math.sin(Z)*nt))}E.pts=z.f()<.75?O:[]})}this.sparksAt(a,l,50,1.8,{emit_r:.4,v0:.5,v1:2,gravity:g(0,-2,0),damp:1,burst:.1,tex:"dot",size:.04})}if(i==="holy"&&(this.at(this.shape(1,.9,l.clone().add(g(-.45,.1,0)),!1,{count:18,skip:5,thick:.007,intensity:2.6}),a,A,(y,E,M)=>{this.P(y,"reveal",N(E/.15)),this.P(y,"spin",M*.02),this.P(y,"alpha",vt(E,.02,.2))}),this.sparksAt(a,g(0,.2,0),60,2.2,{emit_r:.6,spread:12,v0:.6,v1:1.6,gravity:g(0,.3,0),damp:.2,burst:.3,tex:"star",size:.12})),i==="arcane"){this.at(this.shape(5,.8,l.clone().add(g(-.45,.15,0)),!1,{thick:.006,intensity:2.6}),a,A,(R,I,D)=>{this.P(R,"reveal",N(I/.2)),this.S(R,.8+.2*Math.cos(D*.12),1,1),this.P(R,"alpha",vt(I,.02,.25))});const y=14,E=this.sprites(y,t.cue==="moths"?"moth":"petal"),M=Array.from({length:y},()=>({a:r.f()*Ut,y:r.range(.5,2.2),r:r.range(.55,.85),w:r.range(.04,.07)})),S=new gt;this.at({node:E.node,mat:E.mat},a,A,(R,I,D)=>{for(let z=0;z<y;z++){const O=M[z],B=O.a+D*O.w;E.pos.setXYZ(z,Math.cos(B)*O.r+d.position.x,O.y+.1*Math.sin(D*.1+z),Math.sin(B)*O.r),S.copy(this.main).multiplyScalar(1.8),E.col.setXYZW(z,S.r,S.g,S.b,vt(I,.1,.3)),E.par.setXYZW(z,.18,B,1,t.cue==="moths"?.3+.7*Math.abs(Math.cos(D*.5+z)):1)}E.pos.needsUpdate=E.col.needsUpdate=E.par.needsUpdate=!0}),t.cue==="mist"&&this.mistAt(a,l,14,2.6,{emit_r:.6,v0:.1,v1:.3,damp:.5,size:.9,alpha:.4,c:this.main,col2:this.glow,burst:.4})}if(i==="ink"){const y=this.ink({mode:1,spread:.1,col:T(.03,.01,.015),edge:T(1.8,.15,.1)});y.uniforms.billboard=k(!0),y.vertexShader=rn;const E=new J(new Xt(1.4,1.4),y);E.position.copy(c).add(g(-.08,.05,0)),E.renderOrder=5,this.root.add(E),this.at({node:E,mat:y},a,A,(M,S)=>{this.P(M,"spread",.15+.5*N(S/.08)),this.P(M,"alpha",1-$(.7,1,S))}),this.sparksAt(a+4,c,26,1.6,{emit_r:.3,dir:g(0,-1,0),spread:20,v0:.1,v1:.5,gravity:g(0,-2.5,0),damp:.5,burst:.2,tex:"dot",size:.08,mix:!0,c0:T(.05,.01,.02),c1:T(.05,.01,.02),c2:T(.05,.01,.02)}),this.smokeAt(a+6,l,8,2.4,T(.06,.015,.02),.35,{col2:T(.32,.03,.04),alpha:.5})}if(i==="smoke")for(let y=0;y<4;y++)this.smokeAt(a+y*22,l,9,2.4,T(.3,.18,.4),.5,{col2:T(.75,.45,.95),alpha:.55});if(["fire","pierce","smoke","ink"].includes(i))for(let y=1;y<=3;y++){const E=o+y*26,M=String(Math.round(r.range(30,55))),S=new _n({map:k0(M,P,!1),transparent:!0,depthTest:!1,depthWrite:!1}),R=new Nn(S);R.renderOrder=10,this.root.add(R),this.at({node:R},E,E+45,(I,D)=>{R.scale.set(.75,.38,1),R.position.set(.25,1.9+.45*N(D),.35),S.opacity=1-$(.55,1,D)}),this.at(this.shape(2,.9,l,!1,{intensity:1.6}),E,E+14,(I,D)=>this.P(I,"alpha",Math.sin(Math.PI*D)*.8))}this.dark=[[0,1],[a-2,.75],[a+1,1.3],[a+20,1],[this.total,1]]}});function Yv(){const n=new Bt,t=document.createElement("canvas");t.width=t.height=512;const e=t.getContext("2d"),i=ve(77);e.fillStyle="#3a3530",e.fillRect(0,0,512,512);const s=4,a=512/s;for(let h=0;h<s;h++)for(let d=0;d<s;d++){const f=46+Math.floor(i.f()*26);e.fillStyle=`rgb(${f+6},${f},${f-6})`,e.fillRect(h*a+3,d*a+3,a-6,a-6);for(let u=0;u<40;u++){const _=30+Math.floor(i.f()*40);e.fillStyle=`rgba(${_},${_-3},${_-6},0.35)`,e.fillRect(h*a+i.f()*a,d*a+i.f()*a,2+i.f()*10,2+i.f()*6)}}e.strokeStyle="rgba(15,12,10,0.6)",e.lineWidth=2;for(let h=0;h<6;h++){e.beginPath();let d=i.f()*512,f=i.f()*512;e.moveTo(d,f);for(let u=0;u<5;u++)d+=i.range(-30,30),f+=i.range(-30,30),e.lineTo(d,f);e.stroke()}const o=new Li(t);o.colorSpace=ui,o.wrapS=o.wrapT=Ci,o.repeat.set(10,10),o.anisotropy=4;const r=new J(new Xt(40,40),new an({map:o,roughness:.88,color:"#c8bcb0"}));r.rotation.x=-Math.PI/2,r.position.y=.003,n.add(r);const l=new an({color:"#4a4440",roughness:.95,flatShading:!0});for(let h=0;h<10;h++){const d=h/10*Ut+.3,f=10+i.f()*2,u=i.f()<.3?1.5+i.f()*2:6+i.f()*2,_=new Bt;_.position.set(Math.cos(d)*f,0,Math.sin(d)*f),_.userData.pillar=!0;const v=new J(new Ne(.55,.65,u,8),l);v.position.y=u/2;const m=new J(new Xn(1.5,.3,1.5),l);m.position.y=.15,_.add(v,m),n.add(_)}for(let h=0;h<14;h++){const d=i.f()*Ut,f=6+i.f()*6,u=new J(new jr(.2+i.f()*.4,0),l);u.position.set(Math.cos(d)*f,.1,Math.sin(d)*f),u.rotation.set(i.f()*3,i.f()*3,0),n.add(u)}const c=new Dh("#8fa4d8",1.1);return c.position.set(-6,10,4),n.add(c,new Rh("#5d6482","#2a221c",.7)),n}class Xv{constructor(t){this.engine=t,this.seq=null,this.pass=new Uh(Bv),t.composer.insertPass(this.pass,1),this.pass.enabled=!1,this.stage=Yv(),this.stage.visible=!1,t.scene.add(this.stage),this._v=new U,this._size=new at}get total(){return this.seq?Math.ceil(this.seq.total+this.seq.holdLen):0}load(t){return this.unload(),this.seq=new Ri(t,this.engine.camera),this.engine.scene.add(this.seq.root),this.pass.enabled=!0,this.stage.visible=!0,this.total}unload(){this.seq&&this.seq.dispose(),this.seq=null,this.pass.enabled=!1,this.stage.visible=!1,this.engine.shakeOffset&&this.engine.shakeOffset.set(0,0,0)}project(t){const e=this._v.copy(t).project(this.engine.camera);return new at((e.x*.5+.5)*this._size.x,(e.y*.5+.5)*this._size.y)}evaluate(t){const e=this.seq;if(!e)return;const i=pt(t,0,this.total),s=e.warp(i);e.tick(s);const a=e.postState(s);this.pass.uniforms.uInvert.value=a.invert,a.tint&&this.pass.uniforms.uInvTint.value.copy(a.tint);const o=this.engine;o.camera.updateMatrixWorld(),o.renderer.getDrawingBufferSize(this._size);const r=this.pass.uniforms;r.uRes.value.copy(this._size),r.uTime.value=s/$t,r.uBright.value=a.bright;let l=0;for(const v of e.rings){const m=s-v.t;if(m<0||m>v.dur||l>=8)continue;const p=m/v.dur,b=Math.max(.05,.6*v.maxR*N(p)),w=this.project(v.pos),x=this.project(v.pos.clone().add(g(b,0,0))).sub(w),P=this.project(v.pos.clone().add(g(0,0,b))).sub(w);r.uRingA.value[l].set(w.x,w.y,x.x,x.y),r.uRingB.value[l].set(P.x,P.y,.23,v.strength*Math.pow(1-p,1.2)),l++}r.uRingN.value=l;let c=0;for(const v of e.hazes){if(s<v.t0||s>v.t1||c>=4)continue;const m=(s-v.t0)/Math.max(1,v.t1-v.t0),p=this.project(v.pos),b=this.project(v.pos.clone().add(this._camRight().multiplyScalar(v.size*.5))).sub(p);r.uHaze.value[c].set(p.x,p.y,Math.max(8,b.length()),v.strength*vt(m,.1,.35)),c++}r.uHazeN.value=c;const h=o.camera.position.x,d=o.camera.position.z,f=Math.hypot(h,d)||1;for(const v of this.stage.children)if(v.userData.pillar){const m=Math.hypot(v.position.x,v.position.z)||1;v.visible=(v.position.x*h+v.position.z*d)/(m*f)<.2}const u=this._size.y;let _=0;for(const v of e.cuts){if(s<v.gap[0][0]-1||s>v.gap[v.gap.length-1][0]+1||_>=4)continue;const m=this.project(v.pos);r.uCutA.value[_].set(m.x,m.y,v.ang,v.half*u),r.uCutB.value[_].set(Ee(v.gap,s)*u,Ee(v.slide,s)*u,Ee(v.reveal,s),Ee(v.glow,s)),_++}r.uCutN.value=_,r.uRiftCol.value.copy(e.main),r.uPartA.value.set(0,0,0,0);for(const v of e.parts){if(s<v.str[0][0]||s>v.str[v.str.length-1][0])continue;const m=this.project(v.from),p=this.project(v.to),b=m.clone().add(p).multiplyScalar(.5),w=p.clone().sub(m);r.uPartA.value.set(b.x,b.y,Math.atan2(w.y,w.x),Ee(v.str,s)*u),r.uPartB.value.set(v.width*u,w.length()*.5+.05*u,Ee(v.glow,s),0)}if(r.uAberr.value=e.aberr.length?Ee(e.aberr,s):0,e.jcut){const v=e.jcut,m=this._size.x*.5,p=this._size.y*.5;let b=0;for(const w of v.lines){const x=s-w.t,P=x<0?0:Math.min(1,x/1.5)*(1+3*Math.exp(-x/3))*(1-$(v.fade0,v.fade1,s));if(w.wa){const A=this.project(w.wa),y=this.project(w.wb);r.uJL.value[b].set(A.x,A.y,Math.atan2(y.y-A.y,y.x-A.x),P)}else r.uJL.value[b].set(m+w.x*u,p+w.y*u,w.ang,P);b++}r.uJ.value.set(s>v.fade1?0:b,Ee(v.fall,s),Ee(v.shift,s),Ee(v.desat,s))}else r.uJ.value.set(0,0,0,0);if(e.shatter){const v=this.project(e.shatter.pos);r.uShat.value.set(v.x,v.y,Ee(e.shatter.edge,s),Ee(e.shatter.prog,s)),r.uShatFall.value=e.shatter.fall?Ee(e.shatter.fall,s):0,r.uShatAlpha.value=e.shatter.alpha?Ee(e.shatter.alpha,s):1}else r.uShat.value.set(0,0,0,0),r.uShatFall.value=0;if(e.portal){const v=e.portal,m=this.project(v.pos);r.uPortA.value.set(m.x,m.y,v.ang*Math.PI/180,Ee(v.half,s)*u),r.uPortB.value.set(Ee(v.width,s)*u,Ee(v.blob,s),Ee(v.glow,s),0),r.uPortC.value.set(Ee(v.hair,s),Ee(v.radius,s)*u,0,0)}else r.uPortB.value.set(0,0,0,0);{const v=r.uShock.value;for(const p of v)p.set(0,0,0,0);let m=0;for(const p of e.shocks||[]){const b=(s-p.t0)/p.dur;if(b<0||b>1||m>2)continue;const w=this.project(p.pos),x=1-Math.pow(1-b,2.2);v[m++].set(w.x,w.y,x*p.reach*u,p.amp*Math.pow(1-b,1.4))}}if(e.well){const v=this.project(e.well.pos);r.uWell.value.set(v.x,v.y,Ee(e.well.pull,s),Ee(e.well.swirl,s)),r.uWellB.value.set(e.well.horizon?Ee(e.well.horizon,s)*u:0,e.well.zoom?Ee(e.well.zoom,s):0,e.well.blur?Ee(e.well.blur,s):0,e.well.reach??2.4)}else r.uWell.value.set(0,0,0,0),r.uWellB.value.set(0,0,0,0);if(r.uDesat.value=e.desat?Ee(e.desat,s):0,r.uDesatTint.value.copy(e.desatTint),e.vig?(r.uVig.value.set(Ee(e.vig.keys,s),e.vig.kind,0,0),r.uVigCol.value.copy(e.vig.col),e.vig.tex&&(r.uVigTex.value=Ze(e.vig.tex))):r.uVig.value.set(0,0,0,0),o.shakeOffset){const v=a.shake*.012,m=Math.sin(i*1.91)*.6+Math.sin(i*3.37+1.3)*.4,p=Math.sin(i*2.53+.7)*.6+Math.sin(i*4.11+2.1)*.4;o.shakeOffset.copy(this._camRight().multiplyScalar(m*v)).add(this._camUp().multiplyScalar(p*v))}o.effectLight&&(o.effectLight.color.copy(e.main),o.effectLight.intensity=Math.min(60,18+a.flash*50),o.effectLight.position.copy(e.lightPos||g(0,1.3,0))),o.impactLight&&(o.impactLight.intensity=0)}_camRight(){return new U().setFromMatrixColumn(this.engine.camera.matrixWorld,0).normalize()}_camUp(){return new U().setFromMatrixColumn(this.engine.camera.matrixWorld,1).normalize()}}const qv={},$v=new Set(["beam_charge","beam_loop","blade_zip","fan_chime","ink_whip","laser_zing","paper_flutter","prism_shatter","timestop_tick","void_open","void_gravity_pull","void_falling_star","void_meteor_hit","void_star_charge","void_metal_groan","void_sub_cosmic","void_dimension_rip","void_shockwave","void_seismic_drop","void_slowmo_grav","void_small_implode","void_cloud_form","void_hum"]),F0={void_gravity_pull:2,void_falling_star:4,void_star_charge:3,void_metal_groan:4,void_sub_cosmic:2,void_shockwave:3,void_seismic_drop:2,void_slowmo_grav:3,void_small_implode:2,void_hum:2},Is=[{id:"void_open",label:"🎙 Black Hole Opening (เปิดหลุมดำ · 11Labs)"},{id:"void_gravity_pull",label:"🎙 Air & Light Sucked In (ดูดลม/แสง x2 · 11Labs)"},{id:"void_slowmo_grav",label:"🎙 Slow-Mo Gravity (แรงโน้มถ่วงสโลว์ x3 · 11Labs)"},{id:"void_metal_groan",label:"🎙 Cosmic Gravity Swell (มิติบิดงอ x4 · 11Labs)"},{id:"void_dimension_rip",label:"🎙 Dimension Rift Rip (ฉีกมิติ · 11Labs)"},{id:"void_seismic_drop",label:"🎙 Massive Dark Energy (ระเบิดพลังมืด x2 · 11Labs)"},{id:"void_shockwave",label:"🎙 Low Thick Shockwave (คลื่นกระแทกต่ำ x3 · 11Labs)"},{id:"void_sub_cosmic",label:"🎙 Deep Cosmic Sub-Bass (เบสจักรวาล x2 · 11Labs)"},{id:"void_small_implode",label:"🎙 Small Quick Implosion (ยุบตัวสั้น x2 · 11Labs)"},{id:"void_falling_star",label:"🎙 Dark Falling Star (ดาวตกมืด x4 · 11Labs)"},{id:"void_meteor_hit",label:"🎙 Dark Meteor Impact (อุกกาบาตกระแทก · 11Labs)"},{id:"void_star_charge",label:"🎙 Dark Star Charging (ชาร์จดาวมืด x3 · 11Labs)"},{id:"void_cloud_form",label:"🎙 Cosmic Cloud Forming (เมฆดาวก่อตัว · 11Labs)"},{id:"void_hum",label:"🎙 Ethereal Void Hum (เสียงวอยด์ค้าง x2 · 11Labs)"},{id:"prism_shatter",label:"🎙 Prism Shatter (แก้วปริซึมแตก · 11Labs)"},{id:"laser_zing",label:"🎙 Laser Zing (เลเซอร์มิติ · 11Labs)"},{id:"paper_flutter",label:"🎙 Paper Flutter (นกกระดาษ · 11Labs)"},{id:"ink_whip",label:"🎙 Ink Whip (แพรหมึกสะบัด · 11Labs)"},{id:"fan_chime",label:"🎙 Fan Chime (พัดทอง+ระฆัง · 11Labs)"},{id:"beam_charge",label:"🎙 Beam Charge (ชาร์จแสงดาว · 11Labs)"},{id:"beam_loop",label:"🎙 Beam Loop (เสียงลำแสงค้าง · 11Labs)"},{id:"timestop_tick",label:"🎙 Timestop Tick (หยุดเวลา · 11Labs)"},{id:"blade_zip",label:"🎙 Blade Zip (ฟันมิติ · 11Labs)"},{id:"sub_drop",label:"Sub Drop (เบสกระแทกสั้น)"},{id:"sub_boom",label:"Sub Boom (เบสระเบิดลึก)"},{id:"whoosh_rev",label:"Reverse Whoosh (ดูดลมเข้า)"},{id:"vacuum_cut",label:"Vacuum Cut (วูบตัดก่อนชน)"},{id:"__duck",label:"⚡ [Duck] ลดเสียงชาร์จวูบเงียบ"}],jv={gem_prism_horizon:[{f:0,snd:"void_open",vol:0,pitch:1},{f:1,snd:"void_hum",vol:-3.5,pitch:1,charge:!0},{f:4,snd:"void_star_charge",vol:-3,pitch:1,charge:!0},{f:8,snd:"void_gravity_pull",vol:-2.5,pitch:1,charge:!0},{f:18,snd:"void_slowmo_grav",vol:-2.5,pitch:1,charge:!0},{f:40,snd:"void_dimension_rip",vol:-1,pitch:1},{f:45,snd:"__duck",vol:0,pitch:1},{f:54,snd:"void_seismic_drop",vol:2,pitch:1},{f:54,snd:"void_shockwave",vol:1,pitch:1},{f:54,snd:"void_sub_cosmic",vol:-1,pitch:1},{f:66,snd:"void_falling_star",vol:-2,pitch:1},{f:70,snd:"void_falling_star",vol:-2.5,pitch:1.04},{f:74,snd:"void_falling_star",vol:-2.5,pitch:.96}],gem_origami_gale:[{f:3,snd:"paper_flutter",vol:-2.5,pitch:1,charge:!0},{f:10,snd:"ink_whip",vol:-3.5,pitch:.96},{f:28,snd:"ink_whip",vol:-3,pitch:1.08},{f:52,snd:"whoosh_rev",vol:-4.5,pitch:1.15,charge:!0},{f:77,snd:"__duck",vol:0,pitch:1},{f:78,snd:"vacuum_cut",vol:-3,pitch:1.18},{f:82,snd:"sub_drop",vol:1.5,pitch:1.02},{f:82,snd:"fan_chime",vol:1,pitch:1},{f:83,snd:"paper_flutter",vol:-2,pitch:1.24}],astral_beam:[{f:0,snd:"void_star_charge",vol:-1.5,pitch:1,charge:!0},{f:4,snd:"void_gravity_pull",vol:-3.5,pitch:1,charge:!0},{f:34,snd:"void_dimension_rip",vol:-1,pitch:1},{f:39,snd:"__duck",vol:0,pitch:1},{f:40,snd:"void_seismic_drop",vol:1.5,pitch:1},{f:40,snd:"void_sub_cosmic",vol:-1.5,pitch:1},{f:41,snd:"beam_loop",vol:-2.5,pitch:1,charge:!0},{f:58,snd:"void_falling_star",vol:-3.5,pitch:1.02},{f:76,snd:"void_falling_star",vol:-4,pitch:.96}],judgement_cut:[{f:1,snd:"timestop_tick",vol:.5,pitch:1},{f:3,snd:"void_hum",vol:-6.5,pitch:1.15,charge:!0},{f:24,snd:"blade_zip",vol:-1.5,pitch:1},{f:30,snd:"blade_zip",vol:-1.5,pitch:1.1},{f:35,snd:"blade_zip",vol:-1,pitch:1.18},{f:40,snd:"blade_zip",vol:-1,pitch:1.26},{f:44,snd:"blade_zip",vol:-.5,pitch:1.32},{f:48,snd:"blade_zip",vol:-.5,pitch:1.38},{f:52,snd:"blade_zip",vol:0,pitch:1.45},{f:63,snd:"__duck",vol:0,pitch:1},{f:64,snd:"vacuum_cut",vol:-1.5,pitch:.95},{f:70,snd:"sub_boom",vol:2,pitch:.94},{f:70,snd:"prism_shatter",vol:1,pitch:.96}],singularity_mid:[{f:0,snd:"void_open",vol:-1,pitch:1},{f:2,snd:"void_metal_groan",vol:-2,pitch:1,charge:!0},{f:6,snd:"void_gravity_pull",vol:-3,pitch:1,charge:!0},{f:35,snd:"__duck",vol:0,pitch:1},{f:44,snd:"void_seismic_drop",vol:1.5,pitch:1},{f:44,snd:"void_shockwave",vol:.5,pitch:1}],singularity_small:[{f:0,snd:"void_metal_groan",vol:-2,pitch:1.1,charge:!0},{f:15,snd:"__duck",vol:0,pitch:1},{f:21,snd:"void_small_implode",vol:1,pitch:1},{f:21,snd:"void_shockwave",vol:-3,pitch:1.12}],void_starfall:[{f:0,snd:"void_open",vol:-1,pitch:1},{f:2,snd:"void_hum",vol:-4.5,pitch:1,charge:!0},{f:14,snd:"void_falling_star",vol:-1.5,pitch:1},{f:22,snd:"void_falling_star",vol:-1.5,pitch:1.04},{f:30,snd:"void_falling_star",vol:-1.5,pitch:.96},{f:38,snd:"void_falling_star",vol:-1.5,pitch:1.06},{f:46,snd:"void_meteor_hit",vol:1.5,pitch:1},{f:46,snd:"void_shockwave",vol:-1,pitch:1}],void_blink:[{f:0,snd:"void_dimension_rip",vol:-1,pitch:1.12},{f:2,snd:"void_small_implode",vol:-1,pitch:1.1}],starcloud:[{f:0,snd:"void_cloud_form",vol:-1,pitch:1},{f:18,snd:"void_small_implode",vol:.5,pitch:1},{f:18,snd:"void_dimension_rip",vol:-3,pitch:1.08}],rift_cleave:[{f:2,snd:"whoosh_rev",vol:-6,pitch:1.15,charge:!0},{f:24,snd:"__duck",vol:0,pitch:1},{f:26,snd:"blade_zip",vol:.5,pitch:.9},{f:28,snd:"sub_boom",vol:1,pitch:.96},{f:29,snd:"prism_shatter",vol:-2,pitch:.92}],glass_requiem:[{f:4,snd:"timestop_tick",vol:-1.5,pitch:1.05},{f:34,snd:"__duck",vol:0,pitch:1},{f:36,snd:"vacuum_cut",vol:-2,pitch:1.1},{f:40,snd:"sub_boom",vol:1.5,pitch:.96},{f:40,snd:"prism_shatter",vol:1.5,pitch:.94}],sky_parting:[{f:4,snd:"whoosh_rev",vol:-4.5,pitch:.92,charge:!0},{f:26,snd:"__duck",vol:0,pitch:1},{f:28,snd:"vacuum_cut",vol:-1.5,pitch:.92},{f:30,snd:"sub_boom",vol:2,pitch:.9}],star_verdict:[{f:4,snd:"beam_charge",vol:-4,pitch:.9,charge:!0},{f:38,snd:"__duck",vol:0,pitch:1},{f:40,snd:"vacuum_cut",vol:-2,pitch:.95},{f:44,snd:"sub_boom",vol:1.5,pitch:.95},{f:44,snd:"fan_chime",vol:-1,pitch:1.05}],heaven_needle:[{f:4,snd:"beam_charge",vol:-5,pitch:1.12,charge:!0},{f:50,snd:"__duck",vol:0,pitch:1},{f:54,snd:"laser_zing",vol:.5,pitch:.88},{f:54,snd:"sub_drop",vol:1,pitch:1},{f:92,snd:"vacuum_cut",vol:-2,pitch:.92},{f:96,snd:"sub_boom",vol:2,pitch:.88},{f:96,snd:"void_hum",vol:-4.5,pitch:.9,charge:!0}]};class Zv{constructor(){this.enabled=!0,this.ctx=null,this.buffers=new Map,this.loading=new Map,this.customStems=[],this.recipes=new Map,this.activeCharges=[],this.lastSeq=null,this.lastFrame=-1}ensureCtx(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;t&&(this.ctx=new t)}return this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}getLayers(t){if(!this.recipes.has(t)){const e=jv[t]||[{f:2,snd:"whoosh_rev",vol:-5,pitch:1,charge:!0},{f:24,snd:"sub_drop",vol:.5,pitch:1}];this.recipes.set(t,e.map(i=>({mute:!1,charge:!1,...i})))}return this.recipes.get(t)}allStems(){return[...this.customStems,...Is]}async loadBuffer(t,e=1){if(!t||t==="__duck")return null;const i=e>1?`${t}_${e}`:t;if(this.buffers.has(i))return this.buffers.get(i);if(this.loading.has(i))return this.loading.get(i);const s=this.ensureCtx();if(!s)return null;const a=qv?"/ember-vfx-studio/":"/",o=$v.has(t)?"mp3":"wav",r=`${a}sfx/layers/${i}.${o}`,l=fetch(r).then(c=>c.ok?c.arrayBuffer():null).then(c=>c?s.decodeAudioData(c):null).then(c=>(c&&this.buffers.set(i,c),this.loading.delete(i),c)).catch(()=>(this.loading.delete(i),null));return this.loading.set(i,l),l}async addCustomFiles(t){const e=this.ensureCtx();if(!e)return[];const i=[];for(const s of Array.from(t||[]))try{const a=await s.arrayBuffer(),o=await e.decodeAudioData(a),r=s.name.replace(/\.[^.]+$/,"").replace(/[^a-zA-Z0-9_-]/g,"_").toLowerCase();if(this.buffers.set(r,o),!this.customStems.some(l=>l.id===r)&&!Is.some(l=>l.id===r))this.customStems.unshift({id:r,label:`★ ${s.name}`});else{const l=Is.findIndex(c=>c.id===r);l>=0&&!Is[l].label.startsWith("★")&&(Is[l].label=`★ ${Is[l].label} (ไฟล์จริง)`)}i.push(r)}catch{}return i}preloadSequence(t){const e=this.getLayers(t);for(const i of e){const s=F0[i.snd]||1;for(let a=1;a<=s;a++)this.loadBuffer(i.snd,a)}}duckCharges(){const t=this.ctx;if(!t)return;const e=t.currentTime;for(const i of this.activeCharges)try{i.gain.gain.cancelScheduledValues(e),i.gain.gain.setValueAtTime(i.gain.gain.value,e),i.gain.gain.linearRampToValueAtTime(1e-4,e+.07),i.src.stop(e+.08)}catch{}this.activeCharges=[]}stopAll(){for(const t of this.activeCharges)try{t.src.stop()}catch{}this.activeCharges=[]}playLayerNow(t){if(!t||t.mute)return;if(t.snd==="__duck"){this.duckCharges();return}if(!this.ensureCtx())return;const i=F0[t.snd]||1,s=i>1?1+Math.floor(Math.random()*i):1,a=s>1?`${t.snd}_${s}`:t.snd,o=this.buffers.get(a)||this.buffers.get(t.snd);if(!o){this.loadBuffer(t.snd,s).then(r=>{r&&this.enabled&&this._fireBuffer(r,t)});return}this._fireBuffer(o,t)}_fireBuffer(t,e){const i=this.ctx;if(!i)return;const s=i.createBufferSource();s.buffer=t,s.playbackRate.value=Math.max(.35,Math.min(2.5,Number(e.pitch)||1));const a=i.createGain(),o=Number(e.vol)||0;if(a.gain.value=Math.min(2,Math.pow(10,(o-4)/20)),s.connect(a),a.connect(i.destination),s.start(),e.charge){const r={src:s,gain:a};this.activeCharges.push(r),s.onended=()=>{this.activeCharges=this.activeCharges.filter(l=>l!==r)}}}reset(t){this.stopAll(),this.lastSeq=t,this.lastFrame=-1,t&&this.preloadSequence(t)}tick(t,e,i){if(!this.enabled||!i||!t)return;t!==this.lastSeq&&this.reset(t),e<this.lastFrame-2&&(this.stopAll(),this.lastFrame=-1);const s=this.getLayers(t);for(const a of s){const o=Number(a.f)||0;o>this.lastFrame&&o<=e&&this.playLayerNow(a)}this.lastFrame=e}exportGodotRecipe(t){const i=[...this.getLayers(t)].filter(s=>!s.mute).sort((s,a)=>s.f-a.f).map(s=>{if(s.snd==="__duck")return`		[${Math.round(s.f)}, "__duck"],`;const a=s.charge?", true":"";return`		[${Math.round(s.f)}, "${s.snd}", ${Number(s.vol).toFixed(1)}, ${Number(s.pitch).toFixed(2)}, 0.04${a}],`});return`	"${t}": [
${i.join(`
`)}
	],`}}const ze=new Zv;function Kv(n,t,e,i){const s=()=>{const a=ze.getLayers(t),o=ze.allStems();n.innerHTML=`
      <div class="sfx-box">
        <div class="sfx-head">
          <span>🔊 SFX Layer Mixer</span>
          <button class="btn sm ${ze.enabled?"primary":""}" id="btnSfxToggle">${ze.enabled?"🔊 เปิดเสียง":"🔇 ปิดเสียง"}</button>
        </div>
        <div class="sfx-actions">
          <label class="btn sm" style="cursor:pointer;text-align:center;">
            📁 อัปโหลดเสียงจริง
            <input type="file" id="inpSfxFiles" accept="audio/*" multiple style="display:none" />
          </label>
          <button class="btn sm" id="btnSfxAdd">+ เพิ่มชั้นที่เฟรมนี้</button>
          <button class="btn sm" id="btnSfxCopy">📋 Copy เข้า Godot</button>
        </div>
        <div class="sfx-list">
          ${a.map((r,l)=>`
            <div class="sfx-row ${r.mute?"muted-row":""}" data-i="${l}">
              <div class="sfx-row-top">
                <input class="sfx-f" type="number" min="0" max="300" value="${Math.round(r.f)}" title="เฟรมที่เล่น" />
                <select class="sfx-snd">
                  ${o.map(c=>`<option value="${c.id}" ${c.id===r.snd?"selected":""}>${c.label}</option>`).join("")}
                </select>
                <button class="btn sm sfx-test" title="ลองฟังชิ้นนี้">▶</button>
                <button class="btn sm sfx-mute" title="ปิด/เปิดชั้นนี้">${r.mute?"🔇":"🔊"}</button>
                <button class="btn sm sfx-del" title="ลบชั้นนี้">✕</button>
              </div>
              ${r.snd!=="__duck"?`
              <div class="sfx-row-sliders">
                <label>ดัง <span>${Number(r.vol).toFixed(1)}dB</span>
                  <input class="sfx-vol" type="range" min="-20" max="6" step="0.5" value="${r.vol}" />
                </label>
                <label>Pitch <span>${Number(r.pitch).toFixed(2)}x</span>
                  <input class="sfx-pitch" type="range" min="0.5" max="1.8" step="0.02" value="${r.pitch}" />
                </label>
              </div>`:""}
            </div>
          `).join("")}
        </div>
      </div>
    `,n.querySelector("#btnSfxToggle").addEventListener("click",()=>{ze.ensureCtx(),ze.enabled=!ze.enabled,ze.enabled||ze.stopAll(),s()}),n.querySelector("#inpSfxFiles").addEventListener("change",async r=>{const l=await ze.addCustomFiles(r.target.files);l.length&&(i(`โหลดไฟล์เสียงจริง ${l.length} ไฟล์แล้ว! เลือกในช่องด้านล่างได้เลย`),s())}),n.querySelector("#btnSfxAdd").addEventListener("click",()=>{ze.ensureCtx(),a.push({f:Math.floor(e()),snd:ze.allStems()[0].id,vol:0,pitch:1,mute:!1,charge:!1}),a.sort((r,l)=>r.f-l.f),s()}),n.querySelector("#btnSfxCopy").addEventListener("click",()=>{var l;const r=ze.exportGodotRecipe(t);(l=navigator.clipboard)==null||l.writeText(r).then(()=>i("คัดลอกสูตร SFX สำหรับ scripts/vfx_sfx_player.gd แล้ว!"),()=>i("คัดลอกไม่สำเร็จ — ดูใน console",!0))}),n.querySelectorAll(".sfx-row").forEach(r=>{const l=Number(r.dataset.i),c=a[l];r.querySelector(".sfx-f").addEventListener("change",f=>{c.f=Math.max(0,Number(f.target.value)||0)}),r.querySelector(".sfx-snd").addEventListener("change",f=>{c.snd=f.target.value,ze.loadBuffer(c.snd),s()}),r.querySelector(".sfx-test").addEventListener("click",()=>{ze.ensureCtx(),ze.playLayerNow({...c,mute:!1})}),r.querySelector(".sfx-mute").addEventListener("click",()=>{c.mute=!c.mute,s()}),r.querySelector(".sfx-del").addEventListener("click",()=>{a.splice(l,1),s()});const h=r.querySelector(".sfx-vol");h&&h.addEventListener("input",f=>{c.vol=Number(f.target.value),h.previousElementSibling.textContent=`${c.vol.toFixed(1)}dB`});const d=r.querySelector(".sfx-pitch");d&&d.addEventListener("input",f=>{c.pitch=Number(f.target.value),d.previousElementSibling.textContent=`${c.pitch.toFixed(2)}x`})})};ze.preloadSequence(t),s()}window.addEventListener("pointerdown",()=>ze.ensureCtx(),{once:!0});const he=new hv(document.getElementById("threeContainer")),Ys=new Xv(he);let _i=null,cs=!1;const Bh=()=>_i?Ys.total:Et.totalFrames;let Et=Hh($s[0]);var U0,z0;let ti=((U0=Et.layers[2])==null?void 0:U0.id)||((z0=Et.layers[0])==null?void 0:z0.id)||null,Us="seq",_r="all",xr="all",va="sizeOverLife",Gn=!0,de=34,Vh=1,Gh=!0,yr=!1,os=null,ya=.35,zs=!0,qi=[];const Xs=[],Vr=[];function Ki(n){return JSON.parse(JSON.stringify(n))}function Hh(n){return{name:n.name.replace(/\s+/g,""),fps:60,totalFrames:n.totalFrames||140,layers:n.layers.map(t=>({...Ki(t),id:`L_${Math.random().toString(36).slice(2,8)}`}))}}function sn(){Xs.push(Ki(Et)),Xs.length>35&&Xs.shift(),Vr.length=0}function pi(n,t=!1){const e=document.getElementById("toast");e.textContent=n,e.style.borderColor=t?"#ef4444":"#34d399",e.style.color=t?"#fecaca":"#d1fae5",e.classList.add("show"),clearTimeout(pi._t),pi._t=setTimeout(()=>e.classList.remove("show"),3200)}function Ti(n=!0){var e;_i&&Jv(),document.getElementById("compTitle").value=Et.name,document.getElementById("compMeta").textContent=`COMPOSITION / ${Et.layers.length} LAYERS · ${Et.fps} FPS · ACES BLOOM (T:0.85)`;const t=document.getElementById("frameScrubber");t.max=Et.totalFrames,t.value=Math.floor(de),Et.layers.some(i=>i.id===ti)||(ti=((e=Et.layers[0])==null?void 0:e.id)||null),n&&he.rebuildLayers(Et.layers),he.evaluate(Et.layers,de),Ra(),wa()}function nc(n){const t=ia.find(a=>a.id===n);if(!t)return;const e=!_i;_i=n,Ys.load(cs?`hit:${n}`:n),he.vfxRoot.visible=!1;const i=document.getElementById("btnHitView");i.style.display="block",i.classList.toggle("on",cs),i.textContent=cs?"✦ กลับไปดูท่า":"🎯 ดูหุ่นโดนท่านี้",e&&Wh(),de=0,ze.reset(n),Gn=!0,document.getElementById("btnPlay").textContent="⏸ หยุด";const s=document.getElementById("frameScrubber");s.max=Ys.total,document.getElementById("compTitle").value=t.name,document.getElementById("compMeta").textContent=`SEQUENCE · ${t.th} · ${Ys.total} F @ 60 FPS`,Qv(t),tn()}function Wh(){var t;const n=he.camera.aspect<1?1.75:1;cs?(he.camera.position.set(-2.6*n,1.5+.9*n,4.4*n),he.controls.target.set(-.2,1.35,0)):(t=ia.find(e=>e.id===_i))!=null&&t.small&&!String(_i).startsWith("cmp_")?(he.camera.position.set(2.4+3.6*n,1.4+1.6*n,6.4*n),he.controls.target.set(2.4,1,0)):(he.camera.position.set(6.6*n,1.9+1.5*n,10.2*n),he.controls.target.set(0,1.9,0)),he.controls.update()}function Jv(){document.getElementById("btnHitView").style.display="none",_i=null,ze.stopAll(),Ys.unload(),he.vfxRoot.visible=!0}function Qv(n){document.getElementById("timelineBox").innerHTML=`
    <div class="seq-info">
      <div class="seq-info-title" style="--acc:${n.accent}">${n.name} <span>${n.th}</span></div>
      <div class="seq-info-note">${cs?`🎯 หุ่นโดนท่านี้ · ผลที่ศัตรูได้รับ: <b>${Wv(n.id)}</b>`:n.note}</div>
      <div class="seq-info-hint">ลากนิ้วบนจอเพื่อหมุนกล้อง · ถ่างนิ้วเพื่อซูม · เลื่อนแถบด้านบนเพื่อดูทีละเฟรม</div>
    </div>`;const t=document.getElementById("inspectorBody");t.innerHTML=`
    <div class="sec-title">ท่าไม้ตาย (Sequence)</div>
    <div class="seq-side">
      <p><b>${n.name}</b> · ${n.th}</p>
      <p>${n.note}</p>
    </div>
    <div id="sfxMixerMount"></div>`,Kv(document.getElementById("sfxMixerMount"),n.id,()=>de,pi)}document.getElementById("btnHitView").addEventListener("click",()=>{if(!_i)return;cs=!cs,nc(_i),Wh()});function tn(){var i,s,a,o;const n=document.getElementById("libraryBody"),t=(document.getElementById("libSearch").value||"").trim().toLowerCase(),e=document.getElementById("libCount");if(document.getElementById("libSearch").style.display=Us==="reference"||Us==="seq"?"none":"block",Us==="seq"){const r=new Set(["red_verdict","chill_nova","oath_cleave","shield_bash","bleed_mark","parry_flash","perfect_dodge","vesper_clock","gem_abyssal_leviathan"]),l=ia.filter(_=>r.has(_.id)).length,c=ia.filter(_=>window.__showHiddenSeq||!r.has(_.id)||_.id===_i);e.textContent=`${c.length} ท่า`;const h=_=>`
      <button class="seq-card ${_i===_.id?"selected":""}" data-seq="${_.id}" style="--acc:${_.accent}">
        <span class="seq-dot"></span>
        <span class="seq-text"><b>${_.name}</b><small>${_.th}${_.tag?` · <i>${_.tag}</i>`:""}</small></span>
      </button>`,d=c.filter(_=>_.gemini),f=c.filter(_=>_.small&&!_.gemini),u=c.filter(_=>!_.small&&!_.gemini);n.innerHTML=`<div class="seq-list">
      ${d.length?`<div class="seq-head" style="color:#7dd3fc">✦ Gemini · สร้างสรรค์ใหม่ (${d.length})</div>${d.map(h).join("")}`:""}
      <div class="seq-head">ท่าเล็ก · ใช้บ่อย / การ์ดอัพเกรด (${f.length})</div>${f.map(h).join("")}
      <div class="seq-head">ท่าใหญ่ · ท่าวิวัฒน์ / ไม้ตาย (${u.length})</div>${u.map(h).join("")}
      ${l?`<button class="btn sm" id="seqHiddenToggle" style="margin-top:10px;font-size:10px;opacity:.7">${window.__showHiddenSeq?"ซ่อนท่าที่ไม่เอา":`แสดงท่าที่ซ่อนไว้ (${l})`}</button>`:""}
    </div>`,n.querySelectorAll("[data-seq]").forEach(_=>_.addEventListener("click",()=>nc(_.dataset.seq))),(i=document.getElementById("seqHiddenToggle"))==null||i.addEventListener("click",()=>{window.__showHiddenSeq=!window.__showHiddenSeq,tn()});return}if(Us==="presets"){const r=$s.filter(c=>(xr==="all"||c.group===xr)&&(!t||c.name.toLowerCase().includes(t)||c.tag.toLowerCase().includes(t)));e.textContent=`${r.length} ต้นแบบ`;const l=`<div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:8px;">
      ${qo.map(c=>`<button class="btn sm ${xr===c.id?"active":""}" data-group="${c.id}" style="font-size:10px;padding:3px 6px;">${c.label}</button>`).join("")}
    </div>`;n.innerHTML=`${l}<div class="preset-grid">${r.map(c=>`
      <div class="preset-card" data-preset="${c.id}">
        <div class="preset-thumb" style="--glow:${c.accent}">✦</div>
        <div class="preset-name">+ ${c.name}</div>
        <div class="preset-tag">${c.tag}</div>
      </div>`).join("")}</div>`,n.querySelectorAll("[data-group]").forEach(c=>{c.addEventListener("click",()=>{xr=c.dataset.group,tn()})}),n.querySelectorAll("[data-preset]").forEach(c=>{c.addEventListener("click",()=>{var d,f;const h=$s.find(u=>u.id===c.dataset.preset);h&&(sn(),Et=Hh(h),ti=((d=Et.layers[2])==null?void 0:d.id)||((f=Et.layers[0])==null?void 0:f.id)||null,de=28,Ti(!0),pi(`โหลดพรีเซ็ต "${h.name}" (${Et.layers.length} เลเยอร์)`))})})}else if(Us==="components"){const r=qs.filter(c=>(_r==="all"||c.cat===_r)&&(!t||c.label.toLowerCase().includes(t)||c.id.includes(t)));e.textContent=`${r.length} ชิ้นส่วน`;const l=`<div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:8px;">
      ${Kh.map(c=>`<button class="btn sm ${_r===c.id?"active":""}" data-cat="${c.id}" style="font-size:10px;padding:3px 6px;">${c.label}</button>`).join("")}
    </div>`;n.innerHTML=`${l}<div class="preset-grid">${r.map(c=>`
      <div class="preset-card" data-comp="${c.id}">
        <div class="preset-thumb" style="--glow:${c.color}">${c.icon}</div>
        <div class="preset-name">+ ${c.label.split(" ")[0]}</div>
        <div class="preset-tag">${c.id}</div>
      </div>`).join("")}</div>`,n.querySelectorAll("[data-cat]").forEach(c=>{c.addEventListener("click",()=>{_r=c.dataset.cat,tn()})}),n.querySelectorAll("[data-comp]").forEach(c=>{c.addEventListener("click",()=>{const h=c.dataset.comp,d=qs.find(u=>u.id===h);sn();const f=X(h,{name:d?d.label.split(" ")[0]:h,colorMain:(d==null?void 0:d.color)||"#ffaa33",colorGlow:(d==null?void 0:d.color)||"#ff6611",posY:h==="rune"||h==="ring"||h==="double_ring"||h==="ground_crack"?.08:h==="beam"||h==="tornado"||h==="helix_pillar"||h==="pillar_ring"||h==="ice_spikes"||h==="hex_shield"?0:1,startFrame:Math.min(Math.floor(de),Et.totalFrames-30),endFrame:Math.min(Et.totalFrames,Math.floor(de)+75)});Et.layers.push(f),ti=f.id,Ti(!0),pi(`เพิ่มเลเยอร์ "${f.name}" แล้ว`)})})}else{e.textContent="อ้างอิงรูปภาพ",n.innerHTML=`
      <div class="ref-panel">
        <div class="ref-drop" id="refDropZone">
          🖼️ คลิกเพื่ออัปโหลดรูป VFX อ้างอิง<br />
          <span style="font-size:10.5px;">ซ้อนภาพโปร่งแสงบนจอ 3D + ดูดพาเลตต์สีอัตโนมัติ</span>
          <input type="file" id="refFileInput" accept="image/*" style="display:none" />
        </div>
        ${os?`
          <img class="ref-preview-img" src="${os}" alt="Reference" />
          <div class="field">
            <div class="field-row"><span>ความโปร่งแสงภาพซ้อน</span><b>${Math.round(ya*100)}%</b></div>
            <input type="range" id="refOpacitySlider" min="0" max="0.85" step="0.05" value="${ya}" />
          </div>
          <div class="grid-2">
            <button class="btn sm ${zs?"active":""}" id="btnToggleRefOverlay">${zs?"ซ่อนภาพซ้อน":"แสดงภาพซ้อน"}</button>
            <button class="btn sm danger" id="btnClearRef">ลบรูปอ้างอิง</button>
          </div>
          <div class="sec-title">พาเลตต์สีที่ดูดจากรูป (คลิกเพื่อใช้)</div>
          <div class="palette-row">
            ${qi.map(h=>`<div class="swatch" style="background:${h}" data-swatch="${h}" title="${h}"></div>`).join("")}
          </div>
          <button class="btn sm primary" id="btnApplyPaletteAll">✨ ใส่เป็น ColorOverLife ของเลเยอร์นี้</button>
        `:`<div style="font-size:11.5px;color:var(--muted);line-height:1.5;">
                อัปโหลดภาพสกิล/เอฟเฟกต์อ้างอิง เพื่อวางเทียบมุมกล้อง 3D และดูดไล่เฉดสี 4 จุดลง ColorOverLife ได้ทันที!
              </div>`}
      </div>
    `;const r=document.getElementById("refDropZone"),l=document.getElementById("refFileInput");r.addEventListener("click",()=>l.click()),l.addEventListener("change",()=>{var f;const h=(f=l.files)==null?void 0:f[0];if(!h)return;const d=new FileReader;d.onload=()=>{os=d.result,zs=!0,t2(os).then(u=>{qi=u,br(),tn(),pi("โหลดรูปอ้างอิงและดูดพาเลตต์สีแล้ว!")})},d.readAsDataURL(h)});const c=document.getElementById("refOpacitySlider");c&&c.addEventListener("input",()=>{ya=Number(c.value),br(),c.previousElementSibling.querySelector("b").textContent=`${Math.round(ya*100)}%`}),(s=document.getElementById("btnToggleRefOverlay"))==null||s.addEventListener("click",()=>{zs=!zs,br(),tn()}),(a=document.getElementById("btnClearRef"))==null||a.addEventListener("click",()=>{os=null,qi=[],br(),tn()}),n.querySelectorAll("[data-swatch]").forEach(h=>{h.addEventListener("click",()=>{var f;const d=Et.layers.find(u=>u.id===ti);d&&(sn(),d.colorMain=h.dataset.swatch,(f=d.colorOverLife)!=null&&f[1]&&(d.colorOverLife[1].hex=h.dataset.swatch),Ti(!0))})}),(o=document.getElementById("btnApplyPaletteAll"))==null||o.addEventListener("click",()=>{const h=Et.layers.find(d=>d.id===ti);!h||!qi.length||(sn(),h.colorCore=qi[0]||"#ffffff",h.colorMain=qi[1]||qi[0],h.colorGlow=qi[2]||qi[1]||qi[0],h.colorOverLife=[{t:0,hex:h.colorCore},{t:.28,hex:h.colorMain},{t:.72,hex:h.colorGlow},{t:1,hex:qi[3]||"#1c0b14"}],Ti(!0),pi("อัปเดต ColorOverLife จากรูปอ้างอิงแล้ว!"))})}}function br(){const n=document.getElementById("refOverlay");os&&zs?(n.src=os,n.style.opacity=String(ya),n.style.display="block"):n.style.display="none"}function t2(n){return new Promise(t=>{const e=new Image;e.onload=()=>{const i=document.createElement("canvas");i.width=48,i.height=48;const s=i.getContext("2d");s.drawImage(e,0,0,48,48);const a=s.getImageData(0,0,48,48).data,o=new Map;for(let l=0;l<a.length;l+=4){const c=a[l],h=a[l+1],d=a[l+2],f=.299*c+.587*h+.114*d;if(f<32)continue;const u=`${Math.round(c/32)*32},${Math.round(h/32)*32},${Math.round(d/32)*32}`,_=Math.max(c,h,d)-Math.min(c,h,d);o.set(u,(o.get(u)||0)+1+_*.04+f*.015)}const r=[...o.entries()].sort((l,c)=>c[1]-l[1]).slice(0,6).map(([l])=>{const[c,h,d]=l.split(",").map(f=>Math.min(255,Number(f)));return"#"+[c,h,d].map(f=>f.toString(16).padStart(2,"0")).join("")});t(r.length?r:["#fff7cc","#ffaa33","#ff5511"])},e.src=n})}const Xo={anticipation:"#38bdf8",impact:"#fef08a",dissipation:"#fb923c"},e2={anticipation:"ANT",impact:"IMP",dissipation:"DIS"};function Ra(){const n=document.getElementById("timelineBox"),t=Math.max(1,Et.totalFrames),e=de/t*100;n.innerHTML=Et.layers.map(i=>{const s=(i.startFrame||0)/t*100,a=Math.max(2.5,((i.endFrame||60)-(i.startFrame||0))/t*100),o=i.id===ti?"selected":"",r=i.phase||"dissipation";return`
        <div class="tl-row ${o}" data-layer="${i.id}">
          <div class="tl-label">
            <input type="checkbox" data-vis="${i.id}" ${i.visible!==!1?"checked":""} />
            <span style="font-size:9px;padding:1px 4px;border-radius:3px;background:${Xo[r]}22;color:${Xo[r]};border:1px solid ${Xo[r]}66">${e2[r]}</span>
            <span>${i.name}</span>
          </div>
          <div class="tl-track">
            <div class="tl-bar" style="left:${s}%;width:${a}%;background:${i.colorMain};opacity:${i.visible===!1?.3:.9}">
              ${i.startFrame}-${i.endFrame}f
            </div>
            <div class="tl-playhead" style="left:${e}%"></div>
          </div>
        </div>
      `}).join(""),n.querySelectorAll("[data-layer]").forEach(i=>{i.addEventListener("click",s=>{s.target.matches("input[type='checkbox']")||(ti=i.dataset.layer,Ra(),wa())})}),n.querySelectorAll("[data-vis]").forEach(i=>{i.addEventListener("change",()=>{const s=Et.layers.find(a=>a.id===i.dataset.vis);s&&(s.visible=i.checked,he.evaluate(Et.layers,de),Ra())})})}function i2(n,t,e){const i=n.getContext("2d"),s=n.width,a=n.height,o=e==="sizeOverLife"?2.5:1,r=10;let l=-1;const c=u=>({x:r+u.t*(s-r*2),y:a-r-Math.min(o,Math.max(0,u.v))/o*(a-r*2)}),h=(u,_)=>({t:Math.max(0,Math.min(1,(u-r)/(s-r*2))),v:Math.max(0,Math.min(o,(a-r-_)/(a-r*2)*o))}),d=()=>{const u=t[e]||[];i.clearRect(0,0,s,a),i.fillStyle="#090d16",i.fillRect(0,0,s,a),i.strokeStyle="#1c263b",i.lineWidth=1;for(let p=1;p<4;p++){const b=r+p/4*(a-r*2);i.beginPath(),i.moveTo(r,b),i.lineTo(s-r,b),i.stroke()}if(!u.length)return;const _=e==="sizeOverLife"?"#38bdf8":e==="alphaOverLife"?"#34d399":"#fb923c";i.beginPath();const v=c(u[0]);i.moveTo(v.x,a-r);for(const p of u){const b=c(p);i.lineTo(b.x,b.y)}const m=c(u[u.length-1]);i.lineTo(m.x,a-r),i.closePath(),i.fillStyle=_+"26",i.fill(),i.strokeStyle=_,i.lineWidth=2.2,i.beginPath(),u.forEach((p,b)=>{const w=c(p);b===0?i.moveTo(w.x,w.y):i.lineTo(w.x,w.y)}),i.stroke(),u.forEach((p,b)=>{const w=c(p);i.fillStyle=b===l?"#ffffff":_,i.beginPath(),i.arc(w.x,w.y,4.5,0,Math.PI*2),i.fill(),i.strokeStyle="#090d16",i.lineWidth=1.5,i.stroke()})},f=u=>{const _=n.getBoundingClientRect();return{x:(u.clientX-_.left)/_.width*s,y:(u.clientY-_.top)/_.height*a}};n.addEventListener("pointerdown",u=>{const _=f(u),v=t[e];let m=-1,p=14;v.forEach((b,w)=>{const x=c(b),P=Math.hypot(x.x-_.x,x.y-_.y);P<p&&(p=P,m=w)}),m>=0&&(l=m,n.setPointerCapture(u.pointerId),d())}),n.addEventListener("pointermove",u=>{if(l<0)return;const _=f(u),v=t[e],m=h(_.x,_.y);l===0?m.t=0:l===v.length-1?m.t=1:m.t=Math.max(v[l-1].t+.03,Math.min(v[l+1].t-.03,m.t)),v[l]={t:Number(m.t.toFixed(2)),v:Number(m.v.toFixed(2))},d(),he.evaluate(Et.layers,de)}),n.addEventListener("pointerup",()=>{l=-1,d()}),d()}function wa(){var o,r,l;const n=document.getElementById("inspectorBody"),t=Et.layers.find(c=>c.id===ti);if(!t){n.innerHTML='<div style="color:var(--muted);padding:12px;">เลือกเลเยอร์จากไทม์ไลน์ด้านล่าง หรือเพิ่มชิ้นส่วนจากฝั่งซ้าย</div>';return}const e=(c,h,d,f,u,_)=>`
    <div class="field">
      <div class="field-row"><span>${h}</span><b data-val="${c}">${_}</b></div>
      <input type="range" data-bind="${c}" min="${d}" max="${f}" step="${u}" value="${_}" />
    </div>
  `,i=`linear-gradient(90deg, ${(t.colorOverLife||[]).map(c=>`${c.hex} ${Math.round(c.t*100)}%`).join(", ")})`,s=t.subEmitter||{enabled:!1,kind:"sparks",count:24,speedMin:1.2,speedMax:3.4,sizeMin:.08,sizeMax:.24};n.innerHTML=`
    <div style="font-size:12px;font-weight:800;color:var(--muted);">ปรับเลเยอร์ที่เลือก</div>
    <input class="inp" data-bind="name" value="${t.name}" />
    <div class="grid-2">
      <select class="sel" data-bind="type">
        ${qs.map(c=>`<option value="${c.id}" ${c.id===t.type?"selected":""}>${c.label}</option>`).join("")}
      </select>
      <select class="sel" data-bind="phase">
        <option value="anticipation" ${t.phase==="anticipation"?"selected":""}>1. Anticipation</option>
        <option value="impact" ${t.phase==="impact"?"selected":""}>2. Impact (1-3f)</option>
        <option value="dissipation" ${t.phase==="dissipation"?"selected":""}>3. Dissipation</option>
      </select>
    </div>

    <div class="sec-title">Over-Life Curves (ลากจุดได้ · ตรงกับ Roblox)</div>
    <div class="grid-3">
      <button class="btn sm ${va==="sizeOverLife"?"active":""}" data-curve="sizeOverLife">Size</button>
      <button class="btn sm ${va==="alphaOverLife"?"active":""}" data-curve="alphaOverLife">Alpha</button>
      <button class="btn sm ${va==="erosionOverLife"?"active":""}" data-curve="erosionOverLife">Erosion</button>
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
      ${e("startFrame","Start f",0,Et.totalFrames-3,1,t.startFrame)}
      ${e("endFrame","End f",3,Et.totalFrames,1,t.endFrame)}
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
  `,i2(document.getElementById("curveCanvas"),t,va),n.querySelectorAll("[data-curve]").forEach(c=>{c.addEventListener("click",()=>{va=c.dataset.curve,wa()})}),n.querySelectorAll("[data-cpre]").forEach(c=>{c.addEventListener("click",()=>{const h=O0[c.dataset.cpre];h&&(t.sizeOverLife=Ki(h.sizeOverLife),t.alphaOverLife=Ki(h.alphaOverLife),t.erosionOverLife=Ki(h.erosionOverLife),c.dataset.cpre==="impactFlash"&&(t.phase="impact",t.endFrame=Math.min(Et.totalFrames,(t.startFrame||0)+6)),wa(),Ra(),he.evaluate(Et.layers,de))})}),n.querySelectorAll("[data-cstop]").forEach(c=>{c.addEventListener("input",()=>{var d;const h=Number(c.dataset.cstop);(d=t.colorOverLife)!=null&&d[h]&&(t.colorOverLife[h].hex=c.value,h===1&&(t.colorMain=c.value)),he.evaluate(Et.layers,de)})});const a=new Set(["type","colorCore","coreBoost","uvScrollX","uvScrollY","noiseStrength","erosionSoft","radius","count"]);n.querySelectorAll("[data-bind]").forEach(c=>{const h=c.dataset.bind,d=c.tagName==="SELECT"||c.type==="checkbox"?"change":"input";c.addEventListener(d,()=>{const f=c.type==="checkbox"?c.checked:c.type==="range"?Number(c.value):c.value;t[h]=f;const u=n.querySelector(`[data-val="${h}"]`);u&&(u.textContent=String(f)),a.has(h)&&he.rebuildLayers(Et.layers),he.evaluate(Et.layers,de),(h==="name"||h==="startFrame"||h==="endFrame"||h==="phase")&&Ra()})}),(o=document.getElementById("chkSubEmit"))==null||o.addEventListener("change",c=>{t.subEmitter={...s,enabled:c.target.checked},he.rebuildLayers(Et.layers),he.evaluate(Et.layers,de),wa()}),(r=document.getElementById("selSubKind"))==null||r.addEventListener("change",c=>{t.subEmitter={...s,kind:c.target.value},he.rebuildLayers(Et.layers),he.evaluate(Et.layers,de)}),(l=document.getElementById("inpSubCount"))==null||l.addEventListener("change",c=>{t.subEmitter={...s,count:Math.max(4,Math.min(80,Number(c.target.value)||24))},he.rebuildLayers(Et.layers),he.evaluate(Et.layers,de)})}document.querySelectorAll(".tab").forEach(n=>{n.addEventListener("click",()=>{document.querySelectorAll(".tab").forEach(t=>t.classList.remove("active")),n.classList.add("active"),Us=n.dataset.tab,tn()})});document.getElementById("libSearch").addEventListener("input",tn);document.getElementById("compTitle").addEventListener("input",n=>Et.name=n.target.value);document.getElementById("btnAutoMix").addEventListener("click",()=>{var a,o;sn();const n=[["#fff8dc","#ffbd42","#ff5e14","#4a1208"],["#e6fcff","#66e0ff","#2563eb","#0f172a"],["#ffe6f8","#ff66d4","#9333ea","#2e1065"],["#e8fff2","#68f2a8","#fbbf24","#064e3b"]],t=n[Math.floor(Math.random()*n.length)],e=[{t:0,hex:t[0]},{t:.28,hex:t[1]},{t:.72,hex:t[2]},{t:1,hex:t[3]}],s=["spike_halo","slash","double_slash","beam","ring","rune","tornado","portal_vortex","hex_shield"].sort(()=>Math.random()-.5).slice(0,3);Et={name:`AutoMix_${Math.floor(100+Math.random()*899)}`,fps:60,totalFrames:130,layers:[X("orb",{name:"1. Anticipation",phase:"anticipation",startFrame:0,endFrame:18,colorCore:t[0],colorMain:t[1],colorOverLife:Ki(e),posY:1.1,radius:.85}),X("starburst",{name:"2. Impact Flash",phase:"impact",startFrame:16,endFrame:23,colorCore:"#ffffff",colorMain:t[0],colorOverLife:Ki(e),posY:1.1,radius:1.9,coreBoost:2.2}),...s.map((r,l)=>{var c;return X(r,{name:`${l+3}. ${((c=qs.find(h=>h.id===r))==null?void 0:c.label.split(" ")[0])||r}`,phase:"dissipation",startFrame:17+l*4,endFrame:96+l*10,colorCore:t[0],colorMain:t[1],colorGlow:t[2],colorOverLife:Ki(e),posY:r==="rune"||r==="ring"?.06:r==="beam"||r==="tornado"?0:1.1,subEmitter:l===0?{enabled:!0,kind:"sparks",count:28,speedMin:1.4,speedMax:3.8,sizeMin:.08,sizeMax:.22}:{enabled:!1}})})]},ti=((a=Et.layers[2])==null?void 0:a.id)||((o=Et.layers[0])==null?void 0:o.id)||null,de=28,Ti(!0),pi("สุ่มชุดสกิล 3-Phase (Anticipation → Impact → Dissolve) แล้ว!")});document.getElementById("btnReset").addEventListener("click",()=>{sn(),Et={name:"NewVfx",fps:60,totalFrames:120,layers:[]},ti=null,de=0,Ti(!0)});document.getElementById("btnUndo").addEventListener("click",()=>{Xs.length&&(Vr.push(Ki(Et)),Et=Xs.pop(),Ti(!0))});document.getElementById("btnRedo").addEventListener("click",()=>{Vr.length&&(Xs.push(Ki(Et)),Et=Vr.pop(),Ti(!0))});const n2=["btnCamOrbit","btnCamGame","btnCamFront","btnCamTop"],Zr=(n,t)=>{n2.forEach(e=>document.getElementById(e).classList.toggle("active",e===n)),he.setCameraPreset(t)};document.getElementById("btnCamOrbit").addEventListener("click",()=>Zr("btnCamOrbit","orbit"));document.getElementById("btnCamGame").addEventListener("click",()=>Zr("btnCamGame","game"));document.getElementById("btnCamFront").addEventListener("click",()=>Zr("btnCamFront","front"));document.getElementById("btnCamTop").addEventListener("click",()=>Zr("btnCamTop","top"));document.getElementById("btnToggleGrid").addEventListener("click",n=>{yr=!yr,he.setGridVisible(yr),n.target.textContent=yr?"ซ่อนกริด":"แสดงกริด"});document.getElementById("bloomSlider").addEventListener("input",n=>he.setBloomStrength(n.target.value));document.getElementById("btnPlay").addEventListener("click",n=>{Gn=!Gn,n.target.textContent=Gn?"⏸ หยุด":"▶ เล่น"});document.getElementById("btnRestart").addEventListener("click",()=>{de=0,he.evaluate(Et.layers,de)});document.getElementById("btnPrevF").addEventListener("click",()=>{Gn=!1,document.getElementById("btnPlay").textContent="▶ เล่น",de=Math.max(0,Math.floor(de)-1),he.evaluate(Et.layers,de)});document.getElementById("btnNextF").addEventListener("click",()=>{Gn=!1,document.getElementById("btnPlay").textContent="▶ เล่น",de=Math.min(Bh(),Math.floor(de)+1)});document.getElementById("chkLoop").addEventListener("change",n=>Gh=n.target.checked);document.getElementById("selSpeed").addEventListener("change",n=>Vh=Number(n.target.value));const Yh=document.getElementById("selTheme");Gr.forEach(n=>{const t=document.createElement("option");t.value=n.id,t.textContent=n.label,t.style.color=n.c[2],Yh.appendChild(t)});Yh.addEventListener("change",n=>{var e;const t=n.target.value;t&&(sn(),Zh(Et,t),Ti(!0),pi(`เปลี่ยนธีมทั้งชุดเป็น "${(e=Gr.find(i=>i.id===t))==null?void 0:e.label}" แล้ว (Undo ได้)`),n.target.value="")});document.getElementById("chkAnime").addEventListener("change",n=>{he.setAnimeStep(n.target.checked),he.evaluate(Et.layers,de)});document.getElementById("frameScrubber").addEventListener("input",n=>{de=Number(n.target.value),he.evaluate(Et.layers,de)});document.getElementById("btnMirror").addEventListener("click",n=>{he.mirror=!he.mirror,n.target.classList.toggle("active",he.mirror)});document.getElementById("btnDupLayer").addEventListener("click",()=>{const n=Et.layers.find(e=>e.id===ti);if(!n)return;sn();const t={...Ki(n),id:`L_${Math.random().toString(36).slice(2,8)}`,name:`${n.name} Copy`};Et.layers.push(t),ti=t.id,Ti(!0)});document.getElementById("btnSoloLayer").addEventListener("click",()=>{const n=Et.layers.find(t=>t.id===ti);n&&(n.solo=!n.solo,document.getElementById("btnSoloLayer").classList.toggle("active",n.solo),he.evaluate(Et.layers,de))});document.getElementById("btnDelLayer").addEventListener("click",()=>{var n;ti&&(sn(),Et.layers=Et.layers.filter(t=>t.id!==ti),ti=((n=Et.layers[0])==null?void 0:n.id)||null,Ti(!0))});function sc(n,t){const e=new Blob([t],{type:"text/plain;charset=utf-8"}),i=document.createElement("a");i.href=URL.createObjectURL(e),i.download=n,i.click(),URL.revokeObjectURL(i.href)}document.getElementById("btnSaveJson").addEventListener("click",()=>{const n=(Et.name||"vfx").replace(/[^a-zA-Z0-9_-]/g,"")||"vfx";sc(`${n}.uvfx.json`,JSON.stringify(Et,null,2)),pi(`บันทึก ${n}.uvfx.json เรียบร้อย!`)});document.getElementById("btnOpen").addEventListener("click",()=>document.getElementById("fileOpenInput").click());document.getElementById("fileOpenInput").addEventListener("change",n=>{var i;const t=(i=n.target.files)==null?void 0:i[0];if(!t)return;const e=new FileReader;e.onload=()=>{var s,a;try{sn(),Et=JSON.parse(String(e.result)),ti=((a=(s=Et.layers)==null?void 0:s[0])==null?void 0:a.id)||null,Ti(!0),pi(`เปิดไฟล์ ${t.name} สำเร็จ!`)}catch{pi("ไฟล์ JSON ไม่ถูกต้อง",!0)}},e.readAsText(t)});document.getElementById("btnExportLuau").addEventListener("click",()=>{const n=(Et.name||"CustomVfx").replace(/[^a-zA-Z0-9_]/g,"")||"CustomVfx";sc(`${n}.luau`,zh(Et)),pi(`ดาวน์โหลด ${n}.luau (พร้อม NumberSequence & ColorSequence) แล้ว!`)});document.getElementById("btnSaveRoblox").addEventListener("click",async()=>{const n=(Et.name||"CustomVfx").replace(/[^a-zA-Z0-9_]/g,"")||"CustomVfx",t=zh(Et);try{const i=await(await fetch("/api/save-roblox",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:n,luau:t})})).json();if(i.ok)pi(`⚡ ส่งเข้า ${i.file} แล้ว! Rojo ซิงค์อัตโนมัติ`);else throw new Error(i.error)}catch{sc(`${n}.luau`,t),pi(`ดาวน์โหลด ${n}.luau แทน`)}});let I0=performance.now();function Xh(n){requestAnimationFrame(Xh);const t=Math.min(.05,(n-I0)/1e3);I0=n;const e=Bh();Gn&&(de+=t*(_i?60:Et.fps||60)*Vh,de>e&&(de=Gh?0:e),document.getElementById("frameScrubber").value=String(Math.floor(de))),document.getElementById("frameReadout").textContent=`${Math.floor(de)} / ${e} f`;const i=de/Math.max(1,e)*100;document.querySelectorAll(".tl-playhead").forEach(s=>s.style.left=`${i}%`),_i?(Ys.evaluate(de),ze.tick(_i,de,Gn)):he.evaluate(Et.layers,de),he.render()}tn();Ti(!0);nc((ia.find(n=>n.small)||ia[0]).id);requestAnimationFrame(Xh);
