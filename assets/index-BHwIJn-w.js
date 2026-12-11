(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();const Br=[{id:"ember",label:"เพลิง Ember",c:["#fff6e0","#ffc14d","#ff7a1a","#b8300a","#2a0802"]},{id:"holy_gold",label:"ทองศักดิ์สิทธิ์",c:["#ffffff","#fff0a8","#ffd24a","#c98a12","#3a2204"]},{id:"solar",label:"สุริยะ",c:["#ffffff","#fff3b0","#ffb84d","#ff6a00","#3d1000"]},{id:"magma",label:"แมกมา",c:["#fff2c4","#ffb020","#ff4d00","#9e1500","#200300"]},{id:"crimson_gold",label:"ชาดทอง",c:["#fff4d6","#ffcf5c","#e04a1a","#8c0f1a","#1f0306"]},{id:"blood",label:"โลหิต",c:["#ffe3e3","#ff4a4a","#c4101c","#6a0410","#1a0004"]},{id:"rose_gold",label:"โรสโกลด์",c:["#fff1ea","#ffc3a8","#f08a6a","#a34b3a","#2a0e0a"]},{id:"sakura",label:"ซากุระ",c:["#fff0f6","#ffb3d9","#ff6fb5","#c2187a","#2e0418"]},{id:"twilight",label:"สนธยา",c:["#fff0fa","#ffa3d1","#b36bff","#4c2a9e","#0e0728"]},{id:"arcane",label:"อาคมม่วง",c:["#fbe7ff","#d58cff","#a347ff","#5b1bb8","#16062e"]},{id:"compline_ink",label:"หมึกคอมพลิน",c:["#f0e6ff","#9f7aea","#553c9a","#2d1b4e","#0b0614"]},{id:"lightning",label:"อสนี",c:["#ffffff","#e3f4ff","#8fd3ff","#3a7bff","#0a1440"]},{id:"blue_flame",label:"เพลิงฟ้า",c:["#ffffff","#c9e8ff","#4da3ff","#1d3fbf","#060c2e"]},{id:"frost",label:"น้ำแข็ง",c:["#ffffff","#bff4ff","#5cc8ff","#1f6fd1","#071a3a"]},{id:"abyss_teal",label:"น้ำลึก",c:["#e8fffb","#7af5e0","#14c8b0","#0a6b66","#021816"]},{id:"aurora",label:"ออโรรา",c:["#f0fff8","#8ff5d0","#5ec8ff","#9b6bff","#120a2e"]},{id:"emerald",label:"มรกต",c:["#eafff2","#7cf2a8","#22c55e","#14703a","#03190c"]},{id:"verdigris",label:"สนิมเขียว",c:["#effff6","#9ff0c8","#3fbf8f","#1d6b55","#05181a"]},{id:"poison",label:"พิษ",c:["#f4ffe0","#b8ff5c","#5fd12a","#1f7a12","#061a04"]},{id:"moon_silver",label:"เงินจันทรา",c:["#ffffff","#e6ecf5","#aab8cc","#5d6b80","#141a24"]},{id:"bone_ash",label:"เถ้ากระดูก",c:["#fffaf0","#e8dcc4","#b8a582","#6b5d48","#1a150e"]}];function dc(n){const t=String(n||"#000").replace("#",""),e=parseInt(t.slice(0,2),16)||0,i=parseInt(t.slice(2,4),16)||0,s=parseInt(t.slice(4,6),16)||0;return .2126*e+.7152*i+.0722*s}function kh(n,t){if(!t||n.keepColor)return n;const[e,i,s,a,o]=t.c;if(n.type==="debris")return n.colorGlow=s,n.colorCore=i,n;n.colorCore=e,n.colorMain=s,n.colorGlow=a;const r=Array.isArray(n.colorOverLife)&&n.colorOverLife.length>=2?n.colorOverLife:null,l=[e,s,a,o];if(!r)return n.colorOverLife=[{t:0,hex:e},{t:.25,hex:s},{t:.68,hex:a},{t:1,hex:o}],n;const c=dc(r[0].hex)<dc(r[r.length-1].hex),h=r.length;return n.colorOverLife=r.map((d,u)=>{let f=Math.round(u/(h-1)*(l.length-1));c&&(f=l.length-1-f);const v=c?[e,i,s,a][Math.min(3,f)]:l[f];return{t:d.t,hex:v}}),n}function q0(n,t){const e=Br.find(i=>i.id===t);return e&&n.layers.forEach(i=>kh(i,e)),n}const $0=[{id:"all",label:"ทั้งหมด (48)"},{id:"slash",label:"ฟัน/อาวุธ"},{id:"ring",label:"วงเวท/บาเรีย"},{id:"beam",label:"เสา/พายุ"},{id:"burst",label:"ระเบิด/อนุภาค"},{id:"energy",label:"สายฟ้า/เวท"}],Ys=[{id:"slash",cat:"slash",label:"รอยฟันเสี้ยว (Crescent Slash)",icon:"🌙",color:"#f56ecd"},{id:"double_slash",cat:"slash",label:"รอยฟันไขว้ X (Cross X-Slash)",icon:"✕",color:"#ff5ca8"},{id:"vertical_slash",cat:"slash",label:"ฟันผ่าแนวตั้ง (Vertical Cleave)",icon:"⟊",color:"#ffbe44"},{id:"spin_slash",cat:"slash",label:"พายุฟันหมุน 360° (Whirlwind)",icon:"🌀",color:"#c084fc"},{id:"sword_rain",cat:"slash",label:"ฝนดาบพุ่งลง (Sword Rain)",icon:"⚔",color:"#ffe074"},{id:"spear_thrust",cat:"slash",label:"หอกพุ่งทะลวง (Piercing Lance)",icon:"➤",color:"#7ce8ff"},{id:"crescent_wave",cat:"slash",label:"คลื่นคมดาบพุ่ง (Blade Wave)",icon:"☽",color:"#ff7842"},{id:"spike_halo",cat:"ring",label:"วงแหวนหนามแสง (Spike Halo)",icon:"☀",color:"#ffbd4a"},{id:"ring",cat:"ring",label:"คลื่นวงแหวน Noise (Shockwave Ring)",icon:"◎",color:"#60d8ff"},{id:"double_ring",cat:"ring",label:"วงแหวนคู่ซ้อน (Double Ripple)",icon:"◉",color:"#84f2ae"},{id:"rune",cat:"ring",label:"วงเวทบนพื้น (Calligraphic Rune)",icon:"✡",color:"#ff9b42"},{id:"hex_shield",cat:"ring",label:"โดมบาเรีย Voronoi (Energy Dome)",icon:"⬡",color:"#5eead4"},{id:"orbit_rings",cat:"ring",label:"ริบบิ้นโคจร (Orbit Ribbons)",icon:"⚛",color:"#a855f7"},{id:"portal_vortex",cat:"ring",label:"ประตูมิติวน (Vortex Portal)",icon:"❂",color:"#d946ef"},{id:"ground_crack",cat:"ring",label:"พื้นแตกร้าว (Ground Cracks)",icon:"⚡",color:"#ff7a29"},{id:"beam",cat:"beam",label:"เสาลำแสง Fresnel (Sky Beam)",icon:"┃",color:"#ffe074"},{id:"laser_ray",cat:"beam",label:"เลเซอร์แนวนอน (Laser Ray)",icon:"━",color:"#38bdf8"},{id:"tornado",cat:"beam",label:"พายุหมุนเกลียว (Vortex Tornado)",icon:"🌪",color:"#7dd3fc"},{id:"helix_pillar",cat:"beam",label:"เกลียวคู่พุ่งฟ้า (Double Helix)",icon:"🧬",color:"#84f2ae"},{id:"pillar_ring",cat:"beam",label:"วงเสาแสงล้อม (Pillar Circle)",icon:"⦀",color:"#fbbf24"},{id:"cone_blast",cat:"beam",label:"กรวยกระแทก (Shock Cone)",icon:"◸",color:"#fb7185"},{id:"starburst",cat:"burst",label:"แฟลชระเบิด 2-3f (Impact Flash)",icon:"✦",color:"#fff0a8"},{id:"sparks",cat:"burst",label:"สะเก็ดไฟพุ่งยืด (Velocity Sparks)",icon:"✧",color:"#ff8c38"},{id:"debris",cat:"burst",label:"หินทึบแตก 3D (Cracked Debris)",icon:"🪨",color:"#b89f86"},{id:"ice_spikes",cat:"burst",label:"หนามน้ำแข็งผุด (Ice Spikes)",icon:"❄",color:"#67e8f9"},{id:"fire_plume",cat:"burst",label:"เปลวไฟพวยพุ่ง (Flame Plume)",icon:"🔥",color:"#ff6422"},{id:"petal_storm",cat:"burst",label:"กลีบดอกไม้ปลิว (Petal Storm)",icon:"❀",color:"#f472b6"},{id:"meteor",cat:"burst",label:"อุกกาบาตเพลิง (Meteor)",icon:"☄",color:"#ff7a29"},{id:"flame_wall",cat:"burst",label:"กำแพงเพลิงวงกลม (Flame Wall)",icon:"🔥",color:"#ff8a24"},{id:"rising_arrows",cat:"energy",label:"ลูกศรบัฟลอยขึ้น (Buff Arrows)",icon:"⇑",color:"#7cf2a8"},{id:"rising_stars",cat:"energy",label:"ดาวระยิบลอยขึ้น (Twinkle Stars)",icon:"✶",color:"#fff0a8"},{id:"snowfall",cat:"energy",label:"หิมะโปรย (Snowfall)",icon:"❅",color:"#bff4ff"},{id:"wisps",cat:"energy",label:"ดวงไฟวิญญาณลอย (Wisps)",icon:"∘",color:"#ffc14d"},{id:"projectile_fire",cat:"burst",label:"ลูกไฟพุ่ง (Fireball Projectile)",icon:"☄",color:"#ff7a1a"},{id:"projectile_ice",cat:"burst",label:"ผลึกน้ำแข็งพุ่ง (Ice Shard)",icon:"◆",color:"#5cc8ff"},{id:"projectile_arcane",cat:"energy",label:"ลูกเวทพุ่ง (Arcane Bolt)",icon:"✺",color:"#d58cff"},{id:"ground_cells",cat:"ring",label:"พื้นเซลล์ดาเมจ (DoT Ground Cells)",icon:"⬢",color:"#ff7a1a"},{id:"flame_patch",cat:"burst",label:"กองไฟกระจาย (Flame Patch)",icon:"🔥",color:"#ff8a24"},{id:"crystal_cluster",cat:"burst",label:"ผลึกน้ำแข็งผุด (Crystal Cluster)",icon:"❖",color:"#bff4ff"},{id:"smoke_cloud",cat:"burst",label:"กลุ่มควัน/หมอก (Smoke Cloud)",icon:"☁",color:"#8a7f88"},{id:"bubbles",cat:"energy",label:"ฟองพิษ/ฟองน้ำ (Bubbles)",icon:"○",color:"#5fd12a"},{id:"telegraph_circle",cat:"ring",label:"วงเตือนโจมตี (Telegraph Circle)",icon:"◌",color:"#ff3b3b"},{id:"rising_crosses",cat:"energy",label:"กากบาทฮีลลอยขึ้น (Heal Crosses)",icon:"✚",color:"#7cf2a8"},{id:"smoke_ring",cat:"burst",label:"วงควันกระแทก (Dust Ring)",icon:"☁",color:"#94a3b8"},{id:"lightning",cat:"energy",label:"สายฟ้า 3D (Lightning Arc)",icon:"↯",color:"#7ce8ff"},{id:"orb",cat:"energy",label:"แกนพลังงาน (Energy Core Orb)",icon:"●",color:"#84f2ae"},{id:"chains",cat:"energy",label:"โซ่เวทมนตร์ (Arcane Chains)",icon:"⛓",color:"#e879f9"},{id:"music_notes",cat:"energy",label:"โน้ตดนตรีลอย (Music Notes ♪)",icon:"♪",color:"#6ee7b7"}],Uh={burst:{sizeOverLife:[{t:0,v:.25},{t:.14,v:1.05},{t:.55,v:1.35},{t:1,v:1.6}],alphaOverLife:[{t:0,v:0},{t:.08,v:1},{t:.6,v:.78},{t:1,v:0}],erosionOverLife:[{t:0,v:.04},{t:.35,v:.16},{t:.75,v:.58},{t:1,v:.98}]},anticipation:{sizeOverLife:[{t:0,v:1.85},{t:.55,v:1.05},{t:.9,v:.28},{t:1,v:.12}],alphaOverLife:[{t:0,v:0},{t:.45,v:.28},{t:.88,v:1},{t:1,v:0}],erosionOverLife:[{t:0,v:.6},{t:.65,v:.15},{t:1,v:.02}]},impactFlash:{sizeOverLife:[{t:0,v:.65},{t:.22,v:1.45},{t:.55,v:.85},{t:1,v:.2}],alphaOverLife:[{t:0,v:1},{t:.3,v:1},{t:.6,v:.28},{t:1,v:0}],erosionOverLife:[{t:0,v:.02},{t:.35,v:.22},{t:1,v:.98}]},dissipation:{sizeOverLife:[{t:0,v:.55},{t:.28,v:1.1},{t:1,v:1.5}],alphaOverLife:[{t:0,v:0},{t:.1,v:.95},{t:.55,v:.62},{t:1,v:0}],erosionOverLife:[{t:0,v:.05},{t:.3,v:.22},{t:.72,v:.65},{t:1,v:.98}]}};function ze(n="#fff8dc",t="#ffaa33",e="#d94e14",i="#2b0904"){return[{t:0,hex:n},{t:.25,hex:t},{t:.68,hex:e},{t:1,hex:i}]}function W(n="ring",t={}){var r,l;const e=t.colorMain||((r=Ys.find(c=>c.id===n))==null?void 0:r.color)||"#ffaa33",i=t.colorCore||"#fff9e0",s=t.colorGlow||e,a=t.phase||"dissipation",o=Uh[a==="impact"?"impactFlash":a==="anticipation"?"anticipation":"burst"];return{id:`L_${Math.random().toString(36).slice(2,8)}`,name:t.name||((l=Ys.find(c=>c.id===n))==null?void 0:l.label.split(" ")[0])||n,type:n,phase:a,flashStyle:t.flashStyle||"star_asymmetric",visible:!0,locked:!1,solo:!1,startFrame:0,endFrame:90,speed:1,colorCore:i,colorMain:e,colorGlow:s,colorOverLife:t.colorOverLife||ze(i,e,s,"#1f080c"),sizeOverLife:t.sizeOverLife||JSON.parse(JSON.stringify(o.sizeOverLife)),alphaOverLife:t.alphaOverLife||JSON.parse(JSON.stringify(o.alphaOverLife)),erosionOverLife:t.erosionOverLife||JSON.parse(JSON.stringify(o.erosionOverLife)),opacity:.95,coreBoost:1.55,additive:!0,uvScrollX:.15,uvScrollY:-.65,noiseScale:2.2,noiseStrength:.55,erosionSoft:.16,posX:0,posY:.4,posZ:0,rotX:0,rotY:0,rotZ:0,spinY:45,radius:1.4,arcDeg:210,count:10,subEmitter:{enabled:!1,kind:"sparks",count:28,speedMin:1.6,speedMax:4.2,sizeMin:.08,sizeMax:.24,lifeMin:.4,lifeMax:.95,...t.subEmitter||{}},...t}}const Xs=[{id:"earthshatter_pursuit",group:"knight",name:"Earthshatter Pursuit",tag:"3-Phase · Knight Heavy",accent:"#ffae38",totalFrames:140,layers:[W("ring",{name:"1. Gather Ring + Inward Suction",phase:"anticipation",startFrame:0,endFrame:20,colorCore:"#ffffff",colorMain:"#ffbe44",colorGlow:"#ff6614",colorOverLife:ze("#b34a10","#ff9922","#ffd970","#ffffff"),sizeOverLife:[{t:0,v:1.9},{t:.45,v:1.68},{t:.8,v:.82},{t:1,v:0}],alphaOverLife:[{t:0,v:0},{t:.25,v:.55},{t:.82,v:.92},{t:1,v:0}],posY:.16,radius:1.85,coreBoost:1,subEmitter:{enabled:!0,kind:"inward",count:32,speedMin:1.5,speedMax:2.8,sizeMin:.07,sizeMax:.21,lifeMin:.55,lifeMax:.95}}),W("starburst",{name:"2. Asymmetric Flash (3f)",phase:"impact",flashStyle:"star_asymmetric",startFrame:20,endFrame:25,colorCore:"#ffffff",colorMain:"#ffe680",colorGlow:"#ff8818",colorOverLife:ze("#ffffff","#ffe680","#ff7714","#4a1204"),posY:1.15,radius:2.1,coreBoost:2.4}),W("spike_halo",{name:"3. Tilted Spike Halo + 50 Sparks",phase:"dissipation",startFrame:20,endFrame:118,colorCore:"#fffbe0",colorMain:"#ffc64d",colorGlow:"#d94e14",colorOverLife:ze("#ffffff","#ffc84a","#e65410","#290802"),posY:.85,rotX:-65,spinY:22,radius:1.75,coreBoost:1.7,subEmitter:{enabled:!0,kind:"sparks",count:52,speedMin:2.2,speedMax:5.8,sizeMin:.1,sizeMax:.28,lifeMin:.35,lifeMax:.85,drag:2.4,gravity:3.2,stretch:.08,emberCount:12}}),W("ground_crack",{name:"4. Glowing Ground Cracks",phase:"dissipation",startFrame:20,endFrame:128,colorCore:"#fff0b8",colorMain:"#ff8c24",colorGlow:"#b82a08",colorOverLife:ze("#fff0b8","#ff8c24","#b82a08","#240602"),posY:.04,spinY:0,radius:2.35,coreBoost:1.25,noiseStrength:.45}),W("rune",{name:"5. Dimmed Seal + Dust Ring",phase:"dissipation",startFrame:20,endFrame:132,colorCore:"#d98a2b",colorMain:"#d98a2b",colorGlow:"#7a3b10",colorOverLife:ze("#d98a2b","#b86b1d","#7a340e","#240b03"),opacity:.58,coreBoost:.82,posY:.06,spinY:18,radius:2.15,noiseStrength:.55,subEmitter:{enabled:!0,kind:"dust",count:18,speedMin:1.2,speedMax:2.6,sizeMin:.42,sizeMax:.88,lifeMin:.7,lifeMax:1}}),W("debris",{name:"6. Cracked Basalt Debris",phase:"dissipation",startFrame:20,endFrame:118,additive:!1,colorCore:"#ff9438",colorMain:"#2a2420",colorGlow:"#ff5a14",posY:0,radius:2,count:16,coreBoost:1.2,rimPower:3,rimIntensity:.6,gravity:-18})]},{id:"reliquary_ward",group:"knight",name:"Reliquary Ward",tag:"3-Phase · Voronoi Dome + Accent",accent:"#ff9a3c",totalFrames:150,layers:[W("ring",{name:"1. Votive Gather (Anticipation)",phase:"anticipation",startFrame:0,endFrame:18,colorCore:"#ffffff",colorMain:"#ffb04a",colorGlow:"#c2410c",colorOverLife:ze("#b34a10","#ff9922","#ffd970","#ffffff"),sizeOverLife:[{t:0,v:1.9},{t:.45,v:1.6},{t:.8,v:.8},{t:1,v:0}],alphaOverLife:[{t:0,v:0},{t:.25,v:.55},{t:.82,v:.92},{t:1,v:0}],posY:.12,radius:1.9,coreBoost:1,subEmitter:{enabled:!0,kind:"inward",count:30,speedMin:1.5,speedMax:2.8,sizeMin:.07,sizeMax:.2,lifeMin:.55,lifeMax:.95}}),W("starburst",{name:"2. Ward Snap Flash (3f)",phase:"impact",flashStyle:"cross_flare",startFrame:18,endFrame:23,colorCore:"#ffffff",colorMain:"#ffe2a0",colorGlow:"#ff7a1a",colorOverLife:ze("#ffffff","#ffe2a0","#ff7714","#4a1204"),posY:.9,radius:2,coreBoost:2.3}),W("hex_shield",{name:"3. Voronoi Ember Dome",phase:"dissipation",startFrame:18,endFrame:140,colorCore:"#fff4d6",colorMain:"#ff9a2e",colorGlow:"#a8320a",colorOverLife:[{t:0,hex:"#ffe6a8"},{t:.12,hex:"#ffa23a"},{t:.82,hex:"#ff8a24"},{t:1,hex:"#3a0d03"}],sizeOverLife:[{t:0,v:.35},{t:.1,v:1.06},{t:.2,v:1},{t:.88,v:1.02},{t:1,v:1.12}],alphaOverLife:[{t:0,v:0},{t:.06,v:1},{t:.85,v:.88},{t:1,v:0}],erosionOverLife:[{t:0,v:.55},{t:.12,v:.06},{t:.8,v:.12},{t:1,v:.95}],posY:0,radius:1.55,coreBoost:1.9,spinY:0,subEmitter:{enabled:!0,kind:"embers",count:26,speedMin:.8,speedMax:1.8,sizeMin:.06,sizeMax:.16}}),W("rune",{name:"4. Reliquary Glyph Seal",phase:"dissipation",startFrame:10,endFrame:146,colorCore:"#e07a2c",colorMain:"#c4541c",colorGlow:"#5c1606",colorOverLife:[{t:0,hex:"#ff9a4a"},{t:.15,hex:"#c4541c"},{t:.85,hex:"#a8401a"},{t:1,hex:"#200602"}],sizeOverLife:[{t:0,v:.6},{t:.12,v:1},{t:1,v:1.04}],alphaOverLife:[{t:0,v:0},{t:.1,v:.9},{t:.88,v:.8},{t:1,v:0}],erosionOverLife:[{t:0,v:.5},{t:.14,v:.05},{t:.85,v:.1},{t:1,v:.95}],opacity:.7,coreBoost:.85,posY:.03,spinY:10,radius:2.35}),W("orbit_rings",{name:"5. Vesper Accent Ribbons",keepColor:!0,phase:"dissipation",startFrame:24,endFrame:136,colorCore:"#fbe7ff",colorMain:"#c06bff",colorGlow:"#6d28d9",colorOverLife:[{t:0,hex:"#f0c8ff"},{t:.15,hex:"#c06bff"},{t:.85,hex:"#a855f7"},{t:1,hex:"#1e0838"}],sizeOverLife:[{t:0,v:.7},{t:.15,v:1},{t:1,v:1.05}],alphaOverLife:[{t:0,v:0},{t:.1,v:.95},{t:.85,v:.85},{t:1,v:0}],erosionOverLife:[{t:0,v:.3},{t:.12,v:.04},{t:.85,v:.1},{t:1,v:.9}],posY:.95,radius:1.75,count:2,coreBoost:1.5})]},{id:"oath_judgement",group:"knight",name:"Oath Judgement",tag:"3-Phase · Cross Flare + Beam",accent:"#ffe074",totalFrames:135,layers:[W("ring",{name:"1. Gather Halo (Anticipation)",phase:"anticipation",startFrame:0,endFrame:22,colorCore:"#ffffff",colorMain:"#ffe074",colorOverLife:ze("#a66314","#ffe074","#ffffff","#ffffff"),posY:.2,radius:2,subEmitter:{enabled:!0,kind:"inward",count:26,speedMin:1.4,speedMax:2.8,sizeMin:.07,sizeMax:.2}}),W("starburst",{name:"2. Holy Cross Flash (3f)",phase:"impact",flashStyle:"cross_flare",startFrame:21,endFrame:27,colorCore:"#ffffff",colorMain:"#ffe896",posY:1.1,radius:2.2,coreBoost:2.35}),W("beam",{name:"3. Fresnel Sky Pillar",phase:"dissipation",startFrame:21,endFrame:115,colorCore:"#ffffff",colorMain:"#ffd966",colorGlow:"#d95b14",colorOverLife:ze("#ffffff","#ffe074","#e66a14","#2e0d02"),posY:0,radius:1.2,uvScrollY:-1.4,noiseStrength:.65,coreBoost:1.85,subEmitter:{enabled:!0,kind:"embers",count:38,speedMin:1.4,speedMax:3.6,sizeMin:.08,sizeMax:.24}}),W("ring",{name:"4. Broken Shockwave Ring",phase:"dissipation",startFrame:22,endFrame:92,colorCore:"#ffffff",colorMain:"#ffd866",colorGlow:"#cc4e10",colorOverLife:ze("#ffffff","#ffd866","#cc4e10","#260a02"),posY:.1,radius:1.75,subEmitter:{enabled:!0,kind:"dust",count:16,speedMin:1,speedMax:2.4,sizeMin:.26,sizeMax:.55}})]},{id:"shadow_crescent",group:"dancer",name:"Shadow Crescent",tag:"3-Phase · Diamond Cut Flash",accent:"#f56ecd",totalFrames:100,layers:[W("orb",{name:"1. Blade Glint (Anticipation)",phase:"anticipation",startFrame:0,endFrame:14,colorCore:"#ffffff",colorMain:"#ff7de0",colorOverLife:ze("#6b21a8","#ff66d4","#ffffff","#ffffff"),posY:1.15,radius:.75,subEmitter:{enabled:!0,kind:"inward",count:18,speedMin:1.4,speedMax:2.6,sizeMin:.06,sizeMax:.16}}),W("starburst",{name:"2. Katana Cut Flash (2f)",phase:"impact",flashStyle:"diamond_cut",startFrame:13,endFrame:18,colorCore:"#ffffff",colorMain:"#ff9ce8",posY:1.15,radius:1.75,coreBoost:2.25}),W("slash",{name:"3. Painterly Neon Slash",phase:"dissipation",startFrame:13,endFrame:78,colorCore:"#ffffff",colorMain:"#ff5ec8",colorGlow:"#7e22ce",colorOverLife:ze("#ffffff","#ff66d4","#9333ea","#1e0538"),posY:1.15,rotX:14,rotZ:-16,spinY:185,radius:2,uvScrollX:.85,noiseStrength:.6,coreBoost:1.75,subEmitter:{enabled:!0,kind:"sparks",count:36,speedMin:2,speedMax:4.8,sizeMin:.06,sizeMax:.18}}),W("double_slash",{name:"4. Echo Cross Slash",phase:"dissipation",startFrame:22,endFrame:92,colorCore:"#ffffff",colorMain:"#c084fc",colorGlow:"#ec4899",colorOverLife:ze("#ffffff","#c084fc","#db2777","#230536"),posY:1.2,spinY:-160,radius:1.9})]},{id:"frost_shatter",group:"mage",name:"Frost Shatter",tag:"3-Phase · Crystal Flash",accent:"#6be4ff",totalFrames:120,layers:[W("ring",{name:"1. Frost Gather (Anticipation)",phase:"anticipation",startFrame:0,endFrame:20,colorCore:"#ffffff",colorMain:"#67e8f9",colorOverLife:ze("#1d4ed8","#67e8f9","#ffffff","#ffffff"),posY:.12,radius:1.9,subEmitter:{enabled:!0,kind:"inward",count:24,speedMin:1.3,speedMax:2.5,sizeMin:.06,sizeMax:.18}}),W("starburst",{name:"2. Crystal Snap Flash (3f)",phase:"impact",flashStyle:"frost_crystal",startFrame:19,endFrame:25,colorCore:"#ffffff",colorMain:"#a5f3fc",posY:.9,radius:1.95,coreBoost:2.2}),W("ice_spikes",{name:"3. Ice Spike Eruption",phase:"dissipation",startFrame:19,endFrame:110,colorCore:"#ffffff",colorMain:"#67e8f9",colorGlow:"#1d4ed8",colorOverLife:ze("#ffffff","#67e8f9","#2563eb","#0c1e4a"),posY:0,radius:2,count:12,subEmitter:{enabled:!0,kind:"sparks",count:38,speedMin:1.8,speedMax:4.2,sizeMin:.06,sizeMax:.2}}),W("ring",{name:"4. Cryo Shockwave Ring",phase:"dissipation",startFrame:20,endFrame:90,colorCore:"#ffffff",colorMain:"#7dd3fc",colorGlow:"#1d4ed8",colorOverLife:ze("#ffffff","#7dd3fc","#1d4ed8","#0a1638"),posY:.12,radius:1.8,subEmitter:{enabled:!0,kind:"dust",count:16,speedMin:.8,speedMax:1.9,sizeMin:.25,sizeMax:.5}})]},{id:"grand_concert",group:"bard",name:"Grand Concert",tag:"Arcane Bard · ○○○○",accent:"#84f2ae",totalFrames:140,layers:[W("rune",{name:"1. Symphony Stage Seal",phase:"dissipation",startFrame:0,endFrame:136,colorCore:"#ffffff",colorMain:"#6ee7b7",colorGlow:"#fbbf24",colorOverLife:ze("#ffffff","#6ee7b7","#f59e0b","#063b2a"),posY:.06,spinY:36,radius:2.3}),W("beam",{name:"2. Maestro Spotlight",phase:"dissipation",startFrame:10,endFrame:124,colorCore:"#ffffff",colorMain:"#ffe074",colorGlow:"#34d399",colorOverLife:ze("#ffffff","#ffe074","#10b981","#052e16"),posY:0,radius:1.15,uvScrollY:-1.1,coreBoost:1.7,subEmitter:{enabled:!0,kind:"embers",count:32,speedMin:.9,speedMax:2.4,sizeMin:.08,sizeMax:.2}}),W("music_notes",{name:"3. Floating Notes ♪",phase:"dissipation",startFrame:12,endFrame:134,colorCore:"#ffffff",colorMain:"#6ee7b7",colorGlow:"#ffe074",posY:.65,spinY:95,radius:2.1,count:12})]}],j0=[{t:0,v:.4},{t:.1,v:1.05},{t:.2,v:1},{t:1,v:1.05}],Nh=[{t:0,v:0},{t:.07,v:1},{t:.82,v:.85},{t:1,v:0}],Z0=[{t:0,v:.5},{t:.12,v:.05},{t:.8,v:.12},{t:1,v:.95}],ls=[{t:0,v:1},{t:.9,v:1},{t:1,v:0}],Vr=[{t:0,hex:"#ffffff"},{t:.12,hex:"#cccccc"},{t:.85,hex:"#888888"},{t:1,hex:"#111111"}],J0=[{t:0,hex:"#111111"},{t:.4,hex:"#555555"},{t:.8,hex:"#aaaaaa"},{t:1,hex:"#ffffff"}],Ne=n=>JSON.parse(JSON.stringify(n)),ut=(n={})=>({sizeOverLife:Ne(j0),alphaOverLife:Ne(Nh),erosionOverLife:Ne(Z0),colorOverLife:Ne(Vr),...n}),Ye=(n={})=>W("ring",{name:"Gather (Anticipation)",phase:"anticipation",startFrame:0,endFrame:18,colorOverLife:Ne(J0),sizeOverLife:[{t:0,v:1.9},{t:.45,v:1.6},{t:.8,v:.8},{t:1,v:0}],alphaOverLife:[{t:0,v:0},{t:.25,v:.55},{t:.82,v:.92},{t:1,v:0}],posY:.12,radius:1.8,coreBoost:1,subEmitter:{enabled:!0,kind:"inward",count:28,speedMin:1.5,speedMax:2.8,sizeMin:.07,sizeMax:.2,lifeMin:.55,lifeMax:.95},...n}),ie=(n,t,e={})=>W("starburst",{name:"Impact Flash (3f)",phase:"impact",flashStyle:t,startFrame:n,endFrame:n+5,posY:.9,radius:2,coreBoost:2.3,...e});function vi(n,t){const e=Br.find(i=>i.id===n);return t.map((i,s)=>(kh(i,e),/^\d+\./.test(i.name)||(i.name=`${s+1}. ${i.name}`),i))}const Oh=[{id:"sexton_thunder",name:"Sexton's Thunder",tag:"Lightning · 4 Bolts",accent:"#8fd3ff",totalFrames:120,layers:vi("lightning",[Ye({name:"Static Gather"}),ie(16,"cross_flare",{posY:.5}),W("lightning",ut({name:"Sky Bolts",startFrame:16,endFrame:62,count:4,radius:1.7,posY:0,alphaOverLife:Ne(ls)})),W("ring",{name:"Shock Ring",startFrame:17,endFrame:70,posY:.06,radius:2,subEmitter:{enabled:!0,kind:"sparks",count:46,speedMin:2.4,speedMax:6,sizeMin:.08,sizeMax:.24,emberCount:6}}),W("ground_crack",ut({name:"Scorch Cracks",startFrame:17,endFrame:116,posY:.04,radius:2.1,coreBoost:1.2}))])},{id:"tithe_of_blades",name:"Tithe of Blades",tag:"Sword Rain · Holy",accent:"#ffd24a",totalFrames:140,layers:vi("holy_gold",[W("rune",ut({name:"Tithe Seal",startFrame:0,endFrame:136,posY:.04,radius:2.4,spinY:14,opacity:.7,coreBoost:.9})),W("sword_rain",ut({name:"Falling Blades",startFrame:10,endFrame:120,count:12,radius:1.6,posY:0,coreBoost:1.9})),W("ground_crack",ut({name:"Blade Cracks",startFrame:16,endFrame:128,posY:.03,radius:2.2,coreBoost:1.1,opacity:.8})),W("rising_stars",ut({name:"Rising Glints",startFrame:14,endFrame:136,count:22,radius:2,posY:0}))])},{id:"censer_meteor",name:"Censer Meteor",tag:"Meteor · Crater",accent:"#ff4d00",totalFrames:140,layers:vi("magma",[W("meteor",{name:"Falling Meteor",startFrame:0,endFrame:60,radius:1.6,posY:0,rotY:-40,alphaOverLife:Ne(ls),colorOverLife:Ne(Vr)}),ie(19,"star_asymmetric",{posY:.7,radius:2.4}),W("ring",{name:"Crater Shockwave",startFrame:20,endFrame:72,posY:.06,radius:2.3}),W("ground_crack",ut({name:"Molten Crater",startFrame:19,endFrame:136,posY:.04,radius:2.6,coreBoost:1.35})),W("debris",{name:"Basalt Ejecta",startFrame:19,endFrame:116,additive:!1,colorMain:"#2a2420",count:18,radius:2,posY:0,gravity:-18}),W("smoke_ring",{name:"Ash Plume",startFrame:20,endFrame:110,additive:!1,count:18,radius:1.3,posY:0})])},{id:"compline_pyre",name:"Compline Pyre",tag:"Flame Wall · Embers",accent:"#ff8a24",totalFrames:150,layers:vi("ember",[Ye({name:"Kindling Gather",endFrame:14}),W("rune",ut({name:"Pyre Seal",startFrame:6,endFrame:146,posY:.04,radius:2.3,opacity:.65,coreBoost:.85,spinY:10})),W("flame_wall",ut({name:"Ring of Fire",startFrame:12,endFrame:140,radius:1.75,posY:0,coreBoost:1.7})),W("wisps",ut({name:"Votive Wisps",startFrame:16,endFrame:146,count:34,radius:1.6,posY:0})),W("fire_plume",{name:"Rising Embers",startFrame:14,endFrame:90,count:26,radius:.6,posY:.2})])},{id:"vesper_benediction",name:"Vesper Benediction",tag:"Buff · Rising Arrows",accent:"#7cf2a8",totalFrames:140,layers:vi("emerald",[W("double_ring",ut({name:"Blessing Rings",startFrame:0,endFrame:130,posY:.05,radius:1.5})),W("beam",ut({name:"Soft Light Column",startFrame:4,endFrame:120,radius:.85,posY:0,coreBoost:1.1,opacity:.6})),W("rising_arrows",ut({name:"Buff Arrows",startFrame:6,endFrame:136,count:16,radius:1.3,posY:0})),W("rising_stars",ut({name:"Sparkle Motes",startFrame:8,endFrame:136,count:22,radius:1.5,posY:0}))])},{id:"hushmere_snowfall",name:"Hushmere Snowfall",tag:"Frost · Ice Spikes",accent:"#5cc8ff",totalFrames:150,layers:vi("frost",[W("snowfall",ut({name:"Drifting Snow",startFrame:0,endFrame:150,count:60,radius:2.6,posY:0})),Ye({name:"Frost Gather",endFrame:20}),ie(20,"frost_crystal",{posY:.6}),W("ice_spikes",ut({name:"Ice Eruption",startFrame:20,endFrame:128,count:10,radius:1.6,posY:0})),W("ring",{name:"Rime Shockwave",startFrame:21,endFrame:80,posY:.06,radius:2.1,subEmitter:{enabled:!0,kind:"dust",count:14,speedMin:.8,speedMax:1.9,sizeMin:.25,sizeMax:.5}})])},{id:"wick_petal_waltz",name:"Wick Petal Waltz",tag:"Dancer · Petal Storm",accent:"#ff6fb5",totalFrames:120,layers:vi("sakura",[ie(8,"diamond_cut",{posY:1,radius:1.8}),W("spin_slash",{name:"Whirl Slash",startFrame:8,endFrame:56,posY:.9,radius:1.6,spinY:260}),W("petal_storm",ut({name:"Petal Whirl",startFrame:4,endFrame:116,count:42,radius:1.5,posY:0})),W("double_ring",{name:"Ripple Rings",startFrame:10,endFrame:84,posY:.05,radius:1.7})])},{id:"taper_ascension",name:"Taper Ascension",tag:"Pillar Circle · Stars",accent:"#fff0a8",totalFrames:150,layers:vi("solar",[W("rune",ut({name:"Taper Seal",startFrame:0,endFrame:146,posY:.04,radius:2.3,opacity:.7,coreBoost:.9})),ie(14,"cross_flare",{posY:1.4}),W("pillar_ring",ut({name:"Six Tapers",startFrame:14,endFrame:128,count:6,radius:1.8,posY:0})),W("rising_stars",ut({name:"Ascending Stars",startFrame:16,endFrame:146,count:34,radius:2,posY:0}))])},{id:"bellfounder_quake",name:"Bellfounder Quake",tag:"Ground Slam · Debris",accent:"#e8dcc4",totalFrames:130,layers:vi("crimson_gold",[Ye({name:"Slam Gather",endFrame:16}),ie(16,"star_asymmetric",{posY:.5,radius:2.3}),W("ground_crack",ut({name:"Fault Lines",startFrame:16,endFrame:126,posY:.04,radius:2.8,coreBoost:1.3})),W("double_ring",{name:"Quake Ripples",startFrame:17,endFrame:80,posY:.06,radius:2.4}),W("debris",{name:"Flagstone Ejecta",startFrame:16,endFrame:110,additive:!1,colorMain:"#2a2420",count:22,radius:2.3,posY:0,gravity:-18}),W("smoke_ring",{name:"Dust Wall",startFrame:17,endFrame:104,additive:!1,count:20,radius:1.6,posY:0})])},{id:"matins_lance",name:"Matins Lance",tag:"Thrust · Sparks",accent:"#ffb84d",totalFrames:90,layers:vi("solar",[Ye({name:"Lance Gather",endFrame:10,radius:1,posY:1}),ie(10,"diamond_cut",{posY:1,radius:1.5}),W("spear_thrust",{name:"Piercing Lance",startFrame:10,endFrame:44,posY:1,radius:.75}),W("sparks",{name:"Tip Sparks",startFrame:12,endFrame:50,count:36,radius:.5,posY:1}),W("ring",{name:"Recoil Ring",startFrame:11,endFrame:46,posY:1,rotX:0,rotZ:90,radius:.9})])},{id:"penitent_vortex",name:"Penitent Vortex",tag:"Ground Portal · Tornado",accent:"#a347ff",totalFrames:150,layers:vi("arcane",[Ye({name:"Penance Gather",endFrame:18}),W("portal_vortex",ut({name:"Ground Maw",startFrame:8,endFrame:146,posY:.05,rotX:-90,radius:1.9,spinY:0})),W("tornado",ut({name:"Spiral Column",startFrame:18,endFrame:130,posY:0,radius:1})),W("wisps",ut({name:"Lost Wisps",startFrame:18,endFrame:146,count:30,radius:1.8,posY:0}))])},{id:"knell_crescent",name:"Knell Crescent",tag:"Blade Wave · Blood",accent:"#ff4a4a",totalFrames:100,layers:vi("blood",[ie(6,"diamond_cut",{posY:.9,radius:1.7}),W("crescent_wave",{name:"Crimson Wave",startFrame:6,endFrame:54,posY:.9,radius:1.5}),W("sparks",{name:"Blood Sparks",startFrame:8,endFrame:46,count:34,radius:.6,posY:.9}),W("ring",{name:"Knell Ring",startFrame:7,endFrame:60,posY:.06,radius:1.6})])}];Oh.forEach(n=>n.group=n.group||"showcase");Xs.push(...Oh);const Yo=[{id:"all",label:"ทั้งหมด"},{id:"slash",label:"ฟัน"},{id:"knight",label:"อัศวิน"},{id:"dancer",label:"แดนเซอร์"},{id:"mage",label:"เวท"},{id:"bard",label:"บาร์ด"},{id:"enemy",label:"ศัตรู/บอส"},{id:"reaction",label:"ปฏิกิริยาธาตุ"},{id:"common",label:"ทั่วไป"},{id:"showcase",label:"โชว์เคส"}],K0=[{t:0,v:.94},{t:1,v:1.06}],Q0=[{t:0,v:1},{t:.65,v:1},{t:1,v:0}],td=[{t:0,v:.02},{t:.55,v:.06},{t:1,v:.55}],ni=(n,t,e,i={})=>W(n,{name:"Slash",phase:"impact",startFrame:t,endFrame:e,posY:.9,radius:1.5,arcDeg:170,slashThick:.34,spinY:0,coreBoost:2,sizeOverLife:Ne(K0),alphaOverLife:Ne(Q0),erosionOverLife:Ne(td),colorOverLife:Ne(Vr),...i}),Ze=(n,t,e={})=>W("sparks",{name:"Hit Sparks",phase:"impact",startFrame:n,endFrame:t,count:26,radius:.45,posY:.9,...e}),Ni=(n,t,e={})=>ie(n,t,{radius:1.1,posY:.9,...e}),Ce=(n,t,e={})=>W("ring",{name:"Ground Ring",startFrame:n,endFrame:t,posY:.06,radius:1.5,...e}),Ki=(n,t,e,i,s)=>(n.keepColor=!0,n.colorCore=t,n.colorMain=e,n.colorGlow=i,n.colorOverLife=[{t:0,hex:t},{t:.25,hex:e},{t:.7,hex:i},{t:1,hex:s}],n),Tt=(n,t,e,i,s,a,o,r)=>({id:n,group:t,name:e,tag:i,accent:s,totalFrames:a,layers:vi(o,r)}),Wi=(n,t,e,i={})=>ni(n,t+2,e+5,{name:"Echo Trail",...i,radius:(i.radius||1.5)*.86,slashThick:(i.slashThick||.34)*.55,opacity:.55,coreBoost:1.3,posY:(i.posY??.9)-.05}),Cn=(n,t,e={})=>W("rising_stars",ut({name:"Glints",startFrame:n,endFrame:t,count:10,radius:1.2,posY:0,...e})),Be=(n,t,e,i={})=>W(n,ut({name:"Motes",startFrame:t,endFrame:e,count:18,radius:1.2,posY:0,...i})),_i=(n,t,e={})=>W("ground_crack",ut({name:"Ground Cracks",startFrame:n,endFrame:t,posY:.04,radius:1.6,coreBoost:1.2,...e})),Yi=(n,t,e={})=>W("smoke_ring",{name:"Dust",startFrame:n,endFrame:t,additive:!1,count:12,radius:1,posY:0,...e}),oi=(n,t,e={})=>W("rune",ut({name:"Seal",startFrame:n,endFrame:t,posY:.04,radius:1.8,opacity:.6,coreBoost:.85,spinY:12,...e})),ka=(n,t,e={})=>W("telegraph_circle",{name:"Warning",startFrame:n,endFrame:t,posY:.03,radius:1.8,alphaOverLife:Ne(ls),sizeOverLife:[{t:0,v:1},{t:1,v:1}],erosionOverLife:[{t:0,v:.02},{t:1,v:.05}],...e}),zh=(n,t,e={})=>W("debris",{name:"Ice Chunks",startFrame:n,endFrame:t,additive:!1,colorMain:"#2b4256",colorGlow:"#7fe3ff",colorCore:"#bff4ff",keepColor:!0,count:12,radius:1.4,posY:0,gravity:-18,...e}),ed=[Tt("oath_strike_1","slash","Oath Strike I","Slash · light1","#ffd24a",50,"holy_gold",[ni("slash",0,22,{name:"Rising Sweep",rotZ:-18}),Wi("slash",0,22,{rotZ:-18}),Ni(5,"star_asymmetric",{radius:.8}),Ze(4,30),Ce(4,36,{name:"Step Ring",radius:1.1,opacity:.6}),Cn(4,48,{count:8})]),Tt("oath_strike_2","slash","Oath Strike II","Slash · light2","#ffd24a",50,"holy_gold",[ni("slash",0,22,{name:"Return Sweep",rotX:180,rotZ:22}),Wi("slash",0,22,{rotX:180,rotZ:22}),Ni(5,"star_asymmetric",{radius:.8}),Ze(4,30),Ce(4,36,{name:"Step Ring",radius:1.1,opacity:.6}),Cn(4,48,{count:8})]),Tt("oath_cleave","slash","Oath Cleave","Slash · heavy","#ffb84d",100,"solar",[Ye({name:"Cleave Wind-up",endFrame:8,radius:1.3,posY:.4}),ni("vertical_slash",8,36,{name:"Overhead Cleave",radius:1.9,slashThick:.4,posY:1.1}),Wi("vertical_slash",8,36,{radius:1.9,slashThick:.4,posY:1.1}),ie(16,"star_asymmetric",{posY:.4,radius:2}),_i(16,96,{name:"Cleave Cracks",radius:1.9,coreBoost:1.3}),W("debris",{name:"Flagstone Chips",startFrame:16,endFrame:84,additive:!1,colorMain:"#2a2420",count:9,radius:1.3,posY:0,gravity:-18}),Yi(16,80,{name:"Cleave Dust",count:14,radius:1.2}),Ze(16,44,{count:34,posY:.4})]),Tt("oath_spin","slash","Oath Spin","Slash · light3 (Knight spin finisher)","#ffd24a",70,"holy_gold",[ni("spin_slash",0,30,{name:"Oath Whirl",radius:1.75,slashThick:.3,spinY:300,coreBoost:1.8}),Wi("spin_slash",3,34,{radius:1.55,slashThick:.2,spinY:300}),Ze(8,38,{count:36}),Ce(6,52,{name:"Spin Ring",radius:1.7}),Be("wisps",10,66,{name:"Spin Embers",count:12,radius:1.2})]),Tt("penance_execution","slash","Penance Execution","Slash · execution / counter","#ff4a4a",90,"crimson_gold",[Ye({name:"Execution Focus",endFrame:8,radius:1.2,posY:.7}),oi(4,86,{name:"Penance Seal",radius:1.6}),ni("double_slash",8,34,{name:"Cross Execution",radius:1.7,slashThick:.38}),Wi("double_slash",8,34,{radius:1.7,slashThick:.38}),ie(14,"diamond_cut",{radius:2}),Ze(14,42,{count:44}),Ce(15,60,{name:"Execution Ring",radius:1.6}),Be("wisps",14,86,{name:"Rising Embers",count:16,radius:1})]),Tt("twin_fang","slash","Twin Fang I–II","Slash · dual1 / dual2","#ff6fb5",50,"sakura",[ni("slash",0,16,{name:"Fang Right",radius:1.25,arcDeg:140,slashThick:.28,rotZ:-25}),Wi("slash",0,16,{radius:1.25,arcDeg:140,slashThick:.28,rotZ:-25}),ni("slash",6,22,{name:"Fang Left",radius:1.25,arcDeg:140,slashThick:.28,rotX:180,rotZ:25,posY:1}),Wi("slash",6,22,{radius:1.25,arcDeg:140,slashThick:.28,rotX:180,rotZ:25,posY:1}),Ze(6,28,{count:20}),W("petal_storm",ut({name:"Flicked Petals",startFrame:2,endFrame:46,count:10,radius:.8,posY:0}))]),Tt("twin_fang_finisher","slash","Twin Fang Finisher","Slash · dual3 / dual4","#ff6fb5",70,"sakura",[ni("double_slash",0,22,{name:"X Finisher",radius:1.4,slashThick:.32}),Wi("double_slash",0,22,{radius:1.4,slashThick:.32}),Ni(6,"diamond_cut",{radius:1.4}),Ze(6,32,{count:34}),Ce(7,46,{name:"Finisher Ring",radius:1.3}),W("petal_storm",ut({name:"Petal Burst",startFrame:4,endFrame:66,count:18,radius:1,posY:0}))]),Tt("waltz_whirl","slash","Waltz Whirl","Slash · dancer_heavy / WaltzStart","#ff6fb5",100,"sakura",[ni("spin_slash",0,34,{name:"Whirl",radius:1.7,slashThick:.22,spinY:220,coreBoost:1.5,opacity:.8}),ni("spin_slash",10,44,{name:"Second Whirl",radius:1.45,slashThick:.14,spinY:-260,coreBoost:1.2,opacity:.55,posY:.7}),W("double_ring",ut({name:"Waltz Floor",startFrame:0,endFrame:90,posY:.05,radius:1.6,opacity:.7})),W("petal_storm",ut({name:"Petal Whirl",startFrame:2,endFrame:96,count:34,radius:1.3,posY:0})),Cn(6,96,{count:12,radius:1.5})]),Tt("judgement_blade","knight","Judgement Blade","JudgementWarn → JudgementImpact","#ffd24a",120,"holy_gold",[Ye({name:"Judgement Call",endFrame:16,radius:1.8}),oi(0,116,{name:"Judgement Seal",radius:1.9,opacity:.75,coreBoost:.9}),W("sword_rain",ut({name:"Sky Sword",startFrame:14,endFrame:108,count:3,radius:.25,posY:0,coreBoost:2.1})),ie(20,"cross_flare",{posY:.6}),W("beam",ut({name:"Holy Column",startFrame:18,endFrame:86,radius:.9,posY:0,coreBoost:1.5,opacity:.7})),_i(20,116,{name:"Verdict Cracks",radius:1.8}),Ce(20,70,{name:"Verdict Ring",radius:1.9}),Cn(22,116,{count:18,radius:1.6})]),Tt("bulwark_ward","knight","Bulwark Ward","BulwarkStart / BulwarkBlock","#ffd24a",130,"holy_gold",[ie(0,"cross_flare",{posY:.9,radius:1.6}),oi(0,126,{name:"Bulwark Seal",radius:1.6}),W("hex_shield",ut({name:"Bulwark Dome",startFrame:0,endFrame:124,radius:1.3,posY:0,coreBoost:1.7})),Ce(0,40,{name:"Raise Ring",radius:1.4}),W("orbit_rings",ut({name:"Oath Ribbons",startFrame:6,endFrame:120,posY:.8,radius:1.45,count:2,coreBoost:1.4})),Cn(6,126,{name:"Ward Glints",count:14})]),Tt("vow_banner","knight","Vow Banner","VowStart / vowBannerPulse","#ffd24a",130,"solar",[Ye({name:"Vow Gather",endFrame:12,radius:1.5}),ie(12,"cross_flare",{posY:1.2}),oi(8,126,{name:"Vow Seal",radius:1.7}),W("double_ring",ut({name:"Vow Rings",startFrame:12,endFrame:124,posY:.05,radius:1.4})),W("beam",ut({name:"Vow Light",startFrame:12,endFrame:118,radius:.7,posY:0,coreBoost:1.4,opacity:.75})),Be("rising_stars",14,126,{name:"Vow Motes",count:22,radius:1.3}),Be("wisps",14,126,{name:"Vow Wisps",count:14,radius:1.2})]),Tt("vesper_step","dancer","Vesper Step","ShadowStreak / afterimage (dodge)","#b36bff",60,"twilight",[W("laser_ray",{name:"Step Streak",phase:"impact",startFrame:0,endFrame:18,posY:.9,radius:.35,sizeOverLife:[{t:0,v:1},{t:1,v:.2}]}),ni("crescent_wave",2,22,{name:"Step Crescent",radius:1,arcDeg:120,slashThick:.2,opacity:.7}),Be("wisps",0,56,{name:"Afterimage Wisps",count:18,radius:.7}),Ce(0,34,{name:"Step Ring",radius:.9}),Yi(0,40,{name:"Kick-off Dust",count:8,radius:.6}),Cn(2,56,{count:8,radius:.9})]),Tt("knife_fan","dancer","Knife Fan","KnifeFan","#ff6fb5",60,"sakura",[ni("slash",0,18,{name:"Fan Arc",radius:1.8,arcDeg:110,slashThick:.18}),Wi("slash",0,18,{radius:1.8,arcDeg:110,slashThick:.18}),Ni(0,"diamond_cut",{radius:1}),W("sparks",{name:"Thrown Glints",startFrame:0,endFrame:32,count:34,radius:1.2,posY:.9}),Ce(1,34,{name:"Release Ring",radius:1}),W("petal_storm",ut({name:"Petal Spray",startFrame:2,endFrame:56,count:10,radius:.9,posY:0}))]),Tt("cinder_bolt","mage","Cinder Bolt","MageBolt (fire) impact","#ff7a1a",90,"ember",[W("orb",{name:"Cinder Core",phase:"impact",startFrame:0,endFrame:20,posY:.9,radius:.7}),Ni(0,"star_asymmetric",{radius:1.5}),Ze(0,30,{count:38}),_i(1,86,{name:"Scorch Mark",radius:1.1,coreBoost:1.1}),Ce(1,40,{name:"Scorch Ring",radius:1.2}),W("fire_plume",{name:"Cinder Embers",startFrame:2,endFrame:70,count:22,radius:.4,posY:.4}),Yi(2,70,{name:"Soot Puff",count:8,radius:.7})]),Tt("fire_whip","mage","Fire Whip","FireWhip","#ff7a1a",70,"magma",[ni("crescent_wave",0,30,{name:"Lash",radius:1.5,arcDeg:120,slashThick:.26}),Wi("crescent_wave",0,30,{radius:1.5,arcDeg:120,slashThick:.26}),Ni(0,"star_asymmetric",{radius:1}),W("fire_plume",{name:"Lash Embers",startFrame:4,endFrame:60,count:24,radius:.8,posY:.6}),_i(6,66,{name:"Lash Scorch",radius:1.2,coreBoost:1,opacity:.8})]),Tt("dragon_breath","mage","Dragon Breath","DragonBreath (cone)","#ff4d00",110,"magma",[Ye({name:"Breath Intake",endFrame:12,radius:1,posY:.9}),ie(12,"star_asymmetric",{posY:.9,radius:1.4}),W("cone_blast",ut({name:"Breath Cone",startFrame:12,endFrame:96,posY:.9,rotZ:-90,radius:.75,coreBoost:1.6})),W("fire_plume",{name:"Breath Embers",startFrame:14,endFrame:104,count:34,radius:1.2,posY:.9}),_i(16,106,{name:"Scorched Path",radius:2,coreBoost:1,opacity:.75}),Yi(20,100,{name:"Smoke",count:14,radius:1.4})]),Tt("rime_lance","mage","Rime Lance","IceLance","#5cc8ff",80,"frost",[Ye({name:"Rime Gather",endFrame:8,radius:.9,posY:.9}),W("spear_thrust",{name:"Rime Lance",phase:"impact",startFrame:8,endFrame:38,posY:.9,radius:.55}),Ni(8,"frost_crystal",{radius:1.1}),W("ice_spikes",ut({name:"Frost Bloom",startFrame:10,endFrame:70,count:5,radius:.7,posY:0})),Ce(9,44,{name:"Rime Ring",radius:1}),W("snowfall",ut({name:"Rime Dust",startFrame:8,endFrame:76,count:24,radius:1.3,posY:0}))]),Tt("blizzard_pulse","mage","Blizzard Pulse","BlizzardPulse","#5cc8ff",110,"frost",[Ye({name:"Frost Gather",endFrame:12,radius:1.8}),oi(6,106,{name:"Frost Seal",radius:2.1}),Ce(12,62,{name:"Pulse Ring",radius:2.1,subEmitter:{enabled:!0,kind:"dust",count:12,speedMin:.8,speedMax:1.8,sizeMin:.25,sizeMax:.5}}),ie(12,"frost_crystal",{posY:.5,radius:1.6}),W("ice_spikes",ut({name:"Frost Spikes",startFrame:14,endFrame:88,count:8,radius:1.4,posY:0})),W("snowfall",ut({name:"Blizzard Snow",startFrame:0,endFrame:108,count:56,radius:2.3,posY:0}))]),Tt("time_dome","mage","Compline Hourglass","TimeDome","#aab8cc",150,"moon_silver",[ie(0,"cross_flare",{posY:1,radius:1.8}),W("hex_shield",ut({name:"Stilled Dome",startFrame:0,endFrame:146,radius:1.9,posY:0,coreBoost:1.5})),oi(0,146,{name:"Clock Seal",radius:2.2,spinY:-8,opacity:.7,coreBoost:.9}),Ki(W("orbit_rings",ut({name:"Gilded Hands",startFrame:8,endFrame:140,posY:1,radius:2,count:2,coreBoost:1.4})),"#fff6d0","#ffd24a","#c98a12","#3a2204"),Be("rising_stars",4,146,{name:"Frozen Motes",count:26,radius:1.7})]),Tt("choir_note","bard","Choir Note","RhythmHit / note burst","#7cf2a8",90,"emerald",[Ni(0,"cross_flare",{radius:1.3}),oi(0,86,{name:"Stave Seal",radius:1.5,spinY:30}),W("music_notes",ut({name:"Burst Notes",startFrame:0,endFrame:84,count:10,radius:1.3,posY:.6,spinY:120})),W("double_ring",{name:"Note Ripples",startFrame:1,endFrame:56,posY:.06,radius:1.5}),W("beam",ut({name:"Chord Light",startFrame:0,endFrame:70,radius:.6,posY:0,coreBoost:1.2,opacity:.55})),Cn(2,86,{count:16,radius:1.4})]),Tt("tele_red","enemy","Telegraph · Normal","EnemyTelegraph (TELE_RED)","#ff3b3b",80,"blood",[ka(0,54,{name:"Red Warning"}),ie(50,"star_asymmetric",{name:"Strike",posY:.4,radius:1.6}),_i(50,78,{name:"Strike Cracks",radius:1.6}),Yi(50,78,{name:"Strike Dust",count:10,radius:1.2})]),Tt("tele_parry","enemy","Telegraph · Parry Window","EnemyTelegraph (TELE_PARRY)","#fff0a8",80,"holy_gold",[ka(0,54,{name:"Parry Warning"}),ie(46,"cross_flare",{name:"Parry Glint",posY:1.2,radius:1.3}),Ce(50,76,{name:"Window Ring",radius:1.9}),Ze(48,74,{count:26,posY:1})]),Tt("tele_purple","enemy","Telegraph · Unparryable","EnemyZone (TELE_PURPLE)","#a347ff",90,"arcane",[ka(0,60,{name:"Purple Zone",radius:2.2}),W("rune",{name:"Zone Glyphs",startFrame:0,endFrame:64,posY:.04,radius:2,opacity:.55,coreBoost:.8,spinY:30,alphaOverLife:Ne(Nh)}),Be("wisps",0,60,{name:"Zone Wisps",count:16,radius:1.8}),ie(56,"star_asymmetric",{name:"Zone Burst Flash",posY:.4,radius:2}),Ce(56,86,{name:"Zone Burst",radius:2.4}),W("cone_blast",{name:"Zone Eruption",startFrame:56,endFrame:86,posY:0,radius:1.6,sizeOverLife:[{t:0,v:.6},{t:1,v:1.2}]})]),Tt("knell_wave","enemy","Knell Wave","BossWave · Unrung Knight (parryable)","#fff0a8",100,"holy_gold",[Ye({name:"Knell Toll",endFrame:14,radius:1.2,posY:.5}),W("spike_halo",ut({name:"Bell Halo",startFrame:8,endFrame:70,posY:1.6,rotX:0,radius:1.1,spinY:30,coreBoost:1.6})),ie(14,"cross_flare",{posY:1}),W("ring",{name:"Knell Wave",startFrame:14,endFrame:84,posY:.1,radius:2.6,sizeOverLife:[{t:0,v:.2},{t:1,v:2.4}]}),W("double_ring",{name:"Echo Rings",startFrame:18,endFrame:90,posY:.06,radius:2,sizeOverLife:[{t:0,v:.2},{t:1,v:2.2}]}),oi(10,96,{name:"Belfry Seal",radius:1.6}),Yi(14,80,{name:"Toll Dust",count:16,radius:1.6})]),Tt("censer_ring","enemy","Censer Ring of Fire","Great Thurible · CENSER","#a347ff",150,"arcane",[ka(0,30,{name:"Censer Warning",radius:2.4}),oi(0,146,{name:"Censer Seal",radius:2.5,spinY:-10}),ie(26,"star_asymmetric",{posY:.5,radius:2}),W("flame_wall",ut({name:"Purple Fire Ring",startFrame:26,endFrame:144,radius:2.4,posY:0,coreBoost:1.6})),W("fire_plume",{name:"Censer Embers",startFrame:28,endFrame:120,count:30,radius:2,posY:.3}),Be("wisps",30,146,{name:"Incense Wisps",count:26,radius:2.2}),Yi(28,120,{name:"Incense Smoke",count:16,radius:2})]),Tt("reaction_overload","reaction","Overload","Reaction · OVERLOAD (Burn + Shock)","#ffb020",90,"magma",[ie(0,"star_asymmetric",{posY:.9,radius:2}),Ki(W("lightning",{name:"Arc Discharge",startFrame:0,endFrame:32,count:3,radius:1,posY:0,alphaOverLife:Ne(ls)}),"#ffffff","#ffe066","#ff8a1a","#3a1400"),Ze(0,38,{count:44}),Ce(1,50,{name:"Overload Ring",radius:1.8}),_i(1,86,{name:"Blast Scorch",radius:1.6}),W("debris",{name:"Blast Chips",startFrame:1,endFrame:70,additive:!1,colorMain:"#2a2420",count:8,radius:1.2,posY:0,gravity:-18}),Yi(2,76,{name:"Blast Smoke",count:12,radius:1.2})]),Tt("reaction_melt","reaction","Melt","Reaction · MELT (Burn + Cold)","#ff7a1a",100,"ember",[ie(0,"star_asymmetric",{posY:.9,radius:1.6}),W("orb",{name:"Melt Core",phase:"impact",startFrame:0,endFrame:24,posY:.9,radius:.9}),Ki(Ce(0,56,{name:"Cold Ring",radius:1.6}),"#ffffff","#8fd3ff","#1f6fd1","#071a3a"),Ki(W("ice_spikes",{name:"Melting Ice",startFrame:0,endFrame:40,count:6,radius:.9,posY:0}),"#ffffff","#8fd3ff","#1f6fd1","#071a3a"),Yi(2,96,{name:"Steam Burst",count:18,radius:1.2}),Be("wisps",2,96,{name:"Steam Motes",count:20,radius:1})]),Tt("reaction_superconduct","reaction","Superconduct","Reaction · SUPERCONDUCT (Cold + Shock)","#8fd3ff",90,"lightning",[W("lightning",{name:"Cold Arcs",startFrame:0,endFrame:34,count:3,radius:1.1,posY:0,alphaOverLife:Ne(ls)}),ie(0,"frost_crystal",{posY:.8,radius:1.6}),Ce(1,54,{name:"Conduct Ring",radius:1.9}),W("ice_spikes",ut({name:"Charged Spikes",startFrame:2,endFrame:70,count:6,radius:1.1,posY:0})),_i(1,86,{name:"Frost Cracks",radius:1.6}),W("snowfall",{name:"Ice Dust",startFrame:0,endFrame:86,count:28,radius:1.5,posY:0})]),Tt("reaction_shatter","reaction","Shatter","Reaction · SHATTER (Frozen + Poise)","#bff4ff",90,"frost",[ie(0,"frost_crystal",{posY:.9,radius:2}),zh(0,80,{name:"Ice Chunks",count:14}),Ze(0,34,{name:"Ice Shards",count:46}),Ce(1,50,{name:"Shatter Ring",radius:1.7}),_i(1,86,{name:"Rime Cracks",radius:1.5}),W("snowfall",{name:"Frost Dust",startFrame:0,endFrame:86,count:22,radius:1.3,posY:0})]),Tt("hit_spark","common","Hit Spark","Hit / hitImpact","#ffc14d",40,"ember",[Ni(0,"star_asymmetric",{radius:1}),ni("slash",0,12,{name:"Cut Glint",radius:.8,arcDeg:100,slashThick:.2,opacity:.8,rotZ:-35}),Ze(0,26,{count:24}),Ce(0,24,{name:"Hit Ring",radius:.7,opacity:.6})]),Tt("parry_flash","common","Parry Flash","Parry / parryFlash","#fff0a8",60,"holy_gold",[ie(0,"cross_flare",{posY:1,radius:1.7}),W("spike_halo",{name:"Parry Halo",phase:"impact",startFrame:0,endFrame:26,posY:1,rotX:0,radius:.9,spinY:60,coreBoost:1.8}),Ze(0,32,{count:40,posY:1}),Ce(0,36,{name:"Parry Floor Ring",radius:1.3}),Cn(2,56,{count:10,radius:1})]),Tt("ember_death","common","Ember Death Ash","EnemyDied / enemyDeathBurst","#ff7a1a",110,"ember",[Ni(0,"star_asymmetric",{radius:1.2}),W("orb",{name:"Snuffed Core",phase:"impact",startFrame:0,endFrame:16,posY:.9,radius:.8}),Ze(0,30,{count:26}),Be("wisps",0,106,{name:"Rising Ash",count:32,radius:.9}),Yi(0,80,{name:"Soot Puff",count:14,radius:.9}),_i(0,100,{name:"Ash Mark",radius:.9,coreBoost:.9,opacity:.7}),Ce(0,36,{name:"Death Ring",radius:1.2})]),Tt("flask_heal","common","Flask Heal","FlaskHeal / healBurst","#7cf2a8",110,"emerald",[Ni(0,"cross_flare",{posY:1,radius:1.3}),W("double_ring",ut({name:"Heal Rings",startFrame:0,endFrame:96,posY:.05,radius:1.2})),W("beam",ut({name:"Heal Light",startFrame:0,endFrame:90,radius:.6,posY:0,coreBoost:1.2,opacity:.55})),Be("rising_crosses",0,106,{name:"Heal Crosses",count:16,radius:1}),Be("wisps",2,106,{name:"Heal Motes",count:18,radius:1})]),Tt("duo_unlocked","common","Duo Unlocked","DuoUnlocked / DuoProc","#fff0a8",140,"solar",[Ye({name:"Duo Gather",endFrame:14,radius:1.8}),ie(14,"cross_flare",{posY:1.2,radius:2.2}),W("beam",ut({name:"Unlock Column",startFrame:14,endFrame:120,radius:1,posY:0,coreBoost:1.6})),oi(10,136,{name:"Unlock Seal",radius:2.1,opacity:.7,coreBoost:.9}),Ki(W("orbit_rings",ut({name:"Duo Ribbons",startFrame:18,endFrame:130,posY:1.2,radius:1.6,count:2,coreBoost:1.5})),"#fbe7ff","#c06bff","#6d28d9","#1e0838"),Be("rising_stars",18,136,{name:"Ascending Stars",count:30,radius:1.6})])];Xs.push(...ed);Yo.splice(Yo.findIndex(n=>n.id==="bard"),0,{id:"zone",label:"พื้นดาเมจต่อเนื่อง"},{id:"status",label:"สถานะ"});const id=[{t:0,v:0},{t:.08,v:1},{t:.9,v:.9},{t:1,v:0}],Ca=(n,t,e,i={})=>W(n,ut({startFrame:t,endFrame:e,posY:0,alphaOverLife:Ne(id),...i})),ln=(n,t,e={})=>Ca("ground_cells",n,t,{name:"Ground Cells",radius:2,posY:.02,spinY:8,coreBoost:1.3,...e}),Xn=(n,t,e={})=>Ca("flame_patch",n,t,{name:"Flames",radius:1.8,count:12,coreBoost:1.5,...e}),qn=(n,t,e={})=>Ca("crystal_cluster",n,t,{name:"Crystals",radius:1.6,count:10,coreBoost:1.4,...e}),cn=(n,t,e={})=>Ca("smoke_cloud",n,t,{name:"Smoke",radius:1.6,count:16,additive:!1,...e}),Zr=(n,t,e={})=>Ca("bubbles",n,t,{name:"Bubbles",radius:1.6,count:26,...e}),Ua=(n,t,e,i={})=>W(n,{name:"Projectile",phase:"impact",startFrame:t,endFrame:e,posY:0,radius:.7,count:1,alphaOverLife:Ne(ls),colorOverLife:Ne(Vr),sizeOverLife:[{t:0,v:1},{t:1,v:1}],erosionOverLife:[{t:0,v:.02},{t:1,v:.05}],...i}),kn=(n,t)=>Math.round(n+.45*(t-n)),nd=n=>Ki(n,"#a89ca6","#6a6070","#5a5058","#1a161c"),Ci=kn(0,50),Oi=kn(0,44),sd=[Tt("fireball","mage","Fireball","MageBolt · fireball","#ff7a1a",120,"ember",[Ua("projectile_fire",0,50,{name:"Fireball",radius:.75}),ie(Ci,"star_asymmetric",{posY:.9,radius:2.2}),W("orb",{name:"Blast Core",phase:"impact",startFrame:Ci,endFrame:Ci+26,posY:.9,radius:1.4,noiseStrength:.9,uvScrollY:-2,sizeOverLife:[{t:0,v:.4},{t:.25,v:1.2},{t:1,v:1.5}],erosionOverLife:[{t:0,v:.05},{t:.4,v:.25},{t:1,v:.95}]}),Ce(Ci,Ci+40,{name:"Blast Ring",radius:1.8}),Ze(Ci,Ci+34,{count:46}),_i(Ci,116,{name:"Scorch",radius:1.5}),W("debris",{name:"Blast Chips",startFrame:Ci,endFrame:Ci+60,additive:!1,colorMain:"#2a2420",count:8,radius:1.1,posY:0,gravity:-18}),cn(Ci+2,116,{name:"Blast Smoke",radius:1,count:12}),Xn(Ci+2,116,{name:"Lingering Fires",radius:1.2,count:7})]),Tt("fire_serpent","mage","Fire Serpent","FireSerpent","#ff4d00",120,"magma",[Ua("projectile_fire",0,70,{name:"Serpent Head",radius:.6,projWave:.9}),ie(kn(0,70),"star_asymmetric",{posY:.9,radius:1.9}),Ce(kn(0,70),kn(0,70)+40,{name:"Coil Ring",radius:1.6}),Ze(kn(0,70),kn(0,70)+34,{count:40}),Xn(kn(0,70),116,{name:"Coil Fires",radius:1.3,count:9}),W("fire_plume",{name:"Serpent Embers",startFrame:4,endFrame:100,count:30,radius:1.4,posY:.4})]),Tt("burning_ground","zone","Burning Ground","MageZone · fire (DoT)","#ff7a1a",180,"ember",[ie(0,"star_asymmetric",{posY:.4,radius:1.8}),ln(0,176,{name:"Lava Cells",radius:2.1}),_i(0,176,{name:"Molten Cracks",radius:2.2,coreBoost:1.3}),Xn(4,176,{name:"Ground Fires",radius:1.9,count:14}),W("fire_plume",{name:"Rising Embers",startFrame:4,endFrame:176,count:34,radius:1.8,posY:.2}),cn(10,176,{name:"Heat Smoke",radius:1.8,count:12,opacity:.6})]),Tt("volcanic_ash","zone","Volcanic Ash","MageZone · ash (Volcanic Ash duo)","#8a7f88",180,"magma",[nd(cn(0,170,{name:"Ash Cloud",radius:1.9,count:26,opacity:.9})),ln(0,170,{name:"Cinder Bed",radius:1.9,coreBoost:1,opacity:.6}),W("sparks",{name:"Ember Flecks",startFrame:6,endFrame:160,count:40,radius:1.6,posY:.6}),ie(150,"star_asymmetric",{name:"Re-detonation",posY:.6,radius:2.4}),Ce(150,180,{name:"Detonation Ring",radius:2.2})]),Tt("martyr_blaze","mage","Martyr Blaze","MartyrBlaze (self aura)","#ff7a1a",160,"crimson_gold",[Ye({name:"Blaze Ignite",endFrame:12,radius:1.3}),W("flame_wall",ut({name:"Martyr Ring",startFrame:10,endFrame:156,radius:1.2,posY:0,coreBoost:1.6})),oi(8,156,{name:"Martyr Seal",radius:1.5}),Xn(12,156,{name:"Inner Fires",radius:.9,count:6}),Be("wisps",12,156,{name:"Blaze Wisps",count:24,radius:1.2})]),Tt("cinder_dash","mage","Cinder Dash","CinderDash","#ff7a1a",90,"ember",[W("laser_ray",{name:"Dash Streak",phase:"impact",startFrame:0,endFrame:18,posY:.6,radius:.5,sizeOverLife:[{t:0,v:1},{t:1,v:.2}]}),Xn(0,86,{name:"Burning Trail",radius:1.4,count:10,posX:-1.8}),W("fire_plume",{name:"Trail Embers",startFrame:2,endFrame:80,count:22,radius:1.2,posY:.3,posX:-1.6}),Ce(14,50,{name:"Arrival Ring",radius:1,posX:0})]),Tt("ice_shard_volley","mage","Ice Shard Volley","MageBolt · shard ×3","#5cc8ff",100,"frost",[Ua("projectile_ice",0,44,{name:"Ice Shards",radius:.7,count:3}),ie(Oi,"frost_crystal",{posY:.9,radius:1.8}),qn(Oi,96,{name:"Shard Bloom",radius:.9,count:8}),Ce(Oi,Oi+36,{name:"Rime Ring",radius:1.4}),Ze(Oi,Oi+30,{name:"Ice Splinters",count:34}),W("snowfall",ut({name:"Ice Dust",startFrame:Oi,endFrame:96,count:24,radius:1.3,posY:0}))]),Tt("frost_field","zone","Frost Field","MageZone · ice (DoT / chill)","#5cc8ff",180,"frost",[ie(0,"frost_crystal",{posY:.4,radius:1.8}),ln(0,176,{name:"Frost Cells",radius:2.1}),oi(0,176,{name:"Rime Seal",radius:2.1,opacity:.5}),qn(2,176,{name:"Ice Crystals",radius:1.9,count:14}),Ki(cn(6,176,{name:"Frost Mist",radius:1.9,count:14,opacity:.45}),"#e8f6ff","#b9dcf0","#7aa6c4","#2a3a48"),W("snowfall",ut({name:"Snow",startFrame:0,endFrame:176,count:40,radius:2.1,posY:0}))]),Tt("blizzard_storm","zone","Blizzard Storm","MageZone · blizz","#bff4ff",200,"frost",[ln(0,196,{name:"Frozen Floor",radius:2.6,opacity:.7}),W("tornado",ut({name:"Storm Column",startFrame:0,endFrame:196,posY:0,radius:2,opacity:.5,coreBoost:1})),W("snowfall",ut({name:"Blizzard Snow",startFrame:0,endFrame:196,count:80,radius:2.6,posY:0})),Ki(cn(0,196,{name:"Whiteout",radius:2.3,count:20,opacity:.5}),"#ffffff","#dcecf7","#a7c3d6","#3c4c58"),qn(6,196,{name:"Rime Crystals",radius:2.2,count:10})]),Tt("ice_mirror_beam","mage","Ice Mirror Beam","IceMirrorBeam","#bff4ff",110,"frost",[qn(0,106,{name:"Mirror Crystals",radius:.5,count:6,posX:-3}),W("laser_ray",ut({name:"Mirror Beam",startFrame:8,endFrame:96,posY:.9,posX:-3,radius:.5,coreBoost:1.8})),ie(8,"frost_crystal",{posY:.9,posX:-3,radius:1.2}),W("snowfall",ut({name:"Beam Frost",startFrame:8,endFrame:104,count:30,radius:2.2,posY:0}))]),Tt("ice_golem_slam","mage","Ice Golem Slam","IceGolemSlam","#5cc8ff",110,"frost",[Ye({name:"Slam Wind-up",endFrame:14,radius:1.6}),ie(14,"frost_crystal",{posY:.4,radius:2.2}),qn(14,106,{name:"Slam Spikes",radius:1.7,count:14}),_i(14,106,{name:"Frost Fissures",radius:2.1}),zh(14,90,{name:"Ice Chunks",count:12}),Ki(Yi(14,96,{name:"Snow Burst",count:16,radius:1.5}),"#ffffff","#dcecf7","#a7c3d6","#3c4c58")]),Tt("ice_wolf_lunge","mage","Ice Wolf Lunge","IceWolfLunge","#5cc8ff",80,"frost",[ni("crescent_wave",0,30,{name:"Fang Arc",radius:1.4,arcDeg:130,slashThick:.3}),Wi("crescent_wave",0,30,{radius:1.4,arcDeg:130,slashThick:.3}),qn(8,76,{name:"Bite Crystals",radius:.8,count:6,posX:2.2}),W("snowfall",ut({name:"Lunge Frost",startFrame:0,endFrame:76,count:24,radius:1.5,posY:0}))]),Tt("singularity","mage","Singularity","SingularityBurst / ConsumeDrain","#a347ff",140,"arcane",[W("portal_vortex",ut({name:"Event Horizon",startFrame:0,endFrame:120,posY:1.2,rotX:0,radius:1.2,coreBoost:1.6})),Ye({name:"Pull",startFrame:0,endFrame:110,radius:2.4,posY:1.2,subEmitter:{enabled:!0,kind:"inward",count:60,speedMin:1.5,speedMax:2.8,sizeMin:.07,sizeMax:.2,lifeMin:.3,lifeMax:.6}}),W("portal_vortex",ut({name:"Ground Maw",startFrame:0,endFrame:120,posY:.05,rotX:-90,radius:1.9,opacity:.6})),ie(110,"star_asymmetric",{name:"Collapse",posY:1.2,radius:2.6}),W("ring",{name:"Collapse Ring",startFrame:110,endFrame:140,posY:.06,radius:2.4})]),Tt("arcane_bolt","mage","Arcane Bolt","MageBolt · arcane","#d58cff",90,"arcane",[Ua("projectile_arcane",0,44,{name:"Arcane Bolt",radius:.6}),ie(Oi,"cross_flare",{posY:.9,radius:1.5}),W("double_ring",{name:"Rune Ripple",startFrame:Oi,endFrame:Oi+46,posY:.06,radius:1.3}),Be("rising_stars",Oi,86,{name:"Arcane Glints",count:16,radius:1})]),Tt("poison_mire","zone","Poison Mire","Poison pool (DoT)","#5fd12a",180,"poison",[ln(0,176,{name:"Mire Cells",radius:2}),Zr(0,176,{name:"Toxic Bubbles",radius:1.8,count:30}),cn(4,176,{name:"Miasma",radius:1.8,count:14,opacity:.6}),Be("wisps",4,176,{name:"Spore Motes",count:20,radius:1.8})]),Tt("blood_pool","zone","Blood Pool","Great Thurible · BloodPool (P2)","#c4101c",180,"blood",[ln(0,176,{name:"Blood Cells",radius:1.8,coreBoost:1.1}),Zr(0,176,{name:"Blood Bubbles",radius:1.6,count:22}),oi(0,176,{name:"Penitent Seal",radius:1.9,opacity:.45}),Be("wisps",6,176,{name:"Blood Mist",count:14,radius:1.6})]),Tt("incense_smoke","zone","Incense Smoke","Great Thurible · IncenseSmoke (P3)","#a347ff",200,"compline_ink",[cn(0,196,{name:"Incense Cloud",radius:2,count:28,opacity:.85}),Be("wisps",0,196,{name:"Censer Sparks",count:26,radius:2}),ln(0,196,{name:"Ash Floor",radius:2,opacity:.4,coreBoost:.9})]),Tt("votive_pyre","zone","Votive Pyre","Elite affix ember_sworn (healing pyre)","#ffc14d",180,"ember",[oi(0,176,{name:"Pyre Seal",radius:1.6}),Xn(0,176,{name:"Pyre Flames",radius:.6,count:7}),W("rising_crosses",ut({name:"Enemy Heal",startFrame:10,endFrame:176,count:10,radius:1.5,posY:0})),W("fire_plume",{name:"Pyre Embers",startFrame:2,endFrame:176,count:26,radius:.6,posY:.4})]),Tt("holy_sanctum","zone","Holy Sanctum","MageZone · holy / Sworn Sanctuary","#ffd24a",180,"holy_gold",[oi(0,176,{name:"Sanctum Seal",radius:2.2,opacity:.75}),ln(0,176,{name:"Gilded Floor",radius:2,opacity:.45,coreBoost:1}),W("beam",ut({name:"Sanctum Light",startFrame:0,endFrame:170,radius:1.6,posY:0,coreBoost:.9,opacity:.4})),Be("rising_stars",4,176,{name:"Blessed Motes",count:30,radius:2})]),Tt("tide_whirlpool","zone","Tide Whirlpool","Hushmere water zone (pull)","#14c8b0",180,"abyss_teal",[W("portal_vortex",ut({name:"Whirlpool",startFrame:0,endFrame:176,posY:.04,rotX:-90,radius:2,spinY:0})),Zr(0,176,{name:"Foam Bubbles",radius:1.8,count:26}),W("ring",ut({name:"Tide Rim",startFrame:0,endFrame:176,posY:.06,radius:2,opacity:.6}))]),Tt("status_burn","status","Status · Burning","Burning attribute","#ff7a1a",120,"ember",[Xn(0,116,{name:"Body Flames",radius:.45,count:6}),W("fire_plume",{name:"Burn Embers",startFrame:0,endFrame:116,count:16,radius:.4,posY:.6}),cn(0,116,{name:"Burn Smoke",radius:.4,count:6,opacity:.4})]),Tt("status_chill","status","Status · Chill","Chill attribute","#8fd3ff",120,"frost",[W("ring",ut({name:"Chill Ring",startFrame:0,endFrame:116,posY:.05,radius:.7,opacity:.7})),W("snowfall",ut({name:"Chill Snow",startFrame:0,endFrame:116,count:16,radius:.6,posY:0})),Ki(cn(0,116,{name:"Cold Breath",radius:.5,count:6,opacity:.35}),"#e8f6ff","#b9dcf0","#7aa6c4","#2a3a48")]),Tt("status_frozen","status","Status · Frozen","Frozen attribute (shell)","#bff4ff",120,"frost",[ie(0,"frost_crystal",{posY:.9,radius:1.2}),qn(0,116,{name:"Ice Shell",radius:.6,count:12}),W("hex_shield",ut({name:"Frost Coat",startFrame:0,endFrame:116,radius:.8,posY:0,opacity:.6,coreBoost:1.2}))]),Tt("status_bleed","status","Status · Bleeding","Bleeding attribute","#c4101c",120,"blood",[W("snowfall",ut({name:"Blood Drips",startFrame:0,endFrame:116,count:14,radius:.4,posY:-1.6})),ln(0,116,{name:"Blood Splash",radius:.6,opacity:.7}),W("sparks",{name:"Bleed Spurts",startFrame:0,endFrame:40,count:12,radius:.3,posY:.9})]),Tt("status_shock","status","Status · Shocked","Shocked attribute","#8fd3ff",120,"lightning",[W("lightning",ut({name:"Static Arcs",startFrame:0,endFrame:116,count:1,radius:.3,posY:0,alphaOverLife:Ne(ls)})),W("sparks",{name:"Static Sparks",startFrame:0,endFrame:60,count:18,radius:.3,posY:.9}),W("ring",ut({name:"Shock Ring",startFrame:0,endFrame:116,posY:.05,radius:.6,opacity:.6}))])];Xs.push(...sd);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Il="170",Os={ROTATE:0,DOLLY:1,PAN:2},Us={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ad=0,uc=1,rd=2,Bh=1,od=2,mn=3,Gn=0,hi=1,Pe=2,bn=0,si=1,be=2,fc=3,pc=4,Vh=5,ns=100,ld=101,cd=102,hd=103,dd=104,ud=200,Gh=201,fd=202,pd=203,Xo=204,Lr=205,md=206,gd=207,vd=208,_d=209,xd=210,yd=211,Md=212,bd=213,Sd=214,qo=0,$o=1,jo=2,qs=3,Zo=4,Jo=5,Ko=6,Qo=7,Hh=0,wd=1,Ed=2,Bn=0,Ad=1,Td=2,Cd=3,Wh=4,Pd=5,Rd=6,Ld=7,Yh=300,$s=301,js=302,tl=303,el=304,Gr=306,Si=1e3,_n=1001,il=1002,bi=1003,Dd=1004,Na=1005,Fi=1006,Jr=1007,xn=1008,En=1009,Xh=1010,qh=1011,ba=1012,kl=1013,cs=1014,yn=1015,Sn=1016,Ul=1017,Nl=1018,Zs=1020,$h=35902,jh=1021,Zh=1022,yi=1023,Jh=1024,Kh=1025,zs=1026,Js=1027,Qh=1028,Ol=1029,t0=1030,zl=1031,Bl=1033,yr=33776,Mr=33777,br=33778,Sr=33779,nl=35840,sl=35841,al=35842,rl=35843,ol=36196,ll=37492,cl=37496,hl=37808,dl=37809,ul=37810,fl=37811,pl=37812,ml=37813,gl=37814,vl=37815,_l=37816,xl=37817,yl=37818,Ml=37819,bl=37820,Sl=37821,wr=36492,wl=36494,El=36495,e0=36283,Al=36284,Tl=36285,Cl=36286,Fd=3200,Id=3201,Vl=0,kd=1,On="",li="srgb",ta="srgb-linear",Hr="linear",ye="srgb",ps=7680,mc=519,Ud=512,Nd=513,Od=514,i0=515,zd=516,Bd=517,Vd=518,Gd=519,Pl=35044,Oa=35048,gc="300 es",Mn=2e3,Dr=2001;class us{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let a=0,o=s.length;a<o;a++)s[a].call(this,t);t.target=null}}}const ti=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Er=Math.PI/180,Rl=180/Math.PI;function Vn(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ti[n&255]+ti[n>>8&255]+ti[n>>16&255]+ti[n>>24&255]+"-"+ti[t&255]+ti[t>>8&255]+"-"+ti[t>>16&15|64]+ti[t>>24&255]+"-"+ti[e&63|128]+ti[e>>8&255]+"-"+ti[e>>16&255]+ti[e>>24&255]+ti[i&255]+ti[i>>8&255]+ti[i>>16&255]+ti[i>>24&255]).toLowerCase()}function Xe(n,t,e){return Math.max(t,Math.min(e,n))}function Hd(n,t){return(n%t+t)%t}function Kr(n,t,e){return(1-e)*n+e*t}function Qi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Me(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Wd={DEG2RAD:Er};class et{constructor(t=0,e=0){et.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),a=this.x-t.x,o=this.y-t.y;return this.x=a*i-o*s+t.x,this.y=a*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Zt{constructor(t,e,i,s,a,o,r,l,c){Zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,a,o,r,l,c)}set(t,e,i,s,a,o,r,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=r,h[3]=e,h[4]=a,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,a=this.elements,o=i[0],r=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],v=i[8],m=s[0],g=s[3],p=s[6],y=s[1],w=s[4],x=s[7],C=s[2],A=s[5],M=s[8];return a[0]=o*m+r*y+l*C,a[3]=o*g+r*w+l*A,a[6]=o*p+r*x+l*M,a[1]=c*m+h*y+d*C,a[4]=c*g+h*w+d*A,a[7]=c*p+h*x+d*M,a[2]=u*m+f*y+v*C,a[5]=u*g+f*w+v*A,a[8]=u*p+f*x+v*M,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*r*c-i*a*h+i*r*l+s*a*c-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8],d=h*o-r*c,u=r*l-h*a,f=c*a-o*l,v=e*d+i*u+s*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/v;return t[0]=d*m,t[1]=(s*c-h*i)*m,t[2]=(r*i-s*o)*m,t[3]=u*m,t[4]=(h*e-s*l)*m,t[5]=(s*a-r*e)*m,t[6]=f*m,t[7]=(i*l-c*e)*m,t[8]=(o*e-i*a)*m,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,a,o,r){const l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*o+c*r)+o+t,-s*c,s*l,-s*(-c*o+l*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(Qr.makeScale(t,e)),this}rotate(t){return this.premultiply(Qr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Qr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Qr=new Zt;function n0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Sa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Yd(){const n=Sa("canvas");return n.style.display="block",n}const vc={};function ma(n){n in vc||(vc[n]=!0,console.warn(n))}function Xd(n,t,e){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:i()}}setTimeout(a,e)})}function qd(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function $d(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const fe={enabled:!0,workingColorSpace:ta,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ye&&(n.r=wn(n.r),n.g=wn(n.g),n.b=wn(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ye&&(n.r=Bs(n.r),n.g=Bs(n.g),n.b=Bs(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===On?Hr:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function wn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Bs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const _c=[.64,.33,.3,.6,.15,.06],xc=[.2126,.7152,.0722],yc=[.3127,.329],Mc=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bc=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);fe.define({[ta]:{primaries:_c,whitePoint:yc,transfer:Hr,toXYZ:Mc,fromXYZ:bc,luminanceCoefficients:xc,workingColorSpaceConfig:{unpackColorSpace:li},outputColorSpaceConfig:{drawingBufferColorSpace:li}},[li]:{primaries:_c,whitePoint:yc,transfer:ye,toXYZ:Mc,fromXYZ:bc,luminanceCoefficients:xc,outputColorSpaceConfig:{drawingBufferColorSpace:li}}});let ms;class jd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ms===void 0&&(ms=Sa("canvas")),ms.width=t.width,ms.height=t.height;const i=ms.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=ms}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Sa("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),a=s.data;for(let o=0;o<a.length;o++)a[o]=wn(a[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(wn(e[i]/255)*255):e[i]=wn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Zd=0;class s0{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Vn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let o=0,r=s.length;o<r;o++)s[o].isDataTexture?a.push(to(s[o].image)):a.push(to(s[o]))}else a=to(s);i.url=a}return e||(t.images[this.uuid]=i),i}}function to(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?jd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Jd=0;class Ke extends us{constructor(t=Ke.DEFAULT_IMAGE,e=Ke.DEFAULT_MAPPING,i=_n,s=_n,a=Fi,o=xn,r=yi,l=En,c=Ke.DEFAULT_ANISOTROPY,h=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Vn(),this.name="",this.source=new s0(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=o,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Si:t.x=t.x-Math.floor(t.x);break;case _n:t.x=t.x<0?0:1;break;case il:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Si:t.y=t.y-Math.floor(t.y);break;case _n:t.y=t.y<0?0:1;break;case il:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=Yh;Ke.DEFAULT_ANISOTROPY=1;class Yt{constructor(t=0,e=0,i=0,s=1){Yt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,a=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*a,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*a,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*a,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,a;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],v=l[9],m=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-m)<.01&&Math.abs(v-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+m)<.1&&Math.abs(v+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(c+1)/2,x=(f+1)/2,C=(p+1)/2,A=(h+u)/4,M=(d+m)/4,E=(v+g)/4;return w>x&&w>C?w<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(w),s=A/i,a=M/i):x>C?x<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(x),i=A/s,a=E/s):C<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(C),i=M/a,s=E/a),this.set(i,s,a,e),this}let y=Math.sqrt((g-v)*(g-v)+(d-m)*(d-m)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(g-v)/y,this.y=(d-m)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Kd extends us{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Yt(0,0,t,e),this.scissorTest=!1,this.viewport=new Yt(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const a=new Ke(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let r=0;r<o;r++)this.textures[r]=a.clone(),this.textures[r].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new s0(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qi extends Kd{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class a0 extends Ke{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=bi,this.minFilter=bi,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Qd extends Ke{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=bi,this.minFilter=bi,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class hs{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,a,o,r){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3];const u=a[o+0],f=a[o+1],v=a[o+2],m=a[o+3];if(r===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(r===1){t[e+0]=u,t[e+1]=f,t[e+2]=v,t[e+3]=m;return}if(d!==m||l!==u||c!==f||h!==v){let g=1-r;const p=l*u+c*f+h*v+d*m,y=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){const C=Math.sqrt(w),A=Math.atan2(C,p*y);g=Math.sin(g*A)/C,r=Math.sin(r*A)/C}const x=r*y;if(l=l*g+u*x,c=c*g+f*x,h=h*g+v*x,d=d*g+m*x,g===1-r){const C=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=C,c*=C,h*=C,d*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,a,o){const r=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=a[o],u=a[o+1],f=a[o+2],v=a[o+3];return t[e]=r*v+h*d+l*f-c*u,t[e+1]=l*v+h*u+c*d-r*f,t[e+2]=c*v+h*f+r*u-l*d,t[e+3]=h*v-r*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,a=t._z,o=t._order,r=Math.cos,l=Math.sin,c=r(i/2),h=r(s/2),d=r(a/2),u=l(i/2),f=l(s/2),v=l(a/2);switch(o){case"XYZ":this._x=u*h*d+c*f*v,this._y=c*f*d-u*h*v,this._z=c*h*v+u*f*d,this._w=c*h*d-u*f*v;break;case"YXZ":this._x=u*h*d+c*f*v,this._y=c*f*d-u*h*v,this._z=c*h*v-u*f*d,this._w=c*h*d+u*f*v;break;case"ZXY":this._x=u*h*d-c*f*v,this._y=c*f*d+u*h*v,this._z=c*h*v+u*f*d,this._w=c*h*d-u*f*v;break;case"ZYX":this._x=u*h*d-c*f*v,this._y=c*f*d+u*h*v,this._z=c*h*v-u*f*d,this._w=c*h*d+u*f*v;break;case"YZX":this._x=u*h*d+c*f*v,this._y=c*f*d+u*h*v,this._z=c*h*v-u*f*d,this._w=c*h*d-u*f*v;break;case"XZY":this._x=u*h*d-c*f*v,this._y=c*f*d-u*h*v,this._z=c*h*v+u*f*d,this._w=c*h*d+u*f*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],a=e[8],o=e[1],r=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+r+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(a-c)*f,this._z=(o-s)*f}else if(i>r&&i>d){const f=2*Math.sqrt(1+i-r-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(a+c)/f}else if(r>d){const f=2*Math.sqrt(1+r-i-d);this._w=(a-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-i-r);this._w=(o-s)/f,this._x=(a+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xe(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,a=t._z,o=t._w,r=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*r+s*c-a*l,this._y=s*h+o*l+a*r-i*c,this._z=a*h+o*c+i*l-s*r,this._w=o*h-i*r-s*l-a*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,a=this._z,o=this._w;let r=o*t._w+i*t._x+s*t._y+a*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=o,this._x=i,this._y=s,this._z=a,this;const l=1-r*r;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*a+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,r),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=a*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,i=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6]*s,this.y=a[1]*e+a[4]*i+a[7]*s,this.z=a[2]*e+a[5]*i+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,a=t.elements,o=1/(a[3]*e+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*i+a[8]*s+a[12])*o,this.y=(a[1]*e+a[5]*i+a[9]*s+a[13])*o,this.z=(a[2]*e+a[6]*i+a[10]*s+a[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,a=t.x,o=t.y,r=t.z,l=t.w,c=2*(o*s-r*i),h=2*(r*e-a*s),d=2*(a*i-o*e);return this.x=e+l*c+o*d-r*h,this.y=i+l*h+r*c-a*d,this.z=s+l*d+a*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s,this.y=a[1]*e+a[5]*i+a[9]*s,this.z=a[2]*e+a[6]*i+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,a=t.z,o=e.x,r=e.y,l=e.z;return this.x=s*l-a*r,this.y=a*o-i*l,this.z=i*r-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return eo.copy(this).projectOnVector(t),this.sub(eo)}reflect(t){return this.sub(eo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const eo=new I,Sc=new hs;class Pa{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let o=0,r=a.count;o<r;o++)t.isMesh===!0?t.getVertexPosition(o,zi):zi.fromBufferAttribute(a,o),zi.applyMatrix4(t.matrixWorld),this.expandByPoint(zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),za.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),za.copy(i.boundingBox)),za.applyMatrix4(t.matrixWorld),this.union(za)}const s=t.children;for(let a=0,o=s.length;a<o;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zi),zi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(sa),Ba.subVectors(this.max,sa),gs.subVectors(t.a,sa),vs.subVectors(t.b,sa),_s.subVectors(t.c,sa),Pn.subVectors(vs,gs),Rn.subVectors(_s,vs),$n.subVectors(gs,_s);let e=[0,-Pn.z,Pn.y,0,-Rn.z,Rn.y,0,-$n.z,$n.y,Pn.z,0,-Pn.x,Rn.z,0,-Rn.x,$n.z,0,-$n.x,-Pn.y,Pn.x,0,-Rn.y,Rn.x,0,-$n.y,$n.x,0];return!io(e,gs,vs,_s,Ba)||(e=[1,0,0,0,1,0,0,0,1],!io(e,gs,vs,_s,Ba))?!1:(Va.crossVectors(Pn,Rn),e=[Va.x,Va.y,Va.z],io(e,gs,vs,_s,Ba))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const hn=[new I,new I,new I,new I,new I,new I,new I,new I],zi=new I,za=new Pa,gs=new I,vs=new I,_s=new I,Pn=new I,Rn=new I,$n=new I,sa=new I,Ba=new I,Va=new I,jn=new I;function io(n,t,e,i,s){for(let a=0,o=n.length-3;a<=o;a+=3){jn.fromArray(n,a);const r=s.x*Math.abs(jn.x)+s.y*Math.abs(jn.y)+s.z*Math.abs(jn.z),l=t.dot(jn),c=e.dot(jn),h=i.dot(jn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>r)return!1}return!0}const tu=new Pa,aa=new I,no=new I;class Wr{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):tu.setFromPoints(t).getCenter(i);let s=0;for(let a=0,o=t.length;a<o;a++)s=Math.max(s,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;aa.subVectors(t,this.center);const e=aa.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(aa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(no.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(aa.copy(t.center).add(no)),this.expandByPoint(aa.copy(t.center).sub(no))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const dn=new I,so=new I,Ga=new I,Ln=new I,ao=new I,Ha=new I,ro=new I;class Gl{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=dn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(dn.copy(this.origin).addScaledVector(this.direction,e),dn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){so.copy(t).add(e).multiplyScalar(.5),Ga.copy(e).sub(t).normalize(),Ln.copy(this.origin).sub(so);const a=t.distanceTo(e)*.5,o=-this.direction.dot(Ga),r=Ln.dot(this.direction),l=-Ln.dot(Ga),c=Ln.lengthSq(),h=Math.abs(1-o*o);let d,u,f,v;if(h>0)if(d=o*l-r,u=o*r-l,v=a*h,d>=0)if(u>=-v)if(u<=v){const m=1/h;d*=m,u*=m,f=d*(d+o*u+2*r)+u*(o*d+u+2*l)+c}else u=a,d=Math.max(0,-(o*u+r)),f=-d*d+u*(u+2*l)+c;else u=-a,d=Math.max(0,-(o*u+r)),f=-d*d+u*(u+2*l)+c;else u<=-v?(d=Math.max(0,-(-o*a+r)),u=d>0?-a:Math.min(Math.max(-a,-l),a),f=-d*d+u*(u+2*l)+c):u<=v?(d=0,u=Math.min(Math.max(-a,-l),a),f=u*(u+2*l)+c):(d=Math.max(0,-(o*a+r)),u=d>0?a:Math.min(Math.max(-a,-l),a),f=-d*d+u*(u+2*l)+c);else u=o>0?-a:a,d=Math.max(0,-(o*u+r)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(so).addScaledVector(Ga,u),f}intersectSphere(t,e){dn.subVectors(t.center,this.origin);const i=dn.dot(this.direction),s=dn.dot(dn)-i*i,a=t.radius*t.radius;if(s>a)return null;const o=Math.sqrt(a-s),r=i-o,l=i+o;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,a,o,r,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(a=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(a=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||a>s||((a>i||isNaN(i))&&(i=a),(o<s||isNaN(s))&&(s=o),d>=0?(r=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(r=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||r>s)||((r>i||i!==i)&&(i=r),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,dn)!==null}intersectTriangle(t,e,i,s,a){ao.subVectors(e,t),Ha.subVectors(i,t),ro.crossVectors(ao,Ha);let o=this.direction.dot(ro),r;if(o>0){if(s)return null;r=1}else if(o<0)r=-1,o=-o;else return null;Ln.subVectors(this.origin,t);const l=r*this.direction.dot(Ha.crossVectors(Ln,Ha));if(l<0)return null;const c=r*this.direction.dot(ao.cross(Ln));if(c<0||l+c>o)return null;const h=-r*Ln.dot(ro);return h<0?null:this.at(h/o,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ee{constructor(t,e,i,s,a,o,r,l,c,h,d,u,f,v,m,g){Ee.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,a,o,r,l,c,h,d,u,f,v,m,g)}set(t,e,i,s,a,o,r,l,c,h,d,u,f,v,m,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=a,p[5]=o,p[9]=r,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=v,p[11]=m,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ee().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/xs.setFromMatrixColumn(t,0).length(),a=1/xs.setFromMatrixColumn(t,1).length(),o=1/xs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*a,e[5]=i[5]*a,e[6]=i[6]*a,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,a=t.z,o=Math.cos(i),r=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){const u=o*h,f=o*d,v=r*h,m=r*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+v*c,e[5]=u-m*c,e[9]=-r*l,e[2]=m-u*c,e[6]=v+f*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,v=c*h,m=c*d;e[0]=u+m*r,e[4]=v*r-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-r,e[2]=f*r-v,e[6]=m+u*r,e[10]=o*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,v=c*h,m=c*d;e[0]=u-m*r,e[4]=-o*d,e[8]=v+f*r,e[1]=f+v*r,e[5]=o*h,e[9]=m-u*r,e[2]=-o*c,e[6]=r,e[10]=o*l}else if(t.order==="ZYX"){const u=o*h,f=o*d,v=r*h,m=r*d;e[0]=l*h,e[4]=v*c-f,e[8]=u*c+m,e[1]=l*d,e[5]=m*c+u,e[9]=f*c-v,e[2]=-c,e[6]=r*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,f=o*c,v=r*l,m=r*c;e[0]=l*h,e[4]=m-u*d,e[8]=v*d+f,e[1]=d,e[5]=o*h,e[9]=-r*h,e[2]=-c*h,e[6]=f*d+v,e[10]=u-m*d}else if(t.order==="XZY"){const u=o*l,f=o*c,v=r*l,m=r*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+m,e[5]=o*h,e[9]=f*d-v,e[2]=v*d-f,e[6]=r*h,e[10]=m*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(eu,t,iu)}lookAt(t,e,i){const s=this.elements;return mi.subVectors(t,e),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),Dn.crossVectors(i,mi),Dn.lengthSq()===0&&(Math.abs(i.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),Dn.crossVectors(i,mi)),Dn.normalize(),Wa.crossVectors(mi,Dn),s[0]=Dn.x,s[4]=Wa.x,s[8]=mi.x,s[1]=Dn.y,s[5]=Wa.y,s[9]=mi.y,s[2]=Dn.z,s[6]=Wa.z,s[10]=mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,a=this.elements,o=i[0],r=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],v=i[2],m=i[6],g=i[10],p=i[14],y=i[3],w=i[7],x=i[11],C=i[15],A=s[0],M=s[4],E=s[8],S=s[12],b=s[1],R=s[5],U=s[9],D=s[13],N=s[2],H=s[6],Y=s[10],J=s[14],X=s[3],st=s[7],dt=s[11],Lt=s[15];return a[0]=o*A+r*b+l*N+c*X,a[4]=o*M+r*R+l*H+c*st,a[8]=o*E+r*U+l*Y+c*dt,a[12]=o*S+r*D+l*J+c*Lt,a[1]=h*A+d*b+u*N+f*X,a[5]=h*M+d*R+u*H+f*st,a[9]=h*E+d*U+u*Y+f*dt,a[13]=h*S+d*D+u*J+f*Lt,a[2]=v*A+m*b+g*N+p*X,a[6]=v*M+m*R+g*H+p*st,a[10]=v*E+m*U+g*Y+p*dt,a[14]=v*S+m*D+g*J+p*Lt,a[3]=y*A+w*b+x*N+C*X,a[7]=y*M+w*R+x*H+C*st,a[11]=y*E+w*U+x*Y+C*dt,a[15]=y*S+w*D+x*J+C*Lt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],a=t[12],o=t[1],r=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],v=t[3],m=t[7],g=t[11],p=t[15];return v*(+a*l*d-s*c*d-a*r*u+i*c*u+s*r*f-i*l*f)+m*(+e*l*f-e*c*u+a*o*u-s*o*f+s*c*h-a*l*h)+g*(+e*c*d-e*r*f-a*o*d+i*o*f+a*r*h-i*c*h)+p*(-s*r*h-e*l*d+e*r*u+s*o*d-i*o*u+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],v=t[12],m=t[13],g=t[14],p=t[15],y=d*g*c-m*u*c+m*l*f-r*g*f-d*l*p+r*u*p,w=v*u*c-h*g*c-v*l*f+o*g*f+h*l*p-o*u*p,x=h*m*c-v*d*c+v*r*f-o*m*f-h*r*p+o*d*p,C=v*d*l-h*m*l-v*r*u+o*m*u+h*r*g-o*d*g,A=e*y+i*w+s*x+a*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const M=1/A;return t[0]=y*M,t[1]=(m*u*a-d*g*a-m*s*f+i*g*f+d*s*p-i*u*p)*M,t[2]=(r*g*a-m*l*a+m*s*c-i*g*c-r*s*p+i*l*p)*M,t[3]=(d*l*a-r*u*a-d*s*c+i*u*c+r*s*f-i*l*f)*M,t[4]=w*M,t[5]=(h*g*a-v*u*a+v*s*f-e*g*f-h*s*p+e*u*p)*M,t[6]=(v*l*a-o*g*a-v*s*c+e*g*c+o*s*p-e*l*p)*M,t[7]=(o*u*a-h*l*a+h*s*c-e*u*c-o*s*f+e*l*f)*M,t[8]=x*M,t[9]=(v*d*a-h*m*a-v*i*f+e*m*f+h*i*p-e*d*p)*M,t[10]=(o*m*a-v*r*a+v*i*c-e*m*c-o*i*p+e*r*p)*M,t[11]=(h*r*a-o*d*a-h*i*c+e*d*c+o*i*f-e*r*f)*M,t[12]=C*M,t[13]=(h*m*s-v*d*s+v*i*u-e*m*u-h*i*g+e*d*g)*M,t[14]=(v*r*s-o*m*s-v*i*l+e*m*l+o*i*g-e*r*g)*M,t[15]=(o*d*s-h*r*s+h*i*l-e*d*l-o*i*u+e*r*u)*M,this}scale(t){const e=this.elements,i=t.x,s=t.y,a=t.z;return e[0]*=i,e[4]*=s,e[8]*=a,e[1]*=i,e[5]*=s,e[9]*=a,e[2]*=i,e[6]*=s,e[10]*=a,e[3]*=i,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),a=1-i,o=t.x,r=t.y,l=t.z,c=a*o,h=a*r;return this.set(c*o+i,c*r-s*l,c*l+s*r,0,c*r+s*l,h*r+i,h*l-s*o,0,c*l-s*r,h*l+s*o,a*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,a,o){return this.set(1,i,a,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,a=e._x,o=e._y,r=e._z,l=e._w,c=a+a,h=o+o,d=r+r,u=a*c,f=a*h,v=a*d,m=o*h,g=o*d,p=r*d,y=l*c,w=l*h,x=l*d,C=i.x,A=i.y,M=i.z;return s[0]=(1-(m+p))*C,s[1]=(f+x)*C,s[2]=(v-w)*C,s[3]=0,s[4]=(f-x)*A,s[5]=(1-(u+p))*A,s[6]=(g+y)*A,s[7]=0,s[8]=(v+w)*M,s[9]=(g-y)*M,s[10]=(1-(u+m))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let a=xs.set(s[0],s[1],s[2]).length();const o=xs.set(s[4],s[5],s[6]).length(),r=xs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),t.x=s[12],t.y=s[13],t.z=s[14],Bi.copy(this);const c=1/a,h=1/o,d=1/r;return Bi.elements[0]*=c,Bi.elements[1]*=c,Bi.elements[2]*=c,Bi.elements[4]*=h,Bi.elements[5]*=h,Bi.elements[6]*=h,Bi.elements[8]*=d,Bi.elements[9]*=d,Bi.elements[10]*=d,e.setFromRotationMatrix(Bi),i.x=a,i.y=o,i.z=r,this}makePerspective(t,e,i,s,a,o,r=Mn){const l=this.elements,c=2*a/(e-t),h=2*a/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s);let f,v;if(r===Mn)f=-(o+a)/(o-a),v=-2*o*a/(o-a);else if(r===Dr)f=-o/(o-a),v=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,a,o,r=Mn){const l=this.elements,c=1/(e-t),h=1/(i-s),d=1/(o-a),u=(e+t)*c,f=(i+s)*h;let v,m;if(r===Mn)v=(o+a)*d,m=-2*d;else if(r===Dr)v=a*d,m=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=m,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const xs=new I,Bi=new Ee,eu=new I(0,0,0),iu=new I(1,1,1),Dn=new I,Wa=new I,mi=new I,wc=new Ee,Ec=new hs;class ci{constructor(t=0,e=0,i=0,s=ci.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,a=s[0],o=s[4],r=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Xe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(r,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Xe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(r,f));break;case"XZY":this._z=Math.asin(-Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(r,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return wc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ec.setFromEuler(this),this.setFromQuaternion(Ec,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ci.DEFAULT_ORDER="XYZ";class r0{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let nu=0;const Ac=new I,ys=new hs,un=new Ee,Ya=new I,ra=new I,su=new I,au=new hs,Tc=new I(1,0,0),Cc=new I(0,1,0),Pc=new I(0,0,1),Rc={type:"added"},ru={type:"removed"},Ms={type:"childadded",child:null},oo={type:"childremoved",child:null};class Ve extends us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nu++}),this.uuid=Vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ve.DEFAULT_UP.clone();const t=new I,e=new ci,i=new hs,s=new I(1,1,1);function a(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(a),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new Zt}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=Ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new r0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.multiply(ys),this}rotateOnWorldAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.premultiply(ys),this}rotateX(t){return this.rotateOnAxis(Tc,t)}rotateY(t){return this.rotateOnAxis(Cc,t)}rotateZ(t){return this.rotateOnAxis(Pc,t)}translateOnAxis(t,e){return Ac.copy(t).applyQuaternion(this.quaternion),this.position.add(Ac.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tc,t)}translateY(t){return this.translateOnAxis(Cc,t)}translateZ(t){return this.translateOnAxis(Pc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(un.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ya.copy(t):Ya.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?un.lookAt(ra,Ya,this.up):un.lookAt(Ya,ra,this.up),this.quaternion.setFromRotationMatrix(un),s&&(un.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(un),this.quaternion.premultiply(ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rc),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ru),oo.child=t,this.dispatchEvent(oo),oo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),un.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),un.multiply(t.parent.matrixWorld)),t.applyMatrix4(un),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rc),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,t,su),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,au,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];a(t.shapes,d)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(a(t.materials,this.material[l]));s.material=r}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];s.animations.push(a(t.animations,l))}}if(e){const r=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),v=o(t.nodes);r.length>0&&(i.geometries=r),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),v.length>0&&(i.nodes=v)}return i.object=s,i;function o(r){const l=[];for(const c in r){const h=r[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Ve.DEFAULT_UP=new I(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Vi=new I,fn=new I,lo=new I,pn=new I,bs=new I,Ss=new I,Lc=new I,co=new I,ho=new I,uo=new I,fo=new Yt,po=new Yt,mo=new Yt;class Li{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Vi.subVectors(t,e),s.cross(Vi);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,i,s,a){Vi.subVectors(s,e),fn.subVectors(i,e),lo.subVectors(t,e);const o=Vi.dot(Vi),r=Vi.dot(fn),l=Vi.dot(lo),c=fn.dot(fn),h=fn.dot(lo),d=o*c-r*r;if(d===0)return a.set(0,0,0),null;const u=1/d,f=(c*l-r*h)*u,v=(o*h-r*l)*u;return a.set(1-f-v,v,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,pn)===null?!1:pn.x>=0&&pn.y>=0&&pn.x+pn.y<=1}static getInterpolation(t,e,i,s,a,o,r,l){return this.getBarycoord(t,e,i,s,pn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,pn.x),l.addScaledVector(o,pn.y),l.addScaledVector(r,pn.z),l)}static getInterpolatedAttribute(t,e,i,s,a,o){return fo.setScalar(0),po.setScalar(0),mo.setScalar(0),fo.fromBufferAttribute(t,e),po.fromBufferAttribute(t,i),mo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(fo,a.x),o.addScaledVector(po,a.y),o.addScaledVector(mo,a.z),o}static isFrontFacing(t,e,i,s){return Vi.subVectors(i,e),fn.subVectors(t,e),Vi.cross(fn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vi.subVectors(this.c,this.b),fn.subVectors(this.a,this.b),Vi.cross(fn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Li.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Li.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,a){return Li.getInterpolation(t,this.a,this.b,this.c,e,i,s,a)}containsPoint(t){return Li.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Li.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,a=this.c;let o,r;bs.subVectors(s,i),Ss.subVectors(a,i),co.subVectors(t,i);const l=bs.dot(co),c=Ss.dot(co);if(l<=0&&c<=0)return e.copy(i);ho.subVectors(t,s);const h=bs.dot(ho),d=Ss.dot(ho);if(h>=0&&d<=h)return e.copy(s);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(bs,o);uo.subVectors(t,a);const f=bs.dot(uo),v=Ss.dot(uo);if(v>=0&&f<=v)return e.copy(a);const m=f*c-l*v;if(m<=0&&c>=0&&v<=0)return r=c/(c-v),e.copy(i).addScaledVector(Ss,r);const g=h*v-f*d;if(g<=0&&d-h>=0&&f-v>=0)return Lc.subVectors(a,s),r=(d-h)/(d-h+(f-v)),e.copy(s).addScaledVector(Lc,r);const p=1/(g+m+u);return o=m*p,r=u*p,e.copy(i).addScaledVector(bs,o).addScaledVector(Ss,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const o0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},Xa={h:0,s:0,l:0};function go(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class ht{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=li){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,fe.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=fe.workingColorSpace){if(t=Hd(t,1),e=Xe(e,0,1),i=Xe(i,0,1),e===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+e):i+e-i*e,o=2*i-a;this.r=go(o,a,t+1/3),this.g=go(o,a,t),this.b=go(o,a,t-1/3)}return fe.toWorkingColorSpace(this,s),this}setStyle(t,e=li){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const o=s[1],r=s[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=li){const i=o0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wn(t.r),this.g=wn(t.g),this.b=wn(t.b),this}copyLinearToSRGB(t){return this.r=Bs(t.r),this.g=Bs(t.g),this.b=Bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=li){return fe.fromWorkingColorSpace(ei.copy(this),t),Math.round(Xe(ei.r*255,0,255))*65536+Math.round(Xe(ei.g*255,0,255))*256+Math.round(Xe(ei.b*255,0,255))}getHexString(t=li){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.fromWorkingColorSpace(ei.copy(this),e);const i=ei.r,s=ei.g,a=ei.b,o=Math.max(i,s,a),r=Math.min(i,s,a);let l,c;const h=(r+o)/2;if(r===o)l=0,c=0;else{const d=o-r;switch(c=h<=.5?d/(o+r):d/(2-o-r),o){case i:l=(s-a)/d+(s<a?6:0);break;case s:l=(a-i)/d+2;break;case a:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.fromWorkingColorSpace(ei.copy(this),e),t.r=ei.r,t.g=ei.g,t.b=ei.b,t}getStyle(t=li){fe.fromWorkingColorSpace(ei.copy(this),t);const e=ei.r,i=ei.g,s=ei.b;return t!==li?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Fn),this.setHSL(Fn.h+t,Fn.s+e,Fn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Fn),t.getHSL(Xa);const i=Kr(Fn.h,Xa.h,e),s=Kr(Fn.s,Xa.s,e),a=Kr(Fn.l,Xa.l,e);return this.setHSL(i,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*s,this.g=a[1]*e+a[4]*i+a[7]*s,this.b=a[2]*e+a[5]*i+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ei=new ht;ht.NAMES=o0;let ou=0;class Hn extends us{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=Vn(),this.name="",this.blending=si,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xo,this.blendDst=Lr,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ps,this.stencilZFail=ps,this.stencilZPass=ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==si&&(i.blending=this.blending),this.side!==Gn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Xo&&(i.blendSrc=this.blendSrc),this.blendDst!==Lr&&(i.blendDst=this.blendDst),this.blendEquation!==ns&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==qs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ps&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ps&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ps&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){const o=[];for(const r in a){const l=a[r];delete l.metadata,o.push(l)}return o}if(e){const a=s(t.textures),o=s(t.images);a.length>0&&(i.textures=a),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class en extends Hn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=Hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ue=new I,qa=new et;class je{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Pl,this.updateRanges=[],this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)qa.fromBufferAttribute(this,e),qa.applyMatrix3(t),this.setXY(e,qa.x,qa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Qi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Me(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Qi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Qi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Qi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Qi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,a){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array),a=Me(a,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Pl&&(t.usage=this.usage),t}}class l0 extends je{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class c0 extends je{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Xt extends je{constructor(t,e,i){super(new Float32Array(t),e,i)}}let lu=0;const Pi=new Ee,vo=new Ve,ws=new I,gi=new Pa,oa=new Pa,We=new I;class we extends us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=Vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(n0(t)?c0:l0)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new Zt().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pi.makeRotationFromQuaternion(t),this.applyMatrix4(Pi),this}rotateX(t){return Pi.makeRotationX(t),this.applyMatrix4(Pi),this}rotateY(t){return Pi.makeRotationY(t),this.applyMatrix4(Pi),this}rotateZ(t){return Pi.makeRotationZ(t),this.applyMatrix4(Pi),this}translate(t,e,i){return Pi.makeTranslation(t,e,i),this.applyMatrix4(Pi),this}scale(t,e,i){return Pi.makeScale(t,e,i),this.applyMatrix4(Pi),this}lookAt(t){return vo.lookAt(t),vo.updateMatrix(),this.applyMatrix4(vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,a=t.length;s<a;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(i,3))}else{for(let i=0,s=e.count;i<s;i++){const a=t[i];e.setXYZ(i,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pa);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const a=e[i];gi.setFromBufferAttribute(a),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,gi.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const i=this.boundingSphere.center;if(gi.setFromBufferAttribute(t),e)for(let a=0,o=e.length;a<o;a++){const r=e[a];oa.setFromBufferAttribute(r),this.morphTargetsRelative?(We.addVectors(gi.min,oa.min),gi.expandByPoint(We),We.addVectors(gi.max,oa.max),gi.expandByPoint(We)):(gi.expandByPoint(oa.min),gi.expandByPoint(oa.max))}gi.getCenter(i);let s=0;for(let a=0,o=t.count;a<o;a++)We.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared(We));if(e)for(let a=0,o=e.length;a<o;a++){const r=e[a],l=this.morphTargetsRelative;for(let c=0,h=r.count;c<h;c++)We.fromBufferAttribute(r,c),l&&(ws.fromBufferAttribute(t,c),We.add(ws)),s=Math.max(s,i.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new je(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),r=[],l=[];for(let E=0;E<i.count;E++)r[E]=new I,l[E]=new I;const c=new I,h=new I,d=new I,u=new et,f=new et,v=new et,m=new I,g=new I;function p(E,S,b){c.fromBufferAttribute(i,E),h.fromBufferAttribute(i,S),d.fromBufferAttribute(i,b),u.fromBufferAttribute(a,E),f.fromBufferAttribute(a,S),v.fromBufferAttribute(a,b),h.sub(c),d.sub(c),f.sub(u),v.sub(u);const R=1/(f.x*v.y-v.x*f.y);isFinite(R)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(d,-f.y).multiplyScalar(R),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-v.x).multiplyScalar(R),r[E].add(m),r[S].add(m),r[b].add(m),l[E].add(g),l[S].add(g),l[b].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let E=0,S=y.length;E<S;++E){const b=y[E],R=b.start,U=b.count;for(let D=R,N=R+U;D<N;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const w=new I,x=new I,C=new I,A=new I;function M(E){C.fromBufferAttribute(s,E),A.copy(C);const S=r[E];w.copy(S),w.sub(C.multiplyScalar(C.dot(S))).normalize(),x.crossVectors(A,S);const R=x.dot(l[E])<0?-1:1;o.setXYZW(E,w.x,w.y,w.z,R)}for(let E=0,S=y.length;E<S;++E){const b=y[E],R=b.start,U=b.count;for(let D=R,N=R+U;D<N;D+=3)M(t.getX(D+0)),M(t.getX(D+1)),M(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new je(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const s=new I,a=new I,o=new I,r=new I,l=new I,c=new I,h=new I,d=new I;if(t)for(let u=0,f=t.count;u<f;u+=3){const v=t.getX(u+0),m=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),o.fromBufferAttribute(e,g),h.subVectors(o,a),d.subVectors(s,a),h.cross(d),r.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),c.fromBufferAttribute(i,g),r.add(h),l.add(h),c.add(h),i.setXYZ(v,r.x,r.y,r.z),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),a.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,a),d.subVectors(s,a),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(r,l){const c=r.array,h=r.itemSize,d=r.normalized,u=new c.constructor(l.length*h);let f=0,v=0;for(let m=0,g=l.length;m<g;m++){r.isInterleavedBufferAttribute?f=l[m]*r.data.stride+r.offset:f=l[m]*h;for(let p=0;p<h;p++)u[v++]=c[f++]}return new je(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new we,i=this.index.array,s=this.attributes;for(const r in s){const l=s[r],c=t(l,i);e.setAttribute(r,c)}const a=this.morphAttributes;for(const r in a){const l=[],c=a[r];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let r=0,l=o.length;r<l;r++){const c=o[r];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const a=t.morphAttributes;for(const c in a){const h=[],d=a[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Dc=new Ee,Zn=new Gl,$a=new Wr,Fc=new I,ja=new I,Za=new I,Ja=new I,_o=new I,Ka=new I,Ic=new I,Qa=new I;class Q extends Ve{constructor(t=new we,e=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const r=this.morphTargetInfluences;if(a&&r){Ka.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=r[l],d=a[l];h!==0&&(_o.fromBufferAttribute(d,t),o?Ka.addScaledVector(_o,h):Ka.addScaledVector(_o.sub(e),h))}e.add(Ka)}return e}raycast(t,e){const i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$a.copy(i.boundingSphere),$a.applyMatrix4(a),Zn.copy(t.ray).recast(t.near),!($a.containsPoint(Zn.origin)===!1&&(Zn.intersectSphere($a,Fc)===null||Zn.origin.distanceToSquared(Fc)>(t.far-t.near)**2))&&(Dc.copy(a).invert(),Zn.copy(t.ray).applyMatrix4(Dc),!(i.boundingBox!==null&&Zn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Zn)))}_computeIntersections(t,e,i){let s;const a=this.geometry,o=this.material,r=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,u=a.groups,f=a.drawRange;if(r!==null)if(Array.isArray(o))for(let v=0,m=u.length;v<m;v++){const g=u[v],p=o[g.materialIndex],y=Math.max(g.start,f.start),w=Math.min(r.count,Math.min(g.start+g.count,f.start+f.count));for(let x=y,C=w;x<C;x+=3){const A=r.getX(x),M=r.getX(x+1),E=r.getX(x+2);s=tr(this,p,t,i,c,h,d,A,M,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const v=Math.max(0,f.start),m=Math.min(r.count,f.start+f.count);for(let g=v,p=m;g<p;g+=3){const y=r.getX(g),w=r.getX(g+1),x=r.getX(g+2);s=tr(this,o,t,i,c,h,d,y,w,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,m=u.length;v<m;v++){const g=u[v],p=o[g.materialIndex],y=Math.max(g.start,f.start),w=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let x=y,C=w;x<C;x+=3){const A=x,M=x+1,E=x+2;s=tr(this,p,t,i,c,h,d,A,M,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const v=Math.max(0,f.start),m=Math.min(l.count,f.start+f.count);for(let g=v,p=m;g<p;g+=3){const y=g,w=g+1,x=g+2;s=tr(this,o,t,i,c,h,d,y,w,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function cu(n,t,e,i,s,a,o,r){let l;if(t.side===hi?l=i.intersectTriangle(o,a,s,!0,r):l=i.intersectTriangle(s,a,o,t.side===Gn,r),l===null)return null;Qa.copy(r),Qa.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Qa);return c<e.near||c>e.far?null:{distance:c,point:Qa.clone(),object:n}}function tr(n,t,e,i,s,a,o,r,l,c){n.getVertexPosition(r,ja),n.getVertexPosition(l,Za),n.getVertexPosition(c,Ja);const h=cu(n,t,e,i,ja,Za,Ja,Ic);if(h){const d=new I;Li.getBarycoord(Ic,ja,Za,Ja,d),s&&(h.uv=Li.getInterpolatedAttribute(s,r,l,c,d,new et)),a&&(h.uv1=Li.getInterpolatedAttribute(a,r,l,c,d,new et)),o&&(h.normal=Li.getInterpolatedAttribute(o,r,l,c,d,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:r,b:l,c,normal:new I,materialIndex:0};Li.getNormal(ja,Za,Ja,u.normal),h.face=u,h.barycoord=d}return h}class Wn extends we{constructor(t=1,e=1,i=1,s=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:a,depthSegments:o};const r=this;s=Math.floor(s),a=Math.floor(a),o=Math.floor(o);const l=[],c=[],h=[],d=[];let u=0,f=0;v("z","y","x",-1,-1,i,e,t,o,a,0),v("z","y","x",1,-1,i,e,-t,o,a,1),v("x","z","y",1,1,t,i,e,s,o,2),v("x","z","y",1,-1,t,i,-e,s,o,3),v("x","y","z",1,-1,t,e,i,s,a,4),v("x","y","z",-1,-1,t,e,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(d,2));function v(m,g,p,y,w,x,C,A,M,E,S){const b=x/M,R=C/E,U=x/2,D=C/2,N=A/2,H=M+1,Y=E+1;let J=0,X=0;const st=new I;for(let dt=0;dt<Y;dt++){const Lt=dt*R-D;for(let qt=0;qt<H;qt++){const oe=qt*b-U;st[m]=oe*y,st[g]=Lt*w,st[p]=N,c.push(st.x,st.y,st.z),st[m]=0,st[g]=0,st[p]=A>0?1:-1,h.push(st.x,st.y,st.z),d.push(qt/M),d.push(1-dt/E),J+=1}}for(let dt=0;dt<E;dt++)for(let Lt=0;Lt<M;Lt++){const qt=u+Lt+H*dt,oe=u+Lt+H*(dt+1),K=u+(Lt+1)+H*(dt+1),rt=u+(Lt+1)+H*dt;l.push(qt,oe,rt),l.push(oe,K,rt),X+=6}r.addGroup(f,X,S),f+=X,u+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ks(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function ri(n){const t={};for(let e=0;e<n.length;e++){const i=Ks(n[e]);for(const s in i)t[s]=i[s]}return t}function hu(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function h0(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}const Fr={clone:Ks,merge:ri};var du=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class se extends Hn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=du,this.fragmentShader=uu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ks(t.uniforms),this.uniformsGroups=hu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class d0 extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=Mn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const In=new I,kc=new et,Uc=new et;class xi extends d0{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Rl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Er*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rl*2*Math.atan(Math.tan(Er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){In.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(In.x,In.y).multiplyScalar(-t/In.z),In.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(In.x,In.y).multiplyScalar(-t/In.z)}getViewSize(t,e){return this.getViewBounds(t,kc,Uc),e.subVectors(Uc,kc)}setViewOffset(t,e,i,s,a,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Er*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,a=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;a+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const r=this.filmOffset;r!==0&&(a+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Es=-90,As=1;class fu extends Ve{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new xi(Es,As,t,e);s.layers=this.layers,this.add(s);const a=new xi(Es,As,t,e);a.layers=this.layers,this.add(a);const o=new xi(Es,As,t,e);o.layers=this.layers,this.add(o);const r=new xi(Es,As,t,e);r.layers=this.layers,this.add(r);const l=new xi(Es,As,t,e);l.layers=this.layers,this.add(l);const c=new xi(Es,As,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,a,o,r,l]=e;for(const c of e)this.remove(c);if(t===Mn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Dr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,o,r,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const m=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,a),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,r),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=m,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class u0 extends Ke{constructor(t,e,i,s,a,o,r,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:$s,super(t,e,i,s,a,o,r,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class pu extends qi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new u0(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Fi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wn(5,5,5),a=new se({name:"CubemapFromEquirect",uniforms:Ks(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hi,blending:bn});a.uniforms.tEquirect.value=e;const o=new Q(s,a),r=e.minFilter;return e.minFilter===xn&&(e.minFilter=Fi),new fu(1,10,this).update(t,o),e.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){const a=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(a)}}const xo=new I,mu=new I,gu=new Zt;class Un{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=xo.subVectors(i,e).cross(mu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(xo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||gu.getNormalMatrix(t),s=this.coplanarPoint(xo).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Jn=new Wr,er=new I;class Hl{constructor(t=new Un,e=new Un,i=new Un,s=new Un,a=new Un,o=new Un){this.planes=[t,e,i,s,a,o]}set(t,e,i,s,a,o){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(i),r[3].copy(s),r[4].copy(a),r[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Mn){const i=this.planes,s=t.elements,a=s[0],o=s[1],r=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],v=s[9],m=s[10],g=s[11],p=s[12],y=s[13],w=s[14],x=s[15];if(i[0].setComponents(l-a,u-c,g-f,x-p).normalize(),i[1].setComponents(l+a,u+c,g+f,x+p).normalize(),i[2].setComponents(l+o,u+h,g+v,x+y).normalize(),i[3].setComponents(l-o,u-h,g-v,x-y).normalize(),i[4].setComponents(l-r,u-d,g-m,x-w).normalize(),e===Mn)i[5].setComponents(l+r,u+d,g+m,x+w).normalize();else if(e===Dr)i[5].setComponents(r,d,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Jn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Jn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Jn)}intersectsSprite(t){return Jn.center.set(0,0,0),Jn.radius=.7071067811865476,Jn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Jn)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(er.x=s.normal.x>0?t.max.x:t.min.x,er.y=s.normal.y>0?t.max.y:t.min.y,er.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(er)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function f0(){let n=null,t=!1,e=null,i=null;function s(a,o){e(a,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){n=a}}}function vu(n){const t=new WeakMap;function e(r,l){const c=r.array,h=r.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),r.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:d}}function i(r,l,c){const h=l.array,d=l.updateRanges;if(n.bindBuffer(c,r),d.length===0)n.bufferSubData(c,0,h);else{d.sort((f,v)=>f.start-v.start);let u=0;for(let f=1;f<d.length;f++){const v=d[u],m=d[f];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++u,d[u]=m)}d.length=u+1;for(let f=0,v=d.length;f<v;f++){const m=d[f];n.bufferSubData(c,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function a(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=t.get(r);l&&(n.deleteBuffer(l.buffer),t.delete(r))}function o(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const h=t.get(r);(!h||h.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=t.get(r);if(c===void 0)t.set(r,e(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,r,l),c.version=r.version}}return{get:s,remove:a,update:o}}class zt extends we{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const a=t/2,o=e/2,r=Math.floor(i),l=Math.floor(s),c=r+1,h=l+1,d=t/r,u=e/l,f=[],v=[],m=[],g=[];for(let p=0;p<h;p++){const y=p*u-o;for(let w=0;w<c;w++){const x=w*d-a;v.push(x,-y,0),m.push(0,0,1),g.push(w/r),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<r;y++){const w=y+c*p,x=y+c*(p+1),C=y+1+c*(p+1),A=y+1+c*p;f.push(w,x,A),f.push(x,C,A)}this.setIndex(f),this.setAttribute("position",new Xt(v,3)),this.setAttribute("normal",new Xt(m,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zt(t.width,t.height,t.widthSegments,t.heightSegments)}}var _u=`#ifdef USE_ALPHAHASH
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
#endif`,Iu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ku=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,If=`#ifdef USE_MORPHTARGETS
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
#endif`,kf=`#ifdef USE_MORPHTARGETS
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
}`,Ip=`#define LAMBERT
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
}`,kp=`#define LAMBERT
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
}`,Qt={alphahash_fragment:_u,alphahash_pars_fragment:xu,alphamap_fragment:yu,alphamap_pars_fragment:Mu,alphatest_fragment:bu,alphatest_pars_fragment:Su,aomap_fragment:wu,aomap_pars_fragment:Eu,batching_pars_vertex:Au,batching_vertex:Tu,begin_vertex:Cu,beginnormal_vertex:Pu,bsdfs:Ru,iridescence_fragment:Lu,bumpmap_pars_fragment:Du,clipping_planes_fragment:Fu,clipping_planes_pars_fragment:Iu,clipping_planes_pars_vertex:ku,clipping_planes_vertex:Uu,color_fragment:Nu,color_pars_fragment:Ou,color_pars_vertex:zu,color_vertex:Bu,common:Vu,cube_uv_reflection_fragment:Gu,defaultnormal_vertex:Hu,displacementmap_pars_vertex:Wu,displacementmap_vertex:Yu,emissivemap_fragment:Xu,emissivemap_pars_fragment:qu,colorspace_fragment:$u,colorspace_pars_fragment:ju,envmap_fragment:Zu,envmap_common_pars_fragment:Ju,envmap_pars_fragment:Ku,envmap_pars_vertex:Qu,envmap_physical_pars_fragment:df,envmap_vertex:tf,fog_vertex:ef,fog_pars_vertex:nf,fog_fragment:sf,fog_pars_fragment:af,gradientmap_pars_fragment:rf,lightmap_pars_fragment:of,lights_lambert_fragment:lf,lights_lambert_pars_fragment:cf,lights_pars_begin:hf,lights_toon_fragment:uf,lights_toon_pars_fragment:ff,lights_phong_fragment:pf,lights_phong_pars_fragment:mf,lights_physical_fragment:gf,lights_physical_pars_fragment:vf,lights_fragment_begin:_f,lights_fragment_maps:xf,lights_fragment_end:yf,logdepthbuf_fragment:Mf,logdepthbuf_pars_fragment:bf,logdepthbuf_pars_vertex:Sf,logdepthbuf_vertex:wf,map_fragment:Ef,map_pars_fragment:Af,map_particle_fragment:Tf,map_particle_pars_fragment:Cf,metalnessmap_fragment:Pf,metalnessmap_pars_fragment:Rf,morphinstance_vertex:Lf,morphcolor_vertex:Df,morphnormal_vertex:Ff,morphtarget_pars_vertex:If,morphtarget_vertex:kf,normal_fragment_begin:Uf,normal_fragment_maps:Nf,normal_pars_fragment:Of,normal_pars_vertex:zf,normal_vertex:Bf,normalmap_pars_fragment:Vf,clearcoat_normal_fragment_begin:Gf,clearcoat_normal_fragment_maps:Hf,clearcoat_pars_fragment:Wf,iridescence_pars_fragment:Yf,opaque_fragment:Xf,packing:qf,premultiplied_alpha_fragment:$f,project_vertex:jf,dithering_fragment:Zf,dithering_pars_fragment:Jf,roughnessmap_fragment:Kf,roughnessmap_pars_fragment:Qf,shadowmap_pars_fragment:tp,shadowmap_pars_vertex:ep,shadowmap_vertex:ip,shadowmask_pars_fragment:np,skinbase_vertex:sp,skinning_pars_vertex:ap,skinning_vertex:rp,skinnormal_vertex:op,specularmap_fragment:lp,specularmap_pars_fragment:cp,tonemapping_fragment:hp,tonemapping_pars_fragment:dp,transmission_fragment:up,transmission_pars_fragment:fp,uv_pars_fragment:pp,uv_pars_vertex:mp,uv_vertex:gp,worldpos_vertex:vp,background_vert:_p,background_frag:xp,backgroundCube_vert:yp,backgroundCube_frag:Mp,cube_vert:bp,cube_frag:Sp,depth_vert:wp,depth_frag:Ep,distanceRGBA_vert:Ap,distanceRGBA_frag:Tp,equirect_vert:Cp,equirect_frag:Pp,linedashed_vert:Rp,linedashed_frag:Lp,meshbasic_vert:Dp,meshbasic_frag:Fp,meshlambert_vert:Ip,meshlambert_frag:kp,meshmatcap_vert:Up,meshmatcap_frag:Np,meshnormal_vert:Op,meshnormal_frag:zp,meshphong_vert:Bp,meshphong_frag:Vp,meshphysical_vert:Gp,meshphysical_frag:Hp,meshtoon_vert:Wp,meshtoon_frag:Yp,points_vert:Xp,points_frag:qp,shadow_vert:$p,shadow_frag:jp,sprite_vert:Zp,sprite_frag:Jp},ft={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Ji={basic:{uniforms:ri([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:ri([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new ht(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:ri([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:ri([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:ri([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new ht(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:ri([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:ri([ft.points,ft.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:ri([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:ri([ft.common,ft.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:ri([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:ri([ft.sprite,ft.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:ri([ft.common,ft.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:ri([ft.lights,ft.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Ji.physical={uniforms:ri([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const ir={r:0,b:0,g:0},Kn=new ci,Kp=new Ee;function Qp(n,t,e,i,s,a,o){const r=new ht(0);let l=a===!0?0:1,c,h,d=null,u=0,f=null;function v(y){let w=y.isScene===!0?y.background:null;return w&&w.isTexture&&(w=(y.backgroundBlurriness>0?e:t).get(w)),w}function m(y){let w=!1;const x=v(y);x===null?p(r,l):x&&x.isColor&&(p(x,1),w=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,w){const x=v(w);x&&(x.isCubeTexture||x.mapping===Gr)?(h===void 0&&(h=new Q(new Wn(1,1,1),new se({name:"BackgroundCubeMaterial",uniforms:Ks(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,A,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Kn.copy(w.backgroundRotation),Kn.x*=-1,Kn.y*=-1,Kn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Kn.y*=-1,Kn.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Kp.makeRotationFromEuler(Kn)),h.material.toneMapped=fe.getTransfer(x.colorSpace)!==ye,(d!==x||u!==x.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,d=x,u=x.version,f=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Q(new zt(2,2),new se({name:"BackgroundMaterial",uniforms:Ks(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=fe.getTransfer(x.colorSpace)!==ye,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||u!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=x,u=x.version,f=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,w){y.getRGB(ir,h0(n)),i.buffers.color.setClear(ir.r,ir.g,ir.b,w,o)}return{getClearColor:function(){return r},setClearColor:function(y,w=1){r.set(y),l=w,p(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(r,l)},render:m,addToRenderList:g}}function tm(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let a=s,o=!1;function r(b,R,U,D,N){let H=!1;const Y=d(D,U,R);a!==Y&&(a=Y,c(a.object)),H=f(b,D,U,N),H&&v(b,D,U,N),N!==null&&t.update(N,n.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,x(b,R,U,D),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function d(b,R,U){const D=U.wireframe===!0;let N=i[b.id];N===void 0&&(N={},i[b.id]=N);let H=N[R.id];H===void 0&&(H={},N[R.id]=H);let Y=H[D];return Y===void 0&&(Y=u(l()),H[D]=Y),Y}function u(b){const R=[],U=[],D=[];for(let N=0;N<e;N++)R[N]=0,U[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:U,attributeDivisors:D,object:b,attributes:{},index:null}}function f(b,R,U,D){const N=a.attributes,H=R.attributes;let Y=0;const J=U.getAttributes();for(const X in J)if(J[X].location>=0){const dt=N[X];let Lt=H[X];if(Lt===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(Lt=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(Lt=b.instanceColor)),dt===void 0||dt.attribute!==Lt||Lt&&dt.data!==Lt.data)return!0;Y++}return a.attributesNum!==Y||a.index!==D}function v(b,R,U,D){const N={},H=R.attributes;let Y=0;const J=U.getAttributes();for(const X in J)if(J[X].location>=0){let dt=H[X];dt===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(dt=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(dt=b.instanceColor));const Lt={};Lt.attribute=dt,dt&&dt.data&&(Lt.data=dt.data),N[X]=Lt,Y++}a.attributes=N,a.attributesNum=Y,a.index=D}function m(){const b=a.newAttributes;for(let R=0,U=b.length;R<U;R++)b[R]=0}function g(b){p(b,0)}function p(b,R){const U=a.newAttributes,D=a.enabledAttributes,N=a.attributeDivisors;U[b]=1,D[b]===0&&(n.enableVertexAttribArray(b),D[b]=1),N[b]!==R&&(n.vertexAttribDivisor(b,R),N[b]=R)}function y(){const b=a.newAttributes,R=a.enabledAttributes;for(let U=0,D=R.length;U<D;U++)R[U]!==b[U]&&(n.disableVertexAttribArray(U),R[U]=0)}function w(b,R,U,D,N,H,Y){Y===!0?n.vertexAttribIPointer(b,R,U,N,H):n.vertexAttribPointer(b,R,U,D,N,H)}function x(b,R,U,D){m();const N=D.attributes,H=U.getAttributes(),Y=R.defaultAttributeValues;for(const J in H){const X=H[J];if(X.location>=0){let st=N[J];if(st===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(st=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(st=b.instanceColor)),st!==void 0){const dt=st.normalized,Lt=st.itemSize,qt=t.get(st);if(qt===void 0)continue;const oe=qt.buffer,K=qt.type,rt=qt.bytesPerElement,At=K===n.INT||K===n.UNSIGNED_INT||st.gpuType===kl;if(st.isInterleavedBufferAttribute){const ct=st.data,St=ct.stride,Dt=st.offset;if(ct.isInstancedInterleavedBuffer){for(let kt=0;kt<X.locationSize;kt++)p(X.location+kt,ct.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let kt=0;kt<X.locationSize;kt++)g(X.location+kt);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let kt=0;kt<X.locationSize;kt++)w(X.location+kt,Lt/X.locationSize,K,dt,St*rt,(Dt+Lt/X.locationSize*kt)*rt,At)}else{if(st.isInstancedBufferAttribute){for(let ct=0;ct<X.locationSize;ct++)p(X.location+ct,st.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let ct=0;ct<X.locationSize;ct++)g(X.location+ct);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let ct=0;ct<X.locationSize;ct++)w(X.location+ct,Lt/X.locationSize,K,dt,Lt*rt,Lt/X.locationSize*ct*rt,At)}}else if(Y!==void 0){const dt=Y[J];if(dt!==void 0)switch(dt.length){case 2:n.vertexAttrib2fv(X.location,dt);break;case 3:n.vertexAttrib3fv(X.location,dt);break;case 4:n.vertexAttrib4fv(X.location,dt);break;default:n.vertexAttrib1fv(X.location,dt)}}}}y()}function C(){E();for(const b in i){const R=i[b];for(const U in R){const D=R[U];for(const N in D)h(D[N].object),delete D[N];delete R[U]}delete i[b]}}function A(b){if(i[b.id]===void 0)return;const R=i[b.id];for(const U in R){const D=R[U];for(const N in D)h(D[N].object),delete D[N];delete R[U]}delete i[b.id]}function M(b){for(const R in i){const U=i[R];if(U[b.id]===void 0)continue;const D=U[b.id];for(const N in D)h(D[N].object),delete D[N];delete U[b.id]}}function E(){S(),o=!0,a!==s&&(a=s,c(a.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:E,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:M,initAttributes:m,enableAttribute:g,disableUnusedAttributes:y}}function em(n,t,e){let i;function s(c){i=c}function a(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,d){d!==0&&(n.drawArraysInstanced(i,c,h,d),e.update(h,i,d))}function r(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let f=0;for(let v=0;v<d;v++)f+=h[v];e.update(f,i,1)}function l(c,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let v=0;v<c.length;v++)o(c[v],h[v],u[v]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,d);let v=0;for(let m=0;m<d;m++)v+=h[m]*u[m];e.update(v,i,1)}}this.setMode=s,this.render=a,this.renderInstances=o,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function im(n,t,e,i){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const M=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(M){return!(M!==yi&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(M){const E=M===Sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==En&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==yn&&!E)}function l(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=v>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:v,maxTextureSize:m,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:x,vertexTextures:C,maxSamples:A}}function nm(n){const t=this;let e=null,i=0,s=!1,a=!1;const o=new Un,r=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const v=d.clippingPlanes,m=d.clipIntersection,g=d.clipShadows,p=n.get(d);if(!s||v===null||v.length===0||a&&!g)a?h(null):c();else{const y=a?0:i,w=y*4;let x=p.clippingState||null;l.value=x,x=h(v,u,w,f);for(let C=0;C!==w;++C)x[C]=e[C];p.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,v){const m=d!==null?d.length:0;let g=null;if(m!==0){if(g=l.value,v!==!0||g===null){const p=f+m*4,y=u.matrixWorldInverse;r.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let w=0,x=f;w!==m;++w,x+=4)o.copy(d[w]).applyMatrix4(y,r),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,g}}function sm(n){let t=new WeakMap;function e(o,r){return r===tl?o.mapping=$s:r===el&&(o.mapping=js),o}function i(o){if(o&&o.isTexture){const r=o.mapping;if(r===tl||r===el)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new pu(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const r=o.target;r.removeEventListener("dispose",s);const l=t.get(r);l!==void 0&&(t.delete(r),l.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}class Wl extends d0{constructor(t=-1,e=1,i=1,s=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=i-t,o=i+t,r=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,o=a+c*this.view.width,r-=h*this.view.offsetY,l=r-h*this.view.height}this.projectionMatrix.makeOrthographic(a,o,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ns=4,Nc=[.125,.215,.35,.446,.526,.582],ss=20,yo=new Wl,Oc=new ht;let Mo=null,bo=0,So=0,wo=!1;const es=(1+Math.sqrt(5))/2,Ts=1/es,zc=[new I(-es,Ts,0),new I(es,Ts,0),new I(-Ts,0,es),new I(Ts,0,es),new I(0,es,-Ts),new I(0,es,Ts),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class Bc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Mo=this._renderer.getRenderTarget(),bo=this._renderer.getActiveCubeFace(),So=this._renderer.getActiveMipmapLevel(),wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,i,s,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Mo,bo,So),this._renderer.xr.enabled=wo,t.scissorTest=!1,nr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===$s||t.mapping===js?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Mo=this._renderer.getRenderTarget(),bo=this._renderer.getActiveCubeFace(),So=this._renderer.getActiveMipmapLevel(),wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Fi,minFilter:Fi,generateMipmaps:!1,type:Sn,format:yi,colorSpace:ta,depthBuffer:!1},s=Vc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vc(t,e,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=am(a)),this._blurMaterial=rm(a,t,e)}return s}_compileMaterial(t){const e=new Q(this._lodPlanes[0],t);this._renderer.compile(e,yo)}_sceneToCubeUV(t,e,i,s){const r=new xi(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Oc),h.toneMapping=Bn,h.autoClear=!1;const f=new en({name:"PMREM.Background",side:hi,depthWrite:!1,depthTest:!1}),v=new Q(new Wn,f);let m=!1;const g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,m=!0):(f.color.copy(Oc),m=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(r.up.set(0,l[p],0),r.lookAt(c[p],0,0)):y===1?(r.up.set(0,0,l[p]),r.lookAt(0,c[p],0)):(r.up.set(0,l[p],0),r.lookAt(0,0,c[p]));const w=this._cubeSize;nr(s,y*w,p>2?w:0,w,w),h.setRenderTarget(s),m&&h.render(v,r),h.render(t,r)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===$s||t.mapping===js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gc());const a=s?this._cubemapMaterial:this._equirectMaterial,o=new Q(this._lodPlanes[0],a),r=a.uniforms;r.envMap.value=t;const l=this._cubeSize;nr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,yo)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const o=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),r=zc[(s-a-1)%zc.length];this._blur(t,a-1,a,o,r)}e.autoClear=i}_blur(t,e,i,s,a){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",a),this._halfBlur(o,t,i,i,s,"longitudinal",a)}_halfBlur(t,e,i,s,a,o,r){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Q(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[i]-1,v=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*ss-1),m=a/v,g=isFinite(a)?1+Math.floor(h*m):ss;g>ss&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ss}`);const p=[];let y=0;for(let M=0;M<ss;++M){const E=M/m,S=Math.exp(-E*E/2);p.push(S),M===0?y+=S:M<g&&(y+=2*S)}for(let M=0;M<p.length;M++)p[M]=p[M]/y;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",r&&(u.poleAxis.value=r);const{_lodMax:w}=this;u.dTheta.value=v,u.mipInt.value=w-i;const x=this._sizeLods[s],C=3*x*(s>w-Ns?s-w+Ns:0),A=4*(this._cubeSize-x);nr(e,C,A,3*x,2*x),l.setRenderTarget(e),l.render(d,yo)}}function am(n){const t=[],e=[],i=[];let s=n;const a=n-Ns+1+Nc.length;for(let o=0;o<a;o++){const r=Math.pow(2,s);e.push(r);let l=1/r;o>n-Ns?l=Nc[o-n+Ns-1]:o===0&&(l=0),i.push(l);const c=1/(r-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,v=6,m=3,g=2,p=1,y=new Float32Array(m*v*f),w=new Float32Array(g*v*f),x=new Float32Array(p*v*f);for(let A=0;A<f;A++){const M=A%3*2/3-1,E=A>2?0:-1,S=[M,E,0,M+2/3,E,0,M+2/3,E+1,0,M,E,0,M+2/3,E+1,0,M,E+1,0];y.set(S,m*v*A),w.set(u,g*v*A);const b=[A,A,A,A,A,A];x.set(b,p*v*A)}const C=new we;C.setAttribute("position",new je(y,m)),C.setAttribute("uv",new je(w,g)),C.setAttribute("faceIndex",new je(x,p)),t.push(C),s>Ns&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Vc(n,t,e){const i=new qi(n,t,e);return i.texture.mapping=Gr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function nr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function rm(n,t,e){const i=new Float32Array(ss),s=new I(0,1,0);return new se({name:"SphericalGaussianBlur",defines:{n:ss,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yl(),fragmentShader:`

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
		`,blending:bn,depthTest:!1,depthWrite:!1})}function Gc(){return new se({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yl(),fragmentShader:`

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
		`,blending:bn,depthTest:!1,depthWrite:!1})}function Hc(){return new se({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bn,depthTest:!1,depthWrite:!1})}function Yl(){return`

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
	`}function om(n){let t=new WeakMap,e=null;function i(r){if(r&&r.isTexture){const l=r.mapping,c=l===tl||l===el,h=l===$s||l===js;if(c||h){let d=t.get(r);const u=d!==void 0?d.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==u)return e===null&&(e=new Bc(n)),d=c?e.fromEquirectangular(r,d):e.fromCubemap(r,d),d.texture.pmremVersion=r.pmremVersion,t.set(r,d),d.texture;if(d!==void 0)return d.texture;{const f=r.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Bc(n)),d=c?e.fromEquirectangular(r):e.fromCubemap(r),d.texture.pmremVersion=r.pmremVersion,t.set(r,d),r.addEventListener("dispose",a),d.texture):null}}}return r}function s(r){let l=0;const c=6;for(let h=0;h<c;h++)r[h]!==void 0&&l++;return l===c}function a(r){const l=r.target;l.removeEventListener("dispose",a);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function lm(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&ma("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function cm(n,t,e,i){const s={},a=new WeakMap;function o(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const v in u.attributes)t.remove(u.attributes[v]);for(const v in u.morphAttributes){const m=u.morphAttributes[v];for(let g=0,p=m.length;g<p;g++)t.remove(m[g])}u.removeEventListener("dispose",o),delete s[u.id];const f=a.get(u);f&&(t.remove(f),a.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function r(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const v in u)t.update(u[v],n.ARRAY_BUFFER);const f=d.morphAttributes;for(const v in f){const m=f[v];for(let g=0,p=m.length;g<p;g++)t.update(m[g],n.ARRAY_BUFFER)}}function c(d){const u=[],f=d.index,v=d.attributes.position;let m=0;if(f!==null){const y=f.array;m=f.version;for(let w=0,x=y.length;w<x;w+=3){const C=y[w+0],A=y[w+1],M=y[w+2];u.push(C,A,A,M,M,C)}}else if(v!==void 0){const y=v.array;m=v.version;for(let w=0,x=y.length/3-1;w<x;w+=3){const C=w+0,A=w+1,M=w+2;u.push(C,A,A,M,M,C)}}else return;const g=new(n0(u)?c0:l0)(u,1);g.version=m;const p=a.get(d);p&&t.remove(p),a.set(d,g)}function h(d){const u=a.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return a.get(d)}return{get:r,update:l,getWireframeAttribute:h}}function hm(n,t,e){let i;function s(u){i=u}let a,o;function r(u){a=u.type,o=u.bytesPerElement}function l(u,f){n.drawElements(i,f,a,u*o),e.update(f,i,1)}function c(u,f,v){v!==0&&(n.drawElementsInstanced(i,f,a,u*o,v),e.update(f,i,v))}function h(u,f,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,a,u,0,v);let g=0;for(let p=0;p<v;p++)g+=f[p];e.update(g,i,1)}function d(u,f,v,m){if(v===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/o,f[p],m[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,a,u,0,m,0,v);let p=0;for(let y=0;y<v;y++)p+=f[y]*m[y];e.update(p,i,1)}}this.setMode=s,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function dm(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,o,r){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=r*(a/3);break;case n.LINES:e.lines+=r*(a/2);break;case n.LINE_STRIP:e.lines+=r*(a-1);break;case n.LINE_LOOP:e.lines+=r*a;break;case n.POINTS:e.points+=r*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function um(n,t,e){const i=new WeakMap,s=new Yt;function a(o,r,l){const c=o.morphTargetInfluences,h=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(r);if(u===void 0||u.count!==d){let S=function(){M.dispose(),i.delete(r),r.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();const f=r.morphAttributes.position!==void 0,v=r.morphAttributes.normal!==void 0,m=r.morphAttributes.color!==void 0,g=r.morphAttributes.position||[],p=r.morphAttributes.normal||[],y=r.morphAttributes.color||[];let w=0;f===!0&&(w=1),v===!0&&(w=2),m===!0&&(w=3);let x=r.attributes.position.count*w,C=1;x>t.maxTextureSize&&(C=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const A=new Float32Array(x*C*4*d),M=new a0(A,x,C,d);M.type=yn,M.needsUpdate=!0;const E=w*4;for(let b=0;b<d;b++){const R=g[b],U=p[b],D=y[b],N=x*C*4*b;for(let H=0;H<R.count;H++){const Y=H*E;f===!0&&(s.fromBufferAttribute(R,H),A[N+Y+0]=s.x,A[N+Y+1]=s.y,A[N+Y+2]=s.z,A[N+Y+3]=0),v===!0&&(s.fromBufferAttribute(U,H),A[N+Y+4]=s.x,A[N+Y+5]=s.y,A[N+Y+6]=s.z,A[N+Y+7]=0),m===!0&&(s.fromBufferAttribute(D,H),A[N+Y+8]=s.x,A[N+Y+9]=s.y,A[N+Y+10]=s.z,A[N+Y+11]=D.itemSize===4?s.w:1)}}u={count:d,texture:M,size:new et(x,C)},i.set(r,u),r.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let m=0;m<c.length;m++)f+=c[m];const v=r.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:a}}function fm(n,t,e,i){let s=new WeakMap;function a(l){const c=i.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function o(){s=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}class p0 extends Ke{constructor(t,e,i,s,a,o,r,l,c,h=zs){if(h!==zs&&h!==Js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===zs&&(i=cs),i===void 0&&h===Js&&(i=Zs),super(null,s,a,o,r,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:bi,this.minFilter=l!==void 0?l:bi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const m0=new Ke,Wc=new p0(1,1),g0=new a0,v0=new Qd,_0=new u0,Yc=[],Xc=[],qc=new Float32Array(16),$c=new Float32Array(9),jc=new Float32Array(4);function ea(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let a=Yc[s];if(a===void 0&&(a=new Float32Array(s),Yc[s]=a),t!==0){i.toArray(a,0);for(let o=1,r=0;o!==t;++o)r+=e,n[o].toArray(a,r)}return a}function Ge(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function He(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Yr(n,t){let e=Xc[t];e===void 0&&(e=new Int32Array(t),Xc[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function pm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function mm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2fv(this.addr,t),He(e,t)}}function gm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;n.uniform3fv(this.addr,t),He(e,t)}}function vm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4fv(this.addr,t),He(e,t)}}function _m(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,i))return;jc.set(i),n.uniformMatrix2fv(this.addr,!1,jc),He(e,i)}}function xm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,i))return;$c.set(i),n.uniformMatrix3fv(this.addr,!1,$c),He(e,i)}}function ym(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,i))return;qc.set(i),n.uniformMatrix4fv(this.addr,!1,qc),He(e,i)}}function Mm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function bm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2iv(this.addr,t),He(e,t)}}function Sm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3iv(this.addr,t),He(e,t)}}function wm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4iv(this.addr,t),He(e,t)}}function Em(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Am(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2uiv(this.addr,t),He(e,t)}}function Tm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3uiv(this.addr,t),He(e,t)}}function Cm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4uiv(this.addr,t),He(e,t)}}function Pm(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?(Wc.compareFunction=i0,a=Wc):a=m0,e.setTexture2D(t||a,s)}function Rm(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||v0,s)}function Lm(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||_0,s)}function Dm(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||g0,s)}function Fm(n){switch(n){case 5126:return pm;case 35664:return mm;case 35665:return gm;case 35666:return vm;case 35674:return _m;case 35675:return xm;case 35676:return ym;case 5124:case 35670:return Mm;case 35667:case 35671:return bm;case 35668:case 35672:return Sm;case 35669:case 35673:return wm;case 5125:return Em;case 36294:return Am;case 36295:return Tm;case 36296:return Cm;case 35678:case 36198:case 36298:case 36306:case 35682:return Pm;case 35679:case 36299:case 36307:return Rm;case 35680:case 36300:case 36308:case 36293:return Lm;case 36289:case 36303:case 36311:case 36292:return Dm}}function Im(n,t){n.uniform1fv(this.addr,t)}function km(n,t){const e=ea(t,this.size,2);n.uniform2fv(this.addr,e)}function Um(n,t){const e=ea(t,this.size,3);n.uniform3fv(this.addr,e)}function Nm(n,t){const e=ea(t,this.size,4);n.uniform4fv(this.addr,e)}function Om(n,t){const e=ea(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function zm(n,t){const e=ea(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Bm(n,t){const e=ea(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Vm(n,t){n.uniform1iv(this.addr,t)}function Gm(n,t){n.uniform2iv(this.addr,t)}function Hm(n,t){n.uniform3iv(this.addr,t)}function Wm(n,t){n.uniform4iv(this.addr,t)}function Ym(n,t){n.uniform1uiv(this.addr,t)}function Xm(n,t){n.uniform2uiv(this.addr,t)}function qm(n,t){n.uniform3uiv(this.addr,t)}function $m(n,t){n.uniform4uiv(this.addr,t)}function jm(n,t,e){const i=this.cache,s=t.length,a=Yr(e,s);Ge(i,a)||(n.uniform1iv(this.addr,a),He(i,a));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||m0,a[o])}function Zm(n,t,e){const i=this.cache,s=t.length,a=Yr(e,s);Ge(i,a)||(n.uniform1iv(this.addr,a),He(i,a));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||v0,a[o])}function Jm(n,t,e){const i=this.cache,s=t.length,a=Yr(e,s);Ge(i,a)||(n.uniform1iv(this.addr,a),He(i,a));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||_0,a[o])}function Km(n,t,e){const i=this.cache,s=t.length,a=Yr(e,s);Ge(i,a)||(n.uniform1iv(this.addr,a),He(i,a));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||g0,a[o])}function Qm(n){switch(n){case 5126:return Im;case 35664:return km;case 35665:return Um;case 35666:return Nm;case 35674:return Om;case 35675:return zm;case 35676:return Bm;case 5124:case 35670:return Vm;case 35667:case 35671:return Gm;case 35668:case 35672:return Hm;case 35669:case 35673:return Wm;case 5125:return Ym;case 36294:return Xm;case 36295:return qm;case 36296:return $m;case 35678:case 36198:case 36298:case 36306:case 35682:return jm;case 35679:case 36299:case 36307:return Zm;case 35680:case 36300:case 36308:case 36293:return Jm;case 36289:case 36303:case 36311:case 36292:return Km}}class t1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Fm(e.type)}}class e1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qm(e.type)}}class i1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let a=0,o=s.length;a!==o;++a){const r=s[a];r.setValue(t,e[r.id],i)}}}const Eo=/(\w+)(\])?(\[|\.)?/g;function Zc(n,t){n.seq.push(t),n.map[t.id]=t}function n1(n,t,e){const i=n.name,s=i.length;for(Eo.lastIndex=0;;){const a=Eo.exec(i),o=Eo.lastIndex;let r=a[1];const l=a[2]==="]",c=a[3];if(l&&(r=r|0),c===void 0||c==="["&&o+2===s){Zc(e,c===void 0?new t1(r,n,t):new e1(r,n,t));break}else{let d=e.map[r];d===void 0&&(d=new i1(r),Zc(e,d)),e=d}}}class Ar{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const a=t.getActiveUniform(e,s),o=t.getUniformLocation(e,a.name);n1(a,o,this)}}setValue(t,e,i,s){const a=this.map[e];a!==void 0&&a.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let a=0,o=e.length;a!==o;++a){const r=e[a],l=i[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,a=t.length;s!==a;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function Jc(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const s1=37297;let a1=0;function r1(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let o=s;o<a;o++){const r=o+1;i.push(`${r===t?">":" "} ${r}: ${e[o]}`)}return i.join(`
`)}const Kc=new Zt;function o1(n){fe._getMatrix(Kc,fe.workingColorSpace,n);const t=`mat3( ${Kc.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(n)){case Hr:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Qc(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+r1(n.getShaderSource(t),o)}else return s}function l1(n,t){const e=o1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function c1(n,t){let e;switch(t){case Ad:e="Linear";break;case Td:e="Reinhard";break;case Cd:e="Cineon";break;case Wh:e="ACESFilmic";break;case Rd:e="AgX";break;case Ld:e="Neutral";break;case Pd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const sr=new I;function h1(){fe.getLuminanceCoefficients(sr);const n=sr.x.toFixed(4),t=sr.y.toFixed(4),e=sr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function d1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function u1(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function f1(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const a=n.getActiveAttrib(t,s),o=a.name;let r=1;a.type===n.FLOAT_MAT2&&(r=2),a.type===n.FLOAT_MAT3&&(r=3),a.type===n.FLOAT_MAT4&&(r=4),e[o]={type:a.type,location:n.getAttribLocation(t,o),locationSize:r}}return e}function ga(n){return n!==""}function th(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function eh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const p1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ll(n){return n.replace(p1,g1)}const m1=new Map;function g1(n,t){let e=Qt[t];if(e===void 0){const i=m1.get(t);if(i!==void 0)e=Qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ll(e)}const v1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ih(n){return n.replace(v1,_1)}function _1(n,t,e,i){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function nh(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function x1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Bh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===od?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===mn&&(t="SHADOWMAP_TYPE_VSM"),t}function y1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case $s:case js:t="ENVMAP_TYPE_CUBE";break;case Gr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function M1(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case js:t="ENVMAP_MODE_REFRACTION";break}return t}function b1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Hh:t="ENVMAP_BLENDING_MULTIPLY";break;case wd:t="ENVMAP_BLENDING_MIX";break;case Ed:t="ENVMAP_BLENDING_ADD";break}return t}function S1(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function w1(n,t,e,i){const s=n.getContext(),a=e.defines;let o=e.vertexShader,r=e.fragmentShader;const l=x1(e),c=y1(e),h=M1(e),d=b1(e),u=S1(e),f=d1(e),v=u1(a),m=s.createProgram();let g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(ga).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(ga).join(`
`),p.length>0&&(p+=`
`)):(g=[nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),p=[nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bn?"#define TONE_MAPPING":"",e.toneMapping!==Bn?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Bn?c1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,l1("linearToOutputTexel",e.outputColorSpace),h1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ga).join(`
`)),o=Ll(o),o=th(o,e),o=eh(o,e),r=Ll(r),r=th(r,e),r=eh(r,e),o=ih(o),r=ih(r),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const w=y+g+o,x=y+p+r,C=Jc(s,s.VERTEX_SHADER,w),A=Jc(s,s.FRAGMENT_SHADER,x);s.attachShader(m,C),s.attachShader(m,A),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(R){if(n.debug.checkShaderErrors){const U=s.getProgramInfoLog(m).trim(),D=s.getShaderInfoLog(C).trim(),N=s.getShaderInfoLog(A).trim();let H=!0,Y=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,C,A);else{const J=Qc(s,C,"vertex"),X=Qc(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+J+`
`+X)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(D===""||N==="")&&(Y=!1);Y&&(R.diagnostics={runnable:H,programLog:U,vertexShader:{log:D,prefix:g},fragmentShader:{log:N,prefix:p}})}s.deleteShader(C),s.deleteShader(A),E=new Ar(s,m),S=f1(s,m)}let E;this.getUniforms=function(){return E===void 0&&M(this),E};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(m,s1)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=a1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=C,this.fragmentShader=A,this}let E1=0;class A1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),a=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(a)===!1&&(o.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new T1(t),e.set(t,i)),i}}class T1{constructor(t){this.id=E1++,this.code=t,this.usedTimes=0}}function C1(n,t,e,i,s,a,o){const r=new r0,l=new A1,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,b,R,U,D){const N=U.fog,H=D.geometry,Y=S.isMeshStandardMaterial?U.environment:null,J=(S.isMeshStandardMaterial?e:t).get(S.envMap||Y),X=J&&J.mapping===Gr?J.image.height:null,st=v[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const dt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Lt=dt!==void 0?dt.length:0;let qt=0;H.morphAttributes.position!==void 0&&(qt=1),H.morphAttributes.normal!==void 0&&(qt=2),H.morphAttributes.color!==void 0&&(qt=3);let oe,K,rt,At;if(st){const xe=Ji[st];oe=xe.vertexShader,K=xe.fragmentShader}else oe=S.vertexShader,K=S.fragmentShader,l.update(S),rt=l.getVertexShaderID(S),At=l.getFragmentShaderID(S);const ct=n.getRenderTarget(),St=n.state.buffers.depth.getReversed(),Dt=D.isInstancedMesh===!0,kt=D.isBatchedMesh===!0,le=!!S.map,Jt=!!S.matcap,Fe=!!J,G=!!S.aoMap,Ai=!!S.lightMap,ce=!!S.bumpMap,he=!!S.normalMap,Bt=!!S.displacementMap,Re=!!S.emissiveMap,Ot=!!S.metalnessMap,F=!!S.roughnessMap,T=S.anisotropy>0,q=S.clearcoat>0,it=S.dispersion>0,at=S.iridescence>0,tt=S.sheen>0,Ft=S.transmission>0,gt=T&&!!S.anisotropyMap,bt=q&&!!S.clearcoatMap,ue=q&&!!S.clearcoatNormalMap,ot=q&&!!S.clearcoatRoughnessMap,wt=at&&!!S.iridescenceMap,Vt=at&&!!S.iridescenceThicknessMap,Ht=tt&&!!S.sheenColorMap,Et=tt&&!!S.sheenRoughnessMap,de=!!S.specularMap,Kt=!!S.specularColorMap,Ae=!!S.specularIntensityMap,z=Ft&&!!S.transmissionMap,mt=Ft&&!!S.thicknessMap,Z=!!S.gradientMap,nt=!!S.alphaMap,Mt=S.alphaTest>0,xt=!!S.alphaHash,$t=!!S.extensions;let ke=Bn;S.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(ke=n.toneMapping);const Qe={shaderID:st,shaderType:S.type,shaderName:S.name,vertexShader:oe,fragmentShader:K,defines:S.defines,customVertexShaderID:rt,customFragmentShaderID:At,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:kt,batchingColor:kt&&D._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&D.instanceColor!==null,instancingMorph:Dt&&D.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ct===null?n.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:ta,alphaToCoverage:!!S.alphaToCoverage,map:le,matcap:Jt,envMap:Fe,envMapMode:Fe&&J.mapping,envMapCubeUVHeight:X,aoMap:G,lightMap:Ai,bumpMap:ce,normalMap:he,displacementMap:u&&Bt,emissiveMap:Re,normalMapObjectSpace:he&&S.normalMapType===kd,normalMapTangentSpace:he&&S.normalMapType===Vl,metalnessMap:Ot,roughnessMap:F,anisotropy:T,anisotropyMap:gt,clearcoat:q,clearcoatMap:bt,clearcoatNormalMap:ue,clearcoatRoughnessMap:ot,dispersion:it,iridescence:at,iridescenceMap:wt,iridescenceThicknessMap:Vt,sheen:tt,sheenColorMap:Ht,sheenRoughnessMap:Et,specularMap:de,specularColorMap:Kt,specularIntensityMap:Ae,transmission:Ft,transmissionMap:z,thicknessMap:mt,gradientMap:Z,opaque:S.transparent===!1&&S.blending===si&&S.alphaToCoverage===!1,alphaMap:nt,alphaTest:Mt,alphaHash:xt,combine:S.combine,mapUv:le&&m(S.map.channel),aoMapUv:G&&m(S.aoMap.channel),lightMapUv:Ai&&m(S.lightMap.channel),bumpMapUv:ce&&m(S.bumpMap.channel),normalMapUv:he&&m(S.normalMap.channel),displacementMapUv:Bt&&m(S.displacementMap.channel),emissiveMapUv:Re&&m(S.emissiveMap.channel),metalnessMapUv:Ot&&m(S.metalnessMap.channel),roughnessMapUv:F&&m(S.roughnessMap.channel),anisotropyMapUv:gt&&m(S.anisotropyMap.channel),clearcoatMapUv:bt&&m(S.clearcoatMap.channel),clearcoatNormalMapUv:ue&&m(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&m(S.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&m(S.iridescenceMap.channel),iridescenceThicknessMapUv:Vt&&m(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&m(S.sheenColorMap.channel),sheenRoughnessMapUv:Et&&m(S.sheenRoughnessMap.channel),specularMapUv:de&&m(S.specularMap.channel),specularColorMapUv:Kt&&m(S.specularColorMap.channel),specularIntensityMapUv:Ae&&m(S.specularIntensityMap.channel),transmissionMapUv:z&&m(S.transmissionMap.channel),thicknessMapUv:mt&&m(S.thicknessMap.channel),alphaMapUv:nt&&m(S.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(he||T),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!H.attributes.uv&&(le||nt),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:St,skinning:D.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Lt,morphTextureStride:qt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ke,decodeVideoTexture:le&&S.map.isVideoTexture===!0&&fe.getTransfer(S.map.colorSpace)===ye,decodeVideoTextureEmissive:Re&&S.emissiveMap.isVideoTexture===!0&&fe.getTransfer(S.emissiveMap.colorSpace)===ye,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Pe,flipSided:S.side===hi,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:$t&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&S.extensions.multiDraw===!0||kt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Qe.vertexUv1s=c.has(1),Qe.vertexUv2s=c.has(2),Qe.vertexUv3s=c.has(3),c.clear(),Qe}function p(S){const b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(const R in S.defines)b.push(R),b.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(y(b,S),w(b,S),b.push(n.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function y(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function w(S,b){r.disableAll(),b.supportsVertexTextures&&r.enable(0),b.instancing&&r.enable(1),b.instancingColor&&r.enable(2),b.instancingMorph&&r.enable(3),b.matcap&&r.enable(4),b.envMap&&r.enable(5),b.normalMapObjectSpace&&r.enable(6),b.normalMapTangentSpace&&r.enable(7),b.clearcoat&&r.enable(8),b.iridescence&&r.enable(9),b.alphaTest&&r.enable(10),b.vertexColors&&r.enable(11),b.vertexAlphas&&r.enable(12),b.vertexUv1s&&r.enable(13),b.vertexUv2s&&r.enable(14),b.vertexUv3s&&r.enable(15),b.vertexTangents&&r.enable(16),b.anisotropy&&r.enable(17),b.alphaHash&&r.enable(18),b.batching&&r.enable(19),b.dispersion&&r.enable(20),b.batchingColor&&r.enable(21),S.push(r.mask),r.disableAll(),b.fog&&r.enable(0),b.useFog&&r.enable(1),b.flatShading&&r.enable(2),b.logarithmicDepthBuffer&&r.enable(3),b.reverseDepthBuffer&&r.enable(4),b.skinning&&r.enable(5),b.morphTargets&&r.enable(6),b.morphNormals&&r.enable(7),b.morphColors&&r.enable(8),b.premultipliedAlpha&&r.enable(9),b.shadowMapEnabled&&r.enable(10),b.doubleSided&&r.enable(11),b.flipSided&&r.enable(12),b.useDepthPacking&&r.enable(13),b.dithering&&r.enable(14),b.transmission&&r.enable(15),b.sheen&&r.enable(16),b.opaque&&r.enable(17),b.pointsUvs&&r.enable(18),b.decodeVideoTexture&&r.enable(19),b.decodeVideoTextureEmissive&&r.enable(20),b.alphaToCoverage&&r.enable(21),S.push(r.mask)}function x(S){const b=v[S.type];let R;if(b){const U=Ji[b];R=Fr.clone(U.uniforms)}else R=S.uniforms;return R}function C(S,b){let R;for(let U=0,D=h.length;U<D;U++){const N=h[U];if(N.cacheKey===b){R=N,++R.usedTimes;break}}return R===void 0&&(R=new w1(n,b,S,a),h.push(R)),R}function A(S){if(--S.usedTimes===0){const b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function M(S){l.remove(S)}function E(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:C,releaseProgram:A,releaseShaderCache:M,programs:h,dispose:E}}function P1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let r=n.get(o);return r===void 0&&(r={},n.set(o,r)),r}function i(o){n.delete(o)}function s(o,r,l){n.get(o)[r]=l}function a(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:a}}function R1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function sh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ah(){const n=[];let t=0;const e=[],i=[],s=[];function a(){t=0,e.length=0,i.length=0,s.length=0}function o(d,u,f,v,m,g){let p=n[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:v,renderOrder:d.renderOrder,z:m,group:g},n[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=v,p.renderOrder=d.renderOrder,p.z=m,p.group=g),t++,p}function r(d,u,f,v,m,g){const p=o(d,u,f,v,m,g);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(d,u,f,v,m,g){const p=o(d,u,f,v,m,g);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||R1),i.length>1&&i.sort(u||sh),s.length>1&&s.sort(u||sh)}function h(){for(let d=t,u=n.length;d<u;d++){const f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:a,push:r,unshift:l,finish:h,sort:c}}function L1(){let n=new WeakMap;function t(i,s){const a=n.get(i);let o;return a===void 0?(o=new ah,n.set(i,[o])):s>=a.length?(o=new ah,a.push(o)):o=a[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function D1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new ht};break;case"SpotLight":e={position:new I,direction:new I,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":e={color:new ht,position:new I,halfWidth:new I,halfHeight:new I};break}return n[t.id]=e,e}}}function F1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let I1=0;function k1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function U1(n){const t=new D1,e=F1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);const s=new I,a=new Ee,o=new Ee;function r(c){let h=0,d=0,u=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,v=0,m=0,g=0,p=0,y=0,w=0,x=0,C=0,A=0,M=0;c.sort(k1);for(let S=0,b=c.length;S<b;S++){const R=c[S],U=R.color,D=R.intensity,N=R.distance,H=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=U.r*D,d+=U.g*D,u+=U.b*D;else if(R.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(R.sh.coefficients[Y],D);M++}else if(R.isDirectionalLight){const Y=t.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const J=R.shadow,X=e.get(R);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,i.directionalShadow[f]=X,i.directionalShadowMap[f]=H,i.directionalShadowMatrix[f]=R.shadow.matrix,y++}i.directional[f]=Y,f++}else if(R.isSpotLight){const Y=t.get(R);Y.position.setFromMatrixPosition(R.matrixWorld),Y.color.copy(U).multiplyScalar(D),Y.distance=N,Y.coneCos=Math.cos(R.angle),Y.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),Y.decay=R.decay,i.spot[m]=Y;const J=R.shadow;if(R.map&&(i.spotLightMap[C]=R.map,C++,J.updateMatrices(R),R.castShadow&&A++),i.spotLightMatrix[m]=J.matrix,R.castShadow){const X=e.get(R);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,i.spotShadow[m]=X,i.spotShadowMap[m]=H,x++}m++}else if(R.isRectAreaLight){const Y=t.get(R);Y.color.copy(U).multiplyScalar(D),Y.halfWidth.set(R.width*.5,0,0),Y.halfHeight.set(0,R.height*.5,0),i.rectArea[g]=Y,g++}else if(R.isPointLight){const Y=t.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),Y.distance=R.distance,Y.decay=R.decay,R.castShadow){const J=R.shadow,X=e.get(R);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,X.shadowCameraNear=J.camera.near,X.shadowCameraFar=J.camera.far,i.pointShadow[v]=X,i.pointShadowMap[v]=H,i.pointShadowMatrix[v]=R.shadow.matrix,w++}i.point[v]=Y,v++}else if(R.isHemisphereLight){const Y=t.get(R);Y.skyColor.copy(R.color).multiplyScalar(D),Y.groundColor.copy(R.groundColor).multiplyScalar(D),i.hemi[p]=Y,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ft.LTC_FLOAT_1,i.rectAreaLTC2=ft.LTC_FLOAT_2):(i.rectAreaLTC1=ft.LTC_HALF_1,i.rectAreaLTC2=ft.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const E=i.hash;(E.directionalLength!==f||E.pointLength!==v||E.spotLength!==m||E.rectAreaLength!==g||E.hemiLength!==p||E.numDirectionalShadows!==y||E.numPointShadows!==w||E.numSpotShadows!==x||E.numSpotMaps!==C||E.numLightProbes!==M)&&(i.directional.length=f,i.spot.length=m,i.rectArea.length=g,i.point.length=v,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=x+C-A,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=M,E.directionalLength=f,E.pointLength=v,E.spotLength=m,E.rectAreaLength=g,E.hemiLength=p,E.numDirectionalShadows=y,E.numPointShadows=w,E.numSpotShadows=x,E.numSpotMaps=C,E.numLightProbes=M,i.version=I1++)}function l(c,h){let d=0,u=0,f=0,v=0,m=0;const g=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const w=c[p];if(w.isDirectionalLight){const x=i.directional[d];x.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),d++}else if(w.isSpotLight){const x=i.spot[f];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(w.isRectAreaLight){const x=i.rectArea[v];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(g),o.identity(),a.copy(w.matrixWorld),a.premultiply(g),o.extractRotation(a),x.halfWidth.set(w.width*.5,0,0),x.halfHeight.set(0,w.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),v++}else if(w.isPointLight){const x=i.point[u];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(g),u++}else if(w.isHemisphereLight){const x=i.hemi[m];x.direction.setFromMatrixPosition(w.matrixWorld),x.direction.transformDirection(g),m++}}}return{setup:r,setupView:l,state:i}}function rh(n){const t=new U1(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function a(h){e.push(h)}function o(h){i.push(h)}function r(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:r,setupLightsView:l,pushLight:a,pushShadow:o}}function N1(n){let t=new WeakMap;function e(s,a=0){const o=t.get(s);let r;return o===void 0?(r=new rh(n),t.set(s,[r])):a>=o.length?(r=new rh(n),o.push(r)):r=o[a],r}function i(){t=new WeakMap}return{get:e,dispose:i}}class O1 extends Hn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class z1 extends Hn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const B1=`void main() {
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
}`;function G1(n,t,e){let i=new Hl;const s=new et,a=new et,o=new Yt,r=new O1({depthPacking:Id}),l=new z1,c={},h=e.maxTextureSize,d={[Gn]:hi,[hi]:Gn,[Pe]:Pe},u=new se({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:B1,fragmentShader:V1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const v=new we;v.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const m=new Q(v,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bh;let p=this.type;this.render=function(A,M,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const S=n.getRenderTarget(),b=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),U=n.state;U.setBlending(bn),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const D=p!==mn&&this.type===mn,N=p===mn&&this.type!==mn;for(let H=0,Y=A.length;H<Y;H++){const J=A[H],X=J.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const st=X.getFrameExtents();if(s.multiply(st),a.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/st.x),s.x=a.x*st.x,X.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/st.y),s.y=a.y*st.y,X.mapSize.y=a.y)),X.map===null||D===!0||N===!0){const Lt=this.type!==mn?{minFilter:bi,magFilter:bi}:{};X.map!==null&&X.map.dispose(),X.map=new qi(s.x,s.y,Lt),X.map.texture.name=J.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();const dt=X.getViewportCount();for(let Lt=0;Lt<dt;Lt++){const qt=X.getViewport(Lt);o.set(a.x*qt.x,a.y*qt.y,a.x*qt.z,a.y*qt.w),U.viewport(o),X.updateMatrices(J,Lt),i=X.getFrustum(),x(M,E,X.camera,J,this.type)}X.isPointLightShadow!==!0&&this.type===mn&&y(X,E),X.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(S,b,R)};function y(A,M){const E=t.update(m);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new qi(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(M,null,E,u,m,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(M,null,E,f,m,null)}function w(A,M,E,S){let b=null;const R=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)b=R;else if(b=E.isPointLight===!0?l:r,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){const U=b.uuid,D=M.uuid;let N=c[U];N===void 0&&(N={},c[U]=N);let H=N[D];H===void 0&&(H=b.clone(),N[D]=H,M.addEventListener("dispose",C)),b=H}if(b.visible=M.visible,b.wireframe=M.wireframe,S===mn?b.side=M.shadowSide!==null?M.shadowSide:M.side:b.side=M.shadowSide!==null?M.shadowSide:d[M.side],b.alphaMap=M.alphaMap,b.alphaTest=M.alphaTest,b.map=M.map,b.clipShadows=M.clipShadows,b.clippingPlanes=M.clippingPlanes,b.clipIntersection=M.clipIntersection,b.displacementMap=M.displacementMap,b.displacementScale=M.displacementScale,b.displacementBias=M.displacementBias,b.wireframeLinewidth=M.wireframeLinewidth,b.linewidth=M.linewidth,E.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const U=n.properties.get(b);U.light=E}return b}function x(A,M,E,S,b){if(A.visible===!1)return;if(A.layers.test(M.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===mn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);const D=t.update(A),N=A.material;if(Array.isArray(N)){const H=D.groups;for(let Y=0,J=H.length;Y<J;Y++){const X=H[Y],st=N[X.materialIndex];if(st&&st.visible){const dt=w(A,st,S,b);A.onBeforeShadow(n,A,M,E,D,dt,X),n.renderBufferDirect(E,null,D,dt,A,X),A.onAfterShadow(n,A,M,E,D,dt,X)}}}else if(N.visible){const H=w(A,N,S,b);A.onBeforeShadow(n,A,M,E,D,H,null),n.renderBufferDirect(E,null,D,H,A,null),A.onAfterShadow(n,A,M,E,D,H,null)}}const U=A.children;for(let D=0,N=U.length;D<N;D++)x(U[D],M,E,S,b)}function C(A){A.target.removeEventListener("dispose",C);for(const E in c){const S=c[E],b=A.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}const H1={[qo]:$o,[jo]:Ko,[Zo]:Qo,[qs]:Jo,[$o]:qo,[Ko]:jo,[Qo]:Zo,[Jo]:qs};function W1(n,t){function e(){let z=!1;const mt=new Yt;let Z=null;const nt=new Yt(0,0,0,0);return{setMask:function(Mt){Z!==Mt&&!z&&(n.colorMask(Mt,Mt,Mt,Mt),Z=Mt)},setLocked:function(Mt){z=Mt},setClear:function(Mt,xt,$t,ke,Qe){Qe===!0&&(Mt*=ke,xt*=ke,$t*=ke),mt.set(Mt,xt,$t,ke),nt.equals(mt)===!1&&(n.clearColor(Mt,xt,$t,ke),nt.copy(mt))},reset:function(){z=!1,Z=null,nt.set(-1,0,0,0)}}}function i(){let z=!1,mt=!1,Z=null,nt=null,Mt=null;return{setReversed:function(xt){if(mt!==xt){const $t=t.get("EXT_clip_control");mt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);const ke=Mt;Mt=null,this.setClear(ke)}mt=xt},getReversed:function(){return mt},setTest:function(xt){xt?ct(n.DEPTH_TEST):St(n.DEPTH_TEST)},setMask:function(xt){Z!==xt&&!z&&(n.depthMask(xt),Z=xt)},setFunc:function(xt){if(mt&&(xt=H1[xt]),nt!==xt){switch(xt){case qo:n.depthFunc(n.NEVER);break;case $o:n.depthFunc(n.ALWAYS);break;case jo:n.depthFunc(n.LESS);break;case qs:n.depthFunc(n.LEQUAL);break;case Zo:n.depthFunc(n.EQUAL);break;case Jo:n.depthFunc(n.GEQUAL);break;case Ko:n.depthFunc(n.GREATER);break;case Qo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}nt=xt}},setLocked:function(xt){z=xt},setClear:function(xt){Mt!==xt&&(mt&&(xt=1-xt),n.clearDepth(xt),Mt=xt)},reset:function(){z=!1,Z=null,nt=null,Mt=null,mt=!1}}}function s(){let z=!1,mt=null,Z=null,nt=null,Mt=null,xt=null,$t=null,ke=null,Qe=null;return{setTest:function(xe){z||(xe?ct(n.STENCIL_TEST):St(n.STENCIL_TEST))},setMask:function(xe){mt!==xe&&!z&&(n.stencilMask(xe),mt=xe)},setFunc:function(xe,ki,rn){(Z!==xe||nt!==ki||Mt!==rn)&&(n.stencilFunc(xe,ki,rn),Z=xe,nt=ki,Mt=rn)},setOp:function(xe,ki,rn){(xt!==xe||$t!==ki||ke!==rn)&&(n.stencilOp(xe,ki,rn),xt=xe,$t=ki,ke=rn)},setLocked:function(xe){z=xe},setClear:function(xe){Qe!==xe&&(n.clearStencil(xe),Qe=xe)},reset:function(){z=!1,mt=null,Z=null,nt=null,Mt=null,xt=null,$t=null,ke=null,Qe=null}}}const a=new e,o=new i,r=new s,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],v=null,m=!1,g=null,p=null,y=null,w=null,x=null,C=null,A=null,M=new ht(0,0,0),E=0,S=!1,b=null,R=null,U=null,D=null,N=null;const H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,J=0;const X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(X)[1]),Y=J>=1):X.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),Y=J>=2);let st=null,dt={};const Lt=n.getParameter(n.SCISSOR_BOX),qt=n.getParameter(n.VIEWPORT),oe=new Yt().fromArray(Lt),K=new Yt().fromArray(qt);function rt(z,mt,Z,nt){const Mt=new Uint8Array(4),xt=n.createTexture();n.bindTexture(z,xt),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $t=0;$t<Z;$t++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(mt,0,n.RGBA,1,1,nt,0,n.RGBA,n.UNSIGNED_BYTE,Mt):n.texImage2D(mt+$t,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Mt);return xt}const At={};At[n.TEXTURE_2D]=rt(n.TEXTURE_2D,n.TEXTURE_2D,1),At[n.TEXTURE_CUBE_MAP]=rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[n.TEXTURE_2D_ARRAY]=rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),At[n.TEXTURE_3D]=rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),r.setClear(0),ct(n.DEPTH_TEST),o.setFunc(qs),ce(!1),he(uc),ct(n.CULL_FACE),G(bn);function ct(z){h[z]!==!0&&(n.enable(z),h[z]=!0)}function St(z){h[z]!==!1&&(n.disable(z),h[z]=!1)}function Dt(z,mt){return d[z]!==mt?(n.bindFramebuffer(z,mt),d[z]=mt,z===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=mt),z===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=mt),!0):!1}function kt(z,mt){let Z=f,nt=!1;if(z){Z=u.get(mt),Z===void 0&&(Z=[],u.set(mt,Z));const Mt=z.textures;if(Z.length!==Mt.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let xt=0,$t=Mt.length;xt<$t;xt++)Z[xt]=n.COLOR_ATTACHMENT0+xt;Z.length=Mt.length,nt=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,nt=!0);nt&&n.drawBuffers(Z)}function le(z){return v!==z?(n.useProgram(z),v=z,!0):!1}const Jt={[ns]:n.FUNC_ADD,[ld]:n.FUNC_SUBTRACT,[cd]:n.FUNC_REVERSE_SUBTRACT};Jt[hd]=n.MIN,Jt[dd]=n.MAX;const Fe={[ud]:n.ZERO,[Gh]:n.ONE,[fd]:n.SRC_COLOR,[Xo]:n.SRC_ALPHA,[xd]:n.SRC_ALPHA_SATURATE,[vd]:n.DST_COLOR,[md]:n.DST_ALPHA,[pd]:n.ONE_MINUS_SRC_COLOR,[Lr]:n.ONE_MINUS_SRC_ALPHA,[_d]:n.ONE_MINUS_DST_COLOR,[gd]:n.ONE_MINUS_DST_ALPHA,[yd]:n.CONSTANT_COLOR,[Md]:n.ONE_MINUS_CONSTANT_COLOR,[bd]:n.CONSTANT_ALPHA,[Sd]:n.ONE_MINUS_CONSTANT_ALPHA};function G(z,mt,Z,nt,Mt,xt,$t,ke,Qe,xe){if(z===bn){m===!0&&(St(n.BLEND),m=!1);return}if(m===!1&&(ct(n.BLEND),m=!0),z!==Vh){if(z!==g||xe!==S){if((p!==ns||x!==ns)&&(n.blendEquation(n.FUNC_ADD),p=ns,x=ns),xe)switch(z){case si:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case be:n.blendFunc(n.ONE,n.ONE);break;case fc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case si:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case be:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case fc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}y=null,w=null,C=null,A=null,M.set(0,0,0),E=0,g=z,S=xe}return}Mt=Mt||mt,xt=xt||Z,$t=$t||nt,(mt!==p||Mt!==x)&&(n.blendEquationSeparate(Jt[mt],Jt[Mt]),p=mt,x=Mt),(Z!==y||nt!==w||xt!==C||$t!==A)&&(n.blendFuncSeparate(Fe[Z],Fe[nt],Fe[xt],Fe[$t]),y=Z,w=nt,C=xt,A=$t),(ke.equals(M)===!1||Qe!==E)&&(n.blendColor(ke.r,ke.g,ke.b,Qe),M.copy(ke),E=Qe),g=z,S=!1}function Ai(z,mt){z.side===Pe?St(n.CULL_FACE):ct(n.CULL_FACE);let Z=z.side===hi;mt&&(Z=!Z),ce(Z),z.blending===si&&z.transparent===!1?G(bn):G(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),a.setMask(z.colorWrite);const nt=z.stencilWrite;r.setTest(nt),nt&&(r.setMask(z.stencilWriteMask),r.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),r.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Re(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ct(n.SAMPLE_ALPHA_TO_COVERAGE):St(n.SAMPLE_ALPHA_TO_COVERAGE)}function ce(z){b!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),b=z)}function he(z){z!==ad?(ct(n.CULL_FACE),z!==R&&(z===uc?n.cullFace(n.BACK):z===rd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):St(n.CULL_FACE),R=z}function Bt(z){z!==U&&(Y&&n.lineWidth(z),U=z)}function Re(z,mt,Z){z?(ct(n.POLYGON_OFFSET_FILL),(D!==mt||N!==Z)&&(n.polygonOffset(mt,Z),D=mt,N=Z)):St(n.POLYGON_OFFSET_FILL)}function Ot(z){z?ct(n.SCISSOR_TEST):St(n.SCISSOR_TEST)}function F(z){z===void 0&&(z=n.TEXTURE0+H-1),st!==z&&(n.activeTexture(z),st=z)}function T(z,mt,Z){Z===void 0&&(st===null?Z=n.TEXTURE0+H-1:Z=st);let nt=dt[Z];nt===void 0&&(nt={type:void 0,texture:void 0},dt[Z]=nt),(nt.type!==z||nt.texture!==mt)&&(st!==Z&&(n.activeTexture(Z),st=Z),n.bindTexture(z,mt||At[z]),nt.type=z,nt.texture=mt)}function q(){const z=dt[st];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function it(){try{n.compressedTexImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function at(){try{n.compressedTexImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function tt(){try{n.texSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ft(){try{n.texSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function gt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function bt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ue(){try{n.texStorage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ot(){try{n.texStorage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function wt(){try{n.texImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Vt(){try{n.texImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ht(z){oe.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),oe.copy(z))}function Et(z){K.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),K.copy(z))}function de(z,mt){let Z=c.get(mt);Z===void 0&&(Z=new WeakMap,c.set(mt,Z));let nt=Z.get(z);nt===void 0&&(nt=n.getUniformBlockIndex(mt,z.name),Z.set(z,nt))}function Kt(z,mt){const nt=c.get(mt).get(z);l.get(mt)!==nt&&(n.uniformBlockBinding(mt,nt,z.__bindingPointIndex),l.set(mt,nt))}function Ae(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},st=null,dt={},d={},u=new WeakMap,f=[],v=null,m=!1,g=null,p=null,y=null,w=null,x=null,C=null,A=null,M=new ht(0,0,0),E=0,S=!1,b=null,R=null,U=null,D=null,N=null,oe.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),a.reset(),o.reset(),r.reset()}return{buffers:{color:a,depth:o,stencil:r},enable:ct,disable:St,bindFramebuffer:Dt,drawBuffers:kt,useProgram:le,setBlending:G,setMaterial:Ai,setFlipSided:ce,setCullFace:he,setLineWidth:Bt,setPolygonOffset:Re,setScissorTest:Ot,activeTexture:F,bindTexture:T,unbindTexture:q,compressedTexImage2D:it,compressedTexImage3D:at,texImage2D:wt,texImage3D:Vt,updateUBOMapping:de,uniformBlockBinding:Kt,texStorage2D:ue,texStorage3D:ot,texSubImage2D:tt,texSubImage3D:Ft,compressedTexSubImage2D:gt,compressedTexSubImage3D:bt,scissor:Ht,viewport:Et,reset:Ae}}function oh(n,t,e,i){const s=Y1(i);switch(e){case jh:return n*t;case Jh:return n*t;case Kh:return n*t*2;case Qh:return n*t/s.components*s.byteLength;case Ol:return n*t/s.components*s.byteLength;case t0:return n*t*2/s.components*s.byteLength;case zl:return n*t*2/s.components*s.byteLength;case Zh:return n*t*3/s.components*s.byteLength;case yi:return n*t*4/s.components*s.byteLength;case Bl:return n*t*4/s.components*s.byteLength;case yr:case Mr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case br:case Sr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case sl:case rl:return Math.max(n,16)*Math.max(t,8)/4;case nl:case al:return Math.max(n,8)*Math.max(t,8)/2;case ol:case ll:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case cl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case dl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ul:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case fl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case pl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ml:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case gl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case vl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case _l:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case xl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case yl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case bl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case wr:case wl:case El:return Math.ceil(n/4)*Math.ceil(t/4)*16;case e0:case Al:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Tl:case Cl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Y1(n){switch(n){case En:case Xh:return{byteLength:1,components:1};case ba:case qh:case Sn:return{byteLength:2,components:1};case Ul:case Nl:return{byteLength:2,components:4};case cs:case kl:case yn:return{byteLength:4,components:1};case $h:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function X1(n,t,e,i,s,a,o){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new et,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(F,T){return f?new OffscreenCanvas(F,T):Sa("canvas")}function m(F,T,q){let it=1;const at=Ot(F);if((at.width>q||at.height>q)&&(it=q/Math.max(at.width,at.height)),it<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const tt=Math.floor(it*at.width),Ft=Math.floor(it*at.height);d===void 0&&(d=v(tt,Ft));const gt=T?v(tt,Ft):d;return gt.width=tt,gt.height=Ft,gt.getContext("2d").drawImage(F,0,0,tt,Ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+tt+"x"+Ft+")."),gt}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),F;return F}function g(F){return F.generateMipmaps}function p(F){n.generateMipmap(F)}function y(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(F,T,q,it,at=!1){if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let tt=T;if(T===n.RED&&(q===n.FLOAT&&(tt=n.R32F),q===n.HALF_FLOAT&&(tt=n.R16F),q===n.UNSIGNED_BYTE&&(tt=n.R8)),T===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(tt=n.R8UI),q===n.UNSIGNED_SHORT&&(tt=n.R16UI),q===n.UNSIGNED_INT&&(tt=n.R32UI),q===n.BYTE&&(tt=n.R8I),q===n.SHORT&&(tt=n.R16I),q===n.INT&&(tt=n.R32I)),T===n.RG&&(q===n.FLOAT&&(tt=n.RG32F),q===n.HALF_FLOAT&&(tt=n.RG16F),q===n.UNSIGNED_BYTE&&(tt=n.RG8)),T===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(tt=n.RG8UI),q===n.UNSIGNED_SHORT&&(tt=n.RG16UI),q===n.UNSIGNED_INT&&(tt=n.RG32UI),q===n.BYTE&&(tt=n.RG8I),q===n.SHORT&&(tt=n.RG16I),q===n.INT&&(tt=n.RG32I)),T===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(tt=n.RGB8UI),q===n.UNSIGNED_SHORT&&(tt=n.RGB16UI),q===n.UNSIGNED_INT&&(tt=n.RGB32UI),q===n.BYTE&&(tt=n.RGB8I),q===n.SHORT&&(tt=n.RGB16I),q===n.INT&&(tt=n.RGB32I)),T===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(tt=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(tt=n.RGBA16UI),q===n.UNSIGNED_INT&&(tt=n.RGBA32UI),q===n.BYTE&&(tt=n.RGBA8I),q===n.SHORT&&(tt=n.RGBA16I),q===n.INT&&(tt=n.RGBA32I)),T===n.RGB&&q===n.UNSIGNED_INT_5_9_9_9_REV&&(tt=n.RGB9_E5),T===n.RGBA){const Ft=at?Hr:fe.getTransfer(it);q===n.FLOAT&&(tt=n.RGBA32F),q===n.HALF_FLOAT&&(tt=n.RGBA16F),q===n.UNSIGNED_BYTE&&(tt=Ft===ye?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(tt=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(tt=n.RGB5_A1)}return(tt===n.R16F||tt===n.R32F||tt===n.RG16F||tt===n.RG32F||tt===n.RGBA16F||tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function x(F,T){let q;return F?T===null||T===cs||T===Zs?q=n.DEPTH24_STENCIL8:T===yn?q=n.DEPTH32F_STENCIL8:T===ba&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===cs||T===Zs?q=n.DEPTH_COMPONENT24:T===yn?q=n.DEPTH_COMPONENT32F:T===ba&&(q=n.DEPTH_COMPONENT16),q}function C(F,T){return g(F)===!0||F.isFramebufferTexture&&F.minFilter!==bi&&F.minFilter!==Fi?Math.log2(Math.max(T.width,T.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?T.mipmaps.length:1}function A(F){const T=F.target;T.removeEventListener("dispose",A),E(T),T.isVideoTexture&&h.delete(T)}function M(F){const T=F.target;T.removeEventListener("dispose",M),b(T)}function E(F){const T=i.get(F);if(T.__webglInit===void 0)return;const q=F.source,it=u.get(q);if(it){const at=it[T.__cacheKey];at.usedTimes--,at.usedTimes===0&&S(F),Object.keys(it).length===0&&u.delete(q)}i.remove(F)}function S(F){const T=i.get(F);n.deleteTexture(T.__webglTexture);const q=F.source,it=u.get(q);delete it[T.__cacheKey],o.memory.textures--}function b(F){const T=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(T.__webglFramebuffer[it]))for(let at=0;at<T.__webglFramebuffer[it].length;at++)n.deleteFramebuffer(T.__webglFramebuffer[it][at]);else n.deleteFramebuffer(T.__webglFramebuffer[it]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[it])}else{if(Array.isArray(T.__webglFramebuffer))for(let it=0;it<T.__webglFramebuffer.length;it++)n.deleteFramebuffer(T.__webglFramebuffer[it]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let it=0;it<T.__webglColorRenderbuffer.length;it++)T.__webglColorRenderbuffer[it]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[it]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const q=F.textures;for(let it=0,at=q.length;it<at;it++){const tt=i.get(q[it]);tt.__webglTexture&&(n.deleteTexture(tt.__webglTexture),o.memory.textures--),i.remove(q[it])}i.remove(F)}let R=0;function U(){R=0}function D(){const F=R;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),R+=1,F}function N(F){const T=[];return T.push(F.wrapS),T.push(F.wrapT),T.push(F.wrapR||0),T.push(F.magFilter),T.push(F.minFilter),T.push(F.anisotropy),T.push(F.internalFormat),T.push(F.format),T.push(F.type),T.push(F.generateMipmaps),T.push(F.premultiplyAlpha),T.push(F.flipY),T.push(F.unpackAlignment),T.push(F.colorSpace),T.join()}function H(F,T){const q=i.get(F);if(F.isVideoTexture&&Bt(F),F.isRenderTargetTexture===!1&&F.version>0&&q.__version!==F.version){const it=F.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(q,F,T);return}}e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+T)}function Y(F,T){const q=i.get(F);if(F.version>0&&q.__version!==F.version){K(q,F,T);return}e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+T)}function J(F,T){const q=i.get(F);if(F.version>0&&q.__version!==F.version){K(q,F,T);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+T)}function X(F,T){const q=i.get(F);if(F.version>0&&q.__version!==F.version){rt(q,F,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+T)}const st={[Si]:n.REPEAT,[_n]:n.CLAMP_TO_EDGE,[il]:n.MIRRORED_REPEAT},dt={[bi]:n.NEAREST,[Dd]:n.NEAREST_MIPMAP_NEAREST,[Na]:n.NEAREST_MIPMAP_LINEAR,[Fi]:n.LINEAR,[Jr]:n.LINEAR_MIPMAP_NEAREST,[xn]:n.LINEAR_MIPMAP_LINEAR},Lt={[Ud]:n.NEVER,[Gd]:n.ALWAYS,[Nd]:n.LESS,[i0]:n.LEQUAL,[Od]:n.EQUAL,[Vd]:n.GEQUAL,[zd]:n.GREATER,[Bd]:n.NOTEQUAL};function qt(F,T){if(T.type===yn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Fi||T.magFilter===Jr||T.magFilter===Na||T.magFilter===xn||T.minFilter===Fi||T.minFilter===Jr||T.minFilter===Na||T.minFilter===xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,st[T.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,st[T.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,st[T.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,dt[T.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,dt[T.minFilter]),T.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,Lt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===bi||T.minFilter!==Na&&T.minFilter!==xn||T.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(F,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function oe(F,T){let q=!1;F.__webglInit===void 0&&(F.__webglInit=!0,T.addEventListener("dispose",A));const it=T.source;let at=u.get(it);at===void 0&&(at={},u.set(it,at));const tt=N(T);if(tt!==F.__cacheKey){at[tt]===void 0&&(at[tt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),at[tt].usedTimes++;const Ft=at[F.__cacheKey];Ft!==void 0&&(at[F.__cacheKey].usedTimes--,Ft.usedTimes===0&&S(T)),F.__cacheKey=tt,F.__webglTexture=at[tt].texture}return q}function K(F,T,q){let it=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(it=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(it=n.TEXTURE_3D);const at=oe(F,T),tt=T.source;e.bindTexture(it,F.__webglTexture,n.TEXTURE0+q);const Ft=i.get(tt);if(tt.version!==Ft.__version||at===!0){e.activeTexture(n.TEXTURE0+q);const gt=fe.getPrimaries(fe.workingColorSpace),bt=T.colorSpace===On?null:fe.getPrimaries(T.colorSpace),ue=T.colorSpace===On||gt===bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let ot=m(T.image,!1,s.maxTextureSize);ot=Re(T,ot);const wt=a.convert(T.format,T.colorSpace),Vt=a.convert(T.type);let Ht=w(T.internalFormat,wt,Vt,T.colorSpace,T.isVideoTexture);qt(it,T);let Et;const de=T.mipmaps,Kt=T.isVideoTexture!==!0,Ae=Ft.__version===void 0||at===!0,z=tt.dataReady,mt=C(T,ot);if(T.isDepthTexture)Ht=x(T.format===Js,T.type),Ae&&(Kt?e.texStorage2D(n.TEXTURE_2D,1,Ht,ot.width,ot.height):e.texImage2D(n.TEXTURE_2D,0,Ht,ot.width,ot.height,0,wt,Vt,null));else if(T.isDataTexture)if(de.length>0){Kt&&Ae&&e.texStorage2D(n.TEXTURE_2D,mt,Ht,de[0].width,de[0].height);for(let Z=0,nt=de.length;Z<nt;Z++)Et=de[Z],Kt?z&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,Et.width,Et.height,wt,Vt,Et.data):e.texImage2D(n.TEXTURE_2D,Z,Ht,Et.width,Et.height,0,wt,Vt,Et.data);T.generateMipmaps=!1}else Kt?(Ae&&e.texStorage2D(n.TEXTURE_2D,mt,Ht,ot.width,ot.height),z&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ot.width,ot.height,wt,Vt,ot.data)):e.texImage2D(n.TEXTURE_2D,0,Ht,ot.width,ot.height,0,wt,Vt,ot.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Kt&&Ae&&e.texStorage3D(n.TEXTURE_2D_ARRAY,mt,Ht,de[0].width,de[0].height,ot.depth);for(let Z=0,nt=de.length;Z<nt;Z++)if(Et=de[Z],T.format!==yi)if(wt!==null)if(Kt){if(z)if(T.layerUpdates.size>0){const Mt=oh(Et.width,Et.height,T.format,T.type);for(const xt of T.layerUpdates){const $t=Et.data.subarray(xt*Mt/Et.data.BYTES_PER_ELEMENT,(xt+1)*Mt/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,xt,Et.width,Et.height,1,wt,$t)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,Et.width,Et.height,ot.depth,wt,Et.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Z,Ht,Et.width,Et.height,ot.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Kt?z&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,Et.width,Et.height,ot.depth,wt,Vt,Et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Z,Ht,Et.width,Et.height,ot.depth,0,wt,Vt,Et.data)}else{Kt&&Ae&&e.texStorage2D(n.TEXTURE_2D,mt,Ht,de[0].width,de[0].height);for(let Z=0,nt=de.length;Z<nt;Z++)Et=de[Z],T.format!==yi?wt!==null?Kt?z&&e.compressedTexSubImage2D(n.TEXTURE_2D,Z,0,0,Et.width,Et.height,wt,Et.data):e.compressedTexImage2D(n.TEXTURE_2D,Z,Ht,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?z&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,Et.width,Et.height,wt,Vt,Et.data):e.texImage2D(n.TEXTURE_2D,Z,Ht,Et.width,Et.height,0,wt,Vt,Et.data)}else if(T.isDataArrayTexture)if(Kt){if(Ae&&e.texStorage3D(n.TEXTURE_2D_ARRAY,mt,Ht,ot.width,ot.height,ot.depth),z)if(T.layerUpdates.size>0){const Z=oh(ot.width,ot.height,T.format,T.type);for(const nt of T.layerUpdates){const Mt=ot.data.subarray(nt*Z/ot.data.BYTES_PER_ELEMENT,(nt+1)*Z/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,nt,ot.width,ot.height,1,wt,Vt,Mt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,wt,Vt,ot.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ht,ot.width,ot.height,ot.depth,0,wt,Vt,ot.data);else if(T.isData3DTexture)Kt?(Ae&&e.texStorage3D(n.TEXTURE_3D,mt,Ht,ot.width,ot.height,ot.depth),z&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,wt,Vt,ot.data)):e.texImage3D(n.TEXTURE_3D,0,Ht,ot.width,ot.height,ot.depth,0,wt,Vt,ot.data);else if(T.isFramebufferTexture){if(Ae)if(Kt)e.texStorage2D(n.TEXTURE_2D,mt,Ht,ot.width,ot.height);else{let Z=ot.width,nt=ot.height;for(let Mt=0;Mt<mt;Mt++)e.texImage2D(n.TEXTURE_2D,Mt,Ht,Z,nt,0,wt,Vt,null),Z>>=1,nt>>=1}}else if(de.length>0){if(Kt&&Ae){const Z=Ot(de[0]);e.texStorage2D(n.TEXTURE_2D,mt,Ht,Z.width,Z.height)}for(let Z=0,nt=de.length;Z<nt;Z++)Et=de[Z],Kt?z&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,wt,Vt,Et):e.texImage2D(n.TEXTURE_2D,Z,Ht,wt,Vt,Et);T.generateMipmaps=!1}else if(Kt){if(Ae){const Z=Ot(ot);e.texStorage2D(n.TEXTURE_2D,mt,Ht,Z.width,Z.height)}z&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,wt,Vt,ot)}else e.texImage2D(n.TEXTURE_2D,0,Ht,wt,Vt,ot);g(T)&&p(it),Ft.__version=tt.version,T.onUpdate&&T.onUpdate(T)}F.__version=T.version}function rt(F,T,q){if(T.image.length!==6)return;const it=oe(F,T),at=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+q);const tt=i.get(at);if(at.version!==tt.__version||it===!0){e.activeTexture(n.TEXTURE0+q);const Ft=fe.getPrimaries(fe.workingColorSpace),gt=T.colorSpace===On?null:fe.getPrimaries(T.colorSpace),bt=T.colorSpace===On||Ft===gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);const ue=T.isCompressedTexture||T.image[0].isCompressedTexture,ot=T.image[0]&&T.image[0].isDataTexture,wt=[];for(let nt=0;nt<6;nt++)!ue&&!ot?wt[nt]=m(T.image[nt],!0,s.maxCubemapSize):wt[nt]=ot?T.image[nt].image:T.image[nt],wt[nt]=Re(T,wt[nt]);const Vt=wt[0],Ht=a.convert(T.format,T.colorSpace),Et=a.convert(T.type),de=w(T.internalFormat,Ht,Et,T.colorSpace),Kt=T.isVideoTexture!==!0,Ae=tt.__version===void 0||it===!0,z=at.dataReady;let mt=C(T,Vt);qt(n.TEXTURE_CUBE_MAP,T);let Z;if(ue){Kt&&Ae&&e.texStorage2D(n.TEXTURE_CUBE_MAP,mt,de,Vt.width,Vt.height);for(let nt=0;nt<6;nt++){Z=wt[nt].mipmaps;for(let Mt=0;Mt<Z.length;Mt++){const xt=Z[Mt];T.format!==yi?Ht!==null?Kt?z&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt,0,0,xt.width,xt.height,Ht,xt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt,de,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt,0,0,xt.width,xt.height,Ht,Et,xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt,de,xt.width,xt.height,0,Ht,Et,xt.data)}}}else{if(Z=T.mipmaps,Kt&&Ae){Z.length>0&&mt++;const nt=Ot(wt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,mt,de,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(ot){Kt?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,wt[nt].width,wt[nt].height,Ht,Et,wt[nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,de,wt[nt].width,wt[nt].height,0,Ht,Et,wt[nt].data);for(let Mt=0;Mt<Z.length;Mt++){const $t=Z[Mt].image[nt].image;Kt?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt+1,0,0,$t.width,$t.height,Ht,Et,$t.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt+1,de,$t.width,$t.height,0,Ht,Et,$t.data)}}else{Kt?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Ht,Et,wt[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,de,Ht,Et,wt[nt]);for(let Mt=0;Mt<Z.length;Mt++){const xt=Z[Mt];Kt?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt+1,0,0,Ht,Et,xt.image[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt+1,de,Ht,Et,xt.image[nt])}}}g(T)&&p(n.TEXTURE_CUBE_MAP),tt.__version=at.version,T.onUpdate&&T.onUpdate(T)}F.__version=T.version}function At(F,T,q,it,at,tt){const Ft=a.convert(q.format,q.colorSpace),gt=a.convert(q.type),bt=w(q.internalFormat,Ft,gt,q.colorSpace),ue=i.get(T),ot=i.get(q);if(ot.__renderTarget=T,!ue.__hasExternalTextures){const wt=Math.max(1,T.width>>tt),Vt=Math.max(1,T.height>>tt);at===n.TEXTURE_3D||at===n.TEXTURE_2D_ARRAY?e.texImage3D(at,tt,bt,wt,Vt,T.depth,0,Ft,gt,null):e.texImage2D(at,tt,bt,wt,Vt,0,Ft,gt,null)}e.bindFramebuffer(n.FRAMEBUFFER,F),he(T)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,it,at,ot.__webglTexture,0,ce(T)):(at===n.TEXTURE_2D||at>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,it,at,ot.__webglTexture,tt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(F,T,q){if(n.bindRenderbuffer(n.RENDERBUFFER,F),T.depthBuffer){const it=T.depthTexture,at=it&&it.isDepthTexture?it.type:null,tt=x(T.stencilBuffer,at),Ft=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=ce(T);he(T)?r.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt,tt,T.width,T.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt,tt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,tt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ft,n.RENDERBUFFER,F)}else{const it=T.textures;for(let at=0;at<it.length;at++){const tt=it[at],Ft=a.convert(tt.format,tt.colorSpace),gt=a.convert(tt.type),bt=w(tt.internalFormat,Ft,gt,tt.colorSpace),ue=ce(T);q&&he(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,bt,T.width,T.height):he(T)?r.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,bt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,bt,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function St(F,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,F),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const it=i.get(T.depthTexture);it.__renderTarget=T,(!it.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),H(T.depthTexture,0);const at=it.__webglTexture,tt=ce(T);if(T.depthTexture.format===zs)he(T)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0);else if(T.depthTexture.format===Js)he(T)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function Dt(F){const T=i.get(F),q=F.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==F.depthTexture){const it=F.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),it){const at=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,it.removeEventListener("dispose",at)};it.addEventListener("dispose",at),T.__depthDisposeCallback=at}T.__boundDepthTexture=it}if(F.depthTexture&&!T.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");St(T.__webglFramebuffer,F)}else if(q){T.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[it]),T.__webglDepthbuffer[it]===void 0)T.__webglDepthbuffer[it]=n.createRenderbuffer(),ct(T.__webglDepthbuffer[it],F,!1);else{const at=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=T.__webglDepthbuffer[it];n.bindRenderbuffer(n.RENDERBUFFER,tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ct(T.__webglDepthbuffer,F,!1);else{const it=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,at=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,at),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,at)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function kt(F,T,q){const it=i.get(F);T!==void 0&&At(it.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&Dt(F)}function le(F){const T=F.texture,q=i.get(F),it=i.get(T);F.addEventListener("dispose",M);const at=F.textures,tt=F.isWebGLCubeRenderTarget===!0,Ft=at.length>1;if(Ft||(it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture()),it.__version=T.version,o.memory.textures++),tt){q.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer[gt]=[];for(let bt=0;bt<T.mipmaps.length;bt++)q.__webglFramebuffer[gt][bt]=n.createFramebuffer()}else q.__webglFramebuffer[gt]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer=[];for(let gt=0;gt<T.mipmaps.length;gt++)q.__webglFramebuffer[gt]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Ft)for(let gt=0,bt=at.length;gt<bt;gt++){const ue=i.get(at[gt]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),o.memory.textures++)}if(F.samples>0&&he(F)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let gt=0;gt<at.length;gt++){const bt=at[gt];q.__webglColorRenderbuffer[gt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[gt]);const ue=a.convert(bt.format,bt.colorSpace),ot=a.convert(bt.type),wt=w(bt.internalFormat,ue,ot,bt.colorSpace,F.isXRRenderTarget===!0),Vt=ce(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt,wt,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,q.__webglColorRenderbuffer[gt])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),ct(q.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(tt){e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture),qt(n.TEXTURE_CUBE_MAP,T);for(let gt=0;gt<6;gt++)if(T.mipmaps&&T.mipmaps.length>0)for(let bt=0;bt<T.mipmaps.length;bt++)At(q.__webglFramebuffer[gt][bt],F,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,bt);else At(q.__webglFramebuffer[gt],F,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);g(T)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ft){for(let gt=0,bt=at.length;gt<bt;gt++){const ue=at[gt],ot=i.get(ue);e.bindTexture(n.TEXTURE_2D,ot.__webglTexture),qt(n.TEXTURE_2D,ue),At(q.__webglFramebuffer,F,ue,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,0),g(ue)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let gt=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(gt=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(gt,it.__webglTexture),qt(gt,T),T.mipmaps&&T.mipmaps.length>0)for(let bt=0;bt<T.mipmaps.length;bt++)At(q.__webglFramebuffer[bt],F,T,n.COLOR_ATTACHMENT0,gt,bt);else At(q.__webglFramebuffer,F,T,n.COLOR_ATTACHMENT0,gt,0);g(T)&&p(gt),e.unbindTexture()}F.depthBuffer&&Dt(F)}function Jt(F){const T=F.textures;for(let q=0,it=T.length;q<it;q++){const at=T[q];if(g(at)){const tt=y(F),Ft=i.get(at).__webglTexture;e.bindTexture(tt,Ft),p(tt),e.unbindTexture()}}}const Fe=[],G=[];function Ai(F){if(F.samples>0){if(he(F)===!1){const T=F.textures,q=F.width,it=F.height;let at=n.COLOR_BUFFER_BIT;const tt=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ft=i.get(F),gt=T.length>1;if(gt)for(let bt=0;bt<T.length;bt++)e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let bt=0;bt<T.length;bt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(at|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(at|=n.STENCIL_BUFFER_BIT)),gt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ft.__webglColorRenderbuffer[bt]);const ue=i.get(T[bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ue,0)}n.blitFramebuffer(0,0,q,it,0,0,q,it,at,n.NEAREST),l===!0&&(Fe.length=0,G.length=0,Fe.push(n.COLOR_ATTACHMENT0+bt),F.depthBuffer&&F.resolveDepthBuffer===!1&&(Fe.push(tt),G.push(tt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,G)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Fe))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),gt)for(let bt=0;bt<T.length;bt++){e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,Ft.__webglColorRenderbuffer[bt]);const ue=i.get(T[bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,ue,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&l){const T=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function ce(F){return Math.min(s.maxSamples,F.samples)}function he(F){const T=i.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Bt(F){const T=o.render.frame;h.get(F)!==T&&(h.set(F,T),F.update())}function Re(F,T){const q=F.colorSpace,it=F.format,at=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||q!==ta&&q!==On&&(fe.getTransfer(q)===ye?(it!==yi||at!==En)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),T}function Ot(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=U,this.setTexture2D=H,this.setTexture2DArray=Y,this.setTexture3D=J,this.setTextureCube=X,this.rebindTextures=kt,this.setupRenderTarget=le,this.updateRenderTargetMipmap=Jt,this.updateMultisampleRenderTarget=Ai,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=At,this.useMultisampledRTT=he}function q1(n,t){function e(i,s=On){let a;const o=fe.getTransfer(s);if(i===En)return n.UNSIGNED_BYTE;if(i===Ul)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Nl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$h)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Xh)return n.BYTE;if(i===qh)return n.SHORT;if(i===ba)return n.UNSIGNED_SHORT;if(i===kl)return n.INT;if(i===cs)return n.UNSIGNED_INT;if(i===yn)return n.FLOAT;if(i===Sn)return n.HALF_FLOAT;if(i===jh)return n.ALPHA;if(i===Zh)return n.RGB;if(i===yi)return n.RGBA;if(i===Jh)return n.LUMINANCE;if(i===Kh)return n.LUMINANCE_ALPHA;if(i===zs)return n.DEPTH_COMPONENT;if(i===Js)return n.DEPTH_STENCIL;if(i===Qh)return n.RED;if(i===Ol)return n.RED_INTEGER;if(i===t0)return n.RG;if(i===zl)return n.RG_INTEGER;if(i===Bl)return n.RGBA_INTEGER;if(i===yr||i===Mr||i===br||i===Sr)if(o===ye)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===yr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Mr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===br)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Sr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===yr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Mr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===br)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Sr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===nl||i===sl||i===al||i===rl)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===nl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===sl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===al)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===rl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ol||i===ll||i===cl)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===ol||i===ll)return o===ye?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===cl)return o===ye?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===hl||i===dl||i===ul||i===fl||i===pl||i===ml||i===gl||i===vl||i===_l||i===xl||i===yl||i===Ml||i===bl||i===Sl)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===hl)return o===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dl)return o===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ul)return o===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fl)return o===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===pl)return o===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ml)return o===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gl)return o===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vl)return o===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_l)return o===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xl)return o===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yl)return o===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ml)return o===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===bl)return o===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sl)return o===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wr||i===wl||i===El)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===wr)return o===ye?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===El)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===e0||i===Al||i===Tl||i===Cl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===wr)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Al)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Tl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Cl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class $1 extends xi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ut extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const j1={type:"move"};class Ao{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,a=null,o=null;const r=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const m of t.hand.values()){const g=e.getJointPose(m,i),p=this._getHandJoint(c,m);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,v=.005;c.inputState.pinching&&u>f+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(j1)))}return r!==null&&(r.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ut;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Z1=`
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

}`;class K1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new Ke,a=t.properties.get(s);a.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new se({vertexShader:Z1,fragmentShader:J1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Q(new zt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Q1 extends us{constructor(t,e){super();const i=this;let s=null,a=1,o=null,r="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,v=null;const m=new K1,g=e.getContextAttributes();let p=null,y=null;const w=[],x=[],C=new et;let A=null;const M=new xi;M.viewport=new Yt;const E=new xi;E.viewport=new Yt;const S=[M,E],b=new $1;let R=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let rt=w[K];return rt===void 0&&(rt=new Ao,w[K]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(K){let rt=w[K];return rt===void 0&&(rt=new Ao,w[K]=rt),rt.getGripSpace()},this.getHand=function(K){let rt=w[K];return rt===void 0&&(rt=new Ao,w[K]=rt),rt.getHandSpace()};function D(K){const rt=x.indexOf(K.inputSource);if(rt===-1)return;const At=w[rt];At!==void 0&&(At.update(K.inputSource,K.frame,c||o),At.dispatchEvent({type:K.type,data:K.inputSource}))}function N(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",H);for(let K=0;K<w.length;K++){const rt=x[K];rt!==null&&(x[K]=null,w[K].disconnect(rt))}R=null,U=null,m.reset(),t.setRenderTarget(p),f=null,u=null,d=null,s=null,y=null,oe.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",N),s.addEventListener("inputsourceschange",H),g.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){const rt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new qi(f.framebufferWidth,f.framebufferHeight,{format:yi,type:En,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let rt=null,At=null,ct=null;g.depth&&(ct=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=g.stencil?Js:zs,At=g.stencil?Zs:cs);const St={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:a};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(St),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new qi(u.textureWidth,u.textureHeight,{format:yi,type:En,depthTexture:new p0(u.textureWidth,u.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(r),oe.setContext(s),oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(K){for(let rt=0;rt<K.removed.length;rt++){const At=K.removed[rt],ct=x.indexOf(At);ct>=0&&(x[ct]=null,w[ct].disconnect(At))}for(let rt=0;rt<K.added.length;rt++){const At=K.added[rt];let ct=x.indexOf(At);if(ct===-1){for(let Dt=0;Dt<w.length;Dt++)if(Dt>=x.length){x.push(At),ct=Dt;break}else if(x[Dt]===null){x[Dt]=At,ct=Dt;break}if(ct===-1)break}const St=w[ct];St&&St.connect(At)}}const Y=new I,J=new I;function X(K,rt,At){Y.setFromMatrixPosition(rt.matrixWorld),J.setFromMatrixPosition(At.matrixWorld);const ct=Y.distanceTo(J),St=rt.projectionMatrix.elements,Dt=At.projectionMatrix.elements,kt=St[14]/(St[10]-1),le=St[14]/(St[10]+1),Jt=(St[9]+1)/St[5],Fe=(St[9]-1)/St[5],G=(St[8]-1)/St[0],Ai=(Dt[8]+1)/Dt[0],ce=kt*G,he=kt*Ai,Bt=ct/(-G+Ai),Re=Bt*-G;if(rt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Re),K.translateZ(Bt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),St[10]===-1)K.projectionMatrix.copy(rt.projectionMatrix),K.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const Ot=kt+Bt,F=le+Bt,T=ce-Re,q=he+(ct-Re),it=Jt*le/F*Ot,at=Fe*le/F*Ot;K.projectionMatrix.makePerspective(T,q,it,at,Ot,F),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function st(K,rt){rt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(rt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let rt=K.near,At=K.far;m.texture!==null&&(m.depthNear>0&&(rt=m.depthNear),m.depthFar>0&&(At=m.depthFar)),b.near=E.near=M.near=rt,b.far=E.far=M.far=At,(R!==b.near||U!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),R=b.near,U=b.far),M.layers.mask=K.layers.mask|2,E.layers.mask=K.layers.mask|4,b.layers.mask=M.layers.mask|E.layers.mask;const ct=K.parent,St=b.cameras;st(b,ct);for(let Dt=0;Dt<St.length;Dt++)st(St[Dt],ct);St.length===2?X(b,M,E):b.projectionMatrix.copy(M.projectionMatrix),dt(K,b,ct)};function dt(K,rt,At){At===null?K.matrix.copy(rt.matrixWorld):(K.matrix.copy(At.matrixWorld),K.matrix.invert(),K.matrix.multiply(rt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(rt.projectionMatrix),K.projectionMatrixInverse.copy(rt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Rl*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(b)};let Lt=null;function qt(K,rt){if(h=rt.getViewerPose(c||o),v=rt,h!==null){const At=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let ct=!1;At.length!==b.cameras.length&&(b.cameras.length=0,ct=!0);for(let Dt=0;Dt<At.length;Dt++){const kt=At[Dt];let le=null;if(f!==null)le=f.getViewport(kt);else{const Fe=d.getViewSubImage(u,kt);le=Fe.viewport,Dt===0&&(t.setRenderTargetTextures(y,Fe.colorTexture,u.ignoreDepthValues?void 0:Fe.depthStencilTexture),t.setRenderTarget(y))}let Jt=S[Dt];Jt===void 0&&(Jt=new xi,Jt.layers.enable(Dt),Jt.viewport=new Yt,S[Dt]=Jt),Jt.matrix.fromArray(kt.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(kt.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(le.x,le.y,le.width,le.height),Dt===0&&(b.matrix.copy(Jt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ct===!0&&b.cameras.push(Jt)}const St=s.enabledFeatures;if(St&&St.includes("depth-sensing")){const Dt=d.getDepthInformation(At[0]);Dt&&Dt.isValid&&Dt.texture&&m.init(t,Dt,s.renderState)}}for(let At=0;At<w.length;At++){const ct=x[At],St=w[At];ct!==null&&St!==void 0&&St.update(ct,rt,c||o)}Lt&&Lt(K,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),v=null}const oe=new f0;oe.setAnimationLoop(qt),this.setAnimationLoop=function(K){Lt=K},this.dispose=function(){}}}const Qn=new ci,tg=new Ee;function eg(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,h0(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,w,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?a(g,p):p.isMeshToonMaterial?(a(g,p),d(g,p)):p.isMeshPhongMaterial?(a(g,p),h(g,p)):p.isMeshStandardMaterial?(a(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,x)):p.isMeshMatcapMaterial?(a(g,p),v(g,p)):p.isMeshDepthMaterial?a(g,p):p.isMeshDistanceMaterial?(a(g,p),m(g,p)):p.isMeshNormalMaterial?a(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&r(g,p)):p.isPointsMaterial?l(g,p,y,w):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===hi&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===hi&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const y=t.get(p),w=y.envMap,x=y.envMapRotation;w&&(g.envMap.value=w,Qn.copy(x),Qn.x*=-1,Qn.y*=-1,Qn.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Qn.y*=-1,Qn.z*=-1),g.envMapRotation.value.setFromMatrix4(tg.makeRotationFromEuler(Qn)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function r(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,w){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=w*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hi&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,p){p.matcap&&(g.matcap.value=p.matcap)}function m(g,p){const y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ig(n,t,e,i){let s={},a={},o=[];const r=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,w){const x=w.program;i.uniformBlockBinding(y,x)}function c(y,w){let x=s[y.id];x===void 0&&(v(y),x=h(y),s[y.id]=x,y.addEventListener("dispose",g));const C=w.program;i.updateUBOMapping(y,C);const A=t.render.frame;a[y.id]!==A&&(u(y),a[y.id]=A)}function h(y){const w=d();y.__bindingPointIndex=w;const x=n.createBuffer(),C=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,C,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,x),x}function d(){for(let y=0;y<r;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const w=s[y.id],x=y.uniforms,C=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let A=0,M=x.length;A<M;A++){const E=Array.isArray(x[A])?x[A]:[x[A]];for(let S=0,b=E.length;S<b;S++){const R=E[S];if(f(R,A,S,C)===!0){const U=R.__offset,D=Array.isArray(R.value)?R.value:[R.value];let N=0;for(let H=0;H<D.length;H++){const Y=D[H],J=m(Y);typeof Y=="number"||typeof Y=="boolean"?(R.__data[0]=Y,n.bufferSubData(n.UNIFORM_BUFFER,U+N,R.__data)):Y.isMatrix3?(R.__data[0]=Y.elements[0],R.__data[1]=Y.elements[1],R.__data[2]=Y.elements[2],R.__data[3]=0,R.__data[4]=Y.elements[3],R.__data[5]=Y.elements[4],R.__data[6]=Y.elements[5],R.__data[7]=0,R.__data[8]=Y.elements[6],R.__data[9]=Y.elements[7],R.__data[10]=Y.elements[8],R.__data[11]=0):(Y.toArray(R.__data,N),N+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,w,x,C){const A=y.value,M=w+"_"+x;if(C[M]===void 0)return typeof A=="number"||typeof A=="boolean"?C[M]=A:C[M]=A.clone(),!0;{const E=C[M];if(typeof A=="number"||typeof A=="boolean"){if(E!==A)return C[M]=A,!0}else if(E.equals(A)===!1)return E.copy(A),!0}return!1}function v(y){const w=y.uniforms;let x=0;const C=16;for(let M=0,E=w.length;M<E;M++){const S=Array.isArray(w[M])?w[M]:[w[M]];for(let b=0,R=S.length;b<R;b++){const U=S[b],D=Array.isArray(U.value)?U.value:[U.value];for(let N=0,H=D.length;N<H;N++){const Y=D[N],J=m(Y),X=x%C,st=X%J.boundary,dt=X+st;x+=st,dt!==0&&C-dt<J.storage&&(x+=C-dt),U.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=J.storage}}}const A=x%C;return A>0&&(x+=C-A),y.__size=x,y.__cache={},this}function m(y){const w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=48,w.storage=48):y.isMatrix4?(w.boundary=64,w.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),w}function g(y){const w=y.target;w.removeEventListener("dispose",g);const x=o.indexOf(w.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete a[w.id]}function p(){for(const y in s)n.deleteBuffer(s[y]);o=[],s={},a={}}return{bind:l,update:c,dispose:p}}class ng{constructor(t={}){const{canvas:e=Yd(),context:i=null,depth:s=!0,stencil:a=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const v=new Uint32Array(4),m=new Int32Array(4);let g=null,p=null;const y=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=li,this.toneMapping=Bn,this.toneMappingExposure=1;const x=this;let C=!1,A=0,M=0,E=null,S=-1,b=null;const R=new Yt,U=new Yt;let D=null;const N=new ht(0);let H=0,Y=e.width,J=e.height,X=1,st=null,dt=null;const Lt=new Yt(0,0,Y,J),qt=new Yt(0,0,Y,J);let oe=!1;const K=new Hl;let rt=!1,At=!1;const ct=new Ee,St=new Ee,Dt=new I,kt=new Yt,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Jt=!1;function Fe(){return E===null?X:1}let G=i;function Ai(P,B){return e.getContext(P,B)}try{const P={alpha:!0,depth:s,stencil:a,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Il}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),G===null){const B="webgl2";if(G=Ai(B,P),G===null)throw Ai(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let ce,he,Bt,Re,Ot,F,T,q,it,at,tt,Ft,gt,bt,ue,ot,wt,Vt,Ht,Et,de,Kt,Ae,z;function mt(){ce=new lm(G),ce.init(),Kt=new q1(G,ce),he=new im(G,ce,t,Kt),Bt=new W1(G,ce),he.reverseDepthBuffer&&u&&Bt.buffers.depth.setReversed(!0),Re=new dm(G),Ot=new P1,F=new X1(G,ce,Bt,Ot,he,Kt,Re),T=new sm(x),q=new om(x),it=new vu(G),Ae=new tm(G,it),at=new cm(G,it,Re,Ae),tt=new fm(G,at,it,Re),Ht=new um(G,he,F),ot=new nm(Ot),Ft=new C1(x,T,q,ce,he,Ae,ot),gt=new eg(x,Ot),bt=new L1,ue=new N1(ce),Vt=new Qp(x,T,q,Bt,tt,f,l),wt=new G1(x,tt,he),z=new ig(G,Re,he,Bt),Et=new em(G,ce,Re),de=new hm(G,ce,Re),Re.programs=Ft.programs,x.capabilities=he,x.extensions=ce,x.properties=Ot,x.renderLists=bt,x.shadowMap=wt,x.state=Bt,x.info=Re}mt();const Z=new Q1(x,G);this.xr=Z,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const P=ce.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=ce.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(P){P!==void 0&&(X=P,this.setSize(Y,J,!1))},this.getSize=function(P){return P.set(Y,J)},this.setSize=function(P,B,$=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=P,J=B,e.width=Math.floor(P*X),e.height=Math.floor(B*X),$===!0&&(e.style.width=P+"px",e.style.height=B+"px"),this.setViewport(0,0,P,B)},this.getDrawingBufferSize=function(P){return P.set(Y*X,J*X).floor()},this.setDrawingBufferSize=function(P,B,$){Y=P,J=B,X=$,e.width=Math.floor(P*$),e.height=Math.floor(B*$),this.setViewport(0,0,P,B)},this.getCurrentViewport=function(P){return P.copy(R)},this.getViewport=function(P){return P.copy(Lt)},this.setViewport=function(P,B,$,j){P.isVector4?Lt.set(P.x,P.y,P.z,P.w):Lt.set(P,B,$,j),Bt.viewport(R.copy(Lt).multiplyScalar(X).round())},this.getScissor=function(P){return P.copy(qt)},this.setScissor=function(P,B,$,j){P.isVector4?qt.set(P.x,P.y,P.z,P.w):qt.set(P,B,$,j),Bt.scissor(U.copy(qt).multiplyScalar(X).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(P){Bt.setScissorTest(oe=P)},this.setOpaqueSort=function(P){st=P},this.setTransparentSort=function(P){dt=P},this.getClearColor=function(P){return P.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor.apply(Vt,arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha.apply(Vt,arguments)},this.clear=function(P=!0,B=!0,$=!0){let j=0;if(P){let V=!1;if(E!==null){const lt=E.texture.format;V=lt===Bl||lt===zl||lt===Ol}if(V){const lt=E.texture.type,yt=lt===En||lt===cs||lt===ba||lt===Zs||lt===Ul||lt===Nl,Ct=Vt.getClearColor(),Pt=Vt.getClearAlpha(),Wt=Ct.r,jt=Ct.g,Rt=Ct.b;yt?(v[0]=Wt,v[1]=jt,v[2]=Rt,v[3]=Pt,G.clearBufferuiv(G.COLOR,0,v)):(m[0]=Wt,m[1]=jt,m[2]=Rt,m[3]=Pt,G.clearBufferiv(G.COLOR,0,m))}else j|=G.COLOR_BUFFER_BIT}B&&(j|=G.DEPTH_BUFFER_BIT),$&&(j|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),bt.dispose(),ue.dispose(),Ot.dispose(),T.dispose(),q.dispose(),tt.dispose(),Ae.dispose(),z.dispose(),Ft.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",nc),Z.removeEventListener("sessionend",sc),Yn.stop()};function nt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const P=Re.autoReset,B=wt.enabled,$=wt.autoUpdate,j=wt.needsUpdate,V=wt.type;mt(),Re.autoReset=P,wt.enabled=B,wt.autoUpdate=$,wt.needsUpdate=j,wt.type=V}function xt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function $t(P){const B=P.target;B.removeEventListener("dispose",$t),ke(B)}function ke(P){Qe(P),Ot.remove(P)}function Qe(P){const B=Ot.get(P).programs;B!==void 0&&(B.forEach(function($){Ft.releaseProgram($)}),P.isShaderMaterial&&Ft.releaseShaderCache(P))}this.renderBufferDirect=function(P,B,$,j,V,lt){B===null&&(B=le);const yt=V.isMesh&&V.matrixWorld.determinant()<0,Ct=W0(P,B,$,j,V);Bt.setMaterial(j,yt);let Pt=$.index,Wt=1;if(j.wireframe===!0){if(Pt=at.getWireframeAttribute($),Pt===void 0)return;Wt=2}const jt=$.drawRange,Rt=$.attributes.position;let pe=jt.start*Wt,Te=(jt.start+jt.count)*Wt;lt!==null&&(pe=Math.max(pe,lt.start*Wt),Te=Math.min(Te,(lt.start+lt.count)*Wt)),Pt!==null?(pe=Math.max(pe,0),Te=Math.min(Te,Pt.count)):Rt!=null&&(pe=Math.max(pe,0),Te=Math.min(Te,Rt.count));const Le=Te-pe;if(Le<0||Le===1/0)return;Ae.setup(V,j,Ct,$,Pt);let di,ve=Et;if(Pt!==null&&(di=it.get(Pt),ve=de,ve.setIndex(di)),V.isMesh)j.wireframe===!0?(Bt.setLineWidth(j.wireframeLinewidth*Fe()),ve.setMode(G.LINES)):ve.setMode(G.TRIANGLES);else if(V.isLine){let It=j.linewidth;It===void 0&&(It=1),Bt.setLineWidth(It*Fe()),V.isLineSegments?ve.setMode(G.LINES):V.isLineLoop?ve.setMode(G.LINE_LOOP):ve.setMode(G.LINE_STRIP)}else V.isPoints?ve.setMode(G.POINTS):V.isSprite&&ve.setMode(G.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)ve.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))ve.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const It=V._multiDrawStarts,on=V._multiDrawCounts,_e=V._multiDrawCount,Ui=Pt?it.get(Pt).bytesPerElement:1,fs=Ot.get(j).currentProgram.getUniforms();for(let pi=0;pi<_e;pi++)fs.setValue(G,"_gl_DrawID",pi),ve.render(It[pi]/Ui,on[pi])}else if(V.isInstancedMesh)ve.renderInstances(pe,Le,V.count);else if($.isInstancedBufferGeometry){const It=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,on=Math.min($.instanceCount,It);ve.renderInstances(pe,Le,on)}else ve.render(pe,Le)};function xe(P,B,$){P.transparent===!0&&P.side===Pe&&P.forceSinglePass===!1?(P.side=hi,P.needsUpdate=!0,Ia(P,B,$),P.side=Gn,P.needsUpdate=!0,Ia(P,B,$),P.side=Pe):Ia(P,B,$)}this.compile=function(P,B,$=null){$===null&&($=P),p=ue.get($),p.init(B),w.push(p),$.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),P!==$&&P.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();const j=new Set;return P.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const lt=V.material;if(lt)if(Array.isArray(lt))for(let yt=0;yt<lt.length;yt++){const Ct=lt[yt];xe(Ct,$,V),j.add(Ct)}else xe(lt,$,V),j.add(lt)}),w.pop(),p=null,j},this.compileAsync=function(P,B,$=null){const j=this.compile(P,B,$);return new Promise(V=>{function lt(){if(j.forEach(function(yt){Ot.get(yt).currentProgram.isReady()&&j.delete(yt)}),j.size===0){V(P);return}setTimeout(lt,10)}ce.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let ki=null;function rn(P){ki&&ki(P)}function nc(){Yn.stop()}function sc(){Yn.start()}const Yn=new f0;Yn.setAnimationLoop(rn),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(P){ki=P,Z.setAnimationLoop(P),P===null?Yn.stop():Yn.start()},Z.addEventListener("sessionstart",nc),Z.addEventListener("sessionend",sc),this.render=function(P,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(B),B=Z.getCamera()),P.isScene===!0&&P.onBeforeRender(x,P,B,E),p=ue.get(P,w.length),p.init(B),w.push(p),St.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),K.setFromProjectionMatrix(St),At=this.localClippingEnabled,rt=ot.init(this.clippingPlanes,At),g=bt.get(P,y.length),g.init(),y.push(g),Z.enabled===!0&&Z.isPresenting===!0){const lt=x.xr.getDepthSensingMesh();lt!==null&&jr(lt,B,-1/0,x.sortObjects)}jr(P,B,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(st,dt),Jt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Jt&&Vt.addToRenderList(g,P),this.info.render.frame++,rt===!0&&ot.beginShadows();const $=p.state.shadowsArray;wt.render($,P,B),rt===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=g.opaque,V=g.transmissive;if(p.setupLights(),B.isArrayCamera){const lt=B.cameras;if(V.length>0)for(let yt=0,Ct=lt.length;yt<Ct;yt++){const Pt=lt[yt];rc(j,V,P,Pt)}Jt&&Vt.render(P);for(let yt=0,Ct=lt.length;yt<Ct;yt++){const Pt=lt[yt];ac(g,P,Pt,Pt.viewport)}}else V.length>0&&rc(j,V,P,B),Jt&&Vt.render(P),ac(g,P,B);E!==null&&(F.updateMultisampleRenderTarget(E),F.updateRenderTargetMipmap(E)),P.isScene===!0&&P.onAfterRender(x,P,B),Ae.resetDefaultState(),S=-1,b=null,w.pop(),w.length>0?(p=w[w.length-1],rt===!0&&ot.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function jr(P,B,$,j){if(P.visible===!1)return;if(P.layers.test(B.layers)){if(P.isGroup)$=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(B);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||K.intersectsSprite(P)){j&&kt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(St);const yt=tt.update(P),Ct=P.material;Ct.visible&&g.push(P,yt,Ct,$,kt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||K.intersectsObject(P))){const yt=tt.update(P),Ct=P.material;if(j&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),kt.copy(P.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),kt.copy(yt.boundingSphere.center)),kt.applyMatrix4(P.matrixWorld).applyMatrix4(St)),Array.isArray(Ct)){const Pt=yt.groups;for(let Wt=0,jt=Pt.length;Wt<jt;Wt++){const Rt=Pt[Wt],pe=Ct[Rt.materialIndex];pe&&pe.visible&&g.push(P,yt,pe,$,kt.z,Rt)}}else Ct.visible&&g.push(P,yt,Ct,$,kt.z,null)}}const lt=P.children;for(let yt=0,Ct=lt.length;yt<Ct;yt++)jr(lt[yt],B,$,j)}function ac(P,B,$,j){const V=P.opaque,lt=P.transmissive,yt=P.transparent;p.setupLightsView($),rt===!0&&ot.setGlobalState(x.clippingPlanes,$),j&&Bt.viewport(R.copy(j)),V.length>0&&Fa(V,B,$),lt.length>0&&Fa(lt,B,$),yt.length>0&&Fa(yt,B,$),Bt.buffers.depth.setTest(!0),Bt.buffers.depth.setMask(!0),Bt.buffers.color.setMask(!0),Bt.setPolygonOffset(!1)}function rc(P,B,$,j){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new qi(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?Sn:En,minFilter:xn,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace}));const lt=p.state.transmissionRenderTarget[j.id],yt=j.viewport||R;lt.setSize(yt.z,yt.w);const Ct=x.getRenderTarget();x.setRenderTarget(lt),x.getClearColor(N),H=x.getClearAlpha(),H<1&&x.setClearColor(16777215,.5),x.clear(),Jt&&Vt.render($);const Pt=x.toneMapping;x.toneMapping=Bn;const Wt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),rt===!0&&ot.setGlobalState(x.clippingPlanes,j),Fa(P,$,j),F.updateMultisampleRenderTarget(lt),F.updateRenderTargetMipmap(lt),ce.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let Rt=0,pe=B.length;Rt<pe;Rt++){const Te=B[Rt],Le=Te.object,di=Te.geometry,ve=Te.material,It=Te.group;if(ve.side===Pe&&Le.layers.test(j.layers)){const on=ve.side;ve.side=hi,ve.needsUpdate=!0,oc(Le,$,j,di,ve,It),ve.side=on,ve.needsUpdate=!0,jt=!0}}jt===!0&&(F.updateMultisampleRenderTarget(lt),F.updateRenderTargetMipmap(lt))}x.setRenderTarget(Ct),x.setClearColor(N,H),Wt!==void 0&&(j.viewport=Wt),x.toneMapping=Pt}function Fa(P,B,$){const j=B.isScene===!0?B.overrideMaterial:null;for(let V=0,lt=P.length;V<lt;V++){const yt=P[V],Ct=yt.object,Pt=yt.geometry,Wt=j===null?yt.material:j,jt=yt.group;Ct.layers.test($.layers)&&oc(Ct,B,$,Pt,Wt,jt)}}function oc(P,B,$,j,V,lt){P.onBeforeRender(x,B,$,j,V,lt),P.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),V.onBeforeRender(x,B,$,j,P,lt),V.transparent===!0&&V.side===Pe&&V.forceSinglePass===!1?(V.side=hi,V.needsUpdate=!0,x.renderBufferDirect($,B,j,V,P,lt),V.side=Gn,V.needsUpdate=!0,x.renderBufferDirect($,B,j,V,P,lt),V.side=Pe):x.renderBufferDirect($,B,j,V,P,lt),P.onAfterRender(x,B,$,j,V,lt)}function Ia(P,B,$){B.isScene!==!0&&(B=le);const j=Ot.get(P),V=p.state.lights,lt=p.state.shadowsArray,yt=V.state.version,Ct=Ft.getParameters(P,V.state,lt,B,$),Pt=Ft.getProgramCacheKey(Ct);let Wt=j.programs;j.environment=P.isMeshStandardMaterial?B.environment:null,j.fog=B.fog,j.envMap=(P.isMeshStandardMaterial?q:T).get(P.envMap||j.environment),j.envMapRotation=j.environment!==null&&P.envMap===null?B.environmentRotation:P.envMapRotation,Wt===void 0&&(P.addEventListener("dispose",$t),Wt=new Map,j.programs=Wt);let jt=Wt.get(Pt);if(jt!==void 0){if(j.currentProgram===jt&&j.lightsStateVersion===yt)return cc(P,Ct),jt}else Ct.uniforms=Ft.getUniforms(P),P.onBeforeCompile(Ct,x),jt=Ft.acquireProgram(Ct,Pt),Wt.set(Pt,jt),j.uniforms=Ct.uniforms;const Rt=j.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Rt.clippingPlanes=ot.uniform),cc(P,Ct),j.needsLights=X0(P),j.lightsStateVersion=yt,j.needsLights&&(Rt.ambientLightColor.value=V.state.ambient,Rt.lightProbe.value=V.state.probe,Rt.directionalLights.value=V.state.directional,Rt.directionalLightShadows.value=V.state.directionalShadow,Rt.spotLights.value=V.state.spot,Rt.spotLightShadows.value=V.state.spotShadow,Rt.rectAreaLights.value=V.state.rectArea,Rt.ltc_1.value=V.state.rectAreaLTC1,Rt.ltc_2.value=V.state.rectAreaLTC2,Rt.pointLights.value=V.state.point,Rt.pointLightShadows.value=V.state.pointShadow,Rt.hemisphereLights.value=V.state.hemi,Rt.directionalShadowMap.value=V.state.directionalShadowMap,Rt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Rt.spotShadowMap.value=V.state.spotShadowMap,Rt.spotLightMatrix.value=V.state.spotLightMatrix,Rt.spotLightMap.value=V.state.spotLightMap,Rt.pointShadowMap.value=V.state.pointShadowMap,Rt.pointShadowMatrix.value=V.state.pointShadowMatrix),j.currentProgram=jt,j.uniformsList=null,jt}function lc(P){if(P.uniformsList===null){const B=P.currentProgram.getUniforms();P.uniformsList=Ar.seqWithValue(B.seq,P.uniforms)}return P.uniformsList}function cc(P,B){const $=Ot.get(P);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function W0(P,B,$,j,V){B.isScene!==!0&&(B=le),F.resetTextureUnits();const lt=B.fog,yt=j.isMeshStandardMaterial?B.environment:null,Ct=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:ta,Pt=(j.isMeshStandardMaterial?q:T).get(j.envMap||yt),Wt=j.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,jt=!!$.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Rt=!!$.morphAttributes.position,pe=!!$.morphAttributes.normal,Te=!!$.morphAttributes.color;let Le=Bn;j.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Le=x.toneMapping);const di=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ve=di!==void 0?di.length:0,It=Ot.get(j),on=p.state.lights;if(rt===!0&&(At===!0||P!==b)){const Ti=P===b&&j.id===S;ot.setState(j,P,Ti)}let _e=!1;j.version===It.__version?(It.needsLights&&It.lightsStateVersion!==on.state.version||It.outputColorSpace!==Ct||V.isBatchedMesh&&It.batching===!1||!V.isBatchedMesh&&It.batching===!0||V.isBatchedMesh&&It.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&It.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&It.instancing===!1||!V.isInstancedMesh&&It.instancing===!0||V.isSkinnedMesh&&It.skinning===!1||!V.isSkinnedMesh&&It.skinning===!0||V.isInstancedMesh&&It.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&It.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&It.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&It.instancingMorph===!1&&V.morphTexture!==null||It.envMap!==Pt||j.fog===!0&&It.fog!==lt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==ot.numPlanes||It.numIntersection!==ot.numIntersection)||It.vertexAlphas!==Wt||It.vertexTangents!==jt||It.morphTargets!==Rt||It.morphNormals!==pe||It.morphColors!==Te||It.toneMapping!==Le||It.morphTargetsCount!==ve)&&(_e=!0):(_e=!0,It.__version=j.version);let Ui=It.currentProgram;_e===!0&&(Ui=Ia(j,B,V));let fs=!1,pi=!1,ia=!1;const De=Ui.getUniforms(),ji=It.uniforms;if(Bt.useProgram(Ui.program)&&(fs=!0,pi=!0,ia=!0),j.id!==S&&(S=j.id,pi=!0),fs||b!==P){Bt.buffers.depth.getReversed()?(ct.copy(P.projectionMatrix),qd(ct),$d(ct),De.setValue(G,"projectionMatrix",ct)):De.setValue(G,"projectionMatrix",P.projectionMatrix),De.setValue(G,"viewMatrix",P.matrixWorldInverse);const An=De.map.cameraPosition;An!==void 0&&An.setValue(G,Dt.setFromMatrixPosition(P.matrixWorld)),he.logarithmicDepthBuffer&&De.setValue(G,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&De.setValue(G,"isOrthographic",P.isOrthographicCamera===!0),b!==P&&(b=P,pi=!0,ia=!0)}if(V.isSkinnedMesh){De.setOptional(G,V,"bindMatrix"),De.setOptional(G,V,"bindMatrixInverse");const Ti=V.skeleton;Ti&&(Ti.boneTexture===null&&Ti.computeBoneTexture(),De.setValue(G,"boneTexture",Ti.boneTexture,F))}V.isBatchedMesh&&(De.setOptional(G,V,"batchingTexture"),De.setValue(G,"batchingTexture",V._matricesTexture,F),De.setOptional(G,V,"batchingIdTexture"),De.setValue(G,"batchingIdTexture",V._indirectTexture,F),De.setOptional(G,V,"batchingColorTexture"),V._colorsTexture!==null&&De.setValue(G,"batchingColorTexture",V._colorsTexture,F));const na=$.morphAttributes;if((na.position!==void 0||na.normal!==void 0||na.color!==void 0)&&Ht.update(V,$,Ui),(pi||It.receiveShadow!==V.receiveShadow)&&(It.receiveShadow=V.receiveShadow,De.setValue(G,"receiveShadow",V.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(ji.envMap.value=Pt,ji.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&B.environment!==null&&(ji.envMapIntensity.value=B.environmentIntensity),pi&&(De.setValue(G,"toneMappingExposure",x.toneMappingExposure),It.needsLights&&Y0(ji,ia),lt&&j.fog===!0&&gt.refreshFogUniforms(ji,lt),gt.refreshMaterialUniforms(ji,j,X,J,p.state.transmissionRenderTarget[P.id]),Ar.upload(G,lc(It),ji,F)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Ar.upload(G,lc(It),ji,F),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&De.setValue(G,"center",V.center),De.setValue(G,"modelViewMatrix",V.modelViewMatrix),De.setValue(G,"normalMatrix",V.normalMatrix),De.setValue(G,"modelMatrix",V.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const Ti=j.uniformsGroups;for(let An=0,Tn=Ti.length;An<Tn;An++){const hc=Ti[An];z.update(hc,Ui),z.bind(hc,Ui)}}return Ui}function Y0(P,B){P.ambientLightColor.needsUpdate=B,P.lightProbe.needsUpdate=B,P.directionalLights.needsUpdate=B,P.directionalLightShadows.needsUpdate=B,P.pointLights.needsUpdate=B,P.pointLightShadows.needsUpdate=B,P.spotLights.needsUpdate=B,P.spotLightShadows.needsUpdate=B,P.rectAreaLights.needsUpdate=B,P.hemisphereLights.needsUpdate=B}function X0(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(P,B,$){Ot.get(P.texture).__webglTexture=B,Ot.get(P.depthTexture).__webglTexture=$;const j=Ot.get(P);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=$===void 0,j.__autoAllocateDepthBuffer||ce.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,B){const $=Ot.get(P);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(P,B=0,$=0){E=P,A=B,M=$;let j=!0,V=null,lt=!1,yt=!1;if(P){const Pt=Ot.get(P);if(Pt.__useDefaultFramebuffer!==void 0)Bt.bindFramebuffer(G.FRAMEBUFFER,null),j=!1;else if(Pt.__webglFramebuffer===void 0)F.setupRenderTarget(P);else if(Pt.__hasExternalTextures)F.rebindTextures(P,Ot.get(P.texture).__webglTexture,Ot.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Rt=P.depthTexture;if(Pt.__boundDepthTexture!==Rt){if(Rt!==null&&Ot.has(Rt)&&(P.width!==Rt.image.width||P.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(P)}}const Wt=P.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(yt=!0);const jt=Ot.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(jt[B])?V=jt[B][$]:V=jt[B],lt=!0):P.samples>0&&F.useMultisampledRTT(P)===!1?V=Ot.get(P).__webglMultisampledFramebuffer:Array.isArray(jt)?V=jt[$]:V=jt,R.copy(P.viewport),U.copy(P.scissor),D=P.scissorTest}else R.copy(Lt).multiplyScalar(X).floor(),U.copy(qt).multiplyScalar(X).floor(),D=oe;if(Bt.bindFramebuffer(G.FRAMEBUFFER,V)&&j&&Bt.drawBuffers(P,V),Bt.viewport(R),Bt.scissor(U),Bt.setScissorTest(D),lt){const Pt=Ot.get(P.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+B,Pt.__webglTexture,$)}else if(yt){const Pt=Ot.get(P.texture),Wt=B||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Pt.__webglTexture,$||0,Wt)}S=-1},this.readRenderTargetPixels=function(P,B,$,j,V,lt,yt){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Ot.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&yt!==void 0&&(Ct=Ct[yt]),Ct){Bt.bindFramebuffer(G.FRAMEBUFFER,Ct);try{const Pt=P.texture,Wt=Pt.format,jt=Pt.type;if(!he.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!he.textureTypeReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=P.width-j&&$>=0&&$<=P.height-V&&G.readPixels(B,$,j,V,Kt.convert(Wt),Kt.convert(jt),lt)}finally{const Pt=E!==null?Ot.get(E).__webglFramebuffer:null;Bt.bindFramebuffer(G.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(P,B,$,j,V,lt,yt){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Ot.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&yt!==void 0&&(Ct=Ct[yt]),Ct){const Pt=P.texture,Wt=Pt.format,jt=Pt.type;if(!he.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!he.textureTypeReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=P.width-j&&$>=0&&$<=P.height-V){Bt.bindFramebuffer(G.FRAMEBUFFER,Ct);const Rt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Rt),G.bufferData(G.PIXEL_PACK_BUFFER,lt.byteLength,G.STREAM_READ),G.readPixels(B,$,j,V,Kt.convert(Wt),Kt.convert(jt),0);const pe=E!==null?Ot.get(E).__webglFramebuffer:null;Bt.bindFramebuffer(G.FRAMEBUFFER,pe);const Te=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Xd(G,Te,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Rt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,lt),G.deleteBuffer(Rt),G.deleteSync(Te),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,B=null,$=0){P.isTexture!==!0&&(ma("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,P=arguments[1]);const j=Math.pow(2,-$),V=Math.floor(P.image.width*j),lt=Math.floor(P.image.height*j),yt=B!==null?B.x:0,Ct=B!==null?B.y:0;F.setTexture2D(P,0),G.copyTexSubImage2D(G.TEXTURE_2D,$,0,0,yt,Ct,V,lt),Bt.unbindTexture()},this.copyTextureToTexture=function(P,B,$=null,j=null,V=0){P.isTexture!==!0&&(ma("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,P=arguments[1],B=arguments[2],V=arguments[3]||0,$=null);let lt,yt,Ct,Pt,Wt,jt,Rt,pe,Te;const Le=P.isCompressedTexture?P.mipmaps[V]:P.image;$!==null?(lt=$.max.x-$.min.x,yt=$.max.y-$.min.y,Ct=$.isBox3?$.max.z-$.min.z:1,Pt=$.min.x,Wt=$.min.y,jt=$.isBox3?$.min.z:0):(lt=Le.width,yt=Le.height,Ct=Le.depth||1,Pt=0,Wt=0,jt=0),j!==null?(Rt=j.x,pe=j.y,Te=j.z):(Rt=0,pe=0,Te=0);const di=Kt.convert(B.format),ve=Kt.convert(B.type);let It;B.isData3DTexture?(F.setTexture3D(B,0),It=G.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(F.setTexture2DArray(B,0),It=G.TEXTURE_2D_ARRAY):(F.setTexture2D(B,0),It=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,B.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,B.unpackAlignment);const on=G.getParameter(G.UNPACK_ROW_LENGTH),_e=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Ui=G.getParameter(G.UNPACK_SKIP_PIXELS),fs=G.getParameter(G.UNPACK_SKIP_ROWS),pi=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Le.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Le.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Pt),G.pixelStorei(G.UNPACK_SKIP_ROWS,Wt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,jt);const ia=P.isDataArrayTexture||P.isData3DTexture,De=B.isDataArrayTexture||B.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){const ji=Ot.get(P),na=Ot.get(B),Ti=Ot.get(ji.__renderTarget),An=Ot.get(na.__renderTarget);Bt.bindFramebuffer(G.READ_FRAMEBUFFER,Ti.__webglFramebuffer),Bt.bindFramebuffer(G.DRAW_FRAMEBUFFER,An.__webglFramebuffer);for(let Tn=0;Tn<Ct;Tn++)ia&&G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ot.get(P).__webglTexture,V,jt+Tn),P.isDepthTexture?(De&&G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ot.get(B).__webglTexture,V,Te+Tn),G.blitFramebuffer(Pt,Wt,lt,yt,Rt,pe,lt,yt,G.DEPTH_BUFFER_BIT,G.NEAREST)):De?G.copyTexSubImage3D(It,V,Rt,pe,Te+Tn,Pt,Wt,lt,yt):G.copyTexSubImage2D(It,V,Rt,pe,Te+Tn,Pt,Wt,lt,yt);Bt.bindFramebuffer(G.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else De?P.isDataTexture||P.isData3DTexture?G.texSubImage3D(It,V,Rt,pe,Te,lt,yt,Ct,di,ve,Le.data):B.isCompressedArrayTexture?G.compressedTexSubImage3D(It,V,Rt,pe,Te,lt,yt,Ct,di,Le.data):G.texSubImage3D(It,V,Rt,pe,Te,lt,yt,Ct,di,ve,Le):P.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,V,Rt,pe,lt,yt,di,ve,Le.data):P.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,V,Rt,pe,Le.width,Le.height,di,Le.data):G.texSubImage2D(G.TEXTURE_2D,V,Rt,pe,lt,yt,di,ve,Le);G.pixelStorei(G.UNPACK_ROW_LENGTH,on),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,_e),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Ui),G.pixelStorei(G.UNPACK_SKIP_ROWS,fs),G.pixelStorei(G.UNPACK_SKIP_IMAGES,pi),V===0&&B.generateMipmaps&&G.generateMipmap(It),Bt.unbindTexture()},this.copyTextureToTexture3D=function(P,B,$=null,j=null,V=0){return P.isTexture!==!0&&(ma("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,j=arguments[1]||null,P=arguments[2],B=arguments[3],V=arguments[4]||0),ma('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,B,$,j,V)},this.initRenderTarget=function(P){Ot.get(P).__webglFramebuffer===void 0&&F.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?F.setTextureCube(P,0):P.isData3DTexture?F.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?F.setTexture2DArray(P,0):F.setTexture2D(P,0),Bt.unbindTexture()},this.resetState=function(){A=0,M=0,E=null,Bt.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}}class Xl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ht(t),this.density=e}clone(){return new Xl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class sg extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ag{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Pl,this.updateRanges=[],this.version=0,this.uuid=Vn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,a=this.stride;s<a;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ai=new I;class Ir{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ai.fromBufferAttribute(this,e),ai.applyMatrix4(t),this.setXYZ(e,ai.x,ai.y,ai.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ai.fromBufferAttribute(this,e),ai.applyNormalMatrix(t),this.setXYZ(e,ai.x,ai.y,ai.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ai.fromBufferAttribute(this,e),ai.transformDirection(t),this.setXYZ(e,ai.x,ai.y,ai.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Qi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Me(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Qi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Qi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Qi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Qi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array),a=Me(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return new je(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ir(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class gn extends Hn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Cs;const la=new I,Ps=new I,Rs=new I,Ls=new et,ca=new et,x0=new Ee,ar=new I,ha=new I,rr=new I,lh=new et,To=new et,ch=new et;class Nn extends Ve{constructor(t=new gn){if(super(),this.isSprite=!0,this.type="Sprite",Cs===void 0){Cs=new we;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ag(e,5);Cs.setIndex([0,1,2,0,2,3]),Cs.setAttribute("position",new Ir(i,3,0,!1)),Cs.setAttribute("uv",new Ir(i,2,3,!1))}this.geometry=Cs,this.material=t,this.center=new et(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ps.setFromMatrixScale(this.matrixWorld),x0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Rs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ps.multiplyScalar(-Rs.z);const i=this.material.rotation;let s,a;i!==0&&(a=Math.cos(i),s=Math.sin(i));const o=this.center;or(ar.set(-.5,-.5,0),Rs,o,Ps,s,a),or(ha.set(.5,-.5,0),Rs,o,Ps,s,a),or(rr.set(.5,.5,0),Rs,o,Ps,s,a),lh.set(0,0),To.set(1,0),ch.set(1,1);let r=t.ray.intersectTriangle(ar,ha,rr,!1,la);if(r===null&&(or(ha.set(-.5,.5,0),Rs,o,Ps,s,a),To.set(0,1),r=t.ray.intersectTriangle(ar,rr,ha,!1,la),r===null))return;const l=t.ray.origin.distanceTo(la);l<t.near||l>t.far||e.push({distance:l,point:la.clone(),uv:Li.getInterpolation(la,ar,ha,rr,lh,To,ch,new et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function or(n,t,e,i,s,a){Ls.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(ca.x=a*Ls.x-s*Ls.y,ca.y=s*Ls.x+a*Ls.y):ca.copy(Ls),n.copy(t),n.x+=ca.x,n.y+=ca.y,n.applyMatrix4(x0)}class y0 extends Ke{constructor(t=null,e=1,i=1,s,a,o,r,l,c=bi,h=bi,d,u){super(null,o,r,l,c,h,s,a,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class is extends je{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}class M0 extends Hn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const kr=new I,Ur=new I,hh=new Ee,da=new Gl,lr=new Wr,Co=new I,dh=new I;class rg extends Ve{constructor(t=new we,e=new M0){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,a=e.count;s<a;s++)kr.fromBufferAttribute(e,s-1),Ur.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=kr.distanceTo(Ur);t.setAttribute("lineDistance",new Xt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,a=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),lr.copy(i.boundingSphere),lr.applyMatrix4(s),lr.radius+=a,t.ray.intersectsSphere(lr)===!1)return;hh.copy(s).invert(),da.copy(t.ray).applyMatrix4(hh);const r=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){const f=Math.max(0,o.start),v=Math.min(h.count,o.start+o.count);for(let m=f,g=v-1;m<g;m+=c){const p=h.getX(m),y=h.getX(m+1),w=cr(this,t,da,l,p,y);w&&e.push(w)}if(this.isLineLoop){const m=h.getX(v-1),g=h.getX(f),p=cr(this,t,da,l,m,g);p&&e.push(p)}}else{const f=Math.max(0,o.start),v=Math.min(u.count,o.start+o.count);for(let m=f,g=v-1;m<g;m+=c){const p=cr(this,t,da,l,m,m+1);p&&e.push(p)}if(this.isLineLoop){const m=cr(this,t,da,l,v-1,f);m&&e.push(m)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}}function cr(n,t,e,i,s,a){const o=n.geometry.attributes.position;if(kr.fromBufferAttribute(o,s),Ur.fromBufferAttribute(o,a),e.distanceSqToSegment(kr,Ur,Co,dh)>i)return;Co.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Co);if(!(l<t.near||l>t.far))return{distance:l,point:dh.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const uh=new I,fh=new I;class og extends rg{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,a=e.count;s<a;s+=2)uh.fromBufferAttribute(e,s),fh.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+uh.distanceTo(fh);t.setAttribute("lineDistance",new Xt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ei extends Ke{constructor(t,e,i,s,a,o,r,l,c){super(t,e,i,s,a,o,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class an{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),a=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),a+=i.distanceTo(s),e.push(a),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const a=i.length;let o;e?o=e:o=t*i[a-1];let r=0,l=a-1,c;for(;r<=l;)if(s=Math.floor(r+(l-r)/2),c=i[s]-o,c<0)r=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(a-1);const h=i[s],u=i[s+1]-h,f=(o-h)/u;return(s+f)/(a-1)}getTangent(t,e){let s=t-1e-4,a=t+1e-4;s<0&&(s=0),a>1&&(a=1);const o=this.getPoint(s),r=this.getPoint(a),l=e||(o.isVector2?new et:new I);return l.copy(r).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new I,s=[],a=[],o=[],r=new I,l=new Ee;for(let f=0;f<=t;f++){const v=f/t;s[f]=this.getTangentAt(v,new I)}a[0]=new I,o[0]=new I;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),r.crossVectors(s[0],i).normalize(),a[0].crossVectors(s[0],r),o[0].crossVectors(s[0],a[0]);for(let f=1;f<=t;f++){if(a[f]=a[f-1].clone(),o[f]=o[f-1].clone(),r.crossVectors(s[f-1],s[f]),r.length()>Number.EPSILON){r.normalize();const v=Math.acos(Xe(s[f-1].dot(s[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(r,v))}o[f].crossVectors(s[f],a[f])}if(e===!0){let f=Math.acos(Xe(a[0].dot(a[t]),-1,1));f/=t,s[0].dot(r.crossVectors(a[0],a[t]))>0&&(f=-f);for(let v=1;v<=t;v++)a[v].applyMatrix4(l.makeRotationAxis(s[v],f*v)),o[v].crossVectors(s[v],a[v])}return{tangents:s,normals:a,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ql extends an{constructor(t=0,e=0,i=1,s=1,a=0,o=Math.PI*2,r=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=o,this.aClockwise=r,this.aRotation=l}getPoint(t,e=new et){const i=e,s=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const o=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(o?a=0:a=s),this.aClockwise===!0&&!o&&(a===s?a=-s:a=a-s);const r=this.aStartAngle+t*a;let l=this.aX+this.xRadius*Math.cos(r),c=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class lg extends ql{constructor(t,e,i,s,a,o){super(t,e,i,i,s,a,o),this.isArcCurve=!0,this.type="ArcCurve"}}function $l(){let n=0,t=0,e=0,i=0;function s(a,o,r,l){n=a,t=r,e=-3*a+3*o-2*r-l,i=2*a-2*o+r+l}return{initCatmullRom:function(a,o,r,l,c){s(o,r,c*(r-a),c*(l-o))},initNonuniformCatmullRom:function(a,o,r,l,c,h,d){let u=(o-a)/c-(r-a)/(c+h)+(r-o)/h,f=(r-o)/h-(l-o)/(h+d)+(l-r)/d;u*=h,f*=h,s(o,r,u,f)},calc:function(a){const o=a*a,r=o*a;return n+t*a+e*o+i*r}}}const hr=new I,Po=new $l,Ro=new $l,Lo=new $l;class Nr extends an{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new I){const i=e,s=this.points,a=s.length,o=(a-(this.closed?0:1))*t;let r=Math.floor(o),l=o-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/a)+1)*a:l===0&&r===a-1&&(r=a-2,l=1);let c,h;this.closed||r>0?c=s[(r-1)%a]:(hr.subVectors(s[0],s[1]).add(s[0]),c=hr);const d=s[r%a],u=s[(r+1)%a];if(this.closed||r+2<a?h=s[(r+2)%a]:(hr.subVectors(s[a-1],s[a-2]).add(s[a-1]),h=hr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);m<1e-4&&(m=1),v<1e-4&&(v=m),g<1e-4&&(g=m),Po.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,v,m,g),Ro.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,v,m,g),Lo.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,v,m,g)}else this.curveType==="catmullrom"&&(Po.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Ro.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Lo.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(Po.calc(l),Ro.calc(l),Lo.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ph(n,t,e,i,s){const a=(i-t)*.5,o=(s-e)*.5,r=n*n,l=n*r;return(2*e-2*i+a+o)*l+(-3*e+3*i-2*a-o)*r+a*n+e}function cg(n,t){const e=1-n;return e*e*t}function hg(n,t){return 2*(1-n)*n*t}function dg(n,t){return n*n*t}function _a(n,t,e,i){return cg(n,t)+hg(n,e)+dg(n,i)}function ug(n,t){const e=1-n;return e*e*e*t}function fg(n,t){const e=1-n;return 3*e*e*n*t}function pg(n,t){return 3*(1-n)*n*n*t}function mg(n,t){return n*n*n*t}function xa(n,t,e,i,s){return ug(n,t)+fg(n,e)+pg(n,i)+mg(n,s)}class b0 extends an{constructor(t=new et,e=new et,i=new et,s=new et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new et){const i=e,s=this.v0,a=this.v1,o=this.v2,r=this.v3;return i.set(xa(t,s.x,a.x,o.x,r.x),xa(t,s.y,a.y,o.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class gg extends an{constructor(t=new I,e=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new I){const i=e,s=this.v0,a=this.v1,o=this.v2,r=this.v3;return i.set(xa(t,s.x,a.x,o.x,r.x),xa(t,s.y,a.y,o.y,r.y),xa(t,s.z,a.z,o.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class S0 extends an{constructor(t=new et,e=new et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new et){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vg extends an{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class w0 extends an{constructor(t=new et,e=new et,i=new et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new et){const i=e,s=this.v0,a=this.v1,o=this.v2;return i.set(_a(t,s.x,a.x,o.x),_a(t,s.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class E0 extends an{constructor(t=new I,e=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new I){const i=e,s=this.v0,a=this.v1,o=this.v2;return i.set(_a(t,s.x,a.x,o.x),_a(t,s.y,a.y,o.y),_a(t,s.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class A0 extends an{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new et){const i=e,s=this.points,a=(s.length-1)*t,o=Math.floor(a),r=a-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(ph(r,l.x,c.x,h.x,d.x),ph(r,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new et().fromArray(s))}return this}}var Dl=Object.freeze({__proto__:null,ArcCurve:lg,CatmullRomCurve3:Nr,CubicBezierCurve:b0,CubicBezierCurve3:gg,EllipseCurve:ql,LineCurve:S0,LineCurve3:vg,QuadraticBezierCurve:w0,QuadraticBezierCurve3:E0,SplineCurve:A0});class _g extends an{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dl[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let a=0;for(;a<s.length;){if(s[a]>=i){const o=s[a]-i,r=this.curves[a],l=r.getLength(),c=l===0?0:1-o/l;return r.getPointAt(c,e)}a++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,a=this.curves;s<a.length;s++){const o=a[s],r=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(r);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Dl[s.type]().fromJSON(s))}return this}}class xg extends _g{constructor(t){super(),this.type="Path",this.currentPoint=new et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new S0(this.currentPoint.clone(),new et(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const a=new w0(this.currentPoint.clone(),new et(t,e),new et(i,s));return this.curves.push(a),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,a,o){const r=new b0(this.currentPoint.clone(),new et(t,e),new et(i,s),new et(a,o));return this.curves.push(r),this.currentPoint.set(a,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new A0(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,a,o){const r=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+r,e+l,i,s,a,o),this}absarc(t,e,i,s,a,o){return this.absellipse(t,e,i,i,s,a,o),this}ellipse(t,e,i,s,a,o,r,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,a,o,r,l),this}absellipse(t,e,i,s,a,o,r,l){const c=new ql(t,e,i,s,a,o,r,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Xr extends we{constructor(t=[new et(0,-.5),new et(.5,0),new et(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Xe(s,0,Math.PI*2);const a=[],o=[],r=[],l=[],c=[],h=1/e,d=new I,u=new et,f=new I,v=new I,m=new I;let g=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(m.x,m.y,m.z);break;default:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,v.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),l.push(f.x,f.y,f.z),m.copy(v)}for(let y=0;y<=e;y++){const w=i+y*h*s,x=Math.sin(w),C=Math.cos(w);for(let A=0;A<=t.length-1;A++){d.x=t[A].x*x,d.y=t[A].y,d.z=t[A].x*C,o.push(d.x,d.y,d.z),u.x=y/e,u.y=A/(t.length-1),r.push(u.x,u.y);const M=l[3*A+0]*x,E=l[3*A+1],S=l[3*A+0]*C;c.push(M,E,S)}}for(let y=0;y<e;y++)for(let w=0;w<t.length-1;w++){const x=w+y*t.length,C=x,A=x+t.length,M=x+t.length+1,E=x+1;a.push(C,A,E),a.push(M,E,A)}this.setIndex(a),this.setAttribute("position",new Xt(o,3)),this.setAttribute("uv",new Xt(r,2)),this.setAttribute("normal",new Xt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xr(t.points,t.segments,t.phiStart,t.phiLength)}}class jl extends Xr{constructor(t=1,e=1,i=4,s=8){const a=new xg;a.absarc(0,-e/2,t,Math.PI*1.5,0),a.absarc(0,e/2,t,0,Math.PI*.5),super(a.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new jl(t.radius,t.length,t.capSegments,t.radialSegments)}}class Je extends we{constructor(t=1,e=1,i=1,s=32,a=1,o=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:a,openEnded:o,thetaStart:r,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const h=[],d=[],u=[],f=[];let v=0;const m=[],g=i/2;let p=0;y(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Xt(d,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(f,2));function y(){const x=new I,C=new I;let A=0;const M=(e-t)/i;for(let E=0;E<=a;E++){const S=[],b=E/a,R=b*(e-t)+t;for(let U=0;U<=s;U++){const D=U/s,N=D*l+r,H=Math.sin(N),Y=Math.cos(N);C.x=R*H,C.y=-b*i+g,C.z=R*Y,d.push(C.x,C.y,C.z),x.set(H,M,Y).normalize(),u.push(x.x,x.y,x.z),f.push(D,1-b),S.push(v++)}m.push(S)}for(let E=0;E<s;E++)for(let S=0;S<a;S++){const b=m[S][E],R=m[S+1][E],U=m[S+1][E+1],D=m[S][E+1];(t>0||S!==0)&&(h.push(b,R,D),A+=3),(e>0||S!==a-1)&&(h.push(R,U,D),A+=3)}c.addGroup(p,A,0),p+=A}function w(x){const C=v,A=new et,M=new I;let E=0;const S=x===!0?t:e,b=x===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,g*b,0),u.push(0,b,0),f.push(.5,.5),v++;const R=v;for(let U=0;U<=s;U++){const N=U/s*l+r,H=Math.cos(N),Y=Math.sin(N);M.x=S*Y,M.y=g*b,M.z=S*H,d.push(M.x,M.y,M.z),u.push(0,b,0),A.x=H*.5+.5,A.y=Y*.5*b+.5,f.push(A.x,A.y),v++}for(let U=0;U<s;U++){const D=C+U,N=R+U;x===!0?h.push(N,N+1,D):h.push(N+1,N,D),E+=3}c.addGroup(p,E,x===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Je(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ra extends Je{constructor(t=1,e=1,i=32,s=1,a=!1,o=0,r=Math.PI*2){super(0,t,e,i,s,a,o,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:r}}static fromJSON(t){return new Ra(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class La extends we{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const a=[],o=[];r(s),c(i),h(),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(a.slice(),3)),this.setAttribute("uv",new Xt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function r(y){const w=new I,x=new I,C=new I;for(let A=0;A<e.length;A+=3)f(e[A+0],w),f(e[A+1],x),f(e[A+2],C),l(w,x,C,y)}function l(y,w,x,C){const A=C+1,M=[];for(let E=0;E<=A;E++){M[E]=[];const S=y.clone().lerp(x,E/A),b=w.clone().lerp(x,E/A),R=A-E;for(let U=0;U<=R;U++)U===0&&E===A?M[E][U]=S:M[E][U]=S.clone().lerp(b,U/R)}for(let E=0;E<A;E++)for(let S=0;S<2*(A-E)-1;S++){const b=Math.floor(S/2);S%2===0?(u(M[E][b+1]),u(M[E+1][b]),u(M[E][b])):(u(M[E][b+1]),u(M[E+1][b+1]),u(M[E+1][b]))}}function c(y){const w=new I;for(let x=0;x<a.length;x+=3)w.x=a[x+0],w.y=a[x+1],w.z=a[x+2],w.normalize().multiplyScalar(y),a[x+0]=w.x,a[x+1]=w.y,a[x+2]=w.z}function h(){const y=new I;for(let w=0;w<a.length;w+=3){y.x=a[w+0],y.y=a[w+1],y.z=a[w+2];const x=g(y)/2/Math.PI+.5,C=p(y)/Math.PI+.5;o.push(x,1-C)}v(),d()}function d(){for(let y=0;y<o.length;y+=6){const w=o[y+0],x=o[y+2],C=o[y+4],A=Math.max(w,x,C),M=Math.min(w,x,C);A>.9&&M<.1&&(w<.2&&(o[y+0]+=1),x<.2&&(o[y+2]+=1),C<.2&&(o[y+4]+=1))}}function u(y){a.push(y.x,y.y,y.z)}function f(y,w){const x=y*3;w.x=t[x+0],w.y=t[x+1],w.z=t[x+2]}function v(){const y=new I,w=new I,x=new I,C=new I,A=new et,M=new et,E=new et;for(let S=0,b=0;S<a.length;S+=9,b+=6){y.set(a[S+0],a[S+1],a[S+2]),w.set(a[S+3],a[S+4],a[S+5]),x.set(a[S+6],a[S+7],a[S+8]),A.set(o[b+0],o[b+1]),M.set(o[b+2],o[b+3]),E.set(o[b+4],o[b+5]),C.copy(y).add(w).add(x).divideScalar(3);const R=g(C);m(A,b+0,y,R),m(M,b+2,w,R),m(E,b+4,x,R)}}function m(y,w,x,C){C<0&&y.x===1&&(o[w]=y.x-1),x.x===0&&x.z===0&&(o[w]=C/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new La(t.vertices,t.indices,t.radius,t.details)}}class qr extends La{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new qr(t.radius,t.detail)}}class Zl extends La{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Zl(t.radius,t.detail)}}class ds extends La{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ds(t.radius,t.detail)}}class Xi extends we{constructor(t=1,e=32,i=16,s=0,a=Math.PI*2,o=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:a,thetaStart:o,thetaLength:r},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+r,Math.PI);let c=0;const h=[],d=new I,u=new I,f=[],v=[],m=[],g=[];for(let p=0;p<=i;p++){const y=[],w=p/i;let x=0;p===0&&o===0?x=.5/e:p===i&&l===Math.PI&&(x=-.5/e);for(let C=0;C<=e;C++){const A=C/e;d.x=-t*Math.cos(s+A*a)*Math.sin(o+w*r),d.y=t*Math.cos(o+w*r),d.z=t*Math.sin(s+A*a)*Math.sin(o+w*r),v.push(d.x,d.y,d.z),u.copy(d).normalize(),m.push(u.x,u.y,u.z),g.push(A+x,1-w),y.push(c++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){const w=h[p][y+1],x=h[p][y],C=h[p+1][y],A=h[p+1][y+1];(p!==0||o>0)&&f.push(w,x,A),(p!==i-1||l<Math.PI)&&f.push(x,C,A)}this.setIndex(f),this.setAttribute("position",new Xt(v,3)),this.setAttribute("normal",new Xt(m,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class wa extends we{constructor(t=1,e=.4,i=12,s=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:a},i=Math.floor(i),s=Math.floor(s);const o=[],r=[],l=[],c=[],h=new I,d=new I,u=new I;for(let f=0;f<=i;f++)for(let v=0;v<=s;v++){const m=v/s*a,g=f/i*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(m),d.y=(t+e*Math.cos(g))*Math.sin(m),d.z=e*Math.sin(g),r.push(d.x,d.y,d.z),h.x=t*Math.cos(m),h.y=t*Math.sin(m),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(v/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let v=1;v<=s;v++){const m=(s+1)*f+v-1,g=(s+1)*(f-1)+v-1,p=(s+1)*(f-1)+v,y=(s+1)*f+v;o.push(m,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wa(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ea extends we{constructor(t=new E0(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,i=1,s=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:a};const o=t.computeFrenetFrames(e,a);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const r=new I,l=new I,c=new et;let h=new I;const d=[],u=[],f=[],v=[];m(),this.setIndex(v),this.setAttribute("position",new Xt(d,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(f,2));function m(){for(let w=0;w<e;w++)g(w);g(a===!1?e:0),y(),p()}function g(w){h=t.getPointAt(w/e,h);const x=o.normals[w],C=o.binormals[w];for(let A=0;A<=s;A++){const M=A/s*Math.PI*2,E=Math.sin(M),S=-Math.cos(M);l.x=S*x.x+E*C.x,l.y=S*x.y+E*C.y,l.z=S*x.z+E*C.z,l.normalize(),u.push(l.x,l.y,l.z),r.x=h.x+i*l.x,r.y=h.y+i*l.y,r.z=h.z+i*l.z,d.push(r.x,r.y,r.z)}}function p(){for(let w=1;w<=e;w++)for(let x=1;x<=s;x++){const C=(s+1)*(w-1)+(x-1),A=(s+1)*w+(x-1),M=(s+1)*w+x,E=(s+1)*(w-1)+x;v.push(C,A,E),v.push(A,M,E)}}function y(){for(let w=0;w<=e;w++)for(let x=0;x<=s;x++)c.x=w/e,c.y=x/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ea(new Dl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class nn extends Hn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vl,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Do extends Hn{static get type(){return"MeshMatcapMaterial"}constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.color=new ht(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vl,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}}const mh={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class yg{constructor(t,e,i){const s=this;let a=!1,o=0,r=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){r++,a===!1&&s.onStart!==void 0&&s.onStart(h,o,r),a=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,r),o===r&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){const f=c[d],v=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return v}return null}}}const Mg=new yg;class Jl{constructor(t){this.manager=t!==void 0?t:Mg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,a){i.load(t,s,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Jl.DEFAULT_MATERIAL_NAME="__DEFAULT";class bg extends Jl{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const a=this,o=mh.get(t);if(o!==void 0)return a.manager.itemStart(t),setTimeout(function(){e&&e(o),a.manager.itemEnd(t)},0),o;const r=Sa("img");function l(){h(),mh.add(t,this),e&&e(this),a.manager.itemEnd(t)}function c(d){h(),s&&s(d),a.manager.itemError(t),a.manager.itemEnd(t)}function h(){r.removeEventListener("load",l,!1),r.removeEventListener("error",c,!1)}return r.addEventListener("load",l,!1),r.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),a.manager.itemStart(t),r.src=t,r}}class Sg extends Jl{constructor(t){super(t)}load(t,e,i,s){const a=new Ke,o=new bg(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(r){a.image=r,a.needsUpdate=!0,e!==void 0&&e(a)},i,s),a}}class Kl extends Ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class T0 extends Kl{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Fo=new Ee,gh=new I,vh=new I;class C0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hl,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;gh.setFromMatrixPosition(t.matrixWorld),e.position.copy(gh),vh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vh),e.updateMatrixWorld(),Fo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fo),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Fo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const _h=new Ee,ua=new I,Io=new I;class wg extends C0{constructor(){super(new xi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new et(4,2),this._viewportCount=6,this._viewports=[new Yt(2,1,1,1),new Yt(0,1,1,1),new Yt(3,1,1,1),new Yt(1,1,1,1),new Yt(3,0,1,1),new Yt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,a=t.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),ua.setFromMatrixPosition(t.matrixWorld),i.position.copy(ua),Io.copy(i.position),Io.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Io),i.updateMatrixWorld(),s.makeTranslation(-ua.x,-ua.y,-ua.z),_h.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_h)}}class xh extends Kl{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new wg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Eg extends C0{constructor(){super(new Wl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class P0 extends Kl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new Eg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Fl extends we{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Ag{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=yh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=yh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function yh(){return performance.now()}class Mh{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Xe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Tg extends og{constructor(t=10,e=10,i=4473924,s=8947848){i=new ht(i),s=new ht(s);const a=e/2,o=t/e,r=t/2,l=[],c=[];for(let u=0,f=0,v=-r;u<=e;u++,v+=o){l.push(-r,0,v,r,0,v),l.push(v,0,-r,v,0,r);const m=u===a?i:s;m.toArray(c,f),f+=3,m.toArray(c,f),f+=3,m.toArray(c,f),f+=3,m.toArray(c,f),f+=3}const h=new we;h.setAttribute("position",new Xt(l,3)),h.setAttribute("color",new Xt(c,3));const d=new M0({vertexColors:!0,toneMapped:!1});super(h,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class Cg extends us{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Il}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Il);const bh={type:"change"},Ql={type:"start"},R0={type:"end"},dr=new Gl,Sh=new Un,Pg=Math.cos(70*Wd.DEG2RAD),Oe=new I,ui=2*Math.PI,Se={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ko=1e-6;class Rg extends Cg{constructor(t,e=null){super(t,e),this.state=Se.NONE,this.enabled=!0,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Os.ROTATE,MIDDLE:Os.DOLLY,RIGHT:Os.PAN},this.touches={ONE:Us.ROTATE,TWO:Us.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new hs,this._lastTargetPosition=new I,this._quat=new hs().setFromUnitVectors(t.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Mh,this._sphericalDelta=new Mh,this._scale=1,this._panOffset=new I,this._rotateStart=new et,this._rotateEnd=new et,this._rotateDelta=new et,this._panStart=new et,this._panEnd=new et,this._panDelta=new et,this._dollyStart=new et,this._dollyEnd=new et,this._dollyDelta=new et,this._dollyDirection=new I,this._mouse=new et,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Dg.bind(this),this._onPointerDown=Lg.bind(this),this._onPointerUp=Fg.bind(this),this._onContextMenu=Bg.bind(this),this._onMouseWheel=Ug.bind(this),this._onKeyDown=Ng.bind(this),this._onTouchStart=Og.bind(this),this._onTouchMove=zg.bind(this),this._onMouseDown=Ig.bind(this),this._onMouseMove=kg.bind(this),this._interceptControlDown=Vg.bind(this),this._interceptControlUp=Gg.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(bh),this.update(),this.state=Se.NONE}update(t=null){const e=this.object.position;Oe.copy(e).sub(this.target),Oe.applyQuaternion(this._quat),this._spherical.setFromVector3(Oe),this.autoRotate&&this.state===Se.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=ui:i>Math.PI&&(i-=ui),s<-Math.PI?s+=ui:s>Math.PI&&(s-=ui),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=o!=this._spherical.radius}if(Oe.setFromSpherical(this._spherical),Oe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Oe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const r=Oe.length();o=this._clampDistance(r*this._scale);const l=r-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){const r=new I(this._mouse.x,this._mouse.y,0);r.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;const c=new I(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(r),this.object.updateMatrixWorld(),o=Oe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(dr.origin.copy(this.object.position),dr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(dr.direction))<Pg?this.object.lookAt(this.target):(Sh.setFromNormalAndCoplanarPoint(this.object.up,this.target),dr.intersectPlane(Sh,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>ko||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ko||this._lastTargetPosition.distanceToSquared(this.target)>ko?(this.dispatchEvent(bh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ui/60*this.autoRotateSpeed*t:ui/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Oe.setFromMatrixColumn(e,0),Oe.multiplyScalar(-t),this._panOffset.add(Oe)}_panUp(t,e){this.screenSpacePanning===!0?Oe.setFromMatrixColumn(e,1):(Oe.setFromMatrixColumn(e,0),Oe.crossVectors(this.object.up,Oe)),Oe.multiplyScalar(t),this._panOffset.add(Oe)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Oe.copy(s).sub(this.target);let a=Oe.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*a/i.clientHeight,this.object.matrix),this._panUp(2*e*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,a=e-i.top,o=i.width,r=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(a/r)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(ui*this._rotateDelta.x/e.clientHeight),this._rotateUp(ui*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(ui*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-ui*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(ui*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-ui*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,a=Math.sqrt(i*i+s*s);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),a=.5*(t.pageY+i.y);this._rotateEnd.set(s,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(ui*this._rotateDelta.x/e.clientHeight),this._rotateUp(ui*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,a=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,r=(t.pageY+e.y)*.5;this._updateZoomParameters(o,r)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new et,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Lg(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function Dg(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Fg(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(R0),this.state=Se.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Ig(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Os.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Se.DOLLY;break;case Os.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Se.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Se.ROTATE}break;case Os.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Se.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Se.PAN}break;default:this.state=Se.NONE}this.state!==Se.NONE&&this.dispatchEvent(Ql)}function kg(n){switch(this.state){case Se.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Se.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Se.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Ug(n){this.enabled===!1||this.enableZoom===!1||this.state!==Se.NONE||(n.preventDefault(),this.dispatchEvent(Ql),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(R0))}function Ng(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function Og(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Us.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Se.TOUCH_ROTATE;break;case Us.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Se.TOUCH_PAN;break;default:this.state=Se.NONE}break;case 2:switch(this.touches.TWO){case Us.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Se.TOUCH_DOLLY_PAN;break;case Us.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Se.TOUCH_DOLLY_ROTATE;break;default:this.state=Se.NONE}break;default:this.state=Se.NONE}this.state!==Se.NONE&&this.dispatchEvent(Ql)}function zg(n){switch(this._trackPointer(n),this.state){case Se.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Se.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Se.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Se.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Se.NONE}}function Bg(n){this.enabled!==!1&&n.preventDefault()}function Vg(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Gg(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const L0={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Da{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Hg=new Wl(-1,1,1,-1,0,1);class Wg extends we{constructor(){super(),this.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xt([0,2,0,0,2,0],2))}}const Yg=new Wg;class D0{constructor(t){this._mesh=new Q(Yg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Hg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class F0 extends Da{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof se?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Fr.clone(t.uniforms),this.material=new se({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new D0(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class wh extends Da{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const s=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let o,r;this.inverse?(o=0,r=1):(o=1,r=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),a.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),a.buffers.stencil.setClear(r),a.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(s.EQUAL,1,4294967295),a.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),a.buffers.stencil.setLocked(!0)}}class Xg extends Da{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class qg{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new et);this._width=i.width,this._height=i.height,e=new qi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Sn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new F0(L0),this.copyPass.material.blending=bn,this.clock=new Ag}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let s=0,a=this.passes.length;s<a;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){const r=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}wh!==void 0&&(o instanceof wh?i=!0:o instanceof Xg&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new et);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class $g extends Da{constructor(t,e,i=null,s=null,a=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ht}render(t,e,i){const s=t.autoClear;t.autoClear=!1;let a,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const jg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ht(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Qs extends Da{constructor(t,e,i,s){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new et(t.x,t.y):new et(256,256),this.clearColor=new ht(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new qi(a,o,{type:Sn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const u=new qi(a,o,{type:Sn});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new qi(a,o,{type:Sn});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),a=Math.round(a/2),o=Math.round(o/2)}const r=jg;this.highPassUniforms=Fr.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new se({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new et(1/a,1/o),a=Math.round(a/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=L0;this.copyUniforms=Fr.clone(h.uniforms),this.blendMaterial=new se({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:be,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ht,this.oldClearAlpha=1,this.basic=new en,this.fsQuad=new D0(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(i,s),this.renderTargetsVertical[a].setSize(i,s),this.separableBlurMaterials[a].uniforms.invSize.value=new et(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,a){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let r=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[l].uniforms.direction.value=Qs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Qs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),r=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new se({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new et(.5,.5)},direction:{value:new et(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new se({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Qs.BlurDirectionX=new et(1,0);Qs.BlurDirectionY=new et(0,1);function ur(n,t,e,i){const s=(n%e+e)%e,a=(t%e+e)%e;let o=Math.imul(s,374761393)+Math.imul(a,668265263)+Math.imul(i,1442695041);return o=(o^o>>>13)*1274126177,((o^o>>>16)>>>0)/4294967295}function Uo(n,t,e,i){const s=n*e,a=t*e,o=Math.floor(s),r=Math.floor(a),l=s-o,c=a-r,h=l*l*(3-2*l),d=c*c*(3-2*c),u=ur(o,r,e,i),f=ur(o+1,r,e,i),v=ur(o,r+1,e,i),m=ur(o+1,r+1,e,i);return(u*(1-h)+f*h)*(1-d)+(v*(1-h)+m*h)*d}function Zg(n=256){const t=document.createElement("canvas");t.width=n,t.height=n;const e=t.getContext("2d"),i=e.createImageData(n,n),s=i.data;for(let o=0;o<n;o++)for(let r=0;r<n;r++){const l=r/n,c=o/n,h=Uo(l,c,4,11)*.52+Uo(l,c,8,29)*.3+Uo(l,c,16,47)*.18,d=Math.max(0,Math.min(255,Math.floor(h*255))),u=(o*n+r)*4;s[u]=d,s[u+1]=d,s[u+2]=d,s[u+3]=255}e.putImageData(i,0,0);const a=new Ei(t);return a.wrapS=Si,a.wrapT=Si,a.needsUpdate=!0,a}function Jg(n=256){const t=document.createElement("canvas");t.width=n,t.height=n;const e=t.getContext("2d");e.fillStyle="#000000",e.fillRect(0,0,n,n),e.strokeStyle="#ffffff",e.lineCap="round";let i=4219;const s=()=>((i=i*16807%2147483647)-1)/2147483646;for(let o=0;o<12;o++){let r=s()*n,l=s()*n;e.lineWidth=1+s()*1.8,e.beginPath(),e.moveTo(r,l);for(let c=0;c<5;c++)r+=(s()-.5)*60,l+=(s()-.5)*60,e.lineTo(r,l);e.stroke()}const a=new Ei(t);return a.wrapS=Si,a.wrapT=Si,a.needsUpdate=!0,a}function Kg(n=7711){const s=document.createElement("canvas");s.width=512,s.height=512;const a=s.getContext("2d");let o=n;const r=()=>((o=o*16807%2147483647)-1)/2147483646,l=[],c=9;for(let f=0;f<c;f++){const v=(r()-.5)*16*Math.PI/180,m=f/c*Math.PI*2+v,g=76*(.6+r()*.8),p=11*(.75+r()*.5);l.push({ang:m,len:g,halfW:p})}const h=[.65,2.75,4.9],d=(f,v)=>{a.save(),a.globalAlpha=v,a.filter=f>0?`blur(${f}px)`:"none",a.strokeStyle="#ffffff",a.lineCap="round";const m=120,g=136;for(let p=0;p<m;p++){const y=p/m*Math.PI*2,w=(p+1.2)/m*Math.PI*2;let x=1;for(const M of h){const E=Math.abs(Math.atan2(Math.sin(y-M),Math.cos(y-M)));E<.24&&(x*=Math.max(0,(E-.08)/.16))}if(x<.05)continue;const A=13*(.55+.45*(.5+.5*Math.sin(y*3+.8)*Math.cos(y*2-.4)))*x;a.lineWidth=Math.max(1.2,A),a.beginPath(),a.arc(256,256,g,y,w),a.stroke()}for(const p of l){a.save(),a.translate(256,256),a.rotate(p.ang);const y=a.createLinearGradient(g-6,0,g+p.len,0);y.addColorStop(0,"rgba(255,255,255,0.95)"),y.addColorStop(.55,"rgba(255,255,255,0.65)"),y.addColorStop(.88,"rgba(255,255,255,0.18)"),y.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=y,a.beginPath(),a.moveTo(g-4,-p.halfW),a.quadraticCurveTo(g+p.len*.45,-p.halfW*.25,g+p.len,0),a.quadraticCurveTo(g+p.len*.45,p.halfW*.25,g-4,p.halfW),a.closePath(),a.fill(),a.restore()}a.restore()};d(7,.36),d(2,.65),d(0,1);const u=new Ei(s);return u.needsUpdate=!0,u}function Qg(n=512,t=7,e=5113){let i=e;const s=()=>((i=i*16807%2147483647)-1)/2147483646,a=[];for(let u=0;u<t;u++)for(let f=0;f<t;f++)a.push([(f+.15+s()*.7)/t,(u+.15+s()*.7)/t]);const o=document.createElement("canvas");o.width=n,o.height=n;const r=o.getContext("2d"),l=r.createImageData(n,n),c=l.data,h=1/t;for(let u=0;u<n;u++)for(let f=0;f<n;f++){const v=(f+.5)/n,m=(u+.5)/n,g=Math.floor(v*t),p=Math.floor(m*t);let y=9,w=9;for(let b=-2;b<=2;b++)for(let R=-2;R<=2;R++){const U=((g+R)%t+t)%t,D=((p+b)%t+t)%t,N=a[D*t+U],H=N[0]+Math.floor((g+R)/t)*1,Y=N[1]+Math.floor((p+b)/t)*1,J=Math.hypot(v-H,m-Y);J<y?(w=y,y=J):J<w&&(w=J)}const x=(w-y)/h,C=Math.exp(-Math.pow(x/.05,2)),A=Math.exp(-Math.pow(x/.14,2))*.25,M=.03+.05*(1-Math.min(1,y/h)),E=Math.min(1,C+A+M),S=(u*n+f)*4;c[S]=255,c[S+1]=255,c[S+2]=255,c[S+3]=Math.floor(E*255)}r.putImageData(l,0,0);const d=new Ei(o);return d.wrapS=Si,d.wrapT=Si,d.needsUpdate=!0,d}function tv(){const e=document.createElement("canvas");e.width=512,e.height=64;const i=e.getContext("2d"),s=i.createImageData(512,64),a=s.data;for(let r=0;r<512;r++){const l=r/511,c=1-Math.pow(Math.max(0,(l-.93)/.07),2),h=Math.pow(l,1.6),d=.18+.82*Math.pow(l,.7);for(let u=0;u<64;u++){const f=(u+.5)/64*2-1,v=Math.exp(-Math.pow(f/(.55*d),2)),m=Math.max(0,Math.min(1,v*h*c)),g=(u*512+r)*4;a[g]=255,a[g+1]=255,a[g+2]=255,a[g+3]=Math.floor(m*255)}}i.putImageData(s,0,0);const o=new Ei(e);return o.wrapS=_n,o.needsUpdate=!0,o}function ev(){const i=document.createElement("canvas");i.width=512,i.height=512;const s=i.getContext("2d"),a=(d,u)=>{s.save(),s.globalAlpha=u,s.filter=d>0?`blur(${d}px)`:"none",s.strokeStyle="#ffffff",s.fillStyle="#ffffff",s.lineCap="round";const f=96;for(let m=0;m<2;m++){const g=m===0?222:178;for(let p=0;p<f;p++){const y=p/f*Math.PI*2,w=(p+1.15)/f*Math.PI*2,x=(m===0?5.5:3.2)*(.35+.65*Math.pow(Math.sin(y*2+m),2));s.lineWidth=x,s.beginPath(),s.arc(256,256,g,y,w),s.stroke()}}for(let m=0;m<6;m++){const g=m/6*Math.PI*2+.12,p=g+Math.PI*.24;s.lineWidth=2.2+m%2*2.4,s.beginPath(),s.arc(256,256,134,g,p),s.stroke()}for(let m=0;m<8;m++){const g=m/8*Math.PI*2,p=(m+3)/8*Math.PI*2,y=256+Math.cos(g)*176,w=256+Math.sin(g)*176,x=256+Math.cos(p)*176,C=256+Math.sin(p)*176,A=(y+x)*.5,M=(w+C)*.5,E=s.createLinearGradient(y,w,x,C);E.addColorStop(0,"rgba(255,255,255,0.25)"),E.addColorStop(.5,"rgba(255,255,255,1)"),E.addColorStop(1,"rgba(255,255,255,0.25)"),s.strokeStyle=E,s.lineWidth=m%2===0?4.2:2.1,s.beginPath(),s.moveTo(y,w),s.quadraticCurveTo(A+(256-A)*.12,M+(256-M)*.12,x,C),s.stroke()}s.strokeStyle="#ffffff",s.lineJoin="round";const v=30;for(let m=0;m<v;m++){const g=m/v*Math.PI*2;s.save(),s.translate(256+Math.cos(g)*200,256+Math.sin(g)*200),s.rotate(g+Math.PI/2);const p=c[m%c.length];for(let y=0;y<p.length;y++){const[w,x,C,A]=p[y];s.lineWidth=y===0?3.2:2,s.beginPath(),s.moveTo(w*9,x*12),s.lineTo(C*9,A*12),s.stroke()}s.restore(),m%5===0&&(s.beginPath(),s.arc(256+Math.cos(g+Math.PI/v)*200,256+Math.sin(g+Math.PI/v)*200,3.2,0,Math.PI*2),s.fill())}s.restore()};let o=9157;const r=()=>((o=o*16807%2147483647)-1)/2147483646,l=()=>[-1,-.5,0,.5,1][Math.floor(r()*5)],c=[];for(let d=0;d<11;d++){const u=[[0,-1,0,1]],f=2+Math.floor(r()*2);for(let v=0;v<f;v++)u.push([l()*.9,l(),l()*.9,l()]);c.push(u)}a(5,.3),a(0,1);const h=new Ei(i);return h.needsUpdate=!0,h}function iv(){const i=document.createElement("canvas");i.width=512,i.height=512;const s=i.getContext("2d");let a=8821;const o=()=>((a=a*16807%2147483647)-1)/2147483646,r=[];for(let h=0;h<11;h++){const d=h/11*Math.PI*2+(o()-.5)*.35,u=[[256,256]];let f=d;for(let v=1;v<=6;v++){f+=(o()-.5)*.38;const m=v/6*(150+o()*88);u.push([256+Math.cos(f)*m,256+Math.sin(f)*m])}r.push({pts:u,w:3.5+o()*4.5})}const l=(h,d)=>{s.save(),s.globalAlpha=d,s.filter=h>0?`blur(${h}px)`:"none",s.strokeStyle="#ffffff",s.lineCap="round",s.lineJoin="miter";for(const u of r)for(let f=0;f<u.pts.length-1;f++){const v=1-f/u.pts.length;s.lineWidth=Math.max(1,u.w*v),s.beginPath(),s.moveTo(u.pts[f][0],u.pts[f][1]),s.lineTo(u.pts[f+1][0],u.pts[f+1][1]),s.stroke()}s.restore()};l(6,.38),l(0,1);const c=new Ei(i);return c.needsUpdate=!0,c}function fr(n="star_asymmetric"){const s=document.createElement("canvas");s.width=256,s.height=256;const a=s.getContext("2d");let o=n==="cross_flare"?1337:n==="diamond_cut"?7331:n==="frost_crystal"?9123:4242;const r=()=>((o=o*16807%2147483647)-1)/2147483646,l=a.createRadialGradient(128,128,2,128,128,56);l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(.38,"rgba(255,255,255,0.42)"),l.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=l,a.fillRect(0,0,256,256),a.fillStyle="#ffffff";const c=(d,u,f)=>{a.save(),a.translate(128,128),a.rotate(d),a.beginPath(),a.moveTo(-f*.5,0),a.lineTo(0,-f),a.lineTo(u,0),a.lineTo(0,f),a.closePath(),a.fill(),a.restore()};if(n==="cross_flare"){c(-Math.PI/2,124,9),c(Math.PI/2,118,9),c(0,108,7),c(Math.PI,108,7);for(let d=0;d<6;d++)c(r()*Math.PI*2,42+r()*58,2.5+r()*2.5)}else if(n==="diamond_cut"){c(-.42,125,10),c(-.42+Math.PI,125,10),c(1.15,76,5),c(1.15+Math.PI,72,5);for(let d=0;d<5;d++)c(r()*Math.PI*2,35+r()*50,2+r()*2)}else if(n==="frost_crystal"){for(let d=0;d<6;d++){const u=d/6*Math.PI*2+(r()-.5)*.14;c(u,78+r()*46,5.5+r()*3.5)}for(let d=0;d<6;d++)c(r()*Math.PI*2,36+r()*44,2.5)}else for(let d=0;d<11;d++){const u=d/11*Math.PI*2+(r()-.5)*.42;c(u,46+r()*78,2.5+r()*6.5)}const h=new Ei(s);return h.needsUpdate=!0,h}function ii(n="soft_orb"){const s=document.createElement("canvas");s.width=256,s.height=256;const a=s.getContext("2d");if(n==="soft_orb"){const r=a.createRadialGradient(128,128,2,128,128,122);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.24,"rgba(255,255,255,0.72)"),r.addColorStop(.58,"rgba(255,255,255,0.18)"),r.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=r,a.fillRect(0,0,256,256)}else if(n==="smoke_puff"){const r=[[0,0,96,.72],[-28,-14,68,.52],[26,12,70,.52],[10,-24,62,.48],[-18,22,60,.45]];for(const[l,c,h,d]of r){const u=a.createRadialGradient(128+l,128+c,4,128+l,128+c,h);u.addColorStop(0,`rgba(255,255,255,${d})`),u.addColorStop(.55,`rgba(255,255,255,${(d*.38).toFixed(2)})`),u.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=u,a.beginPath(),a.arc(128+l,128+c,h,0,Math.PI*2),a.fill()}}else if(n==="ring_thin"){const r=a.createRadialGradient(128,128,98,128,128,124);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.45,"rgba(255,255,255,0.95)"),r.addColorStop(.75,"rgba(255,255,255,0.3)"),r.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=r,a.fillRect(0,0,256,256)}else if(n==="slash_arc")for(let r=0;r<90;r++){const l=r/89,c=-Math.PI*.72+l*Math.PI*1.44,h=Math.sin(l*Math.PI),d=28*Math.pow(h,.8),u=96,f=128+Math.cos(c)*u,v=128+Math.sin(c)*u,m=a.createRadialGradient(f,v,1,f,v,Math.max(2,d));m.addColorStop(0,`rgba(255,255,255,${(.3+h*.7).toFixed(2)})`),m.addColorStop(.5,`rgba(255,255,255,${(h*.28).toFixed(2)})`),m.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=m,a.beginPath(),a.arc(f,v,Math.max(2,d),0,Math.PI*2),a.fill()}else if(n==="spark_streak"){a.save(),a.translate(128,128),a.scale(.52,1);const r=a.createRadialGradient(0,0,4,0,0,118);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.35,"rgba(255,255,255,0.78)"),r.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=r,a.beginPath(),a.arc(0,0,118,0,Math.PI*2),a.fill(),a.restore()}else if(n==="vortex"){a.strokeStyle="#ffffff";for(let r=0;r<5;r++){a.lineWidth=6,a.beginPath();for(let l=0;l<42;l++){const c=l/41,h=r*(Math.PI*2/5)+c*Math.PI*2.4,d=14+c*104,u=128+Math.cos(h)*d,f=128+Math.sin(h)*d;l===0?a.moveTo(u,f):a.lineTo(u,f)}a.stroke()}}else if(n==="note")a.filter="blur(4px)",a.fillStyle="rgba(255,255,255,0.45)",a.font="900 165px serif",a.textAlign="center",a.textBaseline="middle",a.fillText("♪",128,136),a.filter="none",a.fillStyle="#ffffff",a.fillText("♪",128,136);else if(n==="chevron"){const r=(l,c)=>{a.save(),a.filter=l?`blur(${l}px)`:"none",a.globalAlpha=c,a.strokeStyle="#ffffff",a.lineWidth=22,a.lineCap="round",a.lineJoin="round";for(const h of[-30,34])a.beginPath(),a.moveTo(66,128+h+40),a.lineTo(128,128+h-22),a.lineTo(190,128+h+40),a.stroke();a.restore()};r(10,.6),r(0,1)}else if(n==="bubble"){const r=a.createRadialGradient(128,128,40,128,128,110);r.addColorStop(0,"rgba(255,255,255,0.12)"),r.addColorStop(.8,"rgba(255,255,255,0.35)"),r.addColorStop(.93,"rgba(255,255,255,1)"),r.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=r,a.fillRect(0,0,256,256);const l=a.createRadialGradient(88,84,2,88,84,26);l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=l,a.fillRect(0,0,256,256)}else if(n==="cross")for(const[r,l]of[[10,.6],[0,1]])a.save(),a.filter=r?`blur(${r}px)`:"none",a.globalAlpha=l,a.fillStyle="#ffffff",a.fillRect(106,46,44,164),a.fillRect(46,106,164,44),a.restore();else if(n==="disc"){const r=a.createRadialGradient(128,128,0,128,128,124);r.addColorStop(0,"rgba(255,255,255,0.35)"),r.addColorStop(.82,"rgba(255,255,255,0.55)"),r.addColorStop(.95,"rgba(255,255,255,0.95)"),r.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=r,a.fillRect(0,0,256,256)}else if(n==="star4"){const r=a.createRadialGradient(128,128,2,128,128,60);r.addColorStop(0,"rgba(255,255,255,0.9)"),r.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=r,a.fillRect(0,0,256,256),a.fillStyle="#ffffff";for(let l=0;l<4;l++)a.save(),a.translate(128,128),a.rotate(l*Math.PI/2),a.beginPath(),a.moveTo(0,-120),a.quadraticCurveTo(7,-14,0,0),a.quadraticCurveTo(-7,-14,0,-120),a.fill(),a.restore()}else if(n==="petal"){a.save(),a.filter="blur(2px)";const r=a.createLinearGradient(128,18,128,238);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(1,"rgba(255,255,255,0.55)"),a.fillStyle=r,a.beginPath(),a.moveTo(128,240),a.bezierCurveTo(220,158,198,32,144,20),a.lineTo(128,42),a.lineTo(112,20),a.bezierCurveTo(58,32,36,158,128,240),a.fill(),a.restore()}else if(n==="blade"){const r=(l,c)=>{a.save(),a.filter=l?`blur(${l}px)`:"none",a.globalAlpha=c,a.fillStyle="#ffffff",a.beginPath(),a.moveTo(128,252),a.lineTo(141,88),a.lineTo(137,46),a.lineTo(119,46),a.lineTo(115,88),a.closePath(),a.fill(),a.fillRect(82,34,92,13),a.fillRect(122,4,12,32),a.restore()};r(9,.55),r(0,1)}else if(n==="flame_tongues"){const r=a.createImageData(256,256),l=r.data;for(let c=0;c<256;c++){const h=c/256,d=.55+.18*Math.sin(h*Math.PI*2*3+.4)+.12*Math.sin(h*Math.PI*2*7+1.7)+.07*Math.sin(h*Math.PI*2*13+2.9);for(let u=0;u<256;u++){const f=1-u/256,v=1-Math.min(1,Math.max(0,(f-(d-.22))/.22)),m=Math.min(1,f/.06),g=.55+.45*(1-f),p=Math.max(0,Math.min(1,v*m*g)),y=(u*256+c)*4;l[y]=255,l[y+1]=255,l[y+2]=255,l[y+3]=Math.floor(p*255)}}a.putImageData(r,0,0)}else if(n==="beam_grad"){const r=a.createLinearGradient(0,256,0,0);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.08,"rgba(255,255,255,1)"),r.addColorStop(.45,"rgba(255,255,255,0.78)"),r.addColorStop(.8,"rgba(255,255,255,0.22)"),r.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=r,a.fillRect(0,0,256,256)}const o=new Ei(s);return n==="flame_tongues"&&(o.wrapS=Si,o.wrapT=_n),o.needsUpdate=!0,o}const nv=`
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
`;function av({maskTex:n,noiseTex:t,colorMain:e="#ffaa33",colorCore:i="#ffffff",alpha:s=1,scrollX:a=0,scrollY:o=-.5,noiseScale:r=2,noiseStrength:l=.55,erosion:c=.08,erosionSoft:h=.16,coreBoost:d=1.45,useFresnel:u=!1,fresnelPower:f=1.6,topTaper:v=!1,ringMode:m=!1,tipErode:g=!1,additive:p=!0,colorGlow:y=null,shellMode:w=!1,slashMode:x=!1,radialFade:C=!1,arc:A=.6,slashThick:M=.24,maskRepeat:E=[1,1],maskScroll:S=[0,0]}){return new se({vertexShader:nv,fragmentShader:sv,uniforms:{uMask:{value:n},uNoise:{value:t},uColorMain:{value:new ht(e)},uColorCore:{value:new ht(i)},uAlpha:{value:s},uTime:{value:0},uScroll:{value:new et(a,o)},uNoiseScale:{value:r},uNoiseStrength:{value:l},uErosion:{value:c},uErosionSoft:{value:h},uCoreBoost:{value:d},uUseFresnel:{value:u?1:0},uFresnelPower:{value:f},uTopTaper:{value:v?1:0},uRingMode:{value:m?1:0},uTipErode:{value:g?1:0},uColorGlow:{value:new ht(y||e)},uShellMode:{value:w?1:0},uSlashMode:{value:x?1:0},uRadialFade:{value:C?1:0},uSweep:{value:.5},uArc:{value:A},uSlashThick:{value:M},uMaskRepeat:{value:new et(E[0],E[1])},uMaskScroll:{value:new et(S[0],S[1])}},transparent:!0,depthWrite:!1,blending:p?be:si,side:Pe})}function No(n,t){if(!n||n.length===0)return 1;if(n.length===1)return n[0].v;const e=Math.max(0,Math.min(1,t));if(e<=n[0].t)return n[0].v;for(let i=0;i<n.length-1;i++){const s=n[i],a=n[i+1];if(e<=a.t){const o=Math.max(1e-4,a.t-s.t);return s.v+(a.v-s.v)*((e-s.t)/o)}}return n[n.length-1].v}const Eh=new ht,Ah=new ht;function rv(n,t,e){if(!n||n.length===0)return e.set("#ffaa33");if(n.length===1)return e.set(n[0].hex);const i=Math.max(0,Math.min(1,t));if(i<=n[0].t)return e.set(n[0].hex);for(let s=0;s<n.length-1;s++){const a=n[s],o=n[s+1];if(i<=o.t){const r=Math.max(1e-4,o.t-a.t);return Eh.set(a.hex),Ah.set(o.hex),e.copy(Eh).lerp(Ah,(i-a.t)/r)}}return e.set(n[n.length-1].hex)}function pr(n){let t=n%2147483647;return t<=0&&(t+=2147483646),()=>(t=t*16807%2147483647,(t-1)/2147483646)}function Th(n,t){const e=new Zl(n,0),i=e.attributes.position,s=new I,a=new Map;for(let o=0;o<i.count;o++){s.fromBufferAttribute(i,o);const r=`${Math.round(s.x*100)},${Math.round(s.y*100)},${Math.round(s.z*100)}`;a.has(r)||a.set(r,.7+t()*.6);const l=a.get(r);i.setXYZ(o,s.x*l,s.y*l,s.z*l)}return e.computeVertexNormals(),e}function Ch(n,t,e,i=3,s=.6){const a=new nn({color:new ht(n||"#2a2420"),roughness:.9,metalness:.05,emissive:new ht(t||"#ff5a14"),emissiveMap:e,emissiveIntensity:1.5,blending:si,transparent:!1,depthWrite:!0});return a.onBeforeCompile=o=>{o.uniforms.uRimColor={value:new ht(t||"#ff7b24")},o.uniforms.uRimPower={value:i},o.uniforms.uRimIntensity={value:s},o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
      uniform vec3 uRimColor;
      uniform float uRimPower;
      uniform float uRimIntensity;`),o.fragmentShader=o.fragmentShader.replace("#include <dithering_fragment>",`float rimNdotV = clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);
       float rimFactor = pow(1.0 - rimNdotV, uRimPower) * uRimIntensity;
       gl_FragColor.rgb += uRimColor * rimFactor;
       #include <dithering_fragment>`)},a}const Ri=new ht,ts=new I,Ds=new I;new ht("#ffffff");new ht("#ffe266");new ht("#ff6a14");const Oo=new ht;class ov{constructor(t){this.container=t,this.scene=new sg,this.scene.background=new ht("#14100f"),this.scene.fog=new Xl("#14100f",.05);const e=t.clientWidth||800,i=t.clientHeight||480;this.camera=new xi(44,e/i,.1,120),this.camera.position.set(4.8,3.6,5.8),this.renderer=new ng({antialias:!0,preserveDrawingBuffer:!0}),this.renderer.setSize(e,i),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.toneMapping=Wh,this.renderer.toneMappingExposure=1,t.appendChild(this.renderer.domElement),this.controls=new Rg(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.07,this.controls.target.set(0,.85,0),this.controls.update(),this.composer=new qg(this.renderer),this.composer.addPass(new $g(this.scene,this.camera)),this.bloomPass=new Qs(new et(e,i),.7,.45,.85),this.composer.addPass(this.bloomPass);const s=new T0("#3a3040","#120c08",.42);this.scene.add(s);const a=new P0("#c8b8a8",.35);a.position.set(5,9,4),this.scene.add(a),this.impactLight=new xh("#ff7b24",0,14,1.7),this.impactLight.position.set(0,1.1,0),this.scene.add(this.impactLight),this.effectLight=new xh("#ff8a2a",0,11,1.5),this.effectLight.position.set(0,1.3,0),this.scene.add(this.effectLight),this._lightCol=new ht,this._layerCol=new ht,this._glowCol=new ht,this._spA=new ht("#ffffff"),this._spB=new ht("#ffe266"),this._spC=new ht("#ff6a14"),this.animeStep=!1;const o=new zt(40,40),r=new nn({color:"#5a4a40",roughness:.92,metalness:.04});this.floor=new Q(o,r),this.floor.rotation.x=-Math.PI/2,this.floor.position.y=-.01,this.scene.add(this.floor),this.grid=new Tg(24,24,"#6a7590","#454e66"),this.grid.material.transparent=!0,this.grid.material.opacity=.15,this.grid.visible=!1,this.scene.add(this.grid),this.texNoise=Zg(256),this.texRune=ev(),this.texGroundCrack=iv(),this.texRockCracks=Jg(256),this.texSpikeHalo=Kg(7711),this.texSoftOrb=ii("soft_orb"),this.texSmokePuff=ii("smoke_puff"),this.texRingThin=ii("ring_thin"),this.texSlashArc=ii("slash_arc"),this.texSparkStreak=ii("spark_streak"),this.texVortex=ii("vortex"),this.texNote=ii("note"),this.texBeamGrad=ii("beam_grad"),this.texVoronoi=Qg(512,7),this.texRibbon=tv(),this.texChevron=ii("chevron"),this.texStar=ii("star4"),this.texPetal=ii("petal"),this.texBlade=ii("blade"),this.texFlame=ii("flame_tongues"),this.texCross=ii("cross"),this.texDisc=ii("disc"),this.texBubble=ii("bubble"),this.flashTextures={star_asymmetric:fr("star_asymmetric"),cross_flare:fr("cross_flare"),diamond_cut:fr("diamond_cut"),frost_crystal:fr("frost_crystal")},this.shakeOffset=new I,this.vfxRoot=new Ut,this.scene.add(this.vfxRoot),this.layerObjects=new Map,this.mirror=!1,this._onResize=()=>this.resize(),window.addEventListener("resize",this._onResize)}resize(){const t=this.container.clientWidth||800,e=this.container.clientHeight||480;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e),this.composer.setSize(t,e)}setGridVisible(t){this.grid.visible=t}setAnimeStep(t){this.animeStep=!!t}setBloomStrength(t){this.bloomPass.strength=Number(t)}setCameraPreset(t){if(t==="front")this.camera.position.set(0,1.8,7.2),this.controls.target.set(0,1,0);else if(t==="top")this.camera.position.set(.01,8.2,.01),this.controls.target.set(0,0,0);else if(t==="game"){const i=50*Math.PI/180;this.camera.position.set(0,.9+9.2*Math.sin(i),9.2*Math.cos(i)),this.controls.target.set(0,.9,0)}else this.camera.position.set(4.8,3.6,5.8),this.controls.target.set(0,.85,0);this.controls.update()}disposeLayerObj(t){t.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material.forEach(i=>i.dispose()):e.material.dispose())}),this.vfxRoot.remove(t)}rebuildLayers(t){for(const e of this.layerObjects.values())this.disposeLayerObj(e);this.layerObjects.clear();for(let e=0;e<t.length;e++){const i=t[e],s=this.buildLayerMesh(i,e+1);this.vfxRoot.add(s),this.layerObjects.set(i.id,s)}}makeShaderMat(t,e,i={}){return av({maskTex:e,noiseTex:this.texNoise,colorMain:t.colorMain||"#ffaa33",colorCore:t.colorCore||"#ffffff",alpha:t.opacity??.95,scrollX:i.scrollX??t.uvScrollX??.15,scrollY:i.scrollY??t.uvScrollY??-.6,noiseScale:i.noiseScale??t.noiseScale??2.2,noiseStrength:i.noiseStrength??t.noiseStrength??.55,erosion:.08,erosionSoft:t.erosionSoft??.16,coreBoost:i.coreBoost??t.coreBoost??1.55,useFresnel:!!i.useFresnel,fresnelPower:i.fresnelPower??1.8,topTaper:!!i.topTaper,ringMode:!!i.ringMode,tipErode:!!i.tipErode,additive:i.additive??t.additive!==!1,colorGlow:t.colorGlow||t.colorMain,shellMode:!!i.shellMode,maskRepeat:i.maskRepeat||[1,1],maskScroll:i.maskScroll||[0,0],slashMode:!!i.slashMode,radialFade:!!i.radialFade,arc:i.arc??.6,slashThick:i.slashThick??.24})}buildSubEmitter(t,e){const i=t.subEmitter;if(!i||!i.enabled)return null;const s=pr(e*3571+97),a=new Ut,o=Math.max(4,Math.min(80,Math.round(i.count||48))),r=i.kind||"sparks",l=r==="inward",c=((i.sizeMin??.1)+(i.sizeMax??.28))*.5,h=((i.speedMin??2)+(i.speedMax??5.5))*.5,d=((i.lifeMin??.35)+(i.lifeMax??.85))*.5,u=[],f=v=>{const m=v==="dust",g=v==="embers",p=m?this.texSmokePuff:g?this.texSoftOrb:this.texSparkStreak,y=new gn({map:p,color:new ht(m?"#6b5a4a":"#ffffff").multiplyScalar(m?1:1.35),transparent:!0,opacity:m?.52:.95,blending:m?si:be,depthWrite:!1}),w=new Nn(y),x=s()*Math.PI*2,C=(m?.62:g?.13:c)*(.5+s()*1),A=(m?2.4:g?1.1:h)*(.5+s()*1),M=(m?.85:g?.95:d)*(.5+s()*1),E=m?.08+s()*.12:l?(s()-.3)*.9:g?.7+s()*.9:.2+s()*1.05;w.userData={vx:Math.cos(x)*A*(m?1.1:.85),vy:E*A,vz:Math.sin(x)*A*(m?1.1:.85),startR:(1.5+s()*1.8)*(t.radius||1.4),ang:x,elev:E,sz:C,life:Math.max(.22,Math.min(1,M)),delay:v==="sparks"?s()*.025:g?.05+s()*.25:m?s()*.05:s()*.18,rot0:s()*Math.PI*2,rotSpd:m?(s()-.5)*1.4:(s()-.5)*4,drag:i.drag??2.4,gravity:i.gravity??3.2,stretch:i.stretch??.08,dustAlpha:.4+s()*.2,kind:v},a.add(w),u.push(w)};for(let v=0;v<o;v++)f(r);if(r==="sparks"){const v=i.emberCount??12;for(let m=0;m<v;m++)f("embers")}return a.userData.subParts=u,a}buildLayerMesh(t,e){const i=new Ut,s=new Ut;i.add(s),i.userData.mainGroup=s;const a=t.radius||1.4,o=Math.max(1,Math.round(t.count||8)),r=pr(e*7919);switch(t.type){case"spike_halo":{const c=new Q(new zt(a*2.8,a*2.8),this.makeShaderMat(t,this.texSpikeHalo,{noiseStrength:.45,tipErode:!0}));s.add(c);const h=new Q(new zt(a*1.68,a*1.68),this.makeShaderMat(t,this.texSoftOrb,{ringMode:!0,coreBoost:.75,scrollY:.6}));h.position.z=.03,s.add(h),i.userData.counterRing=h;break}case"ring":case"double_ring":{const c=t.type==="double_ring"?2:1;for(let h=0;h<c;h++){const d=h===0?1:.68,u=new Q(new zt(a*2.5*d,a*2.5*d),this.makeShaderMat(t,this.texSoftOrb,{ringMode:!0,scrollY:-.75*(h+1)}));u.rotation.x=-Math.PI/2,u.position.y=h*.12,s.add(u)}if(t.phase==="anticipation"){const h=new Q(new zt(a*.75,a*.75),this.makeShaderMat(t,this.texSoftOrb,{noiseStrength:.25,coreBoost:1}));h.position.y=.95,i.userData.anticipationCore=h,i.add(h)}break}case"rune":{const c=new Q(new zt(a*2.4,a*2.4),this.makeShaderMat(t,this.texRune,{noiseScale:2.4,scrollX:.08,scrollY:-.18}));c.rotation.x=-Math.PI/2,s.add(c);break}case"ground_crack":{const c=new Q(new zt(a*2.5,a*2.5),this.makeShaderMat(t,this.texGroundCrack,{noiseScale:2,noiseStrength:.4,scrollX:0,scrollY:-.15}));c.rotation.x=-Math.PI/2,s.add(c);break}case"portal_vortex":{const c=new Q(new zt(a*2.6,a*2.6),this.makeShaderMat(t,this.texVortex,{scrollX:.35,scrollY:-.55}));s.add(c);break}case"slash":case"double_slash":case"vertical_slash":case"spin_slash":case"crescent_wave":{const c=t.type==="spin_slash"?.85:Math.max(.15,Math.min(.95,(t.arcDeg||200)/360)),h=(d=1)=>{const u=new Q(new zt(a*2.4*d,a*2.4*d),this.makeShaderMat(t,this.texSoftOrb,{slashMode:!0,arc:c,slashThick:t.slashThick??.32,scrollX:.9,scrollY:-.35,noiseStrength:.5,coreBoost:Math.max(1.6,t.coreBoost||1.9)}));return u.rotation.x=-Math.PI/2,u};if(t.type==="double_slash"){const d=h(1);d.rotation.z=.42;const u=h(.96);u.rotation.z=-.42,u.rotation.y=Math.PI*.55,s.add(d,u)}else if(t.type==="vertical_slash"){const d=h(1.1);d.rotation.z=Math.PI/2,s.add(d)}else if(t.type==="spin_slash")for(let d=0;d<2;d++){const u=h(.9+d*.18);u.position.y=(d-.5)*.3,u.rotation.y=d*Math.PI,s.add(u)}else{const d=h(1.05);t.type==="crescent_wave"&&(d.rotation.z=Math.PI/2,i.userData.forwardMove=!0),s.add(d)}break}case"beam":case"pillar_ring":{const c=(h,d)=>{const u=new Ut,f=new Q(new Je(h*.18,h*.95,d,28,1,!0),this.makeShaderMat(t,this.texBeamGrad,{useFresnel:!0,fresnelPower:2.2,topTaper:!0,scrollY:-1.45,noiseStrength:.65,coreBoost:.85}));f.position.y=d*.5;const v=new Q(new Je(h*.04,h*.24,d,18,1,!0),this.makeShaderMat(t,this.texBeamGrad,{useFresnel:!0,fresnelPower:1.2,topTaper:!0,scrollY:-2.1,noiseStrength:.35,coreBoost:Math.max(1.4,t.coreBoost||1.75)}));v.position.y=d*.5;const m=new Q(new zt(h*1.9,h*1.9),this.makeShaderMat(t,this.texSoftOrb,{noiseStrength:.45,coreBoost:.9}));return m.rotation.x=-Math.PI/2,m.position.y=.04,u.add(f,v,m),u};if(t.type==="pillar_ring"){const h=Math.max(3,Math.min(10,o));for(let d=0;d<h;d++){const u=d/h*Math.PI*2,f=c(.32,5.5);f.position.set(Math.cos(u)*a,0,Math.sin(u)*a),s.add(f)}}else s.add(c(a,8.5));break}case"laser_ray":case"spear_thrust":{const h=new Q(new Je(a*.14,a*.42,7.5,22,1,!0),this.makeShaderMat(t,this.texBeamGrad,{useFresnel:!0,fresnelPower:2,topTaper:!0,scrollY:-2,coreBoost:.85}));h.rotation.z=-Math.PI/2,h.position.x=7.5*.5;const d=new Q(new Je(a*.04,a*.14,7.5,14,1,!0),this.makeShaderMat(t,this.texBeamGrad,{useFresnel:!0,fresnelPower:1.1,topTaper:!0,scrollY:-2.6,coreBoost:1.75}));d.rotation.z=-Math.PI/2,d.position.x=7.5*.5,s.add(h,d),t.type==="spear_thrust"&&(i.userData.forwardMove=!0);break}case"tornado":case"helix_pillar":case"cone_blast":{const h=new Q(new Je(a*1.15,a*.25,5.8,28,1,!0),this.makeShaderMat(t,this.texBeamGrad,{useFresnel:!0,fresnelPower:1.6,topTaper:!0,scrollX:1.4,scrollY:-1.8,noiseScale:3.2,noiseStrength:.82}));h.position.y=5.8*.5,s.add(h);break}case"starburst":{const c=this.flashTextures[t.flashStyle]||this.flashTextures.star_asymmetric,h=new Q(new zt(a*2.4,a*2.4),this.makeShaderMat(t,c,{noiseStrength:.2,coreBoost:Math.max(1.9,t.coreBoost||2.3)}));i.userData.billboard=!0,s.add(h);const d=new Q(new zt(a*2.8,a*2.8),this.makeShaderMat(t,this.texRingThin,{noiseStrength:.25,coreBoost:1.25}));d.rotation.x=-Math.PI/2,d.position.y=-(t.posY||0)+.05;const u=new Q(new zt(a*2.2,a*2.2),this.makeShaderMat(t,this.texSoftOrb,{noiseStrength:.2,coreBoost:.85}));u.rotation.x=-Math.PI/2,u.position.y=-(t.posY||0)+.03,i.userData.impactGround=new Ut,i.userData.impactGround.add(d,u),i.add(i.userData.impactGround);break}case"orb":{const c=new Q(new zt(a*2.2,a*2.2),this.makeShaderMat(t,this.texSoftOrb,{noiseStrength:.5,scrollY:-.9}));i.userData.billboard=!0,s.add(c);break}case"hex_shield":{const c=new Q(new Xi(a,48,24,0,Math.PI*2,0,Math.PI/2),this.makeShaderMat(t,this.texVoronoi,{shellMode:!0,maskRepeat:[4,2],maskScroll:[.015,.03],noiseScale:3,noiseStrength:.5,scrollY:-.25}));s.add(c);const h=new Q(new zt(a*2.1/.74,a*2.1/.74),this.makeShaderMat(t,this.texSoftOrb,{ringMode:!0,coreBoost:Math.max(1.6,t.coreBoost||1.8),scrollY:-.5}));h.rotation.x=-Math.PI/2,h.position.y=.03,s.add(h),i.userData.noSpin=!0;break}case"orbit_rings":{i.userData.ribbons=[];const c=Math.max(1,Math.min(4,Math.round(t.count||2)));for(let h=0;h<c;h++){const d=a*(1+h*.12),u=Math.PI*(1.15+r()*.35),f=a*(.07+r()*.03),v=this.makeRibbonGeometry(d,u,f,72),m=new Q(v,this.makeShaderMat(t,this.texRibbon,{noiseStrength:.25,coreBoost:Math.max(1.3,t.coreBoost||1.6),scrollX:-.6,scrollY:0})),g=new Ut;g.rotation.set((r()-.5)*.7,r()*Math.PI*2,(r()-.5)*.7),g.position.y=(h-(c-1)/2)*.25*a,g.add(m),s.add(g),i.userData.ribbons.push({mesh:m,speed:(1.6+r()*1.2)*(h%2===0?1:-1),phase:r()*Math.PI*2})}i.userData.noSpin=!0;break}case"music_notes":{const c=Math.max(3,Math.min(20,o));for(let h=0;h<c;h++){const d=h/c*Math.PI*2,u=new Nn(new gn({map:this.texNote,color:new ht(h%2===0?t.colorMain:t.colorCore).multiplyScalar(1.35),transparent:!0,opacity:.95,blending:be,depthWrite:!1})),f=a*(.55+h%3*.22);u.position.set(Math.cos(d)*f,.25+h%4*.45,Math.sin(d)*f),u.scale.set(.55,.55,.55),s.add(u)}break}case"lightning":{i.userData.lightning={bolts:Math.max(1,Math.min(8,o)),key:-1,seed:e},i.userData.noSpin=!0;break}case"sword_rain":{i.userData.swords=[];const c=Math.max(3,Math.min(24,o));for(let h=0;h<c;h++){const d=new Ut,u=a*(.95+r()*.35);for(let g=0;g<2;g++){const p=new Q(new zt(u*.42,u),this.makeShaderMat(t,this.texBlade,{noiseStrength:.2,coreBoost:Math.max(1.5,t.coreBoost||1.8)}));p.position.y=u*.5,p.rotation.y=g*(Math.PI/2),d.add(p)}const f=new Q(new zt(a*1.1,a*1.1),this.makeShaderMat(t,this.texRingThin,{noiseStrength:.2,coreBoost:1.3}));f.rotation.x=-Math.PI/2,f.position.y=.04,s.add(d,f);const v=r()*Math.PI*2,m=Math.sqrt(r())*a*1.4;i.userData.swords.push({sg:d,ring:f,x:Math.cos(v)*m,z:Math.sin(v)*m,tilt:(r()-.5)*.35,yaw:r()*Math.PI,delay:h/c*.45+r()*.05,sink:u*.32})}i.userData.noSpin=!0;break}case"meteor":{const c=a*.32,h=new Q(Th(c,r),Ch("#2a2420",t.colorGlow||"#ff5a14",this.texRockCracks,2.2,1.4));h.material.emissiveIntensity=3;const d=new Q(new zt(c*5,c*5),this.makeShaderMat(t,this.texSoftOrb,{noiseStrength:.5,coreBoost:1.4})),u=[];for(let f=0;f<16;f++){const v=new Nn(new gn({map:this.texSoftOrb,transparent:!0,blending:be,depthWrite:!1}));s.add(v),u.push(v)}s.add(h,d),i.userData.meteor={rock:h,shell:d,trail:u,rockR:c},i.userData.noSpin=!0;break}case"flame_wall":{for(let c=0;c<2;c++){const h=a*(c===0?1:1.08),d=a*(c===0?1.05:.8),u=new Q(new Je(h,h,d,48,1,!0),this.makeShaderMat(t,this.texFlame,{maskRepeat:[c===0?7:5,1],maskScroll:[c===0?.06:-.09,0],scrollX:.1,scrollY:-1.6,noiseScale:3,noiseStrength:.7,coreBoost:c===0?Math.max(1.4,t.coreBoost||1.6):1}));u.position.y=d*.5,s.add(u)}i.userData.noSpin=!0;break}case"ground_cells":{for(let c=0;c<2;c++){const h=new Q(new zt(a*2.2,a*2.2),this.makeShaderMat(t,this.texVoronoi,{radialFade:!0,maskRepeat:c===0?[2.2,2.2]:[3.6,3.6],maskScroll:c===0?[.012,.018]:[-.02,.01],noiseScale:2.4,noiseStrength:.6,scrollX:.05,scrollY:-.12,coreBoost:c===0?Math.max(1.2,t.coreBoost||1.4):.9}));h.rotation.x=-Math.PI/2,h.rotation.z=c*.7,h.position.y=.02+c*.01,s.add(h)}break}case"flame_patch":{const c=Math.max(3,Math.min(24,o));for(let h=0;h<c;h++){const d=r()*Math.PI*2,u=Math.sqrt(r())*a*.85,f=.1+r()*.12,v=.55+r()*.6,m=new Q(new Je(f*.25,f,v,16,1,!0),this.makeShaderMat(t,this.texFlame,{maskRepeat:[2+Math.floor(r()*2),1],maskScroll:[(r()-.5)*.4,0],scrollX:r()*.3,scrollY:-1.8-r(),noiseScale:3,noiseStrength:.7,coreBoost:Math.max(1.3,t.coreBoost||1.5)}));m.position.set(Math.cos(d)*u,v*.5,Math.sin(d)*u),s.add(m)}i.userData.noSpin=!0;break}case"crystal_cluster":{i.userData.crystals=[];const c=Math.max(3,Math.min(24,o));for(let h=0;h<c;h++){const d=r()*Math.PI*2,u=Math.sqrt(r())*a,f=.1+r()*.1,v=.3+r()*.45,m=new Q(new ds(1,0),this.makeShaderMat(t,this.texBeamGrad,{useFresnel:!0,fresnelPower:1.1,noiseStrength:.35,coreBoost:Math.max(1.3,t.coreBoost||1.5)})),g=new Ut;g.position.set(Math.cos(d)*u,0,Math.sin(d)*u),g.rotation.set(Math.sin(d)*.45*(u/a),r()*Math.PI,-Math.cos(d)*.45*(u/a)),m.scale.set(f,v,f),m.position.y=v*.55,g.add(m),s.add(g),i.userData.crystals.push({pivot:g,delay:r()*.25})}i.userData.noSpin=!0;break}case"smoke_cloud":case"bubbles":{i.userData.motes=this.buildMotes(s,t,t.type==="smoke_cloud"?"smoke":"bubble",r),i.userData.noSpin=!0;break}case"projectile_fire":case"projectile_ice":case"projectile_arcane":{const c=t.type==="projectile_ice",h=Math.max(1,Math.min(7,t.count&&t.count<8?t.count:1));i.userData.projectiles=[];for(let d=0;d<h;d++){const u=new Ut;if(c){const g=new Q(new ds(1,0),this.makeShaderMat(t,this.texBeamGrad,{useFresnel:!0,fresnelPower:1,noiseStrength:.3,coreBoost:1.8}));g.scale.set(a*.42,a*.11,a*.11),u.add(g)}const f=new Q(new zt(a*(c?.8:1.15),a*(c?.8:1.15)),this.makeShaderMat(t,this.texSoftOrb,{noiseStrength:c?.2:.75,scrollY:-2.4,scrollX:.6,coreBoost:Math.max(1.8,t.coreBoost||2)}));u.add(f);const v=[];for(let g=0;g<18;g++){const p=new Nn(new gn({map:c?this.texStar:this.texSoftOrb,transparent:!0,blending:be,depthWrite:!1}));s.add(p),v.push(p)}s.add(u);const m=h===1?0:(d/(h-1)-.5)*2.4;i.userData.projectiles.push({head:u,glow:f,trail:v,spread:m,delay:d*.05,wave:t.projWave||0,phase:r()*6.28})}i.userData.noSpin=!0;break}case"telegraph_circle":{const c=new Q(new zt(a*2.24,a*2.24),this.makeShaderMat(t,this.texRingThin,{noiseStrength:.15,coreBoost:1.2}));c.rotation.x=-Math.PI/2;const h=new Q(new zt(a*2.06,a*2.06),this.makeShaderMat(t,this.texDisc,{noiseStrength:.25,coreBoost:.9,scrollX:.05,scrollY:-.1}));h.rotation.x=-Math.PI/2,h.position.y=.01,s.add(c,h),i.userData.telegraph={rim:c,fill:h},i.userData.noSpin=!0;break}case"rising_crosses":case"rising_arrows":case"rising_stars":case"snowfall":case"wisps":{const c=t.type==="rising_crosses"?"cross":t.type==="rising_arrows"?"arrow":t.type==="rising_stars"?"star":t.type==="snowfall"?"snow":"wisp";i.userData.motes=this.buildMotes(s,t,c,r),i.userData.noSpin=!0;break}case"debris":{i.userData.debris=[];const c=.22;for(let h=0;h<o;h++){const d=Th(c,r),u=Ch(t.colorMain||"#2a2420",t.colorGlow||"#ff5a14",this.texRockCracks,t.rimPower??3,t.rimIntensity??.6),f=new Q(d,u),v=h/o*Math.PI*2+(r()-.5)*.45,m=(1.1+r()*1.9)*a,g=4.6+r()*4.4,p=.5+r()*1;f.userData={x0:Math.cos(v)*(.2+r()*.45),z0:Math.sin(v)*(.2+r()*.45),vx:Math.cos(v)*m,vy:g,vz:Math.sin(v)*m,rx:(r()-.5)*12,ry:(r()-.5)*12,rz:(r()-.5)*12,baseScale:p,halfH:c*p*.65,grav:Math.abs(t.gravity??18)},s.add(f),i.userData.debris.push(f)}break}case"ice_spikes":{for(let c=0;c<o;c++){const h=new Q(new Ra(.22,1.35,5),this.makeShaderMat(t,this.texBeamGrad,{useFresnel:!0,fresnelPower:1.5,noiseStrength:.4})),d=c/o*Math.PI*2+r()*.35,u=(.45+r()*.6)*a;h.position.set(Math.cos(d)*u,.55,Math.sin(d)*u),h.rotation.set((r()-.5)*.4,d,(r()-.5)*.4),s.add(h)}break}case"petal_storm":{i.userData.motes=this.buildMotes(s,t,"petal",r),i.userData.noSpin=!0;break}case"sparks":case"fire_plume":case"smoke_ring":{const c=t.type==="smoke_ring"?"dust":t.type==="fire_plume"?"embers":"sparks",h=c==="dust",d=h?this.texSmokePuff:c==="embers"?this.texSoftOrb:this.texSparkStreak,u=[];for(let f=0;f<o;f++){const v=new Nn(new gn({map:d,color:new ht(h?"#6b5a4a":"#ffffff").multiplyScalar(h?1:1.35),transparent:!0,opacity:h?.52:.95,blending:h?si:be,depthWrite:!1})),m=r()*Math.PI*2,g=(1.8+r()*3.6)*a;v.userData={vx:Math.cos(m)*g,vy:(h?.12:1.6)+r()*(h?.15:3.2),vz:Math.sin(m)*g,sz:(h?.62:.18)*(.5+r()*1),life:.45+r()*.55,delay:c==="sparks"?r()*.025:r()*.08,rot0:r()*Math.PI*2,rotSpd:h?(r()-.5)*1.4:(r()-.5)*4,drag:2.4,gravity:3.2,stretch:.08,dustAlpha:.4+r()*.2,kind:c},s.add(v),u.push(v)}i.userData.mainParticles=u;break}default:{const c=new Q(new zt(a*2.4,a*2.4),this.makeShaderMat(t,this.texSoftOrb,{ringMode:!0,scrollY:-.9}));s.add(c);break}}const l=this.buildSubEmitter(t,e);return l&&(i.add(l),i.userData.subGroup=l),i}buildMotes(t,e,i,s){const a=e.radius||1.4,o=Math.max(4,Math.min(80,Math.round(e.count||24))),r=i==="smoke"?this.texSmokePuff:i==="bubble"?this.texBubble:i==="cross"?this.texCross:i==="arrow"?this.texChevron:i==="star"?this.texStar:i==="petal"?this.texPetal:this.texSoftOrb,l=[];for(let c=0;c<o;c++){const h=new Nn(new gn({map:r,transparent:!0,blending:i==="smoke"?si:be,depthWrite:!1})),d=s()*Math.PI*2,u=Math.sqrt(s())*a,f=i==="smoke"?1.25:i==="bubble"?.2:i==="cross"?.42:i==="arrow"?.32:i==="star"?.3:i==="petal"?.34:i==="snow"?.1:.2;l.push({sp:h,a:d,rr:u,sz:f*(.6+s()*.8),delay:s()*.62,life:i==="smoke"?.45+s()*.3:.3+s()*.18,h:.2+s()*1,rise:(i==="snow"?-1:1)*(1.4+s()*1.6),sway:.08+s()*.18,swayF:2+s()*4,spin:(s()-.5)*9,tw:s()*Math.PI*2,style:i}),t.add(h)}return l}updateMotes(t,e){for(const i of t){const s=(e-i.delay)/i.life;if(s<0||s>1){i.sp.visible=!1;continue}i.sp.visible=!0;let a,o,r;if(i.style==="smoke"){a=Math.cos(i.a)*(i.rr+s*.35),r=Math.sin(i.a)*(i.rr+s*.35),o=i.h+s*.25,i.sp.material.rotation=i.tw+s*i.spin*.08;const u=i.sz*(.8+s*.7);i.sp.position.set(a,o,r),i.sp.scale.set(u,u*.82,1),i.sp.material.opacity=Math.sin(s*Math.PI)*.55;continue}if(i.style==="bubble"){a=Math.cos(i.a)*i.rr+Math.sin(s*i.swayF+i.tw)*.05,r=Math.sin(i.a)*i.rr,o=.04+s*.35;const u=s>.85?1+(s-.85)*5:.5+s*.6;i.sp.position.set(a,o,r),i.sp.scale.set(i.sz*u,i.sz*u,1),i.sp.material.opacity=Math.min(1,s*8)*(s>.85?1-(s-.85)/.15:1);continue}if(i.style==="petal"){const u=i.a+s*5.5,f=i.rr*.4+s*i.rr*1.1+.3;a=Math.cos(u)*f,r=Math.sin(u)*f,o=.2+s*2.4+Math.sin(s*i.swayF+i.tw)*.15,i.sp.material.rotation=i.tw+s*i.spin}else i.style==="snow"?(a=Math.cos(i.a)*i.rr+Math.sin(s*i.swayF+i.tw)*i.sway,r=Math.sin(i.a)*i.rr+Math.cos(s*i.swayF+i.tw)*i.sway,o=3.4+s*i.rise*1.8):(a=Math.cos(i.a)*i.rr+Math.sin(s*i.swayF+i.tw)*i.sway,r=Math.sin(i.a)*i.rr+Math.cos(s*i.swayF+i.tw)*i.sway,o=.1+s*i.rise*(i.style==="arrow"||i.style==="cross"?1.2:1));i.sp.position.set(a,Math.max(.03,o),r);const l=i.style==="star"?.65+.35*Math.sin(s*18+i.tw):1,c=i.style==="arrow"||i.style==="cross"?Math.min(1,s*5):1,h=i.sz*c*l;i.sp.scale.set(h,h,1);const d=Math.min(1,s*6)*(1-Math.pow(s,2.2));i.sp.material.opacity=d}}rebuildLightning(t,e,i){const s=t.userData.mainGroup;for(const u of[...s.children])s.remove(u),u.geometry&&u.geometry.dispose(),u.material&&u.material.dispose();const a=t.userData.lightning,o=pr(a.seed*977+i*131+7),r=e.radius||1.4,l=5.2,c=new ht(e.colorCore||"#ffffff").multiplyScalar(2.6),h=new ht(e.colorMain||"#8fd3ff").multiplyScalar(1.6),d=(u,f,v,m,g)=>{const p=[];for(let C=0;C<=m;C++){const A=C/m,M=new I().lerpVectors(u,f,A);if(C>0&&C<m){const E=.38*v*4*Math.sin(A*Math.PI);M.x+=(o()-.5)*E*1.8,M.z+=(o()-.5)*E*1.8}p.push(M)}const y=new Nr(p,!1,"catmullrom",0),w=new Q(new Ea(y,m*3,v*.35,5,!1),new en({color:c,transparent:!0,blending:be,depthWrite:!1})),x=new Q(new Ea(y,m*3,v,6,!1),new en({color:h,transparent:!0,opacity:.35,blending:be,depthWrite:!1}));if(s.add(w,x),g>0){const C=1+Math.floor(o()*2);for(let A=0;A<C;A++){const M=p[1+Math.floor(o()*(p.length-2))],E=M.clone().add(new I((o()-.5)*1.6,-.6-o()*1.2,(o()-.5)*1.6));d(M,E,v*.55,5,g-1)}}};for(let u=0;u<a.bolts;u++){const f=o()*Math.PI*2,v=a.bolts===1?0:Math.sqrt(o())*r,m=new I(Math.cos(f)*v,0,Math.sin(f)*v),g=new I(m.x+(o()-.5)*1.2,l,m.z+(o()-.5)*1.2);d(g,m,.06,12,1);const p=new Q(new zt(1.3,1.3),new en({map:this.texSoftOrb,color:h,transparent:!0,blending:be,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.position.set(m.x,.04,m.z),s.add(p)}a.key=i}makeRibbonGeometry(t,e,i,s){const a=[],o=[],r=[];for(let c=0;c<=s;c++){const h=c/s,d=h*e,u=Math.cos(d)*t,f=Math.sin(d)*t;if(a.push(u,-i,f,u,i,f),o.push(h,0,h,1),c<s){const v=c*2;r.push(v,v+1,v+2,v+1,v+3,v+2)}}const l=new we;return l.setAttribute("position",new Xt(a,3)),l.setAttribute("uv",new Xt(o,2)),l.setAttribute("normal",new Xt(new Array(a.length).fill(0).map((c,h)=>h%3===1?1:0),3)),l.setIndex(r),l}evalRockBounce(t,e){const i=t.grav,s=t.halfH,a=2*t.vy/i;if(e<=a)return{x:t.x0+t.vx*e,y:Math.max(s,s+t.vy*e-.5*i*e*e),z:t.z0+t.vz*e,spinning:!0};const o=e-a,r=t.vy*.28,l=2*r/i,c=t.x0+t.vx*a,h=t.z0+t.vz*a;return o<=l?{x:c+t.vx*.45*o,y:Math.max(s,s+r*o-.5*i*o*o),z:h+t.vz*.45*o,spinning:!0}:{x:c+t.vx*.45*l,y:s,z:h+t.vz*.45*l,spinning:!1}}updateBillboardParticles(t,e,i,s){for(const a of t){const o=a.userData,r=(i-o.delay)/Math.max(.15,o.life);if(r<0||r>1){a.visible=!1;continue}if(a.visible=!0,o.kind==="inward"){const A=r*r,M=o.startR*(1-A),E=Math.cos(o.ang)*M,S=Math.max(.08,.85+o.elev*M*.65),b=Math.sin(o.ang)*M;a.position.set(E,S,b),ts.set(e.x+E,e.y+S,e.z+b).project(this.camera),Ds.set(e.x,e.y+.85,e.z).project(this.camera),a.material.rotation=Math.atan2(Ds.y-ts.y,Ds.x-ts.x)-Math.PI/2,a.scale.set(o.sz,o.sz*(1.4+A*2.6),1),a.material.opacity=Math.max(0,Math.min(1,Math.sin(r*Math.PI)*.95));continue}if(o.kind==="dust"){const A=1-Math.pow(1-r,3),M=o.vx*A*1.15,E=Math.min(.5,.14+Math.sin(r*Math.PI*.7)*.36),S=o.vz*A*1.15;a.position.set(M,E,S);const b=o.sz*(.75+A*1.45);a.scale.set(b,b*.78,1),a.material.rotation=o.rot0+o.rotSpd*r,a.material.opacity=Math.max(0,Math.min(.6,o.dustAlpha*(1-r*r)));continue}if(o.kind==="embers"){const A=o.vx*r*.55+Math.sin(r*7+o.rot0)*.18,M=.2+o.vy*r*1.35,E=o.vz*r*.55+Math.cos(r*7+o.rot0)*.18;a.position.set(A,M,E);const S=o.sz*(1-r*.55);a.scale.set(S,S,1),a.material.color.copy(this._spB).lerp(this._spC,r).multiplyScalar(1.35*(1-r*.4)),a.material.opacity=Math.max(0,Math.min(1,(1-r*r)*.92));continue}const l=o.drag||2.4,c=o.gravity||3.2,h=r*1.05,d=Math.exp(-l*h),u=(1-d)/l,f=o.vx*u,v=Math.max(.05,o.vy*u-.5*c*h*h),m=o.vz*u;a.position.set(f,v,m);const g=o.vx*d,p=o.vy*d-c*h,y=o.vz*d,w=Math.hypot(g,p,y);ts.set(e.x+f,e.y+v,e.z+m).project(this.camera),Ds.set(e.x+f+g*.08,e.y+v+p*.08,e.z+m+y*.08).project(this.camera),a.material.rotation=Math.atan2(Ds.y-ts.y,Ds.x-ts.x)-Math.PI/2;const x=o.sz*(1-r*.55),C=Math.max(1.35,1.2+w*(o.stretch||.08)*6.5);a.scale.set(x*1.15,x*C,1),r<.3?Oo.copy(this._spA).lerp(this._spB,r/.3):Oo.copy(this._spB).lerp(this._spC,(r-.3)/.7),a.material.color.copy(Oo).multiplyScalar(1.45*(1-r*.45)),a.material.opacity=Math.max(0,Math.min(1,s*(1-r*r)))}}evaluate(t,e){const i=this.animeStep?Math.floor(e/4)*4:e,s=t.some(r=>r.solo);let a=0;this._lightCol.setRGB(0,0,0),this.vfxRoot.scale.x=this.mirror?-1:1;let o=0;for(const r of t){const l=this.layerObjects.get(r.id);if(!l)continue;const c=r.visible!==!1&&(!s||r.solo),h=r.startFrame||0,d=Math.max(h+1,r.endFrame||60),u=r.speed||1,f=(i-h)*u,v=d-h;if(!c||f<0||f>v){l.visible=!1;continue}l.visible=!0;const m=f/v,g=f/60;r.phase==="impact"?o=Math.max(o,14*(1-m*.6)):r.phase==="dissipation"&&(r.type==="spike_halo"||r.type==="beam")?o=Math.max(o,7.5*Math.pow(1-m,1.6)):r.phase==="anticipation"&&(o=Math.max(o,3*m*m));const p=Math.max(.001,No(r.sizeOverLife,m)),y=No(r.alphaOverLife,m),w=No(r.erosionOverLife,m);rv(r.colorOverLife,m,Ri);const x=Math.max(0,Math.min(1,(r.opacity??.95)*y));if(this._glowCol.set(r.colorGlow||r.colorMain||"#ff6611"),this._spA.set(r.colorCore||"#ffffff"),this._spB.set(r.colorMain||"#ffe266"),this._spC.set(r.colorGlow||r.colorMain||"#ff6a14"),r.additive!==!1&&r.type!=="debris"){const M=/slash|crescent_wave/.test(r.type),E=(r.phase==="impact"?1.6:r.phase==="anticipation"?.6:1)*(M?.3:1),S=x*Math.min(2.5,r.coreBoost??1.5)*E;a+=S,this._lightCol.add(this._layerCol.copy(Ri).multiplyScalar(S))}const C=l.userData.forwardMove?m*3.2:0;l.position.set((r.posX||0)+C,r.posY||0,r.posZ||0);const A=l.userData.mainGroup;if(l.userData.billboard?A.quaternion.copy(this.camera.quaternion):l.userData.noSpin?A.rotation.set((r.rotX||0)*Math.PI/180,(r.rotY||0)*Math.PI/180,(r.rotZ||0)*Math.PI/180):r.type==="spike_halo"?(A.rotation.set((r.rotX||0)*Math.PI/180,(r.rotY||0)*Math.PI/180,((r.rotZ||0)+(r.spinY||0)*m*2)*Math.PI/180),l.userData.counterRing&&(l.userData.counterRing.rotation.z=-((r.spinY||22)*m*3.4*Math.PI)/180)):A.rotation.set((r.rotX||0)*Math.PI/180,((r.rotY||0)+(r.spinY||0)*m*2)*Math.PI/180,(r.rotZ||0)*Math.PI/180),l.userData.anticipationCore){const M=l.userData.anticipationCore;M.quaternion.copy(this.camera.quaternion);const E=m>=.78?(m-.78)/.22:0,S=E*E,b=m<.78?.35+m/.78*.65:1+S*.6,R=m<.78?.7+m/.78*.3:1+S*1.5;M.scale.setScalar(b),M.material.uniforms.uCoreBoost.value=R,M.material.uniforms.uAlpha.value=Math.min(1,.15+m*m*.85),M.material.uniforms.uColorMain.value.copy(Ri)}if(l.userData.telegraph){const M=l.userData.telegraph,E=Math.min(1,m/.85);M.fill.scale.setScalar(Math.max(.02,E));const S=m>=.85?1-(m-.85)/.15:0;M.fill.material.uniforms.uCoreBoost.value=.9+S*2.2,M.rim.material.uniforms.uCoreBoost.value=1.2+S*1.5}if(l.userData.ribbons)for(const M of l.userData.ribbons)M.mesh.rotation.y=-(M.phase+g*M.speed);if(l.userData.impactGround){const M=l.userData.impactGround;M.children[0].scale.setScalar(.3+m*1.45),M.children[1].scale.setScalar(.7+m*.65),M.children.forEach(E=>{E.material.uniforms.uAlpha.value=x*.85,E.material.uniforms.uColorMain.value.copy(Ri)})}if(l.userData.lightning){const M=Math.floor(f/3);l.userData.lightning.key!==M&&this.rebuildLightning(l,r,M);const E=.55+.45*pr(M*31+5)();A.scale.setScalar(1),A.traverse(S=>{var b;S.material&&!S.material.uniforms&&(S.material.opacity=x*E*(S.material.map?.8:((b=S.geometry.parameters)==null?void 0:b.radius)>.03?.35:1))})}else if(l.userData.swords){A.scale.setScalar(1);for(const M of l.userData.swords){const E=m-M.delay,S=.09;if(E<0){M.sg.visible=!1,M.ring.visible=!1;continue}M.sg.visible=!0;const b=Math.min(1,E/S),R=(1-b*b)*6.5-(b>=1?M.sink:M.sink*b);M.sg.position.set(M.x,R,M.z),M.sg.rotation.set(M.tilt,M.yaw,M.tilt*.5);const U=Math.max(0,E-S);M.ring.visible=b>=1&&U<.22,M.ring.visible&&(M.ring.position.set(M.x,.04,M.z),M.ring.scale.setScalar(.3+U*5),M.ring.material.uniforms.uAlpha.value=x*(1-U/.22));const D=x*(b<1?1:Math.max(0,1-Math.max(0,U-.25)*3));M.sg.children.forEach(N=>{N.material.uniforms.uAlpha.value=D,N.material.uniforms.uTime.value=g,N.material.uniforms.uColorMain.value.copy(Ri),N.material.uniforms.uColorGlow.value.copy(this._glowCol),N.material.uniforms.uErosion.value=b<1?.04:w}),M.ring.material.uniforms.uColorMain.value.copy(Ri)}r.phase!=="impact"&&(o=Math.max(o,6*x))}else if(l.userData.meteor){const M=l.userData.meteor;A.scale.setScalar(1);const E=.32,S=new I(-1*4.2,5.6,-0*4.2),b=Math.min(1,m/E),R=Math.pow(b,1.6),U=new I().lerpVectors(S,new I(0,M.rockR*.4,0),R),D=m>=E;M.rock.visible=!D||m<E+.06,M.rock.position.copy(U),M.rock.rotation.set(g*4,g*3,0),M.shell.visible=!D,M.shell.position.copy(U),M.shell.quaternion.copy(this.camera.quaternion),M.shell.material.uniforms.uAlpha.value=x,M.shell.material.uniforms.uTime.value=g,M.shell.material.uniforms.uColorMain.value.copy(Ri),M.shell.material.uniforms.uColorGlow.value.copy(this._glowCol);for(let N=0;N<M.trail.length;N++){const H=M.trail[N],Y=(N+1)*.035,J=Math.max(0,R-Y*(.6+b));H.visible=!D||m<E+.1,H.position.lerpVectors(S,new I(0,M.rockR*.4,0),J);const X=1-N/M.trail.length,st=M.rockR*(3.2*X+.6);H.scale.set(st,st,1),H.material.color.copy(N<3?Ri:this._glowCol).multiplyScalar(1.4*X+.2),H.material.opacity=x*X*(D?Math.max(0,1-(m-E)/.1):1)}D||(o=Math.max(o,5+8*b))}else if(l.userData.crystals){A.scale.setScalar(p);for(const M of l.userData.crystals){const E=Math.max(0,Math.min(1,(m-M.delay)/.07));M.pivot.scale.setScalar(Math.max(.001,E*(2-E)))}}else if(l.userData.projectiles){A.scale.setScalar(1);const M=.45,E=(S,b)=>{const R=Math.max(0,Math.min(1,b)),U=S.spread*(1-R)+Math.sin(R*Math.PI*3+S.phase)*S.wave*(1-R);return[-4.2*(1-R),.9+Math.sin(R*Math.PI)*.35,U]};for(const S of l.userData.projectiles){const b=(m-S.delay)/M,R=b>=0&&b<1;if(S.head.visible=R,R){const[U,D,N]=E(S,b);S.head.position.set(U,D,N);const[H,Y,J]=E(S,b+.02);S.head.lookAt(ts.set(H,Y,J).applyMatrix4(A.matrixWorld)),S.head.rotateY(-Math.PI/2),S.glow.quaternion.copy(S.head.quaternion).invert().multiply(this.camera.quaternion),S.glow.material.uniforms.uAlpha.value=x,S.glow.material.uniforms.uTime.value=g,S.glow.material.uniforms.uColorMain.value.copy(Ri),S.glow.material.uniforms.uColorGlow.value.copy(this._glowCol),S.head.children.forEach(X=>{X!==S.glow&&X.material.uniforms&&(X.material.uniforms.uAlpha.value=x,X.material.uniforms.uTime.value=g,X.material.uniforms.uColorMain.value.copy(Ri),X.material.uniforms.uColorGlow.value.copy(this._glowCol))}),o=Math.max(o,4)}S.trail.forEach((U,D)=>{const N=b-(D+1)*.03,H=b>=0&&N>=0&&N<1&&b<1.25;if(U.visible=H,!H)return;const[Y,J,X]=E(S,N);U.position.set(Y,J,X);const st=1-D/S.trail.length,dt=(r.radius||1)*(.75*st+.12);U.scale.set(dt,dt,1),U.material.color.copy(D<3?this._spA:D<9?this._spB:this._spC).multiplyScalar(1.5*st+.2),U.material.opacity=x*st*(b>=1?Math.max(0,1-(b-1)/.25):1),U.material.rotation=D*.7})}}else if(l.userData.motes){A.scale.setScalar(1),this.updateMotes(l.userData.motes,m);for(const M of l.userData.motes)M.style==="smoke"?M.sp.material.color.copy(this._glowCol).multiplyScalar(.7).addScalar(.06):M.sp.material.color.copy(Ri).multiplyScalar(1.6),M.sp.material.opacity*=x}else if(l.userData.debris&&l.userData.debris.length){A.scale.setScalar(1);const M=m*1.45,E=m>.78?Math.max(.01,1-(m-.78)/.22):1;for(const S of l.userData.debris){const b=S.userData,R=this.evalRockBounce(b,M);S.position.set(R.x,R.y,R.z),R.spinning&&S.rotation.set(b.rx*M,b.ry*M,b.rz*M),S.scale.setScalar(b.baseScale*E),S.material.emissiveIntensity=Math.max(0,1.65*(1-m))}}else l.userData.mainParticles?(A.scale.setScalar(1),this.updateBillboardParticles(l.userData.mainParticles,l.position,m,x)):r.type==="beam"||r.type==="tornado"||r.type==="helix_pillar"||r.type==="pillar_ring"?A.scale.set(p,1,p):r.type==="laser_ray"?A.scale.set(1,p,p):A.scale.setScalar(p);!l.userData.swords&&!l.userData.meteor&&!l.userData.projectiles&&A.traverse(M=>{const E=M.material;if(E)if(E.uniforms&&E.uniforms.uTime){E.uniforms.uTime.value=g;const S=M===l.userData.counterRing;E.uniforms.uAlpha.value=S?x*.5:x,E.uniforms.uErosion.value=w,E.uniforms.uColorMain.value.copy(Ri),E.uniforms.uColorGlow&&E.uniforms.uColorGlow.value.copy(this._glowCol),E.uniforms.uSweep&&(E.uniforms.uSweep.value=m)}else"opacity"in E&&!l.userData.mainParticles&&!l.userData.debris&&!l.userData.motes&&!l.userData.lightning&&!l.userData.meteor&&(E.opacity=x)}),l.userData.subGroup&&l.userData.subGroup.userData.subParts&&this.updateBillboardParticles(l.userData.subGroup.userData.subParts,l.position,m,r.opacity??.95)}this.impactLight.intensity=o,a>.001?(this.effectLight.color.copy(this._lightCol.multiplyScalar(1/a)),this.effectLight.intensity=Math.min(32,a*8)):this.effectLight.intensity=0}render(){this.controls.update();const t=this.shakeOffset,e=t.lengthSq()>1e-10;e&&(this.camera.position.add(t),this.camera.updateMatrixWorld()),this.composer.render(),e&&(this.camera.position.sub(t),this.camera.updateMatrixWorld())}}function Tr(n){const t=String(n||"#ffffff").replace("#",""),e=t.length===3?t.split("").map(o=>o+o).join(""):t.padEnd(6,"f"),i=parseInt(e.slice(0,2),16)||0,s=parseInt(e.slice(2,4),16)||0,a=parseInt(e.slice(4,6),16)||0;return`Color3.fromRGB(${i}, ${s}, ${a})`}function te(n,t=3){return Number((Number(n)||0).toFixed(t))}function Fs(n){return String(n||"").replace(/\\/g,"\\\\").replace(/"/g,'\\"')}function zo(n,t=1,e=!1){const i=[...n||[{t:0,v:1},{t:1,v:0}]].sort((a,o)=>a.t-o.t);return i[0].t>0&&i.unshift({t:0,v:i[0].v}),i[i.length-1].t<1&&i.push({t:1,v:i[i.length-1].v}),`NumberSequence.new({ ${i.map(a=>{const o=e?Math.max(0,Math.min(1,1-a.v)):Math.max(0,a.v*t);return`NumberSequenceKeypoint.new(${te(a.t,3)}, ${te(o,3)})`}).join(", ")} })`}function lv(n){const t=[...n||[{t:0,hex:"#ffffff"},{t:1,hex:"#ffaa33"}]].sort((i,s)=>i.t-s.t);return t[0].t>0&&t.unshift({t:0,hex:t[0].hex}),t[t.length-1].t<1&&t.push({t:1,hex:t[t.length-1].hex}),`ColorSequence.new({ ${t.map(i=>`ColorSequenceKeypoint.new(${te(i.t,3)}, ${Tr(i.hex)})`).join(", ")} })`}function I0(n){const t=n.fps||60,e=n.name||"CustomVfx",i=e.replace(/[^a-zA-Z0-9_]/g,"")||"CustomVfx",a=(n.layers||[]).filter(o=>o.visible!==!1).map(o=>{const r=te((o.startFrame||0)/t),l=te(Math.max(.03,((o.endFrame||60)-(o.startFrame||0))/(t*(o.speed||1)))),c=o.subEmitter||{},h=c.kind==="dust",d=c.kind==="sparks",u=c.kind==="inward",f=[];o.type==="debris"&&(f.push("			-- NOTE (Roblox): Fresnel rim light (rimPower/rimIntensity) has no native MeshPart shader; approximate with orange Highlight OutlineTransparency or PointLight at impact."),f.push("			-- NOTE (Roblox): Crack-only emissive uses a SurfaceAppearance EmissiveMask/ColorMap texture on a MeshPart.")),(o.type==="spike_halo"||o.type==="ring")&&f.push("			-- NOTE (Roblox): Angular-noise ring gaps & tip-inward smoothstep erosion require a Flipbook Texture on ParticleEmitter (FlipbookMode.OneShot) or animated Beam texture."),o.type==="hex_shield"&&f.push("			-- NOTE (Roblox): Voronoi crack dome = hemisphere MeshPart (ForceField material or SurfaceAppearance ColorMap of the crack texture) + Highlight for the fresnel rim; base ring = ground Decal/Beam ring."),o.type==="orbit_rings"&&f.push("			-- NOTE (Roblox): Accent ribbons = Trail on 2 Attachments orbiting the centre (Trail.WidthScale tapers the tail, LightEmission = 1)."),d&&(c.stretch??.08)>0&&f.push("			-- NOTE (Roblox): Velocity-stretch maps to ParticleEmitter.Orientation = Enum.ParticleOrientation.VelocityParallel + ParticleEmitter.Squash (closest native equivalent).");const v=((c.sizeMin??.1)+(c.sizeMax??.28))*.5*3,m=h?1.5:c.kind==="embers"?8:u?0:-(Math.abs(c.gravity??3.2)*3);return`		{
${f.length?f.join(`
`)+`
`:""}			name = "${Fs(o.name)}",
			type = "${Fs(o.type)}",
			phase = "${Fs(o.phase||"dissipation")}",
			delay = ${r},
			duration = ${l},
			colorCore = ${Tr(o.colorCore)},
			colorMain = ${Tr(o.colorMain)},
			colorGlow = ${Tr(o.colorGlow)},
			opacity = ${te(o.opacity??.95,2)},
			sizeOverLife = ${zo(o.sizeOverLife,1,!1)},
			transparencyOverLife = ${zo(o.alphaOverLife,1,!0)},
			erosionOverLife = ${zo(o.erosionOverLife,1,!1)}, -- NOTE: map to FlipbookLayout/Transparency in Roblox
			colorOverLife = ${lv(o.colorOverLife)},
			coreBoost = ${te(o.coreBoost??1.5,2)}, -- <= 1.0 disables Bloom in Roblox (LightEmission / Brightness)
			additive = ${o.additive!==!1?"true":"false"},
			offset = Vector3.new(${te((o.posX||0)*3)}, ${te((o.posY||0)*3)}, ${te((o.posZ||0)*3)}),
			rotation = Vector3.new(${te(o.rotX)}, ${te(o.rotY)}, ${te(o.rotZ)}),
			spinY = ${te(o.spinY)},
			radius = ${te((o.radius||1.4)*3)},
			count = ${Math.max(1,Math.round(o.count||8))},
			arcDeg = ${te(o.arcDeg??200)},
			slashThick = ${te(o.slashThick??.32)},
			projWave = ${te((o.projWave||0)*3)},
			flashStyle = "${Fs(o.flashStyle||"star_asymmetric")}",
			noiseStrength = ${te(o.noiseStrength??.55)},
			-- Debris / Rim / Physics params (mapped to Workspace gravity & Highlight rim approximation)
			gravity = ${te((o.gravity??-18)*3)},
			bounceRestitution = ${o.type==="debris"?.28:0},
			sizeVariance = 0.5, -- ±50% random size variance
			rimPower = ${te(o.rimPower??3,2)},
			rimIntensity = ${te(o.rimIntensity??.6,2)},
			subEmitter = {
				enabled = ${c.enabled?"true":"false"},
				kind = "${Fs(c.kind||"sparks")}",
				count = ${Math.round(c.count||48)},
				emberCount = ${Math.round(c.emberCount||0)},
				lightEmission = ${h?0:1}, -- 0 = Normal blending (dust), 1 = Additive (sparks/embers)
				orientation = "${d||u?"VelocityParallel":"FacingCamera"}", -- Enum.ParticleOrientation
				squash = ${d?te((c.stretch??.08)*10,2):0}, -- ParticleEmitter.Squash (approximates velocity stretch)
				drag = ${te(c.drag??(h?4.2:2.4),2)}, -- ParticleEmitter.Drag
				acceleration = Vector3.new(0, ${te(m,2)}, 0), -- ParticleEmitter.Acceleration (light gravity / ember rise)
				speed = NumberRange.new(${te((c.speedMin??1.6)*3)}, ${te((c.speedMax??4.2)*3)}),
				size = NumberRange.new(${te(v*.5)}, ${te(v*1.5)}), -- ±50% size variance
				lifetime = NumberRange.new(${te(c.lifeMin??.4)}, ${te(c.lifeMax??.95)}),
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
	totalDuration = ${te((n.totalFrames||120)/t)},${cv(n.baked,n.bakeId,t)}
	layers = {
${a.join(`
`)}
	},
}
`}function cv(n,t,e){if(!n||!t)return"";const i={ground:"g",swing:"s",upright:"u"},s=[];for(const[a,o]of Object.entries(i)){const r=n[a];r&&s.push(`		${a} = { key = "${t}_${o}", size = ${te(r.size*3)}, height = ${te(r.centerY*3)}, forward = ${te((r.forward||0)*3)}, tiltX = ${te(r.tiltX||0)}, tiltZ = ${te(r.tiltZ||0)}, delay = ${te(r.startFrame/e)}, duration = ${te(Math.max(1,r.endFrame-r.startFrame)/e)} },`)}return s.length===0?"":`
	-- 4x4 flipbooks baked from the studio render (UploadedAssets.Baked); played when uploaded
	baked = {
${s.join(`
`)}
	},`}const ae=60,Gt=Math.PI*2,ee=.55,zn=[{id:"star_verdict",name:"Star Verdict",th:"คำพิพากษาดารา",accent:"#ffc35a",note:"วงเวท → เส้นกลุ่มดาว → วงแหวนซ้อนฟ้า → ลำแสงลง"},{id:"lotus_domain",name:"Lotus Domain",th:"อาณาเขตดอกบัว",accent:"#d38bff",note:"รอยแตกลาม → ดอกบัว 3D บาน → ระเบิดเป็นโดม"},{id:"cinder_nova",name:"Cinder Nova",th:"ระเบิดถ่านเพลิง",accent:"#ff7a2a",note:"ถ่านดูดเข้า → วาบ + คลื่น 3 ชั้น + ไอร้อน + ควัน"},{id:"frost_bloom",name:"Frost Bloom",th:"ผลึกน้ำแข็งบาน",accent:"#7fd4ff",note:"ผลึกงอกเป็นวง → แตกกระจาย + หิมะประกาย"},{id:"crimson_waltz",name:"Crimson Waltz",th:"ระบำดาบโลหิต",accent:"#ff4d6d",note:"รอยฟัน 7 ครั้งหมุนรอบตัว → ฟันวงใหญ่ปิดท้าย"},{id:"sanctum_ward",name:"Sanctum Ward",th:"โล่วิหาร",accent:"#ffcf6b",note:"โดมหกเหลี่ยมงอก + คลื่นพลัง → แตกเป็นประกาย"},{id:"knell_thunder",name:"Knell Thunder",th:"ฟ้าผ่าระฆัง",accent:"#9aa4ff",note:"วงเวทบนฟ้า → สายฟ้าผ่าทีละจุด → ผ่าใหญ่"},{id:"astral_vigil",name:"Astral Vigil",th:"ฝนดาวเฝ้ายาม",accent:"#8f7bff",note:"ใหม่ · เนบิวลาบนฟ้า → ฝนแสงตกเป็นสาย → ลำแสงใหญ่"},{id:"moth_requiem",name:"Moth Requiem",th:"บทสวดผีเสื้อกลางคืน",accent:"#ff6fa8",note:"ใหม่ · ตราผีเสื้อ → ฝูงผีเสื้อหมุนเกลียว → แตกฝูง"},{id:"moonwell",name:"Moonwell",th:"บ่อจันทรา",accent:"#6fb8ff",note:"ใหม่ · ดวงจันทร์ดูดแสงเข้า → ยุบ → ระเบิดเป็นเปลือกแสง"},{id:"penitent_maelstrom",name:"Penitent Maelstrom",th:"วังวนผู้บาป",accent:"#ff2a2a",note:"ใหม่ · หมึกดำ-แดงหมุนเป็นกรวย → ระเบิดหมึก"},{id:"choir_mist",name:"Choir Mist",th:"หมอกคณะขับร้อง",accent:"#ff7ad9",tag:"หมอกสี",note:"ใหม่ · หมอกหลากสีไหลออกตามพื้น → เมฆ 3 มิติหมุนวน มีดวงไฟข้างใน → ประสานเสียงดันหมอกออก"},{id:"censer_rite",name:"Censer Rite",th:"พิธีกระถางกำยาน",accent:"#c98bff",tag:"ควัน",note:"ใหม่ · กำยานลุกเป็นถ่าน → ควันม่วงพวยเป็นเกลียว → กระถางสั่นพ่นวงควันแผ่ออก"},{id:"judgement_cut",name:"Judgement Cut",th:"ตัดสินพิพากษา (หยุดเวลา)",accent:"#bcd8ff",tag:"เล่นกับจอ",note:"ใหม่ · หยุดเวลา ภาพซีดเย็น → รอยฟันตรงพาดทั้งจอนับสิบเส้น → เก็บดาบ 'คลิก' → จอแตกเป็นเศษร่วงลง สีกลับมา"},{id:"rift_cleave",name:"Rift Cleave",th:"ฟันผ่ามิติ",accent:"#b48cff",tag:"เล่นกับจอ",note:"ใหม่ · ฟันเฉียงทั้งจอ → หยุดภาพ → จอแยกเป็นสองซีกเห็นมิติอีกฝั่ง → ปิดกลับพร้อมแรงระเบิด"},{id:"rift_maw",name:"Rift Maw",th:"ปากมิติ",accent:"#a070ff",tag:"เล่นกับจอ",note:"ใหม่ · ท่ากลาง (จุดเมาส์) · เส้นผมแสงขีดกลางอากาศ → ฉีกเป็นรูมิติ ดูดประกายเข้าไป → หุบปิดดังปัง"},{id:"rift_snap",name:"Rift Snap",th:"ดีดมิติ",accent:"#c2a2ff",tag:"เล่นกับจอ",note:"ใหม่ · ท่าเล็ก (จุดเมาส์) · รอยแยกสั้นเปิดแวบเดียว → ดีดปิดพร้อมสะเก็ด"},{id:"sky_parting",name:"Sky Parting",th:"หมัดแหวกอากาศ",accent:"#7fe8ff",tag:"เล่นกับจอ",note:"ใหม่ · ดูดลม → พุ่งหมัดแหวกภาพทั้งแนวออกสองข้าง → ปลายทางระเบิด"},{id:"glass_requiem",name:"Glass Requiem",th:"บทเพลงกระจกแตก",accent:"#ff4a5e",tag:"เล่นกับจอ",note:"ใหม่ · ฟันกากบาท → จอแตกเป็นกระจกใยแมงมุมทั้งจอ ภาพหยุดและซีด → เศษร่วงช้าๆ ทีละชิ้น ช่องที่หลุดเห็นฉากจริงสีเดิม"},{id:"vesper_gale",name:"Vesper Gale",th:"ดาบลมสนธยา",accent:"#5fffe0",tag:"ฟันดาบ",note:"ใหม่ · ง้างดาบ → ฟันคลื่นลมจันทร์เสี้ยวพุ่งไปข้างหน้า → ปะทะเป้า"},{id:"penance_slam",name:"Penance Slam",th:"ทุบพื้นไถ่บาป",accent:"#ff9a3c",tag:"กระแทกพื้น",note:"ใหม่ · กระโดดดิ่งลง → หยุดภาพ → พื้นแตก หินกระเด็น ฝุ่นวง → แรงสั่นตาม"},{id:"flash_step",name:"Flash Step",th:"ก้าวสายฟ้า",accent:"#7fb2ff",tag:"พุ่งชน",note:"ใหม่ · พุ่งทะลุเป็นเส้นฟ้าผ่า → ภาพติดตา → รอยฟันโผล่ตามทีหลัง + เฟรมกลับสี"},{id:"ember_volley",name:"Ember Volley",th:"ห่าธนูถ่านเพลิง",accent:"#ff6a1a",tag:"ยิงไกล",note:"ใหม่ · ยิงลูกไฟโค้งเป็นห่า → ตกระเบิดทีละลูก → ลูกใหญ่ปิดท้าย"},{id:"red_verdict",name:"Red Verdict",th:"ตัดสินโลหิต (คริติคอล)",accent:"#ff3048",tag:"คริติคอล",note:"ใหม่ · เส้นความเร็วรวมจุด → ฟันกากบาท → หยุดภาพ + กลับสี + จอร้าว → เศษแตก"},{id:"cmp_oath_cleave",small:1,name:"เทียบ: Oath Cleave",th:"ฟันด้วยโค้ด vs ด้วยรูป",accent:"#ffd27a",tag:"เปรียบเทียบ",note:"ท่าเดียวกัน มุมเดียวกัน ตำแหน่งเดียวกัน · ซ้าย = รอยฟันที่โค้ดสร้าง (เส้นโค้ง 3D) · ขวา = รอยฟันจากรูปวาดซ้อนหลายชั้น (แสงฟุ้ง / ตัวรอยที่สลายตามลาย / แกนขาวร้อน / ฝุ่นประกาย) — ไม่มีเส้นโค้ดปนเลย"},{id:"cmp_twin_flurry",small:1,name:"เทียบ: Twin Flurry",th:"ฟันคู่ โค้ด vs รูป",accent:"#ff6f8f",tag:"เปรียบเทียบ",note:"ฟัน 3 ครั้ง มุมเดียวกัน · ซ้าย = โค้ด · ขวา = รูปวาดซ้อนชั้น"},{id:"cmp_shield_bash",small:1,name:"เทียบ: Shield Bash",th:"กระแทกโล่ โค้ด vs รูป",accent:"#ffcf6b",tag:"เปรียบเทียบ · รูปชุดใหม่",note:"ซ้าย = วงโค้ด · ขวา = แฉกแสง impact_burst + วงคลื่น shock_ring 2 ชั้น + เศษหิน debris_chunks"},{id:"cmp_ember_bolt",small:1,name:"เทียบ: Ember Bolt",th:"ลูกไฟ โค้ด vs รูป",accent:"#ff7a2a",tag:"เปรียบเทียบ · รูปชุดใหม่",note:"จังหวะระเบิด · ขวา = แฉกแสง + ลิ้นไฟ flame_single 3 ลิ้น + ควันเส้น smoke_wisp"},{id:"cmp_parry_flash",small:1,name:"เทียบ: Parry Flash",th:"ปัดป้อง โค้ด vs รูป",accent:"#ffe7a6",tag:"เปรียบเทียบ · รูปชุดใหม่",note:"ขวา = ดาวประกาย light_star + แฉกแสง + วงคลื่น"},{id:"cmp_perfect_dodge",small:1,name:"เทียบ: Perfect Dodge",th:"หลบเฉียด โค้ด vs รูป",accent:"#7fe8ff",tag:"เปรียบเทียบ · รูปชุดใหม่",note:"ขวา = เส้นลม wind_gust 3 ชั้นแทนเส้นความเร็วโค้ด"},{id:"cmp_moth_requiem",small:1,name:"เทียบ: Moth Requiem",th:"ผีเสื้อ โค้ด vs รูป",accent:"#ff6fa8",tag:"เปรียบเทียบ · รูปชุด 3",note:"ขวา = ผีเสื้อกลางคืนวาด (ยังกระพือ/บินแยกตัวเหมือนเดิม)"},{id:"ember_bolt",small:1,name:"Ember Bolt",th:"ลูกไฟ (Pyro Lv.1)",accent:"#ff7a2a",tag:"ท่าเล็ก · ไฟ",note:"ท่าพื้นฐาน · ยิงลูกไฟตรง → ระเบิดเล็ก"},{id:"ember_split",small:1,name:"Ember Split",th:"ลูกไฟแตก 3 ลูก (อัพเกรด)",accent:"#ff7a2a",tag:"ท่าเล็ก · ไฟ",note:"การ์ดอัพเกรด · ลูกไฟเดิม แต่ยิง 3 ลูกเป็นพัด"},{id:"burn_patch",small:1,name:"Burn Patch",th:"วงไฟไหม้พื้น (อัพเกรด)",accent:"#ff7a2a",tag:"ท่าเล็ก · ไฟ",note:"การ์ดอัพเกรด · ลูกไฟตกแล้วทิ้งวงไฟเผาต่อ 2 วิ"},{id:"frost_lance",small:1,name:"Frost Lance",th:"หอกน้ำแข็ง (Cryo)",accent:"#7fd4ff",tag:"ท่าเล็ก · น้ำแข็ง",note:"ท่าพื้นฐาน · หอกน้ำแข็งพุ่งเร็ว → แตกเป็นเศษ"},{id:"chill_nova",small:1,name:"Chill Nova",th:"วงเย็นรอบตัว (Cryo)",accent:"#7fd4ff",tag:"ท่าเล็ก · น้ำแข็ง",note:"สกิลรอบตัว · คลื่นเย็นแผ่ออก ทำให้ช้า"},{id:"oath_cleave",small:1,name:"Oath Cleave",th:"ฟันหนัก (Knight)",accent:"#ffcf6b",tag:"ท่าเล็ก · ดาบ",note:"ตีหนัก · ฟันกว้าง 1 ครั้ง + หยุดภาพสั้น"},{id:"shield_bash",small:1,name:"Shield Bash",th:"กระแทกโล่ (Knight)",accent:"#ffcf6b",tag:"ท่าเล็ก · โล่",note:"กระแทกโล่ → คลื่นทองดันไปข้างหน้า"},{id:"vow_brand",small:1,name:"Vow Brand",th:"ตราคำสาบาน (Knight)",accent:"#ffcf6b",tag:"ท่าเล็ก · ศักดิ์สิทธิ์",note:"ตราใต้ศัตรู → นับถอยหลัง → เสาแสงสั้น"},{id:"twin_flurry",small:1,name:"Twin Flurry",th:"ฟันคู่รัว (Dancer)",accent:"#ff4d6d",tag:"ท่าเล็ก · มีดคู่",note:"คอมโบเบา · ฟันสลับ 3 ครั้งเร็วๆ"},{id:"backstep_knives",small:1,name:"Backstep Knives",th:"ถอยปามีด (Dancer)",accent:"#ff4d6d",tag:"ท่าเล็ก · มีดคู่",note:"ถอยหลัง (ภาพติดตา) → ปามีด 3 เล่ม"},{id:"bleed_mark",small:1,name:"Bleed Mark",th:"แผลเลือดไหล (ติดสถานะ)",accent:"#ff3048",tag:"ท่าเล็ก · เลือด",note:"เอฟเฟคตอนติดสถานะ · รอยฟันกากบาท + เลือดหยด"},{id:"note_shot",small:1,name:"Note Shot",th:"ยิงโน้ต (Bard)",accent:"#ffb45a",tag:"ท่าเล็ก · เสียง",note:"ท่าพื้นฐาน · โน้ตพุ่งเป็นคลื่นเสียง → วงเสียงที่เป้า"},{id:"chord_ring",small:1,name:"Chord Ring",th:"วงคอร์ด 3 จังหวะ (Bard)",accent:"#c98bff",tag:"ท่าเล็ก · เสียง",note:"สกิลรอบตัว · วงเสียงเต้น 3 จังหวะ"},{id:"static_chain",small:1,name:"Static Chain",th:"สายฟ้าลูกโซ่ (augment)",accent:"#7fb2ff",tag:"ท่าเล็ก · proc",note:"ตอนติด proc · ฟ้าผ่ากระโดดต่อกัน 4 เป้า"},{id:"parry_flash",small:1,name:"Parry Flash",th:"ปัดป้องสำเร็จ",accent:"#ffe7a6",tag:"ท่าเล็ก · ระบบ",note:"ทุกคลาส · วาบขาวทอง + ประกายสาด + หยุดภาพ"},{id:"perfect_dodge",small:1,name:"Perfect Dodge",th:"หลบเฉียด",accent:"#7fe8ff",tag:"ท่าเล็ก · ระบบ",note:"ทุกคลาส · ภาพติดตา + เส้นความเร็ว"},{id:"rime_trail",name:"Rime Trail",th:"รอยน้ำค้างแข็ง (Cryo พุ่ง)",accent:"#9fdcff",tag:"จากคลิป · น้ำแข็ง",note:"ใหม่ · พุ่งเป็นเส้นโค้ง ทิ้งรอยน้ำแข็ง+หมอกบนพื้น หนามน้ำแข็งโผล่ตามทาง → ปลายทางผลึกบาน → แตก"},{id:"hoarfrost_field",name:"Hoarfrost Field",th:"ทุ่งหนามน้ำแข็ง",accent:"#7fd4ff",tag:"จากคลิป · น้ำแข็ง",note:"ใหม่ · หอกน้ำแข็งตกปัก → หนามน้ำแข็งงอกเป็นวงลามออกไป + จอค่อยๆ เย็นจนเป็นฝ้าน้ำแข็ง → แตกพร้อมกัน แล้วจอคลายความเย็น"},{id:"snowbloom_field",name:"Snowbloom Field",th:"ทุ่งดอกไม้หิมะ",accent:"#bfe6ff",tag:"จากรูป · น้ำแข็ง",note:"ใหม่ · เคาะไม้เท้า → ดอกไม้น้ำแข็งงอกเป็นวงลามออกไป ไหวตามลม + กลีบหิมะปลิว + ขอบจอมีกิ่งน้ำแข็งงอก → ค่อยๆ สลายเป็นผงหิมะ"},{id:"vesper_clock",name:"Vesper Clock",th:"นาฬิกาสายัณห์ (ดาบ 12 เล่ม)",accent:"#ffcf6b",tag:"จากคลิป · ศักดิ์สิทธิ์",note:"ใหม่ · หน้าปัดเวทบนพื้น ดาบ 12 เล่มลอยเป็นวง → เข็มกวาด ดาบปักทีละเล่ม → ดาบยักษ์ตีบอกเวลาที่ 12"},{id:"storm_legs",name:"Tolling Storm",th:"พายุขาสายฟ้า",accent:"#7fb2ff",tag:"จากคลิป · สายฟ้า",note:"ใหม่ · ลูกพลังลอย มีสายฟ้าเป็นขา 8 ขาไต่บนพื้น เผาเป็นรอย → ทุกขาผ่าลงพร้อมกัน"},{id:"pyre_star",name:"Pyre Star",th:"ดาวกองไฟ",accent:"#ff6a1a",tag:"จากคลิป · ไฟ",note:"ใหม่ · หอกไฟปักกลาง → รอยแตกไฟเป็นรูปดาว 5 แฉก ลุกเป็นเปลวตามรอย + ฟันไฟที่ปลายแฉก + ขอบจอไฟลุก"},{id:"heaven_needle",name:"Heaven's Needle",th:"เข็มสวรรค์",accent:"#ff3048",tag:"จากคลิป · โลหิต",note:"ใหม่ · เป้าล็อก → เส้นแดงเส้นเดียวจากฟ้า → จุดนั้นยุบเป็นหลุมดำขอบแดง ลูกโลหิตลอยขึ้น + ขอบจอเส้นเลือด"},{id:"blood_rosary",name:"Blood Rosary",th:"ลูกประคำโลหิต",accent:"#ff4d6d",tag:"จากคลิป · โลหิต",note:"ใหม่ · ลูกเลือด 7 ลูกโคจรรอบตัว → ยิงออกทีละลูก ตราใต้เป้าเติมทีละช่อง → ระเบิดตอนครบ"},{id:"gem_prism_horizon",gemini:1,name:"Prism Singularity",th:"เอกฐานปริซึมจักรวาล",accent:"#f472b6",tag:"Gemini · จักรวาล",note:"หลุมดำขอบฟ้าเหตุการณ์สีรุ้ง + วงแหวนไจโร 3 แกนยุบตัวเป็นจานมวลสาร → ระเบิดผลึกปริซึม 18 ชิ้นยิงเลเซอร์ตัดมิติ"},{id:"gem_origami_gale",gemini:1,name:"Thousand Origami Gale",th:"พายุกระเรียนพันปีก",accent:"#fbbf24",tag:"Gemini · พู่กันทอง",note:"นกกระเรียนกระดาษ 3D กางปีกบิน 42 ตัวหมุนวนเป็นเกลียวคู่ + แพรหมึกดำขอบทอง → พุ่งชนกลางระเบิดพัดทองคำ"},{id:"gem_abyssal_leviathan",gemini:1,name:"Abyssal Biolume Maw",th:"เขี้ยวสมุทรเรืองแสง",accent:"#2effc8",tag:"Gemini · ทะเลลึก",note:"น้ำวนทะเลลึกเรืองแสง + ฟองอากาศสีรุ้ง → มังกรทะเลโปร่งแสง 3D พุ่งม้วนตัว 360° ขึ้นจากน้ำแล้วดำลงระเบิดมงกุฎคลื่น"}];function ge(n){let t=n>>>0||1;const e=()=>{t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296};return{f:e,range:(i,s)=>i+(s-i)*e(),int:(i,s)=>i+Math.floor(e()*(s-i+1))}}const Nt=(n,t,e)=>Math.min(e,Math.max(t,n)),qe=(n,t,e)=>n+(t-n)*e,O=n=>1-Math.pow(1-Nt(n,0,1),3),vt=(n,t,e)=>Nt(n/Math.max(t,.001),0,1)*Nt((1-n)/Math.max(e,.001),0,1),me=(n,t,e)=>Math.max(0,1-Math.abs(n-t)/e),pt=(n,t,e)=>{const i=Nt((e-n)/(t-n),0,1);return i*i*(3-2*i)};function Ie(n,t){if(t<=n[0][0])return n[0][1];for(let e=0;e<n.length-1;e++){const i=n[e],s=n[e+1];if(t<=s[0]){const a=Nt((t-i[0])/Math.max(.001,s[0]-i[0]),0,1);return qe(i[1],s[1],a*a*(3-2*a))}}return n[n.length-1][1]}const _=(n,t,e)=>new I(n,t,e),L=(n,t,e)=>new ht(n,t,e),Vs={};function hv(n){if(Vs[n])return Vs[n];const t=64,e=new Uint8Array(t*t*4);for(let s=0;s<t;s++)for(let a=0;a<t;a++){const o=(a+.5)/t*2-1,r=(s+.5)/t*2-1,l=Math.hypot(o,r);let c=0;if(n==="dot")c=Math.exp(-l*l*14)+Math.exp(-l*5)*.25;else if(n==="star")c=Math.exp(-l*9)+Math.exp(-Math.abs(r)*40)*Math.exp(-Math.abs(o)*3)+Math.exp(-Math.abs(o)*40)*Math.exp(-Math.abs(r)*3);else if(n==="streak")c=Math.exp(-Math.abs(o)*9)*Nt(1-Math.abs(r),0,1)*(.6+.4*(1+r)*.5);else if(n==="petal"){const d=-r,u=.55*Math.pow(Math.max(0,1-d*d),.7)*(1-.35*(d+1)*.5),f=Math.abs(o)-u;c=Nt(1-f*30,0,1)*(.55+.45*Nt(-f*6,0,1))}else if(n==="moth"){const d=Math.abs(o),u=(w,x,C,A,M)=>{const E=Math.cos(M),S=Math.sin(M),b=d-w,R=r-x,U=(E*b-S*R)/C,D=(S*b+E*R)/A;return Math.hypot(U,D)-1},f=u(.42,-.22,.42,.34,.5),v=u(.3,.36,.26,.22,-.4),m=Math.hypot(o/.05,r/.42)-1,g=Math.min(f,v),p=Math.exp(-Math.pow(g/.08,2)),y=g<0?.45:0;c=Math.max(y+p*.75,m<0?1:0)}c*=1-pt(.7,.97,Math.max(Math.abs(o),Math.abs(r)));const h=(s*t+a)*4;e[h]=e[h+1]=e[h+2]=255,e[h+3]=Math.round(Nt(c,0,1)*255)}const i=new y0(e,t,t,yi);return i.generateMipmaps=!0,i.minFilter=xn,i.magFilter=Fi,i.needsUpdate=!0,Vs[n]=i,i}const Bo={},dv=new Set(["energy_noise","fire_tongues","frost_crystals","ward_hex"]);function Zi(n){if(Bo[n])return Bo[n];const t=new Sg().load(new URL(Object.assign({})[`../textures/gen/${n}.png`],import.meta.url).href);return t.anisotropy=4,dv.has(n)&&(t.wrapS=t.wrapT=Si),Bo[n]=t,t}const uv=`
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
}`;function Gs(){if(Vs.noise)return Vs.noise;const n=128,t=16,e=ge(1337),i=[];for(let l=0;l<t*t;l++)i.push(e.f());const s=(l,c)=>i[(c%t+t)%t*t+(l%t+t)%t],a=(l,c)=>{const h=Math.floor(l),d=Math.floor(c),u=l-h,f=c-d,v=u*u*(3-2*u),m=f*f*(3-2*f);return qe(qe(s(h,d),s(h+1,d),v),qe(s(h,d+1),s(h+1,d+1),v),m)},o=new Uint8Array(n*n*4);for(let l=0;l<n;l++)for(let c=0;c<n;c++){const h=c/n*t,d=l/n*t;let u=a(h,d)*.55+a(h*2,d*2)*.3+a(h*4,d*4)*.15;const f=(l*n+c)*4;o[f]=o[f+1]=o[f+2]=Math.round(u*255),o[f+3]=255}const r=new y0(o,n,n,yi);return r.wrapS=r.wrapT=Si,r.generateMipmaps=!0,r.minFilter=xn,r.magFilter=Fi,r.needsUpdate=!0,Vs.noise=r,r}const sn=`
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
}`,Or=`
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
}`,Iv=`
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
}`,kv=`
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
}`;function Di(n,t,e=sn,i=!0){return new se({uniforms:t,vertexShader:e,fragmentShader:n,transparent:!0,depthWrite:!1,side:Pe,blending:i?be:si,toneMapped:!1})}const k=n=>({value:n}),Nv={uniforms:{tDiffuse:k(null),uRes:k(new et(1,1)),uRingA:k(Array.from({length:8},()=>new Yt)),uRingB:k(Array.from({length:8},()=>new Yt)),uRingN:k(0),uHaze:k(Array.from({length:4},()=>new Yt)),uHazeN:k(0),uTime:k(0),uBright:k(1),uInvert:k(0),uInvTint:k(new ht(1,1,1)),uCutA:k(Array.from({length:4},()=>new Yt)),uCutB:k(Array.from({length:4},()=>new Yt)),uCutN:k(0),uPartA:k(new Yt),uPartB:k(new Yt),uAberr:k(0),uShat:k(new Yt),uRiftCol:k(new ht(.7,.45,1)),uJL:k(Array.from({length:24},()=>new Yt)),uJ:k(new Yt),uPortA:k(new Yt),uPortB:k(new Yt),uPortC:k(new Yt),uShatFall:k(0),uShatAlpha:k(1),uDesat:k(0),uDesatTint:k(new ht(.85,.9,1.05)),uVig:k(new Yt),uVigTex:k(null),uVigCol:k(new ht(1,.4,.1))},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
}`};class wi{constructor(t,e){this.kind=t,this.camera=e,this.root=new Ut,this.total=240,this.items=[],this.paths=[],this.petals=[],this.lotus=null,this.dark=[],this.shakes=[],this.rings=[],this.hazes=[],this.light=[],this.holds=[],this.inverts=[],this.cuts=[],this.parts=[],this.shatter=null,this.jcut=null,this.portal=null,this.desat=null,this.desatTint=L(.85,.9,1.05),this.vig=null,this.aberr=[],this.core=L(1,1,1),this.main=L(1,1,1),this.glow=L(1,1,1);const i={star_verdict:()=>this.buildStar(),lotus_domain:()=>this.buildLotus(),cinder_nova:()=>this.buildCinder(),frost_bloom:()=>this.buildFrost(),crimson_waltz:()=>this.buildWaltz(),sanctum_ward:()=>this.buildWard(),knell_thunder:()=>this.buildThunder(),astral_vigil:()=>this.buildAstral(),moth_requiem:()=>this.buildMoth(),moonwell:()=>this.buildMoonwell(),penitent_maelstrom:()=>this.buildMaelstrom(),vesper_gale:()=>this.buildGale(),rift_cleave:()=>this.buildRift(),rift_maw:()=>this.buildRiftMaw(),rift_snap:()=>this.buildRiftSnap(),judgement_cut:()=>this.buildJudgement(),sky_parting:()=>this.buildParting(),glass_requiem:()=>this.buildGlass(),choir_mist:()=>this.buildChoirMist(),censer_rite:()=>this.buildCenser(),penance_slam:()=>this.buildSlam(),flash_step:()=>this.buildFlashStep(),ember_volley:()=>this.buildVolley(),red_verdict:()=>this.buildRedVerdict(),ember_bolt:()=>this.buildEmberBolt(),ember_split:()=>this.buildEmberSplit(),burn_patch:()=>this.buildBurnPatch(),frost_lance:()=>this.buildFrostLance(),chill_nova:()=>this.buildChillNova(),oath_cleave:()=>this.buildOathCleave(),cmp_oath_cleave:()=>this.buildCompare(this.buildOathCleave),cmp_twin_flurry:()=>this.buildCompare(this.buildTwinFlurry),cmp_shield_bash:()=>this.buildCompare(this.buildShieldBash),cmp_ember_bolt:()=>this.buildCompare(this.buildEmberBolt,{at:[-7.4,.4]}),cmp_frost_lance:()=>this.buildCompare(this.buildFrostLance,{at:[-7.4,.4]}),cmp_static_chain:()=>this.buildCompare(this.buildStaticChain,{at:[-8.2,.2]}),cmp_parry_flash:()=>this.buildCompare(this.buildParryFlash),cmp_bleed_mark:()=>this.buildCompare(this.buildBleedMark),cmp_perfect_dodge:()=>this.buildCompare(this.buildPerfectDodge),cmp_vow_brand:()=>this.buildCompare(this.buildVowBrand),cmp_note_shot:()=>this.buildCompare(this.buildNoteShot,{at:[-7.4,.4]}),cmp_sanctum_ward:()=>this.buildCompare(this.buildWard,{at:[-4.6,4.2]}),cmp_frost_bloom:()=>this.buildCompare(this.buildFrost,{at:[-4.6,4.2]}),cmp_moonwell:()=>this.buildCompare(this.buildMoonwell,{at:[-5.2,4.6]}),cmp_moth_requiem:()=>this.buildCompare(this.buildMoth,{at:[-5.6,5]}),cmp_lotus_domain:()=>this.buildCompare(this.buildLotus,{at:[-5.2,4.6]}),cmp_astral_vigil:()=>this.buildCompare(this.buildAstral,{at:[-5.2,4.6]}),cmp_penitent_maelstrom:()=>this.buildCompare(this.buildMaelstrom,{at:[-5.2,4.6]}),try_penitent_maelstrom:()=>this.buildMaelstrom("image"),shield_bash:()=>this.buildShieldBash(),vow_brand:()=>this.buildVowBrand(),twin_flurry:()=>this.buildTwinFlurry(),backstep_knives:()=>this.buildBackstepKnives(),bleed_mark:()=>this.buildBleedMark(),note_shot:()=>this.buildNoteShot(),chord_ring:()=>this.buildChordRing(),static_chain:()=>this.buildStaticChain(),parry_flash:()=>this.buildParryFlash(),perfect_dodge:()=>this.buildPerfectDodge(),rime_trail:()=>this.buildRimeTrail(),hoarfrost_field:()=>this.buildHoarfrostField(),snowbloom_field:()=>this.buildSnowbloomField(),vesper_clock:()=>this.buildVesperClock(),storm_legs:()=>this.buildStormLegs(),pyre_star:()=>this.buildPyreStar(),heaven_needle:()=>this.buildHeavenNeedle(),blood_rosary:()=>this.buildBloodRosary(),gem_prism_horizon:()=>this.buildGemPrismHorizon(),gem_origami_gale:()=>this.buildGemOrigamiGale(),gem_abyssal_leviathan:()=>this.buildGemAbyssalLeviathan()}[t]||(t.startsWith("hit:")?()=>this.buildHit(t.slice(4)):null);if(!i)throw new Error("unknown sequence "+t);i();let s=this.total;for(const o of this.items)s=Math.max(s,o.tail?o.t0+40:o.t1+4);for(const o of this.paths)s=Math.max(s,o.f1+4);this.total=s,this.holdLen=this.holds.reduce((o,r)=>o+r.len,0),this.lineCap=24e3;const a=new we;a.setAttribute("position",new je(new Float32Array(this.lineCap*3),3).setUsage(Oa)),a.setAttribute("uv",new je(new Float32Array(this.lineCap*2),2).setUsage(Oa)),a.setAttribute("bright",new je(new Float32Array(this.lineCap),1).setUsage(Oa)),a.setDrawRange(0,0),this.lineMat=Di(Av,{core_col:k(this.core.clone()),glow_col:k(this.glow.clone()),intensity:k(3*.7*ee)},Ev),this.lines=new Q(a,this.lineMat),this.lines.frustumCulled=!1,this.root.add(this.lines),this.tick(0)}dispose(){this.root.traverse(t=>{t.geometry&&!t.geometry.userData.shared&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(e=>{e.isSpriteMaterial&&e.map&&e.map.dispose(),e.dispose()})}),this.root.removeFromParent()}at(t,e,i,s){return t.t0=e,t.t1=i,t.fn=s,this.items.push(t),t}P(t,e,i){const s=t.mat&&t.mat.uniforms[e];s&&(e==="intensity"&&(i*=ee),s.value&&s.value.isColor?s.value.copy(i):s.value=i)}S(t,e,i,s){i===void 0?t.node.scale.setScalar(Math.max(1e-4,e)):t.node.scale.set(Math.max(1e-4,e),Math.max(1e-4,i),Math.max(1e-4,s))}tick(t){for(const e of this.items){if(t<e.t0||t>e.t1){e.node.visible=!1;continue}e.node.visible=!0,e.fn(e,(t-e.t0)/Math.max(1,e.t1-e.t0),t)}this.drawLines(t),this.lotus&&this.updateLotus(t)}warp(t){let e=t;for(const i of this.holds)e-=Nt(t-i.at,0,i.len);return e}hold(t,e){const i=this.holds.reduce((s,a)=>s+a.len,0);this.holds.push({at:t+i,len:e})}invert(t,e,i=L(1,1,1)){this.inverts.push({t0:t,t1:e,tint:i})}screenCut(t,e,i,s){this.cuts.push({pos:t.clone(),ang:e*Math.PI/180,half:i,...s})}postState(t){let e=this.dark.length?Ie(this.dark,t):1;const i=e;e=e<1?1-(1-e)*.45:1+(e-1)*.2;let s=0;for(const r of this.shakes){const l=t-r.t;r.hold>0?l>=0&&l<=r.hold&&(s+=r.amount*(1-l/r.hold)*.6):l>=0&&l<24&&(s+=r.amount*Math.exp(-l/5))}let a=0,o=null;for(const r of this.inverts)t>=r.t0-.01&&t<=r.t1+.6&&(a=1,o=r.tint);return{bright:e,flash:Math.max(0,i-1),shake:s,invert:a,tint:o}}shape(t,e,i,s,a={}){const o=a.radius??.85;let r=a.intensity??2.5;(t===3||t===2)&&e>=2&&(e*=.42,r*=.5);const l=Di(wv,{core_col:k((a.core||this.core).clone()),glow_col:k((a.glow||this.glow).clone()),intensity:k(r*ee),alpha:k(1),mode:k(t),radius:k(o),thick:k(a.thick??.006),glow_w:k(a.glow_w??.05),reveal:k(1),spin:k(0),count:k(a.count??24),skip:k(a.skip??3),dash:k(a.dash??0),billboard:k(!s)});(a.noDepth||t===6)&&(l.depthTest=!1);const c=e/o*2,h=new Q(new zt(c,c),l);return h.frustumCulled=!1,s&&(h.rotation.x=-Math.PI/2),h.position.copy(i),(a.parent||this.root).add(h),{node:h,mat:l}}beamMat(t){return Di(Tv,{core_col:k(this.core.clone()),glow_col:k(this.glow.clone()),intensity:k(2.5*ee),alpha:k(1),t:k(0),rim_mode:k(t),bands:k(3),hex:k(0)},tc)}cyl(t,e,i,s,a=!1){let o;a?o=new Xi(e,64,24,0,Gt,0,Math.PI/2):(o=new Je(t,e,i,48,1,!0),o.translate(0,i*.5,0));const r=new Q(o,s);return r.frustumCulled=!1,r}sprites(t,e,i={}){const s=new zt(1,1),a=new Fl;a.index=s.index,a.setAttribute("position",s.getAttribute("position")),a.setAttribute("uv",s.getAttribute("uv")),a.instanceCount=t;const o=c=>new is(new Float32Array(t*c),c).setUsage(Oa);a.setAttribute("iPos",o(3)),a.setAttribute("iCol",o(4)),a.setAttribute("iPar",o(4)),a.setAttribute("iVel",o(3));const r=new se({uniforms:{map:k(i.img?Zi(i.img):i.smoke?Gs():hv(e)),uStreak:k(i.streak?1:0),uMix:k(i.mix?1:0),uCol2:k((i.col2||L(0,0,0)).clone())},vertexShader:Dv,fragmentShader:i.img&&i.smoke?Mv:i.smoke?Iv:Fv,transparent:!0,depthWrite:!1,blending:i.mix?si:be,toneMapped:!1});i.smoke&&(r.depthTest=!1);const l=new Q(a,r);return l.frustumCulled=!1,i.mix&&(l.renderOrder=-1),this.root.add(l),{node:l,mat:r,n:t,pos:a.getAttribute("iPos"),col:a.getAttribute("iCol"),par:a.getAttribute("iPar"),vel:a.getAttribute("iVel")}}sparksAt(t,e,i,s,a={}){const o=ge(Math.floor(t*131+i*17+e.x*97+e.z*53+s*7)+this.items.length*31),r=!!a.streak,l=!!a.smoke,c=this.sprites(i,r?"streak":a.tex||"star",{streak:r,mix:a.mix,smoke:l,col2:a.col2,img:a.img}),h=a.burst??.9,d=a.emit_r??.3,u=(a.dir||_(0,1,0)).clone().normalize(),f=(a.spread??180)*Math.PI/180,v=a.gravity||_(0,-6,0),m=a.v0??3,g=a.v1??8,y=(a.damp??3)/Math.max(1,(m+g)*.5),w=a.radial??0,x=(a.size??.09)*1.9,C=a.c0||this.core.clone().multiplyScalar(1.8),A=a.c1||this.main.clone().multiplyScalar(1.3),M=a.c2||this.glow.clone().multiplyScalar(1.2),E=a.a0??1,S=a.a1??1,b=(a.spin??0)*Math.PI/180,R=a.lifeRand??0,U=Math.abs(u.y)<.95?_(0,1,0):_(1,0,0),D=new I().crossVectors(u,U).normalize(),N=new I().crossVectors(u,D).normalize(),H=[];for(let oe=0;oe<i;oe++){let K;if(a.shape==="ring"){const kt=o.f()*Gt,le=qe(d*.9,d,o.f());K=_(Math.cos(kt)*le,o.range(-.025,.025),Math.sin(kt)*le)}else{const kt=o.f()*Gt,le=o.range(-1,1),Jt=d*Math.cbrt(o.f()),Fe=Math.sqrt(1-le*le);K=_(Math.cos(kt)*Fe*Jt,le*Jt,Math.sin(kt)*Fe*Jt)}const rt=qe(Math.cos(f),1,o.f()),At=Math.sqrt(Math.max(0,1-rt*rt)),ct=o.f()*Gt,Dt=u.clone().multiplyScalar(rt).addScaledVector(D,Math.cos(ct)*At).addScaledVector(N,Math.sin(ct)*At).multiplyScalar(o.range(m,g));if(w!==0){const kt=_(K.x,0,K.z);kt.lengthSq()>1e-6&&Dt.addScaledVector(kt.normalize(),w)}H.push({p0:K.add(e),v:Dt,delay:o.f()*(1-h)*s*(a.jitter??1),life:s*(1-R*o.f()),rot:o.range(-Math.PI,Math.PI),spin:o.range(-b,b),s:o.range(a.s0??.6,a.s1??1.4),seed:o.f()})}const Y=a.scaleCurve||(oe=>oe<.12?qe(.2,1,oe/.12):1-(oe-.12)/.88),J=y>1e-4?v.clone().divideScalar(y):_(0,0,0),X=new I,st=new I,dt=new ht,Lt=(oe,K,rt)=>{const At=(rt-t)/ae;for(let ct=0;ct<H.length;ct++){const St=H[ct],Dt=At-St.delay;if(Dt<0||Dt>St.life){c.par.setX(ct,0);continue}const kt=Dt/St.life;if(y>1e-4){const Jt=Math.exp(-y*Dt);X.copy(v).multiplyScalar(Dt/y).add(St.p0),st.copy(St.v).sub(J),X.addScaledVector(st,(1-Jt)/y),st.multiplyScalar(Jt).addScaledVector(v,1/y)}else X.copy(St.p0).addScaledVector(St.v,Dt).addScaledVector(v,.5*Dt*Dt),st.copy(St.v).addScaledVector(v,Dt);let le;kt<.35?(dt.copy(C).lerp(A,kt/.35),le=qe(E,S,kt/.35)):(dt.copy(A).lerp(M,(kt-.35)/.65),le=l?S*(1-pt(.35,1,kt)):S*(1-(kt-.35)/.65)),c.pos.setXYZ(ct,X.x,X.y,X.z),l?c.vel.setXYZ(ct,St.seed,Dt+St.seed*10,0):c.vel.setXYZ(ct,st.x,st.y,st.z),a.palette&&dt.lerp(a.palette[Math.floor(St.seed*a.palette.length)],.75),c.col.setXYZW(ct,dt.r,dt.g,dt.b,le),c.par.setXYZW(ct,x*St.s*Y(kt),St.rot+St.spin*Dt,a.stretch??7,1)}c.pos.needsUpdate=c.vel.needsUpdate=c.col.needsUpdate=c.par.needsUpdate=!0},qt=this.at({node:c.node,mat:c.mat},t,t+s*ae*(1+(1-h)*(a.jitter??1))+6,Lt);return qt.tail=!l,c}sprayAt(t,e,i,s={}){const a=s.life??.55;this.sparksAt(t,e,i,a,{streak:!0,emit_r:s.emit_r??.25,dir:s.dir||_(0,1,0),spread:s.spread??75,v0:s.v0??4,v1:s.v1??11,gravity:_(0,s.g??-14,0),damp:2,burst:.85,lifeRand:.6,s0:.5,s1:1.3,size:(s.w??.05)/1.9,stretch:s.stretch??7,scaleCurve:o=>1-o,c0:s.c0||this.core.clone().multiplyScalar(1.8),c1:s.c0||this.core.clone().multiplyScalar(1.5),c2:s.c2||this.main.clone().multiplyScalar(1.2)})}smokeAt(t,e,i,s,a,o=.8,r={}){this.sparksAt(t,e,i,s,{smoke:!0,img:r.img??"smoke_puff",col2:r.col2||a.clone().multiplyScalar(2.2),emit_r:o,v0:.8,v1:2.6,gravity:_(0,.6,0),damp:1.5,size:1.4,s0:.6,s1:1.3,tex:"dot",burst:.85,spin:40,mix:!0,c0:a,c1:a,c2:a,a0:0,a1:r.alpha??.7,s0:.8,s1:1.6,scaleCurve:l=>.45+.85*l})}mistAt(t,e,i,s,a={}){return this.sparksAt(t,e,i,s,{smoke:!0,mix:!!a.dense,shape:a.shape,emit_r:a.emit_r??1,radial:a.radial??0,dir:a.dir||_(0,1,0),spread:a.spread??60,v0:a.v0??.2,v1:a.v1??.8,gravity:a.gravity||_(0,.15,0),damp:a.damp??.8,size:a.size??1.2,s0:.8,s1:1.6,burst:a.burst??.5,spin:a.spin??25,col2:a.col2||this.glow.clone().multiplyScalar(.6),palette:a.palette,c0:a.c||this.main.clone(),c1:a.c||this.main.clone(),c2:a.c||this.main.clone(),a0:0,a1:a.alpha??.5,jitter:a.jitter??1,scaleCurve:o=>.6+.6*o})}cloud(t,e,i={}){const s=new se({uniforms:{colA:k((i.colA||this.glow).clone()),colB:k((i.colB||this.main).clone()),colC:k((i.colC||this.core).clone()),intensity:k((i.intensity??1.6)*ee),alpha:k(0),t:k(0),density:k(i.density??1),light:k(i.light??1),shape:k(i.shape??0),swirl:k(i.swirl??2),grow:k(1)},vertexShader:kv,fragmentShader:Uv,transparent:!0,depthWrite:!1,side:hi,blending:Vh,blendSrc:Gh,blendDst:Lr,depthTest:!1,toneMapped:!1}),a=new Q(new Wn(1,1,1),s);return a.scale.setScalar(e),a.position.copy(t),a.frustumCulled=!1,a.renderOrder=-1,this.root.add(a),{node:a,mat:s}}shakeAt(t,e,i=0){this.shakes.push({t,amount:e,hold:i})}distortRing(t,e,i,s,a=.03){this.rings.push({t,pos:e.clone(),maxR:i,dur:s,strength:a})}heatHaze(t,e,i,s,a=.02){this.hazes.push({t0:t,t1:e,pos:i.clone(),size:s,strength:a})}impactAt(t,e,i){this.shakeAt(t,4*i),this.distortRing(t,e,2.2+2*i,26+8*i,.012+.008*i),this.sprayAt(t,e.clone().add(_(0,.2,0)),Math.floor(18+22*i),{v1:7+5*i})}addPath(t,e,i,s,a,o,r=!1){const l={pts:t,t0:e,t1:i,f0:s,f1:a,w:o,flat:r,off:this.root.userData.cmpOffset||null};return this.paths.push(l),l}drawLines(t){const e=this.lines.geometry,i=e.getAttribute("position"),s=e.getAttribute("uv"),a=e.getAttribute("bright"),o=this.camera?this.camera.position:_(0,20,10);let r=0;const l=new I,c=new I,h=new I,d=new I,u=(f,v,m)=>{r>=this.lineCap||(i.setXYZ(r,f.x,f.y,f.z),s.setXY(r,.5,v),a.setX(r,m),r++)};for(const f of this.paths){if(t<f.t0||t>f.f1||!f.pts.length)continue;const v=f.off?f.pts.map(y=>y.clone().add(f.off)):f.pts,m=f.instant?1:O((t-f.t0)/Math.max(1,f.t1-f.t0)),g=(1-Nt((t-f.f0)/Math.max(1,f.f1-f.f0),0,1))*(f.gain??1),p=m*(v.length-1);for(let y=0;y<v.length-1&&!(y>=p);y++){l.copy(v[y]);const w=Math.min(1,p-y);c.copy(l).lerp(v[y+1],w);const x=f.w*(f.taper===!1?1:1-y/v.length*.55);if(d.subVectors(c,l),f.flat?h.crossVectors(d,_(0,1,0)):h.crossVectors(d,o.clone().sub(l)),h.lengthSq()<1e-10)continue;h.normalize().multiplyScalar(x);const C=g,A=g*(w<1&&!f.noHead?3:1),M=l.clone().sub(h),E=l.clone().add(h),S=c.clone().sub(h),b=c.clone().add(h);u(M,0,C),u(E,1,C),u(b,1,A),u(M,0,C),u(b,1,A),u(S,0,A)}}i.needsUpdate=s.needsUpdate=a.needsUpdate=!0,e.setDrawRange(0,r)}bolt(t,e,i,s=7,a=.07,o=1){const r=this.addPath([],e,e+2,i-6,i,a),l=new Ut;this.root.add(l);const c=(h,d,u)=>{const f=Math.floor(u/3);if(h.step===f)return;h.step=f;const v=ge(o*977+f*131),m=t.clone().add(_(v.range(-1.2,1.2),s,v.range(-1.2,1.2))),g=[],p=14;for(let y=0;y<=p;y++){const w=y/p,x=m.clone().lerp(t,w);if(y>0&&y<p){const C=.55*Math.sin(w*Math.PI);x.add(_(v.range(-C,C),0,v.range(-C,C)))}g.push(x)}r.pts=g};this.at({node:l},e,i,c)}crack(t,e,i,s,a,o,r=6,l=80,c=215,h=250){const d=[_(e.x,.03,e.z)],u=8,f=e.clone();for(let m=0;m<u;m++)if(i+=t.range(-.5,.5),f.add(_(Math.cos(i),0,Math.sin(i)).multiplyScalar(s/u*t.range(.7,1.2))),d.push(_(f.x,.03,f.z)),o>0&&m>=1&&m<u-1&&t.f()<.32){const g=a+(m+1)*(l/u)*(s/5.6);this.crack(t,f.clone(),i+t.range(.5,1.1)*(t.f()<.5?1:-1),s*.45,g,o-1,r,l,c,h)}const v=r+a;this.addPath(d,v,v+l*(s/5.6),c,h,o===2?.07:.045,!0)}burnCracks(t,e,i,s,a,o=.5,r=.05,l=_(0,0,0)){const c=ge(t);for(let h=0;h<e;h++){const d=h/e*Gt+c.range(-.2,.2),u=[_(l.x,.03,l.z)],f=_(l.x,0,l.z);let v=d;for(let m=0;m<6;m++)v+=c.range(-.5,.5),f.add(_(Math.cos(v),0,Math.sin(v)).multiplyScalar(c.range(o*.7,o*1.2))),u.push(_(f.x,.03,f.z));this.addPath(u,i,i+14,s,a,r,!0)}}static arcGeo(t,e,i,s=64){const a=[],o=[],r=[];for(let c=0;c<=s;c++){const h=c/s,d=h*i,u=Math.cos(d),f=Math.sin(d);if(a.push(u*(t-e),0,f*(t-e),u*t,0,f*t),o.push(h,0,h,1),c<s){const v=c*2;r.push(v,v+1,v+2,v+1,v+3,v+2)}}const l=new we;return l.setAttribute("position",new Xt(a,3)),l.setAttribute("uv",new Xt(o,2)),l.setIndex(r),l}slashArc(t,e,i,s,a,o,r,l,c,h,d=3.2){const u=Di(Or,{core_col:k(c.clone()),glow_col:k(h.clone()),intensity:k(d*ee),alpha:k(1),head:k(0),tail_len:k(.55)},sn.replace("uniform bool billboard;","const bool billboard = false;")),f=new Q(wi.arcGeo(t,e,i*Math.PI/180),u);f.frustumCulled=!1;const v=new Ut;v.position.y=s,v.rotation.set(o,a,0,"YXZ"),v.add(f),this.root.add(v),this.at({node:v,mat:u},r,l,(m,g)=>{this.P(m,"head",O(g/.55)*1.15),this.P(m,"tail_len",.55),this.P(m,"alpha",Nt((1-g)/.35,0,1))})}shards(t,e,i,s,a,o,r,l,c,h=4){const d=this.beamMat(!0);d.uniforms.core_col.value.copy(l),d.uniforms.glow_col.value.copy(c),d.uniforms.intensity.value=3*ee;const u=new Ut;u.position.copy(t),this.root.add(u);const f=ge(Math.floor(o*13)+e*7),v=Aa(),m=[];for(let g=0;g<e;g++){const p=new Q(v,d);p.frustumCulled=!1,u.add(p);const y=f.f()*Gt,w=f.range(i,s);m.push({mesh:p,v:_(Math.cos(y)*w,f.range(h*.4,h),Math.sin(y)*w),rot:_(f.range(-9,9),f.range(-9,9),f.range(-9,9)),s:a*f.range(.5,1.3)})}this.at({node:u,mat:d},o,o+r,(g,p)=>{const y=p*r/ae;for(const w of m){const x=w.v.clone().multiplyScalar(y*(1-y*.35)).add(_(0,-6*y*y,0));x.y=Math.max(.05-t.y,x.y),w.mesh.position.copy(x),w.mesh.rotation.set(w.rot.x*y,w.rot.y*y,w.rot.z*y);const C=w.s*1.8*(1-Math.pow(p,3));w.mesh.scale.set(C*.45,C,C*.45)}this.P(g,"alpha",1-Math.pow(p,2))})}rocks(t,e,i,s,a,o,r,l={}){const c=ge(Math.floor(o*17)+e*11+5),h=new Ut;h.position.copy(t),this.root.add(h);const d=l.hot||L(1,.4,.08),u=[];for(let v=0;v<e;v++){const m=new nn({color:l.color||"#3b3129",roughness:.92,metalness:.02,emissive:d,emissiveIntensity:1.5,flatShading:!0,transparent:!0}),g=new qr(1,0),p=new Q(g,m);p.frustumCulled=!1,h.add(p);const y=c.f()*Gt,w=c.range(i,s);u.push({mesh:p,m,v:_(Math.cos(y)*w,c.range(l.up0??3,l.up1??8),Math.sin(y)*w),rot:_(c.range(-8,8),c.range(-8,8),c.range(-8,8)),s:_(c.range(.6,1.2),c.range(.5,1),c.range(.6,1.2)).multiplyScalar(a*c.range(.5,1.4)),p0:_(Math.cos(y)*c.f()*.6,.1,Math.sin(y)*c.f()*.6)})}const f=16;this.at({node:h},o,o+r,(v,m)=>{const g=m*r/ae;for(const p of u){const y=2*p.v.y/f;let w,x,C=g;if(g<y)w=g,x=p.v.y*g-.5*f*g*g;else{const A=p.v.y*.3,M=g-y,E=2*A/f;w=y+Math.min(M,E)*.4+Math.max(0,M-E)*0,x=M<E?A*M-.5*f*M*M:0,C=y+Math.min(M,E)*.4}p.mesh.position.set(p.p0.x+p.v.x*w,p.p0.y+Math.max(0,x)+p.s.y*.4-t.y*0,p.p0.z+p.v.z*w),p.mesh.rotation.set(p.rot.x*C,p.rot.y*C,p.rot.z*C),p.mesh.scale.copy(p.s).multiplyScalar(1-pt(.75,1,m)),p.m.emissiveIntensity=1.6*Math.exp(-g*2.2)}})}fireBolt(t,e,i,s,a,o,r={}){const l=t.clone().lerp(e,.5).add(_(0,a,0)).add(o),c=m=>t.clone().lerp(l,m).lerp(l.clone().lerp(e,m),m),h=this.addPath([],i,i+1,i+s,i+s+10,r.w??.07);h.instant=!0,h.noHead=!0;const d=this.shape(3,r.head??.55,t.clone(),!1,{intensity:3.4}),u=this.shape(2,r.head?r.head*1.6:.9,t.clone(),!1,{intensity:2.2}),f=(m,g,p)=>{const y=Nt((p-i)/s,0,1),w=c(y);m.node.position.copy(w);const x=[];for(let C=10;C>=0;C--)x.push(c(Math.max(0,y-C*.025)));m===v&&(h.pts=y<1?x:[]),this.P(m,"alpha",y<1?1:0),this.P(m,"spin",p*.2)},v=this.at(d,i,i+s,f);return this.at(u,i,i+s,f),this.sparksAt(i+s*.5,c(.5),14,.6,{v0:.3,v1:1,gravity:_(0,-2,0),damp:1,tex:"dot",size:.06,burst:.1}),i+s}burstAt(t,e,i=1,s={}){this.at(this.shape(3,1.4*i,e.clone().add(_(0,.35,0)),!1,{intensity:3.6}),t,t+16,(a,o)=>{this.S(a,.4+1.2*O(o/.25)),this.P(a,"alpha",Math.pow(1-o,1.4)),this.P(a,"spin",o*.6)}),this.at(this.shape(0,1,_(e.x,.06,e.z),!0,{thick:.012,glow_w:.08,intensity:3}),t,t+26,(a,o)=>{this.S(a,.3+1.8*i*O(o)),this.P(a,"alpha",Math.pow(1-o,1.6))}),this.sparksAt(t,e.clone().add(_(0,.3,0)),Math.floor(26*i),.8,{v0:2,v1:6*i,gravity:_(0,-7,0),damp:2,size:.07}),this.sprayAt(t,e.clone().add(_(0,.1,0)),Math.floor(9*i),{v0:3,v1:7*i,spread:60,life:.45}),this.shakeAt(t,(s.shake??1.4)*i)}cutLine(t,e,i,s,a=.07){const o=this.addPath([t,e],i,i+3,i+4,i+s,a);return o.taper=!1,o}dustRing(t,e,i,s,a,o={}){this.sparksAt(t,e,i,o.life??1.6,{shape:"ring",emit_r:s,radial:o.radial??4,spread:20,v0:.3,v1:1.2,gravity:_(0,.5,0),damp:3,tex:"dot",smoke:!0,img:"smoke_puff",col2:a.clone().multiplyScalar(.6),size:o.size??1,s0:.7,s1:1.4,burst:.95,spin:30,mix:!0,c0:a,c1:a,c2:a,a0:.2,a1:o.alpha??.6})}ink(t={}){return Di(Pv,{ink_col:k((t.col||L(.02,.01,.012)).clone()),edge_col:k((t.edge||L(1.8,.22,.12)).clone()),alpha:k(1),head:k(1),tail_len:k(1),t:k(0),mode:k(t.mode??0),spread:k(t.spread??.6),noise_tex:k(Gs())},sn.replace("uniform bool billboard;","const bool billboard = false;"),!1)}}let mr=null;function Aa(){return mr||(mr=new ds(1,0),mr.userData.shared=!0),mr}function Ov(n,t,e){const a=[],o=[],r=[];for(let c=0;c<=14;c++){const h=c/14,d=n*.5*Math.pow(Math.sin(Math.PI*Math.pow(h,.8)),.75)*(1-.25*h)+.02*(1-h),u=h*h*.35*t;for(let f=0;f<=8;f++){const v=f/8*2-1;a.push(v*d,h*t,-.2*v*v*(d/(n*.5))+u),o.push(f/8,h)}}for(let c=0;c<14;c++)for(let h=0;h<8;h++){const d=c*9+h,u=d+1,f=d+8+1,v=f+1;r.push(d,f,u,u,f,v)}const l=new we;return l.setAttribute("position",new Xt(a,3)),l.setAttribute("uv",new Xt(o,2)),l.setIndex(r),l}function Vo(n,t,e,i,s,a,o,r=160){const l=[],c=[],h=[];for(let u=0;u<=r;u++){const f=u/r,v=o+f*n*Gt,m=qe(t,e,f),g=f*i,p=qe(s,a,f),y=Math.cos(v),w=Math.sin(v);if(l.push(y*(m-p*.3),g-p*.95,w*(m-p*.3),y*m,g,w*m),c.push(f,0,f,1),u<r){const x=u*2;h.push(x,x+1,x+2,x+1,x+3,x+2)}}const d=new we;return d.setAttribute("position",new Xt(l,3)),d.setAttribute("uv",new Xt(c,2)),d.setIndex(h),d}Object.assign(wi.prototype,{buildStar(){this.core=L(1,.9,.6),this.main=L(1,.75,.3),this.glow=L(1,.55,.12),this.total=260;const n=3.6;this.at(this.sigil(0,5.6,_(0,.04,0),{intensity:2.4}),0,210,(o,r,l)=>{this.P(o,"reveal",O(r/.18)),this.P(o,"spin",l*.004),this.P(o,"alpha",vt(r,.02,.2)*(1+.8*me(l,102,10)))}),this.at(this.shape(0,2.9,_(0,.05,0),!0,{thick:.004,dash:48,intensity:1.8}),8,210,(o,r,l)=>{this.P(o,"reveal",O(r/.15)),this.P(o,"spin",-l*.006),this.P(o,"alpha",vt(r,.02,.2))}),this.sparksAt(2,_(0,.6,0),90,1.1,{shape:"ring",emit_r:3.2,radial:-3.2,v0:0,v1:.3,gravity:_(0,.6,0),damp:.5,burst:.2,tex:"dot",size:.08}),this.at(this.shape(3,1.6,_(0,n,0),!1,{intensity:3}),14,200,(o,r,l)=>{this.P(o,"alpha",vt(r,.08,.2)*(.85+.15*Math.sin(l*.3))),this.P(o,"spin",l*.01)});const t=ge(7711),e=7;for(let o=0;o<e;o++){const r=o/e*Gt+t.range(-.2,.2),l=[_(0,n,0)],c=t.int(3,5);for(let d=0;d<c;d++){const u=5*(d+1)/c*t.range(.85,1.05),f=r+t.range(-.38,.38);l.push(_(Math.cos(f)*u,n+t.range(-.7,.5),Math.sin(f)*u))}const h=20+o*3.5;this.addPath(l,h,h+50,180,220,.09);for(let d=1;d<l.length;d++){const u=h+50*(d/(l.length-1))*.6,f=.35+t.f()*.3,v=t.f()*Gt;this.at(this.shape(3,f,l[d],!1,{intensity:3.2}),u,225,(m,g,p)=>{const y=Nt((p-m.t0)/8,0,1),w=1+2*Math.max(0,1-(p-m.t0)/10);this.S(m,y*(2-y)*w*(.8+.2*Math.sin(p*.25+v))),this.P(m,"alpha",Nt((m.t1-p)/30,0,1))})}}[.9,1.9,2.9,3.9].forEach((o,r)=>{const l=40+r*12,c=2.5-r*.35,h=r%2===0?1:-1;this.at(this.shape(0,c,_(0,o,0),!0,{thick:.007,intensity:3}),l,l+140,(d,u,f)=>{this.P(d,"reveal",O(u/.12)),this.P(d,"spin",f*.02*h),this.S(d,(.6+.4*O(u/.2))*(1+.25*me(f,102,14))),this.P(d,"alpha",vt(u,.02,.25))}),this.at(this.shape(0,c*1.12,_(0,o+.04,0),!0,{thick:.005,dash:20+r*6,intensity:2}),l+4,l+140,(d,u,f)=>{this.P(d,"reveal",O(u/.12)),this.P(d,"spin",-f*.03*h),this.P(d,"alpha",vt(u,.02,.25))})});const s=this.beamMat(!1),a=this.cyl(.7,1.1,10,s);this.root.add(a),this.at({node:a,mat:s},98,175,(o,r,l)=>{const c=(.2+1.3*O(r/.08)-.6*Nt((r-.15)/.85,0,1))*.5;this.S(o,c,1,c),this.P(o,"t",l/ae),this.P(o,"intensity",1.7),this.P(o,"alpha",vt(r,.03,.4))}),this.at(this.shape(3,4,_(0,1,0),!1,{intensity:4}),100,128,(o,r)=>{this.S(o,.4+1.2*O(r/.25)),this.P(o,"alpha",1-r),this.P(o,"spin",r*.3)});for(let o=0;o<2;o++)this.at(this.shape(0,1,_(0,.07,0),!0,{thick:.012-o*.005,glow_w:.08,intensity:3}),100+o*8,150+o*10,(r,l)=>{this.S(r,.4+5.5*O(l)),this.P(r,"alpha",Math.pow(1-l,1.5))});this.sparksAt(100,_(0,.5,0),260,1.2,{v0:4,v1:11,gravity:_(0,-7,0),damp:2.5,size:.1}),this.sparksAt(104,_(0,.2,0),120,2.6,{emit_r:3.2,spread:15,v0:.6,v1:1.6,gravity:_(0,.4,0),damp:.2,burst:.6,tex:"star",size:.16}),this.sparksAt(106,_(0,6,0),140,2.4,{emit_r:4,dir:_(0,-1,0),spread:20,v0:1,v1:2.5,gravity:_(0,-1.2,0),damp:.3,burst:.4,tex:"dot",size:.07}),this.impactAt(100,_(0,0,0),1.6),this.shakeAt(102,3,55),this.sprayAt(104,_(0,.3,0),30,{v0:6,v1:14,spread:50,life:.7}),this.dark=[[0,1],[40,.5],[98,.45],[102,1.45],[130,.85],[210,1]]},buildLotus(n="image"){this.core=L(1,.75,1),this.main=L(.85,.4,1),this.glow=L(.45,.1,1),this.total=280;const t=L(1,.45,.85),e=ge(4242);for(let a=0;a<10;a++)this.crack(e,_(0,0,0),a/10*Gt+e.range(-.2,.2),5.6,0,2);this.at(this.shape(4,5.4,_(0,.03,0),!0,{thick:.004,intensity:1.8}),15,250,(a,o)=>{this.S(a,.3+.7*O(o/.25)),this.P(a,"alpha",vt(o,.05,.15))}),this.at(this.shape(1,3,_(0,.05,0),!0,{count:30,skip:3,thick:.005,intensity:2.4,glow:t}),30,240,(a,o,r)=>{this.P(a,"reveal",O(o/.2)),this.P(a,"spin",-r*.005),this.P(a,"alpha",vt(o,.02,.15)*(1+me(r,165,12)))}),this.at(this.shape(0,5.6,_(0,.06,0),!0,{thick:.004,dash:64,intensity:1.8}),25,245,(a,o,r)=>{this.P(a,"reveal",O(o/.15)),this.P(a,"spin",r*.004),this.P(a,"alpha",vt(o,.02,.15))}),this.sparksAt(40,_(0,.4,0),120,1.6,{shape:"ring",emit_r:5,radial:-2.8,v0:0,v1:.4,gravity:_(0,.5,0),damp:.3,burst:.15,tex:"dot",size:.08}),this.at(this.shape(3,.9,_(0,.7,0),!1,{intensity:3.2}),45,185,(a,o,r)=>{this.S(a,(.4+.6*O(o/.4))*(1+.15*Math.sin(r*.3))*(1+1.5*me(r,160,10))),this.P(a,"alpha",vt(o,.1,.15))}),this.lotus=new Ut,this.lotus.position.y=.12,this.root.add(this.lotus);for(let a=0;a<2;a++){const o=a===0?9:7,r=a===0?1.7:1.2,l=Ov(r*.48,r);for(let c=0;c<o;c++){const h=new Ut;h.rotation.y=c/o*Gt+(a===0?0:Math.PI/o),this.lotus.add(h);const d=new Ut;d.position.z=a===0?.06:.03,h.add(d);const u=Di(Cv,{core_col:k(L(1,.8,1)),edge_col:k(a===0?t.clone():L(1,.7,.95)),base_col:k(this.glow.clone()),intensity:k(2),alpha:k(1),dissolve:k(0),noise_tex:k(Gs())},sn.replace("uniform bool billboard;","const bool billboard = false;")),f=new Q(l,u);f.frustumCulled=!1,d.add(f),this.petals.push({hinge:d,mat:u,ring:a,i:c})}}this.at(this.shape(3,5,_(0,1,0),!1,{intensity:4}),160,190,(a,o)=>{this.S(a,.4+1.2*O(o/.25)),this.P(a,"alpha",1-o),this.P(a,"spin",-o*.4)});const i=this.beamMat(!0),s=this.cyl(0,1,1,i,!0);this.root.add(s),this.at({node:s,mat:i},160,215,(a,o,r)=>{this.S(a,.5+4.2*O(o/.7)),this.P(a,"t",r/ae),this.P(a,"intensity",1.3),this.P(a,"alpha",Math.pow(1-o,1.4))});for(let a=0;a<2;a++)this.at(this.shape(0,1,_(0,.08,0),!0,{thick:.012-a*.005,glow_w:.09,intensity:3,glow:a===1?t:this.glow}),160+a*7,215+a*8,(o,r)=>{this.S(o,.5+6*O(r)),this.P(o,"alpha",Math.pow(1-r,1.5))});this.sparksAt(160,_(0,.8,0),280,1.3,{v0:4,v1:12,gravity:_(0,-5,0),damp:2.2,size:.1,c0:L(1.6,1.1,1.7),c1:L(1.3,.45,1.3),c2:this.glow}),this.sparksAt(161,_(0,.6,0),90,2.6,{img:n==="image"?"lotus_petal":void 0,v0:2,v1:6,gravity:_(0,-.8,0),damp:1.2,spin:360,tex:"petal",size:.34,s0:.7,s1:1.3,c0:L(1.4,.6,1.4),c1:L(1,.3,1.1),c2:this.glow}),this.sparksAt(175,_(0,.3,0),80,2.6,{emit_r:3,spread:25,v0:.4,v1:1.2,gravity:_(0,.3,0),damp:.2,burst:.3,tex:"dot",size:.07}),this.shakeAt(45,1,110),this.impactAt(160,_(0,0,0),1.5),this.dark=[[0,1],[40,.5],[158,.42],[162,1.5],[190,.85],[260,1]]},updateLotus(n){const t=O((n-45)/25);let e=t;if(n>=158){const a=Nt((n-158)/6,0,1),o=O((n-166)/24);e=qe(qe(1,1.3,a),.45,o)}this.lotus.scale.setScalar(Math.max(.001,e)),this.lotus.rotation.y=n*.003,this.lotus.visible=n>=45;const i=Nt((this.total-n)/20,0,1),s=1+2*me(n,160,10);for(const a of this.petals){const o=a.ring===1,r=(o?25:0)+a.i*2;let l=Nt((n-55-r)/80,0,1);l=l*l*(3-2*l),a.hinge.rotation.x=qe(o?.12:.2,o?.85:1.2,l)+.03*Math.sin(n*.08+a.i),a.mat.uniforms.intensity.value=2.2*s*ee*1.3,a.mat.uniforms.alpha.value=t*i,a.mat.uniforms.dissolve.value=Nt((n-240)/35,0,1)}},buildCinder(){this.core=L(1,.85,.55),this.main=L(1,.55,.15),this.glow=L(1,.28,.05),this.total=170;const n=32;this.at(this.shape(1,2.2,_(0,.04,0),!0,{count:24,skip:5,thick:.006,intensity:2.6}),0,120,(t,e,i)=>{this.P(t,"reveal",O(e/.25)),this.P(t,"spin",i*.012),this.P(t,"alpha",vt(e,.02,.4)*(1+1.5*me(i,n,8)))}),this.sparksAt(0,_(0,.5,0),70,.55,{shape:"ring",emit_r:2.6,radial:-4.5,v0:0,v1:.2,gravity:_(0,0,0),damp:.2,burst:.3,tex:"dot",size:.08}),this.at(this.shape(3,1,_(0,.9,0),!1,{intensity:3}),4,n,(t,e)=>{this.S(t,.3+.7*e*e),this.P(t,"alpha",.6+.4*e)}),this.at(this.shape(3,4.2,_(0,.9,0),!1,{intensity:4.5}),n,n+26,(t,e)=>{this.S(t,.4+1.4*O(e/.2)),this.P(t,"alpha",Math.pow(1-e,1.5)),this.P(t,"spin",e*.5)}),this.at(this.shape(2,3,_(0,.9,0),!1,{intensity:2.5}),n,n+30,(t,e)=>{this.S(t,.5+.8*O(e)),this.P(t,"alpha",Math.pow(1-e,2))});for(let t=0;t<3;t++)this.at(this.shape(0,1,_(0,.06+t*.01,0),!0,{thick:.014-t*.004,glow_w:.09,intensity:3.2}),n+t*5,n+45+t*8,(e,i)=>{this.S(e,.3+5*O(i)),this.P(e,"alpha",Math.pow(1-i,1.6))});this.at(this.shape(4,2.8,_(0,.03,0),!0,{thick:.004,intensity:2.2}),n,n+120,(t,e)=>{this.S(t,.4+.6*O(e/.1)),this.P(t,"alpha",Math.pow(1-e,1.2))}),this.burnCracks(99,12,n,n+70,n+120),this.shards(_(0,.5,0),26,3,8,.32,n,70,this.core,this.main),this.sparksAt(n,_(0,.6,0),320,1.1,{v0:5,v1:14,gravity:_(0,-9,0),damp:2.6,size:.09}),this.sparksAt(n+4,_(0,.3,0),120,2.4,{emit_r:1.6,spread:30,v0:.6,v1:2,gravity:_(0,.8,0),damp:.4,burst:.5,tex:"dot",size:.07}),this.smokeAt(n+2,_(0,.4,0),36,2.2,L(.08,.05,.045),.8),this.heatHaze(4,n,_(0,.9,0),2.6,.006),this.impactAt(n,_(0,0,0),1.8),this.heatHaze(n,n+120,_(0,1.3,0),5,.01),this.dark=[[0,1],[25,.6],[n,.55],[n+2,1.5],[n+25,.9],[150,1]]},buildFrost(n="image"){this.core=L(.75,.95,1),this.main=L(.45,.8,1),this.glow=L(.15,.5,1),this.total=200;const t=105;this.at(this.shape(1,3.2,_(0,.04,0),!0,{count:42,skip:5,thick:.005,intensity:2.4}),0,160,(o,r,l)=>{this.P(o,"reveal",O(r/.2)),this.P(o,"spin",-l*.006),this.P(o,"alpha",vt(r,.02,.25)*(1+1.2*me(l,t,10)))});const e=ge(314);if(n==="image"){const o=this.groundTex("frost_crystals",7.2,_(0,.03,0),{tile:1.6,intensity:1.7,color:this.main});this.at(o,8,t+50,(r,l,c)=>{this.P(r,"reveal",.05+1*O((c-8)/70)),this.P(r,"alpha",1+.8*me(c,t,10)),this.P(r,"erode",pt(t,t+50,c))})}else for(let o=0;o<8;o++){let r=o/8*Gt+.2;const l=[_(0,.03,0)],c=_(0,0,0);for(let h=0;h<8;h++)r+=e.range(-.3,.3),c.add(_(Math.cos(r),0,Math.sin(r)).multiplyScalar(.5)),l.push(_(c.x,.03,c.z));this.addPath(l,8,70,t,t+40,.045,!0)}const i=this.beamMat(!0);i.uniforms.intensity.value=2.8*ee;const s=new Ut;this.root.add(s);const a=[];for(let o=0;o<34;o++){const r=e.f()*Gt,l=Math.sqrt(e.f())*3+.4,c=new Q(Aa(),i);c.frustumCulled=!1;const h=new Ut;h.position.set(Math.cos(r)*l,0,Math.sin(r)*l),h.rotation.set(Math.sin(r)*.5*l/3.4,e.f()*Math.PI,-Math.cos(r)*.5*l/3.4),h.add(c),s.add(h);const d=e.range(.9,2.2)*(1.25-l/4.2);a.push({mesh:c,h:d,w:d*e.range(.18,.28),t:15+l*18+e.f()*6})}this.at({node:s,mat:i},0,t+10,(o,r,l)=>{for(const h of a){let d=Nt((l-h.t)/8,0,1);d=d*(2-d);const u=h.h*Math.max(.001,d);h.mesh.scale.set(h.w*Math.max(.001,d),u,h.w*Math.max(.001,d)),h.mesh.position.y=u*.55}const c=Nt((l-t)/10,0,1);this.S(o,1+.15*c),this.P(o,"alpha",(1+1.5*me(l,t-4,8))*(1-c))}),this.sparksAt(10,_(0,.5,0),80,1.4,{shape:"ring",emit_r:3.6,radial:-2.4,v0:0,v1:.3,gravity:_(0,0,0),damp:.2,burst:.2,tex:"star",size:.1}),this.at(this.shape(3,4.5,_(0,.8,0),!1,{intensity:4}),t,t+26,(o,r)=>{this.S(o,.4+1.3*O(r/.2)),this.P(o,"alpha",Math.pow(1-r,1.5)),this.P(o,"spin",-r*.4)});for(let o=0;o<2;o++)this.at(this.shape(0,1,_(0,.06,0),!0,{thick:.012-o*.005,glow_w:.08,intensity:3}),t+o*6,t+45+o*8,(r,l)=>{this.S(r,.6+5.5*O(l)),this.P(r,"alpha",Math.pow(1-l,1.6))});this.shards(_(0,.4,0),40,2,7,.38,t,75,this.core,this.main,5),this.sparksAt(t,_(0,.6,0),240,1.2,{v0:4,v1:10,gravity:_(0,-6,0),damp:2.4,size:.09}),this.sparksAt(t+5,_(0,4.5,0),160,2.6,{emit_r:3.5,dir:_(0,-1,0),spread:25,v0:.5,v1:1.4,gravity:_(0,-.9,0),damp:.3,burst:.5,tex:"dot",size:.06}),this.smokeAt(t,_(0,.3,0),18,1.6,L(.12,.18,.26),1.6),this.shakeAt(15,.8,85),this.impactAt(t,_(0,0,0),1.3),this.dark=[[0,1],[30,.6],[t-2,.55],[t+2,1.45],[t+25,.9],[185,1]]},buildWaltz(){this.core=L(1,.7,.75),this.main=L(1,.25,.4),this.glow=L(.85,.05,.25),this.total=150;const n=L(1,.5,.7);this.at(this.shape(0,2.6,_(0,.05,0),!0,{thick:.004,dash:40,intensity:2}),0,130,(i,s,a)=>{this.P(i,"reveal",O(s/.15)),this.P(i,"spin",a*.03),this.P(i,"alpha",vt(s,.02,.3))});const t=[.25,-.35,.5,-.15,.4,-.5,.1];for(let i=0;i<7;i++){const s=6+i*9;this.slashArc(2.6+i%3*.3,1.25,230,.7+i%3*.35,i*2.2,t[i],s,s+26,this.core,i%2===0?this.main:n,3.6),this.sparksAt(s+6,_(0,.8,0),40,.6,{v0:3,v1:7,gravity:_(0,-4,0),damp:3,size:.07});const a=i*2.2+1.2;this.sprayAt(s+8,_(Math.cos(a)*2.4,.7,Math.sin(a)*2.4),14,{v0:3,v1:8,spread:60,life:.45}),this.shakeAt(s+8,1.6)}const e=76;this.slashArc(4,1.6,340,.6,0,0,e,e+34,this.core,this.main,4),this.at(this.shape(3,3.5,_(0,.9,0),!1,{intensity:4}),e+10,e+34,(i,s)=>{this.S(i,.4+1.2*O(s/.2)),this.P(i,"alpha",Math.pow(1-s,1.5))}),this.at(this.shape(0,1,_(0,.06,0),!0,{thick:.012,glow_w:.08,intensity:3}),e+10,e+55,(i,s)=>{this.S(i,.6+5*O(s)),this.P(i,"alpha",Math.pow(1-s,1.6))}),this.sparksAt(e+10,_(0,.7,0),260,1.1,{v0:5,v1:12,gravity:_(0,-7,0),damp:2.4,size:.09}),this.sparksAt(e+10,_(0,.6,0),80,2.2,{v0:2,v1:6,gravity:_(0,-.8,0),damp:1.2,spin:360,tex:"petal",size:.3,c0:L(1.5,.5,.6),c1:L(1.2,.2,.35),c2:this.glow}),this.impactAt(e+10,_(0,0,0),1.4),this.dark=[[0,1],[20,.65],[e+8,.6],[e+11,1.4],[e+35,.9],[140,1]]},buildWard(n="image"){this.core=L(1,.9,.6),this.main=L(1,.75,.35),this.glow=L(.95,.5,.12),this.total=240,this.at(this.shape(1,3.4,_(0,.04,0),!0,{count:48,skip:7,thick:.005,intensity:2.4}),0,230,(i,s,a)=>{this.P(i,"reveal",O(s/.12)),this.P(i,"spin",a*.005),this.P(i,"alpha",vt(s,.02,.15))});let t=this.beamMat(!0);t.uniforms.hex.value=9,t.uniforms.bands.value=2,n==="image"&&(t=new se({uniforms:{map:k(Zi("ward_hex")),col:k(this.main.clone()),core:k(this.core.clone()),intensity:k(3*ee),alpha:k(1),t:k(0),tile:k(new et(2,.5)),pulseY:k(-1)},vertexShader:vv,fragmentShader:_v,transparent:!0,depthWrite:!1,blending:be,side:Pe,toneMapped:!1}));const e=this.cyl(0,1,1,t,!0);this.root.add(e),this.at({node:e,mat:t},10,228,(i,s,a)=>{const o=O(s/.12),r=1+.03*Math.sin(a*.12);this.S(i,3.2*(.9+.1*o)*r,3.2*o*r,3.2*(.9+.1*o)*r),this.P(i,"t",a/ae);const l=Nt((a-203)/24,0,1);l>0&&this.S(i,3.2*(1+.18*O(l))),this.P(i,"intensity",1+1.5*me(a,200,10)),this.P(i,"alpha",O(s/.02)*Math.pow(1-l,1.6)),t.uniforms.pulseY&&(t.uniforms.pulseY.value=(a-10)/45%1.4-.2)});for(let i=0;i<4;i++)this.at(this.shape(0,1,_(0,.08,0),!0,{thick:.01,glow_w:.07,intensity:3}),12+i*30,60+i*30,(s,a)=>{this.S(s,.2+3.4*O(a)),this.P(s,"alpha",Math.pow(1-a,1.3))});this.sparksAt(20,_(0,.2,0),120,3,{emit_r:3,spread:10,v0:.6,v1:1.4,gravity:_(0,.3,0),damp:.1,burst:.1,tex:"star",size:.14}),this.at(this.shape(3,4,_(0,1.6,0),!1,{intensity:3.5}),205,230,(i,s)=>{this.S(i,.4+1.2*O(s/.2)),this.P(i,"alpha",Math.pow(1-s,1.5))}),this.shards(_(0,1.6,0),34,2.5,6,.3,205,34,this.core,this.main,2),this.sparksAt(205,_(0,1.6,0),260,1,{emit_r:2.8,v0:2,v1:6,gravity:_(0,-5,0),damp:2,size:.08}),this.shakeAt(10,3),this.distortRing(10,_(0,0,0),4.5,30,.02),this.impactAt(205,_(0,.6,0),1.2),this.dark=[[0,1],[20,.7],[200,.7],[205,1.35],[225,1]]},buildThunder(){this.core=L(.85,.9,1),this.main=L(.55,.65,1),this.glow=L(.35,.35,1),this.total=220,this.at(this.sigil(1,8.6,_(0,4.2,0),{intensity:2}),0,200,(s,a,o)=>{this.P(s,"reveal",O(a/.2)),this.P(s,"spin",o*.006),this.P(s,"alpha",vt(a,.03,.2))});const n=ge(2024),t=(s,a)=>{this.S(s,.4+1.2*O(a/.25)),this.P(s,"alpha",Math.pow(1-a,1.4))},e=(s,a)=>{this.S(s,.3+2.6*O(a)),this.P(s,"alpha",Math.pow(1-a,1.6))};[40,54,64,80,92,104].forEach((s,a)=>{const o=n.f()*Gt,r=n.range(1.8,4),l=_(Math.cos(o)*r,0,Math.sin(o)*r);this.bolt(l,s,s+14,6.5,.07,a+3),this.at(this.shape(3,2,l.clone().add(_(0,.4,0)),!1,{intensity:4}),s,s+16,t),this.at(this.shape(0,1,l.clone().add(_(0,.06,0)),!0,{thick:.012,glow_w:.08,intensity:3}),s,s+30,e),this.sparksAt(s,l.clone().add(_(0,.3,0)),50,.8,{v0:3,v1:8,gravity:_(0,-8,0),damp:2.5,size:.07}),this.impactAt(s,l,1)});const i=130;for(let s=0;s<3;s++)this.bolt(_(0,0,0),i+s*2,i+26,7.5,.12,50+s);this.at(this.shape(3,5,_(0,.8,0),!1,{intensity:4.5}),i,i+28,t);for(let s=0;s<2;s++)this.at(this.shape(0,1,_(0,.06,0),!0,{thick:.014-s*.005,glow_w:.09,intensity:3.2}),i+s*6,i+50+s*8,(a,o)=>{this.S(a,.5+6*O(o)),this.P(a,"alpha",Math.pow(1-o,1.5))});this.burnCracks(77,10,i,i+40,i+80,.55,.045),this.sparksAt(i,_(0,.6,0),300,1.1,{v0:5,v1:13,gravity:_(0,-8,0),damp:2.6,size:.09}),this.smokeAt(i+2,_(0,.3,0),30,2,L(.06,.06,.1),.9),this.shakeAt(30,.7,95),this.impactAt(i,_(0,0,0),2.2),this.shakeAt(i+2,5,30),this.dark=[[0,1],[30,.45],[i-2,.42],[i+1,1.6],[i+6,.6],[i+9,1.3],[i+30,.85],[210,1]]},buildAstral(){this.core=L(.88,.9,1),this.main=L(.6,.55,1),this.glow=L(.4,.22,1),this.total=270;const n=4.9,t=200;this.at(this.shape(1,3.6,_(0,.04,0),!0,{count:40,skip:7,thick:.005,intensity:2.3}),0,250,(l,c,h)=>{this.P(l,"reveal",O(c/.15)),this.P(l,"spin",-h*.004),this.P(l,"alpha",vt(c,.02,.15)*(1+me(h,t,12)))}),this.at(this.shape(4,4.6,_(0,.03,0),!0,{thick:.004,intensity:1.6}),40,250,(l,c,h)=>{this.S(l,.4+.6*O(c/.3)),this.P(l,"alpha",vt(c,.05,.2)*(.6+.6*pt(60,180,h)))}),this.sparksAt(4,_(0,.3,0),110,2.2,{shape:"ring",emit_r:3.8,spread:12,v0:.4,v1:1.2,gravity:_(0,.7,0),damp:.2,burst:.2,tex:"dot",size:.06});const e=Di(Rv,{core_col:k(this.core.clone()),main_col:k(this.main.clone()),glow_col:k(this.glow.clone()),intensity:k(2.2*ee),alpha:k(0),t:k(0),noise_tex:k(Gs()),billboard:k(!1)}),i=new Q(new zt(11.5,11.5),e);i.rotation.x=-Math.PI/2,i.position.y=n,i.frustumCulled=!1,this.root.add(i),this.at({node:i,mat:e},8,255,(l,c,h)=>{this.S(l,.55+.45*O(c/.25)),this.P(l,"t",h/ae),this.P(l,"alpha",vt(c,.18,.22)*(1+.6*me(h,t,14))),l.node.rotation.z=h*.002});const s=ge(9001),a=(l,c)=>{this.S(l,.15+.9*O(c)),this.P(l,"alpha",Math.pow(1-c,1.6))};for(let l=0;l<48;l++){const c=s.f()*Gt,h=Math.sqrt(s.f())*4.4,d=_(Math.cos(c)*h,0,Math.sin(c)*h),u=50+s.f()*135,f=_(d.x+s.range(-.3,.3),n-.2,d.z+s.range(-.3,.3)),v=this.addPath([f,d.clone().add(_(0,.02,0))],u,u+5,u+7,u+22,.03+s.f()*.02);v.taper=!1,v.gain=.9,this.at(this.shape(0,.6,d.clone().add(_(0,.05,0)),!0,{thick:.012,glow_w:.07,intensity:3}),u+5,u+28,a),this.at(this.shape(3,.45,d.clone().add(_(0,.15,0)),!1,{intensity:3}),u+5,u+18,(m,g)=>{this.S(m,.5+.8*O(g/.3)),this.P(m,"alpha",Math.pow(1-g,1.4))}),l%3===0&&this.sprayAt(u+5,d.clone().add(_(0,.05,0)),6,{v0:2,v1:5,spread:55,life:.4,w:.035}),l%4===0&&this.shakeAt(u+5,.5)}for(let l=0;l<5;l++)this.sparksAt(70+l*24,_(0,.1,0),40,2,{emit_r:4.2,spread:15,v0:.1,v1:.5,gravity:_(0,.15,0),damp:.1,burst:.3,tex:"star",size:.12});const o=this.beamMat(!1);o.uniforms.bands.value=4;const r=this.cyl(.55,.9,n,o);this.root.add(r),this.at({node:r,mat:o},t-4,t+60,(l,c,h)=>{const d=.25+1.1*O(c/.1)-.7*Nt((c-.2)/.8,0,1);this.S(l,d,1,d),this.P(l,"t",h/ae),this.P(l,"intensity",1.8),this.P(l,"alpha",vt(c,.04,.45))}),this.at(this.shape(3,4.6,_(0,.9,0),!1,{intensity:4.2}),t,t+28,(l,c)=>{this.S(l,.4+1.3*O(c/.2)),this.P(l,"alpha",Math.pow(1-c,1.5)),this.P(l,"spin",c*.4)});for(let l=0;l<3;l++)this.at(this.shape(0,1,_(0,.06+l*.01,0),!0,{thick:.013-l*.004,glow_w:.09,intensity:3.1}),t+l*6,t+48+l*8,(c,h)=>{this.S(c,.4+5.6*O(h)),this.P(c,"alpha",Math.pow(1-h,1.5))});this.sparksAt(t,_(0,.5,0),280,1.2,{v0:4,v1:12,gravity:_(0,-7,0),damp:2.4,size:.09}),this.sparksAt(t+4,_(0,.2,0),140,2.6,{emit_r:3.6,spread:18,v0:.5,v1:1.6,gravity:_(0,.4,0),damp:.2,burst:.5,tex:"star",size:.15}),this.impactAt(t,_(0,0,0),1.9),this.shakeAt(t+2,2.5,40),this.dark=[[0,1],[30,.5],[t-3,.45],[t+1,1.5],[t+30,.85],[255,1]]},buildMoth(n="code"){this.core=L(1,.86,.92),this.main=L(1,.42,.68),this.glow=L(.9,.12,.45),this.total=280;const t=165;this.at(this.shape(1,3,_(0,.04,0),!0,{count:30,skip:4,thick:.005,intensity:2.3}),0,250,(r,l,c)=>{this.P(r,"reveal",O(l/.18)),this.P(r,"spin",c*.005),this.P(r,"alpha",vt(l,.02,.15)*(1+me(c,t,12)))}),this.at(this.shape(5,2.8,_(0,2.1,-.6),!1,{radius:.85,thick:.006,glow_w:.06,intensity:2.8}),4,84,(r,l,c)=>{this.P(r,"reveal",O(l/.35));const h=.72+.28*Math.cos(c*.09),d=1+.5*O((c-62)/20);this.S(r,h*d,d,1),this.P(r,"alpha",vt(l,.05,.28)*(1+1.2*me(c,64,8)))}),this.at(this.shape(2,1.8,_(0,1.9,-.6),!1,{intensity:2}),20,90,(r,l)=>{this.P(r,"alpha",vt(l,.3,.3)*.8)});for(let r=0;r<4;r++){const l=this.addPath([],40,46,215,245,.06);l.instant=!0,l.noHead=!0;const c=new Ut;this.root.add(c),this.at({node:c},40,245,(h,d,u)=>{const f=[],m=O((u-40)/45),g=1+1.4*O((u-t)/40);for(let p=0;p<=34;p++){const y=p/34;if(y>m)break;const w=r*(Gt/4)+y*1.6*Gt+u*.05,x=(2.6-y*1.2)*g;f.push(_(Math.cos(w)*x,.2+y*3.2+.15*Math.sin(u*.07+r),Math.sin(w)*x))}l.pts=f})}const e=130,i=this.sprites(e,"moth",n==="image"?{img:"moth_single"}:{}),s=ge(808),a=[];for(let r=0;r<e;r++)a.push({t0:58+s.f()*50,a0:s.f()*Gt,w:s.range(.035,.06)*(s.f()<.5?1:-1),r0:s.range(1.1,2.8),y0:s.range(.3,1.2),vy:s.range(.012,.028),s:s.range(.2,.42),ph:s.f()*Gt,out:s.range(2.5,6),up:s.range(-.5,2.5),hue:s.f()});const o=new ht;this.at({node:i.node,mat:i.mat},58,262,(r,l,c)=>{for(let h=0;h<e;h++){const d=a[h],u=c-d.t0;if(u<0){i.par.setX(h,0);continue}const f=O(u/14),v=O((c-t)/45),m=d.a0+d.w*u+v*d.w*18,g=d.r0*(1+.15*Math.sin(u*.05+d.ph))+v*d.out,p=d.y0+d.vy*Math.min(u,t-d.t0)+.18*Math.sin(u*.11+d.ph)+v*d.up;i.pos.setXYZ(h,Math.cos(m)*g,p,Math.sin(m)*g);const y=1-Nt((c-(t+50+d.hue*40))/30,0,1);o.copy(this.core).lerp(this.main,.3+.6*d.hue).multiplyScalar(1.6+1.5*me(c,t,10)),i.col.setXYZW(h,o.r,o.g,o.b,f*y);const w=.25+.75*Math.abs(Math.cos(c*.45+d.ph));i.par.setXYZW(h,d.s*f,Math.sin(u*.07+d.ph)*.4,1,w)}i.pos.needsUpdate=i.col.needsUpdate=i.par.needsUpdate=!0}),this.sparksAt(70,_(0,1.2,0),26,3.2,{emit_r:2.4,v0:.2,v1:.6,gravity:_(0,.15,0),damp:.3,burst:.4,tex:"dot",size:1.1,s0:.8,s1:1.4,c0:L(.22,.04,.12),c1:L(.3,.06,.16),c2:L(.15,.02,.1)}),this.at(this.shape(3,4.4,_(0,1.2,0),!1,{intensity:4}),t,t+26,(r,l)=>{this.S(r,.4+1.3*O(l/.2)),this.P(r,"alpha",Math.pow(1-l,1.5)),this.P(r,"spin",-l*.4)});for(let r=0;r<2;r++)this.at(this.shape(0,1,_(0,.07,0),!0,{thick:.012-r*.005,glow_w:.09,intensity:3}),t+r*7,t+50+r*8,(l,c)=>{this.S(l,.5+5.8*O(c)),this.P(l,"alpha",Math.pow(1-c,1.5))});this.sparksAt(t,_(0,1.2,0),220,1.3,{v0:3,v1:10,gravity:_(0,-4,0),damp:2,size:.09}),this.sparksAt(t+2,_(0,1.2,0),60,2.6,{img:n==="image"?"moth_single":void 0,v0:2,v1:5,gravity:_(0,.4,0),damp:1,spin:200,tex:"moth",size:.26,s0:.7,s1:1.3,c0:L(1.6,.9,1.2),c1:L(1.3,.45,.8),c2:this.glow}),this.impactAt(t,_(0,0,0),1.5),this.dark=[[0,1],[30,.55],[t-3,.5],[t+1,1.45],[t+30,.85],[265,1]]},buildMoonwell(n="image"){this.core=L(.86,.95,1),this.main=L(.45,.75,1),this.glow=L(.18,.42,1),this.total=240;const t=1.6,e=118,i=132;if(this.at(this.shape(1,3,_(0,.04,0),!0,{count:36,skip:5,thick:.005,intensity:2.2}),0,220,(g,p,y)=>{this.P(g,"reveal",O(p/.2)),this.P(g,"spin",y*.006),this.P(g,"alpha",vt(p,.02,.2)*(1+me(y,i,10)))}),n==="image"){const g=this.groundTex("water_ripple",6,_(0,.035,0),{intensity:1.3,color:this.main});this.at(g,12,i+40,(p,y,w)=>{this.S(p,.85+.1*Math.sin(w*.05)+.25*O((w-e)/(i-e))),this.P(p,"reveal",.1+1*O((w-12)/50)),this.P(p,"spin",w*.002),this.P(p,"alpha",(1+1.5*pt(e,i,w))*(1-pt(i,i+40,w)))})}const s=Di(Lv,{core_col:k(this.core.clone()),main_col:k(this.main.clone()),glow_col:k(this.glow.clone()),intensity:k(2*ee),alpha:k(1),t:k(0),noise_tex:k(Gs())},tc),a=new Q(new Xi(1,48,32),s);a.position.y=t,a.frustumCulled=!1,this.root.add(a),this.at({node:a,mat:s},8,i+2,(g,p,y)=>{let w=.95*O((y-8)/60)*(1+.03*Math.sin(y*.2));w*=1-.7*O((y-e)/(i-e)),this.S(g,w),this.P(g,"t",y/ae),this.P(g,"intensity",2+3*pt(e,i,y)),g.node.rotation.y=y*.004}),this.at(this.shape(2,2.4,_(0,t,0),!1,{intensity:1.6}),10,i+2,(g,p,y)=>{this.S(g,.6+.4*O(p/.4)),this.P(g,"alpha",vt(p,.2,.02)*(1+1.5*pt(e,i,y)))}),[[.5,.2],[-.35,1.3],[.2,2.4]].forEach(([g,p],y)=>{const w=new Ut;w.position.y=t,w.rotation.set(g,p,0,"YXZ"),this.root.add(w),this.at(this.shape(0,1.7+y*.35,_(0,0,0),!0,{thick:.005,dash:y===1?36:0,intensity:2.4,parent:w}),20+y*8,i+2,(x,C,A)=>{this.P(x,"reveal",O(C/.2)),this.P(x,"spin",A*(.02+y*.008)*(y%2?-1:1)),this.S(x,1-.75*O((A-e)/(i-e))),this.P(x,"alpha",vt(C,.05,.02))})});const r=170,l=this.sprites(r,"dot"),c=ge(4422),h=[];for(let g=0;g<r;g++)h.push({ph:c.f(),a0:c.f()*Gt,R:c.range(2.4,5),per:c.range(70,110),s:c.range(.05,.12),y:c.range(-.6,.6)});const d=new Ee().makeRotationX(.35),u=new I,f=new ht;this.at({node:l.node,mat:l.mat},10,i+2,(g,p,y)=>{const w=pt(10,40,y);for(let x=0;x<r;x++){const C=h[x],A=((y/C.per+C.ph)%1+1)%1,M=C.R*Math.pow(1-A,1.4)+.9,E=C.a0+(1-M/(C.R+.9))*6;u.set(Math.cos(E)*M,C.y*(1-A),Math.sin(E)*M).applyMatrix4(d),l.pos.setXYZ(x,u.x,u.y+t,u.z),f.copy(this.main).lerp(this.core,A).multiplyScalar(1.4+1.6*A),l.col.setXYZW(x,f.r,f.g,f.b,w*Math.sin(Math.PI*Math.min(1,A*1.15))),l.par.setXYZW(x,C.s*1.9*(1+A),0,1,1)}l.pos.needsUpdate=l.col.needsUpdate=l.par.needsUpdate=!0}),this.at(this.shape(3,1.5,_(0,t,0),!1,{intensity:3.2}),e,i+1,(g,p)=>{this.S(g,.5+.9*p*p),this.P(g,"alpha",.5+.5*p)}),this.shakeAt(e,1.2,i-e),this.at(this.shape(3,5,_(0,t,0),!1,{intensity:4.5}),i,i+30,(g,p)=>{this.S(g,.4+1.4*O(p/.2)),this.P(g,"alpha",Math.pow(1-p,1.5)),this.P(g,"spin",p*.5)});const v=this.beamMat(!0),m=new Q(new Xi(1,64,32),v);if(m.position.y=t,m.frustumCulled=!1,this.root.add(m),this.at({node:m,mat:v},i,i+60,(g,p,y)=>{this.S(g,.3+4.6*O(p/.75)),this.P(g,"t",y/ae),this.P(g,"intensity",1.6),this.P(g,"alpha",Math.pow(1-p,1.3))}),n==="image")for(let g=0;g<2;g++){const p=this.groundTex("water_ripple",4,_(0,.05+g*.01,0),{intensity:2.6-g,color:g?this.main:this.core});this.at(p,i+g*8,i+60+g*8,(y,w)=>{this.S(y,.4+3.2*O(w)),this.P(y,"alpha",Math.pow(1-w,1.4)),this.P(y,"erode",pt(.5,1,w)*.8)})}else for(let g=0;g<3;g++)this.at(this.shape(0,1,_(0,.06+g*.01,0),!0,{thick:.013-g*.004,glow_w:.09,intensity:3}),i+g*6,i+50+g*8,(p,y)=>{this.S(p,.4+6*O(y)),this.P(p,"alpha",Math.pow(1-y,1.5))});this.shards(_(0,t,0),30,3,8,.3,i,70,this.core,this.main,3),this.sparksAt(i,_(0,t,0),320,1.3,{v0:4,v1:13,gravity:_(0,-4,0),damp:2.2,size:.09}),this.sparksAt(i+6,_(0,t,0),160,2.8,{emit_r:2.5,v0:.3,v1:1.2,gravity:_(0,.15,0),damp:.2,burst:.5,tex:"star",size:.13}),this.sprayAt(i,_(0,t,0),60,{v0:6,v1:15,spread:180,life:.6,g:-6}),this.shakeAt(i,9),this.distortRing(i,_(0,0,0),7,40,.035),this.distortRing(i+6,_(0,0,0),4.5,34,.02),this.dark=[[0,1],[20,.6],[e,.5],[i-1,.35],[i+1,1.6],[i+30,.85],[225,1]]},buildMaelstrom(n="image"){this.core=L(1,.72,.62),this.main=L(1,.18,.12),this.glow=L(.85,.02,.04),this.total=250;const t=168,e=this.ink({mode:1,spread:.1}),i=new Q(new zt(9,9),e);i.rotation.x=-Math.PI/2,i.position.y=.015,i.renderOrder=-2,i.frustumCulled=!1,this.root.add(i),this.at({node:i,mat:e},0,245,(o,r,l)=>{this.P(o,"spread",.12+.5*O(l/60)+.3*O((l-t)/20)),this.P(o,"alpha",.85*Nt((245-l)/40,0,1))}),this.at(this.shape(1,2.8,_(0,.05,0),!0,{count:27,skip:4,thick:.006,intensity:2.6}),0,230,(o,r,l)=>{this.P(o,"reveal",O(r/.15)),this.P(o,"spin",-l*.01),this.P(o,"alpha",vt(r,.02,.15)*(1+1.2*me(l,t,10)))});const s=new Ut;this.root.add(s);const a=[];for(let o=0;o<3;o++){const r=o/3*Gt,l=Vo(.85,3.4,.9+o*.05,3.6,1.25,.5,r),c=this.ink(),h=new Q(l,c);h.renderOrder=-1,h.frustumCulled=!1;const d=Di(Or,{core_col:k(this.core.clone()),glow_col:k((o%2?this.glow:this.main).clone()),intensity:k(3.2*ee),alpha:k(1),head:k(0),tail_len:k(1)},sn.replace("uniform bool billboard;","const bool billboard = false;")),u=new Q(Vo(.85,3.42,.92+o*.05,3.6,.3,.12,r),d);u.position.y=.02,u.frustumCulled=!1;const f=Di(Or,{core_col:k(this.main.clone()),glow_col:k(this.glow.clone()),intensity:k(2.4*ee),alpha:k(1),head:k(0),tail_len:k(1)},sn.replace("uniform bool billboard;","const bool billboard = false;")),v=new Q(Vo(.85,3.5,1+o*.05,3.6,1.6,.65,r),f);v.renderOrder=-3,v.position.y=-.04,v.frustumCulled=!1,s.add(v,h,u),a.push({im:c,em:d,gm:f,i:o})}this.at({node:s},14,t+34,(o,r,l)=>{const c=O((l-14-0)/70);s.rotation.y=-(l*.03+Math.pow(Math.max(0,l-100)/60,2)*2.5);const h=O((l-t)/30);s.scale.set(1+h*1.2,(.4+.6*c)*(1-.4*h),1+h*1.2);for(const d of a){const u=Nt(c*1.3-d.i*.06,0,1.15);d.im.uniforms.head.value=u,d.im.uniforms.tail_len.value=1.2,d.im.uniforms.t.value=l/ae,d.im.uniforms.alpha.value=1-h,d.em.uniforms.head.value=u,d.em.uniforms.tail_len.value=1,d.em.uniforms.alpha.value=(1-h)*(1+1.2*me(l,t,8)),d.gm.uniforms.head.value=u,d.gm.uniforms.alpha.value=(1-h)*(.8+.6*pt(60,t,l))}}),this.sparksAt(40,_(0,.4,0),120,2.2,{shape:"ring",emit_r:2.6,radial:-.8,spread:20,v0:1.2,v1:2.6,gravity:_(0,.4,0),damp:.4,burst:.1,tex:"dot",size:.07,jitter:2.5}),this.heatHaze(60,t,_(0,1.6,0),4.5,.006),this.shakeAt(80,1,t-80),this.at(this.shape(3,4.6,_(0,1,0),!1,{intensity:4.3}),t,t+26,(o,r)=>{this.S(o,.4+1.3*O(r/.2)),this.P(o,"alpha",Math.pow(1-r,1.5)),this.P(o,"spin",r*.6)});for(let o=0;o<2;o++)this.at(this.shape(0,1,_(0,.06,0),!0,{thick:.013-o*.005,glow_w:.09,intensity:3.1}),t+o*6,t+48+o*8,(r,l)=>{this.S(r,.5+6*O(l)),this.P(r,"alpha",Math.pow(1-l,1.5))});if(this.shards(_(0,.8,0),34,3,9,.3,t,70,this.core,this.main,4),this.sparksAt(t,_(0,.8,0),300,1.2,{v0:5,v1:14,gravity:_(0,-8,0),damp:2.5,size:.09}),this.smokeAt(t+1,_(0,.6,0),40,2.4,L(.05,.012,.015),1.2),this.burnCracks(66,11,t,t+50,t+95,.6,.05),this.impactAt(t,_(0,0,0),2),n==="image"){const o=this.groundTex("energy_swirl",6.5,_(0,.03,0),{intensity:1.4,color:this.main});this.at(o,20,t+30,(r,l,c)=>{this.P(r,"reveal",.1+O((c-20)/60)),this.P(r,"spin",-c*.02-2*O((c-t)/30)),this.P(r,"alpha",(1+1.5*me(c,t,8))*(1-pt(t,t+30,c)))});for(let r=0;r<6;r++){const l=r/6*Gt+.3;this.imgFx("thorn_vine",_(Math.cos(l)*2.4,1.1,Math.sin(l)*2.4),50+r*8,t+20-(50+r*8),{size:2.6,s0:.2,s1:1,grow:.35,intensity:2,color:L(1,.3,.22),fin:.05,fout:.15,erode:.95,erodeAt:.7,spin0:r%2?.12:-.12})}this.inCompare||this.vignette(3,L(.5,.03,.04),[[0,0],[60,0],[140,1.2],[t+4,1.6],[t+50,0]],"thorn_border")}this.dark=[[0,1],[30,.55],[t-2,.45],[t+1,1.45],[t+28,.85],[235,1]]}});Object.assign(wi.prototype,{buildGale(){this.core=L(.85,1,.97),this.main=L(.35,.95,.85),this.glow=L(.03,.55,.65),this.total=150;const n=16,t=n+26,e=_(6.2,0,0);this.slashArc(1.3,.35,200,1,0,.2,0,14,this.core,this.glow,2.4),this.slashArc(1.6,.3,220,.6,2,-.3,3,17,this.core,this.main,2.2),this.sparksAt(0,_(0,1,0),50,.35,{shape:"ring",emit_r:2.2,radial:-6,v0:0,v1:.2,gravity:_(0,0,0),damp:.1,burst:.3,tex:"dot",size:.06});for(let s=0;s<3;s++){const a=Di(Or,{core_col:k(this.core.clone()),glow_col:k((s?this.glow:this.main).clone()),intensity:k((s?2.2:3.6)*ee),alpha:k(1),head:k(0),tail_len:k(1)},sn.replace("uniform bool billboard;","const bool billboard = false;")),o=new Q(wi.arcGeo(2.3-s*.25,.95-s*.25,150*Math.PI/180),a);o.frustumCulled=!1;const r=new Ut;r.position.y=.9+s*.08,r.rotation.set(.12-s*.1,75*Math.PI/180,0,"YXZ"),r.add(o),this.root.add(r),this.at({node:r,mat:a},n+s*2,n+44,(l,c)=>{r.position.x=-2+7*(1-Math.pow(1-c,1.7))-s*.35,r.scale.setScalar(1+.35*c),this.P(l,"head",O(c/.12)*1.1),this.P(l,"tail_len",1),this.P(l,"alpha",(1-pt(.62,1,c))*(s?.75:1))})}const i=this.addPath([_(.4,.03,0),_(6.8,.03,0)],n,n+26,n+40,n+110,.035,!0);i.taper=!1;for(const s of[-.45,.5]){const a=this.addPath([_(1.2,.03,s),_(5.8,.03,s*1.4)],n+3,n+26,n+30,n+80,.018,!0);a.taper=!1}this.sprayAt(n,_(.6,.9,0),28,{dir:_(1,.12,0),spread:14,v0:10,v1:20,life:.5,g:-2}),this.sparksAt(n+6,_(2.5,1,0),32,1.2,{dir:_(1,.3,0),spread:30,v0:3,v1:7,gravity:_(0,-1,0),damp:1.5,spin:420,tex:"petal",size:.16,burst:.4});for(let s=1;s<=6;s++)this.sparksAt(n+s/7*24,_(s,.15,0),5,1.3,{emit_r:.4,dir:_(.4,1,0),spread:30,v0:.6,v1:1.6,gravity:_(0,.3,0),damp:2,tex:"dot",size:.8,mix:!0,c0:L(.2,.26,.28),c1:L(.2,.26,.28),c2:L(.2,.26,.28),a0:.1,a1:.45,burst:.8});this.shakeAt(n,2),this.distortRing(n,_(.5,0,0),3,22,.015),this.burstAt(t,e,1.4,{shake:2.2}),this.shards(e.clone().add(_(0,.8,0)),14,2,6,.22,t,50,this.core,this.main,3),this.distortRing(t,e,3.5,26,.02),this.hold(t+1,4),this.dark=[[0,1],[10,.7],[n,.6],[n+2,1.3],[t,1.2],[t+30,.9],[140,1]]},buildSlam(){this.core=L(1,.86,.6),this.main=L(1,.52,.16),this.glow=L(.85,.25,.04),this.total=190;const n=34;this.at(this.shape(0,3,_(0,.05,0),!0,{thick:.005,dash:36,intensity:2.2}),0,n+2,(s,a,o)=>{this.S(s,1.25-.3*O(a)),this.P(s,"spin",o*.03),this.P(s,"alpha",vt(a,.1,.02))}),this.sparksAt(12,_(0,.1,0),18,1,{emit_r:1.4,spread:30,v0:.5,v1:1.5,gravity:_(0,.2,0),damp:2,tex:"dot",size:.8,mix:!0,c0:L(.2,.17,.14),c1:L(.2,.17,.14),c2:L(.2,.17,.14),a0:0,a1:.4,burst:.4});const t=this.addPath([_(.4,7.5,.2),_(0,.4,0)],22,n,n+1,n+10,.16);t.taper=!1,this.at(this.shape(3,.9,_(0,.4,0),!1,{intensity:3}),26,n,(s,a)=>{s.node.position.set(.4*(1-a),7.5-7.1*a*a,.2*(1-a)),this.P(s,"alpha",a)}),this.hold(n+2,7),this.at(this.shape(3,3.6,_(0,.7,0),!1,{intensity:4.4}),n,n+24,(s,a)=>{this.S(s,.4+1.3*O(a/.2)),this.P(s,"alpha",Math.pow(1-a,1.5))});for(let s=0;s<3;s++)this.at(this.shape(0,1,_(0,.06+s*.01,0),!0,{thick:.014-s*.004,glow_w:.09,intensity:3}),n+s*5,n+44+s*8,(a,o)=>{this.S(a,.3+5.2*O(o)),this.P(a,"alpha",Math.pow(1-o,1.6))});const e=this.ink({mode:1,spread:.1,col:L(.045,.03,.024),edge:L(1.6,.5,.1)}),i=new Q(new zt(5,5),e);i.rotation.x=-Math.PI/2,i.position.y=.014,i.renderOrder=-2,i.frustumCulled=!1,this.root.add(i),this.at({node:i,mat:e},n,185,(s,a,o)=>{this.P(s,"spread",.2+.4*O((o-n)/8)),this.P(s,"alpha",Nt((185-o)/40,0,1))}),this.burnCracks(4242,8,n,n+50,n+150,.75,.05),this.at(this.decal("ground_cracks",6.5,_(0,.02,0),{intensity:2.4,spin:.7}),n,n+150,(s,a,o)=>{this.S(s,.55+.45*O((o-n)/6)),this.P(s,"intensity",1+3*Math.exp(-(o-n)/18)),this.P(s,"alpha",1-pt(.6,1,a))}),this.rocks(_(0,0,0),22,1.5,6,.22,n,110),this.dustRing(n+1,_(0,.25,0),44,.8,L(.24,.2,.17),{radial:6,size:1.3,life:1.9}),this.sparksAt(n,_(0,.4,0),200,1.1,{v0:4,v1:11,gravity:_(0,-9,0),damp:2.5,size:.08}),this.impactAt(n,_(0,0,0),2.4),this.shakeAt(n,6,24),this.smokeAt(n+4,_(0,.3,0),22,2.2,L(.1,.08,.07),1.2);for(const[s,a]of[[n+28,3.2],[n+54,4.4]])this.at(this.shape(0,1,_(0,.06,0),!0,{thick:.008,glow_w:.07,intensity:2.2}),s,s+36,(o,r)=>{this.S(o,.6+a*O(r)),this.P(o,"alpha",Math.pow(1-r,1.6))}),this.dustRing(s,_(0,.15,0),20,1.4,L(.22,.18,.15),{radial:3,size:.9,life:1.2,alpha:.4}),this.shakeAt(s,2.5);this.dark=[[0,1],[20,.7],[n-1,.6],[n+1,1.4],[n+25,.9],[170,1]]},buildFlashStep(){this.core=L(.9,.95,1),this.main=L(.5,.72,1),this.glow=L(.2,.35,1),this.total=170;const n=_(-4.6,.9,0),t=_(4.6,.9,0),e=14,i=19;for(let d=0;d<3;d++){const u=this.addPath([],0,1,e-2,e+2,.03);u.instant=!0,u.noHead=!0;const f=new Ut;this.root.add(f),this.at({node:f},0,e+2,(v,m,g)=>{const p=Math.floor(g/2);if(v.step===p)return;v.step=p;const y=ge(p*37+d*101),w=[],x=n.clone().add(_(y.range(-.3,.3),y.range(-.6,.4),y.range(-.3,.3)));for(let C=0;C<6;C++)w.push(x.clone().add(_(y.range(-.7,.7),y.range(-.7,.7),y.range(-.4,.4))));u.pts=w})}this.sparksAt(0,n,40,.5,{shape:"ring",emit_r:1.6,radial:-3,v0:0,v1:.3,gravity:_(0,0,0),damp:.2,burst:.2,tex:"dot",size:.05});const s=this.addPath([n.clone(),t.clone()],e,i,i+2,i+26,.16);s.taper=!1;const a=this.addPath([n.clone().add(_(0,.02,0)),t.clone().add(_(0,.02,0))],e,i,i+10,i+40,.05);a.taper=!1;const o=this.addPath([],e,e+1,i+6,i+22,.045);o.instant=!0,o.noHead=!0;const r=new Ut;this.root.add(r),this.at({node:r},e,i+22,(d,u,f)=>{const v=Math.floor(f/2);if(d.step===v)return;d.step=v;const m=ge(v*53+9),g=Nt((f-e)/(i-e),0,1),p=[];for(let y=0;y<=18;y++){const w=y/18;if(w>g)break;p.push(n.clone().lerp(t,w).add(_(0,m.range(-.35,.35),m.range(-.35,.35))))}o.pts=p});const l=this.addPath([_(n.x,.03,0),_(t.x,.03,0)],e,i,i+30,i+110,.05,!0);l.taper=!1;for(let d=0;d<6;d++){const u=d/5,f=e+u*(i-e);this.at(this.shape(2,.7,n.clone().lerp(t,u),!1,{intensity:2.2,glow:this.main}),f,f+34,(v,m)=>{this.S(v,.55*(1+.3*m),1.6,1),this.P(v,"alpha",Math.pow(1-m,1.5)*.8)})}this.sprayAt(i,t,26,{dir:_(1,.15,0),spread:25,v0:6,v1:14,life:.5,g:-4}),this.dustRing(i,_(t.x,.15,0),12,.6,L(.16,.18,.24),{radial:3,size:.8,life:1,alpha:.4}),this.shakeAt(e,1.5),this.distortRing(i,_(t.x,0,0),2.5,20,.015);const c=[-2.3,.2,2.6];let h=0;c.forEach((d,u)=>{const f=i+18+u*6;h=f;const v=_(d,1,0),m=1.2;this.cutLine(v.clone().add(_(-m,m*.8,0)),v.clone().add(_(m,-m*.8,0)),f,22,.07),this.cutLine(v.clone().add(_(-m,-m*.7,.2)),v.clone().add(_(m,m*.7,-.2)),f+2,22,.06),this.burstAt(f+1,_(d,0,0),.9,{shake:2.4}),this.at(this.shape(3,1.3,v,!1,{intensity:3.8}),f+1,f+14,(g,p)=>{this.S(g,.5+1.2*O(p/.25)),this.P(g,"alpha",Math.pow(1-p,1.3))}),u===0&&this.hold(f+2,4)}),this.invert(h+3,h+5,L(.92,.95,1)),this.hold(h+3,3),this.at(this.shape(6,6,_(.2,1,0),!1,{radius:.85,count:90,thick:.0018,glow_w:.014,intensity:2}),h+3,h+22,(d,u)=>{this.P(d,"radius",.25+.5*O(u)),this.P(d,"alpha",Math.pow(1-u,1.3))}),this.sparksAt(h+3,_(.2,1,0),140,1,{emit_r:2.6,v0:2,v1:8,gravity:_(0,-5,0),damp:2,size:.07}),this.shakeAt(h+3,7),this.dark=[[0,1],[e-1,.6],[e+1,1.25],[i+10,.8],[h+2,.5],[h+4,1.4],[h+30,.95],[160,1]]},buildVolley(){this.core=L(1,.86,.55),this.main=L(1,.5,.12),this.glow=L(1,.25,.04),this.total=210;const n=_(3.6,0,0),t=ge(5150);this.at(this.shape(1,1.6,_(0,.04,0),!0,{count:21,skip:5,thick:.006,intensity:2.4}),0,120,(i,s,a)=>{this.P(i,"reveal",O(s/.2)),this.P(i,"spin",a*.02),this.P(i,"alpha",vt(s,.02,.25))}),this.at(this.shape(0,2.6,_(n.x,.05,0),!0,{thick:.005,dash:40,intensity:1.9}),10,170,(i,s,a)=>{this.P(i,"reveal",O(s/.15)),this.P(i,"spin",-a*.01),this.P(i,"alpha",vt(s,.03,.2))}),this.sparksAt(0,_(0,1.2,0),50,.5,{emit_r:1.4,radial:-3,v0:0,v1:.4,gravity:_(0,0,0),damp:.2,burst:.2,tex:"dot",size:.06});for(let i=0;i<14;i++){const s=22+i*4,a=t.f()*Gt,o=Math.sqrt(t.f())*2.4,r=n.clone().add(_(Math.cos(a)*o,.05,Math.sin(a)*o)),l=_(.3,1.3+t.range(-.15,.15),t.range(-.2,.2)),c=this.fireBolt(l,r,s,t.range(28,36),t.range(2.6,4.2),_(0,0,t.range(-1.6,1.6)));this.at(this.shape(3,.6,l.clone(),!1,{intensity:3}),s,s+8,(h,d)=>this.P(h,"alpha",1-d)),this.burstAt(c,r,.8,{shake:1.1}),i%3===0&&this.burnCracks(70+i,5,c,c+30,c+70,.3,.035,r)}const e=this.fireBolt(_(.3,1.5,0),n.clone().add(_(0,.05,0)),98,40,5.5,_(0,0,0),{w:.13,head:1});this.at(this.shape(3,1.1,_(.3,1.5,0),!1,{intensity:3.4}),98,110,(i,s)=>this.P(i,"alpha",1-s)),this.at(this.shape(3,4.2,n.clone().add(_(0,.9,0)),!1,{intensity:4.4}),e,e+26,(i,s)=>{this.S(i,.4+1.3*O(s/.2)),this.P(i,"alpha",Math.pow(1-s,1.5))});for(let i=0;i<2;i++)this.at(this.shape(0,1,_(n.x,.06,0),!0,{thick:.013-i*.005,glow_w:.09,intensity:3}),e+i*6,e+44+i*8,(s,a)=>{this.S(s,.4+4.6*O(a)),this.P(s,"alpha",Math.pow(1-a,1.5))});this.burnCracks(321,12,e,e+40,e+90,.5,.05,n),this.sparksAt(e,n.clone().add(_(0,.5,0)),220,1.1,{v0:4,v1:12,gravity:_(0,-9,0),damp:2.4,size:.09}),this.smokeAt(e+2,n.clone().add(_(0,.4,0)),26,2,L(.09,.06,.05),1),this.impactAt(e,n,1.8),this.heatHaze(50,e+60,n.clone().add(_(0,1,0)),5,.008),this.dark=[[0,1],[20,.75],[e-2,.6],[e+1,1.4],[e+28,.9],[200,1]]},buildRedVerdict(){this.core=L(1,.86,.86),this.main=L(1,.18,.25),this.glow=L(.8,.02,.1),this.total=170;const n=40,t=_(0,1.2,0);this.at(this.shape(6,7,t,!1,{count:120,thick:.0014,glow_w:.012,intensity:1.3}),0,n,(e,i)=>{this.P(e,"radius",.8-.55*O(i)),this.P(e,"alpha",vt(i,.25,.02)*.8)}),this.at(this.shape(1,2.2,_(0,.04,0),!0,{count:24,skip:7,thick:.006,intensity:2.2}),0,150,(e,i,s)=>{this.P(e,"reveal",O(i/.2)),this.P(e,"spin",-s*.01),this.P(e,"alpha",vt(i,.02,.2)*(1+1.5*me(s,n,8)))}),this.smokeAt(6,_(0,.3,0),18,2.2,L(.06,.01,.015),2),this.slashArc(1.8,.5,150,1.1,.5,.9,n-16,n-2,this.core,this.main,3),this.slashArc(1.9,.5,150,1.3,3.6,-.9,n-10,n+2,this.core,this.glow,3),this.slashArc(3.2,1,130,1.2,.3,1.25,n-4,n+26,this.core,this.main,4),this.slashArc(3.2,1,130,1.2,3.4,-1.25,n-2,n+28,this.core,this.main,4),this.hold(n+1,6),this.invert(n+1,n+1,L(1,.88,.88)),this.at(this.shape(7,2.6,t.clone().add(_(0,0,.3)),!1,{thick:.005,glow_w:.04,intensity:3.2,noDepth:!0}),n,n+42,(e,i,s)=>{this.P(e,"alpha",(1-pt(.6,1,i))*(.8+.2*Math.sin(s*1.7)))}),this.shards(t,40,.8,4,.26,n+40,60,this.core,this.main,1.5),this.at(this.shape(6,7,t,!1,{count:100,thick:.0018,glow_w:.014,intensity:2}),n,n+26,(e,i)=>{this.P(e,"radius",.15+.75*O(i)),this.P(e,"alpha",Math.pow(1-i,1.2))}),this.at(this.shape(3,4.4,t,!1,{intensity:4.6}),n,n+26,(e,i)=>{this.S(e,.4+1.3*O(i/.2)),this.P(e,"alpha",Math.pow(1-i,1.5)),this.P(e,"spin",i*.3)});for(let e=0;e<2;e++)this.at(this.shape(0,1,_(0,.06,0),!0,{thick:.013-e*.005,glow_w:.09,intensity:3}),n+e*6,n+46+e*8,(i,s)=>{this.S(i,.4+5.4*O(s)),this.P(i,"alpha",Math.pow(1-s,1.5))});this.sparksAt(n,t,260,1.1,{v0:4,v1:13,gravity:_(0,-6,0),damp:2.2,size:.09}),this.sparksAt(n+2,t,60,2.2,{v0:2,v1:6,gravity:_(0,-1,0),damp:1.2,spin:360,tex:"petal",size:.24,c0:L(1.5,.4,.5),c1:L(1.2,.15,.25),c2:this.glow}),this.sprayAt(n,t,50,{v0:6,v1:15,spread:180,life:.55,g:-6}),this.shakeAt(n,10),this.shakeAt(n+2,4,30),this.distortRing(n,_(0,0,0),6,34,.03),this.dark=[[0,1],[10,.55],[n-1,.4],[n+1,1.5],[n+30,.85],[150,1]]}});Object.assign(wi.prototype,{buildChoirMist(){this.core=L(1,.92,1),this.main=L(1,.45,.85),this.glow=L(.45,.3,1),this.total=270;const n=150,t=[L(1,.35,.8),L(.55,.35,1),L(.25,.85,1),L(1,.55,.45)];for(let l=0;l<4;l++)this.mistAt(4+l*14,_(0,.25,0),22,3.4,{dense:!0,shape:"ring",emit_r:.6,radial:1.6,spread:15,v0:.05,v1:.2,gravity:_(0,.02,0),damp:.35,size:1.6,alpha:.38,palette:t,burst:.3,col2:L(.12,.06,.2)});this.at(this.shape(1,3.2,_(0,.04,0),!0,{count:36,skip:5,thick:.004,intensity:1.6}),10,250,(l,c,h)=>{this.P(l,"reveal",O(c/.2)),this.P(l,"spin",h*.004),this.P(l,"alpha",vt(c,.03,.2)*(1+me(h,n,12)))});const e=this.cloud(_(0,1.7,0),4.6,{colA:L(.9,.2,.75),colB:L(.25,.7,1),colC:L(1,.85,1),intensity:.75,light:.6,swirl:2.5,density:.85});this.at(e,20,258,(l,c,h)=>{this.P(l,"t",h/ae),this.P(l,"alpha",vt(c,.25,.3)),this.P(l,"grow",.55+.45*O((h-20)/90)+.35*O((h-n)/30)),this.P(l,"light",.6+2.2*me(h,n,14)+.2*Math.sin(h*.15))});const i=9,s=this.sprites(i,"dot"),a=ge(1212),o=[];for(let l=0;l<i;l++)o.push({a:a.f()*Gt,r:a.range(.4,1.4),y:a.range(.9,2.6),w:a.range(.008,.02),c:t[l%t.length],s:a.range(.35,.6),ph:a.f()*Gt});const r=new ht;this.at({node:s.node,mat:s.mat},40,250,(l,c,h)=>{for(let d=0;d<i;d++){const u=o[d],f=u.a+h*u.w,v=1+1.2*O((h-n)/40);s.pos.setXYZ(d,Math.cos(f)*u.r*v,u.y+.25*Math.sin(h*.04+u.ph),Math.sin(f)*u.r*v),r.copy(u.c).multiplyScalar(2.2+2*me(h,n,10)),s.col.setXYZW(d,r.r,r.g,r.b,vt(c,.15,.25)*(.75+.25*Math.sin(h*.2+u.ph))),s.par.setXYZW(d,u.s,0,1,1)}s.pos.needsUpdate=s.col.needsUpdate=s.par.needsUpdate=!0}),this.sparksAt(50,_(0,1.4,0),120,3,{emit_r:2.2,v0:.1,v1:.4,gravity:_(0,.12,0),damp:.2,burst:.1,tex:"star",size:.08,jitter:2}),this.at(this.shape(2,3.6,_(0,1.7,0),!1,{intensity:1.4}),n-6,n+40,(l,c)=>{this.S(l,.6+.8*O(c/.3)),this.P(l,"alpha",Math.sin(Math.PI*Nt(c,0,1)))});for(let l=0;l<3;l++)this.at(this.shape(0,1,_(0,.08,0),!0,{thick:.01,glow_w:.09,intensity:2.6,glow:t[l]}),n+l*8,n+60+l*8,(c,h)=>{this.S(c,.5+6*O(h)),this.P(c,"alpha",Math.pow(1-h,1.5))});this.mistAt(n,_(0,.4,0),36,2.8,{dense:!0,shape:"ring",emit_r:1.2,radial:4.5,spread:25,v0:.2,v1:.6,damp:1.4,size:1.5,alpha:.45,palette:t,burst:.9,col2:L(.15,.08,.25)}),this.sparksAt(n,_(0,1.6,0),160,1.8,{v0:2,v1:6,gravity:_(0,-.6,0),damp:1.2,tex:"star",size:.1,palette:t}),this.shakeAt(n,2.5),this.distortRing(n,_(0,0,0),5,36,.02),this.dark=[[0,1],[30,.7],[n-2,.6],[n+4,1.3],[n+40,.9],[260,1]]},buildCenser(){this.core=L(1,.82,.55),this.main=L(1,.45,.12),this.glow=L(.55,.25,.85),this.total=250;const n=140,t=_(0,.9,0);this.at(this.shape(2,1.3,t,!1,{intensity:2.6}),0,235,(i,s,a)=>{this.S(i,.8+.12*Math.sin(a*.37)+.08*Math.sin(a*.91)+.6*me(a,n,10)),this.P(i,"alpha",vt(s,.06,.12))}),this.at(this.shape(1,1.4,_(0,.04,0),!0,{count:21,skip:4,thick:.005,intensity:2}),0,235,(i,s,a)=>{this.P(i,"reveal",O(s/.2)),this.P(i,"spin",-a*.008),this.P(i,"alpha",vt(s,.03,.15))});const e=this.cloud(_(0,2.9,0),4.4,{shape:1,colA:L(.75,.3,.12),colB:L(.45,.22,.85),colC:L(1,.55,.2),intensity:1.5,light:.9,swirl:1.5,density:1.1});this.at(e,10,240,(i,s,a)=>{this.P(i,"t",a/ae),this.P(i,"alpha",vt(s,.2,.25)*(1-.6*O((a-n)/20)*(1-O((a-n-30)/60)))),this.P(i,"grow",.6+.4*O((a-10)/80)),i.node.rotation.y=a*.004});for(let i=0;i<6;i++)this.smokeAt(8+i*18,_(0,1.1,0),10,3.4,L(.26,.16,.34),.25,{col2:L(.9,.45,.25),alpha:.55});this.mistAt(20,_(0,1.1,0),30,3.6,{emit_r:.3,spread:18,v0:.6,v1:1.1,gravity:_(0,.1,0),damp:.25,size:.8,alpha:.35,c:L(1,.5,.18),col2:L(.5,.2,.9),burst:.05,jitter:1.5}),this.sparksAt(12,t,90,2.6,{emit_r:.3,spread:25,v0:.6,v1:1.6,gravity:_(0,.4,0),damp:.3,burst:.05,tex:"dot",size:.05,jitter:2.5}),this.at(this.shape(3,2.6,t,!1,{intensity:4}),n,n+22,(i,s)=>{this.S(i,.4+1.2*O(s/.2)),this.P(i,"alpha",Math.pow(1-s,1.5))}),this.sparksAt(n,_(0,.45,0),44,2.6,{smoke:!0,mix:!0,shape:"ring",emit_r:.7,radial:5.5,spread:8,v0:0,v1:.2,gravity:_(0,.25,0),damp:2,size:1.3,s0:.8,s1:1.4,burst:.97,spin:30,col2:L(.95,.5,.25),c0:L(.3,.17,.4),c1:L(.3,.17,.4),c2:L(.2,.12,.3),a0:.3,a1:.75,scaleCurve:i=>.7+.9*i}),this.mistAt(n+2,_(0,.5,0),24,2.2,{shape:"ring",emit_r:.8,radial:5,spread:10,damp:2,size:1.1,alpha:.4,c:L(1,.5,.15),col2:L(.55,.2,.9),burst:.95});for(let i=0;i<2;i++)this.at(this.shape(0,1,_(0,.06,0),!0,{thick:.011-i*.004,glow_w:.09,intensity:2.6,glow:i?this.glow:this.main}),n+i*6,n+50+i*8,(s,a)=>{this.S(s,.4+5*O(a)),this.P(s,"alpha",Math.pow(1-a,1.5))});this.sparksAt(n,t,120,1.4,{v0:2,v1:6,gravity:_(0,-2,0),damp:1.4,size:.07}),this.heatHaze(20,n+60,_(0,2.2,0),3,.006),this.shakeAt(n,2.2),this.dark=[[0,1],[30,.7],[n-2,.62],[n+2,1.3],[n+30,.9],[240,1]]}});Object.assign(wi.prototype,{buildRift(){this.core=L(.97,.9,1),this.main=L(.72,.4,1),this.glow=L(.4,.12,.9),this.total=250;const n=_(.4,1.5,0),t=22,e=64,i=176;this.at(this.shape(3,.8,_(-.9,1.4,.3),!1,{intensity:3.4}),6,20,(s,a)=>{this.S(s,.3+1.2*Math.sin(Math.PI*a)),this.P(s,"alpha",Math.sin(Math.PI*a)),this.P(s,"spin",a*1.4)}),this.sparksAt(0,n,50,.4,{emit_r:2.2,radial:-5,v0:0,v1:.2,gravity:_(0,0,0),damp:.1,burst:.3,tex:"dot",size:.05}),this.slashArc(2.2,.55,120,1.5,.4,-.95,t-4,t+14,this.core,this.main,3.6),this.hold(t+1,4),this.shakeAt(t,4),this.portal={pos:n,ang:-38,half:[[0,0],[t-1,0],[t+3,.3],[e,.34],[i,.36],[i+10,.3],[i+11,0]],hair:[[0,0],[t,1.6],[t+10,.6],[i+6,.6],[i+9,2.5],[i+14,0]],width:[[0,0],[t+2,0],[t+14,.09],[e-6,.12],[i-6,.12],[i+8,0],[i+14,0]],blob:[[0,0],[e,0],[e+30,1],[i-14,1],[i+2,0],[i+14,0]],radius:[[0,.06],[e,.08],[e+30,.36],[i-14,.38],[i+2,.04]],glow:[[0,0],[t,0],[t+1,1.6],[t+14,1],[e+10,1.3],[i,1.5],[i+10,0]]},this.desatTint=L(1.02,.92,1.05),this.desat=[[0,0],[8,0],[t+10,.45],[i+10,.45],[i+40,0]],this.sparksAt(t+6,n,40,1.6,{emit_r:1.2,v0:.2,v1:.8,gravity:_(0,.1,0),damp:.4,burst:.2,tex:"star",size:.08,jitter:2}),this.mistAt(e,n.clone().add(_(0,-.6,0)),18,3,{emit_r:1.6,v0:.1,v1:.4,damp:.5,size:1.3,alpha:.25,c:L(.6,.3,.95),col2:L(.3,.1,.5),burst:.3}),this.sparksAt(e+6,n,60,3,{emit_r:1.8,v0:.1,v1:.5,gravity:_(0,.15,0),damp:.3,burst:.1,tex:"dot",size:.06,palette:[L(.3,1,.5),L(1,.35,.75),L(.75,.5,1)],jitter:2}),this.shakeAt(e,1,30),this.distortRing(e,_(n.x,0,0),4,34,.015),this.at(this.shape(3,4.4,n,!1,{intensity:3.6}),i+8,i+32,(s,a)=>{this.S(s,.4+1.4*O(a/.2)),this.P(s,"alpha",Math.pow(1-a,1.5)),this.P(s,"spin",a*.5)}),this.shards(n,26,1.5,6,.22,i+8,60,this.core,this.main,2.5),this.sparksAt(i+8,n,220,1.2,{v0:4,v1:11,gravity:_(0,-5,0),damp:2.2,size:.08}),this.impactAt(i+8,_(n.x,0,0),1.8),this.aberr=[[0,0],[t,0],[t+2,.02],[t+14,.005],[i+6,.005],[i+9,.035],[i+30,0]],this.dark=[[0,1],[12,.75],[t+1,1.2],[t+12,.85],[i+8,1.35],[i+30,1]]},buildRiftMaw(){this.core=L(.97,.9,1),this.main=L(.68,.42,1),this.glow=L(.38,.12,.9),this.total=165;const n=_(0,1.3,0),t=14,e=36,i=112;this.at(this.shape(3,.7,n,!1,{intensity:3}),0,t+4,(s,a)=>{this.S(s,.3+1*Math.sin(Math.PI*a)),this.P(s,"alpha",Math.sin(Math.PI*a)),this.P(s,"spin",a*1.2)}),this.at(this.shape(0,2.4,_(0,.05,0),!0,{thick:.005,dash:30,intensity:2}),2,i+4,(s,a,o)=>{this.S(s,1.15-.15*O(a/.3)),this.P(s,"spin",-o*.01),this.P(s,"alpha",vt(a,.08,.04))}),this.sparksAt(0,n,40,.5,{emit_r:2,radial:-5,v0:0,v1:.2,gravity:_(0,0,0),damp:.1,burst:.3,tex:"dot",size:.05}),this.portal={pos:n,ang:-72,half:[[0,0],[t-2,0],[t+4,.15],[e,.16],[i-4,.17],[i+2,.19],[i+3,0]],hair:[[0,0],[t,1.8],[t+10,.6],[i-6,.6],[i+1,2.6],[i+7,0]],width:[[0,0],[t+6,0],[e,.08],[i-10,.09],[i+1,0],[i+7,0]],blob:[[0,0],[e,0],[e+26,1],[i-12,1],[i,0],[i+7,0]],radius:[[0,.04],[e,.05],[e+26,.12],[i-12,.13],[i,.02]],glow:[[0,0],[t,1.4],[t+12,1],[e+10,1.3],[i-4,1.6],[i+8,0]]},this.desatTint=L(1.02,.92,1.05),this.desat=[[0,0],[t,0],[e,.35],[i+6,.35],[i+34,0]],this.sparksAt(e,n,90,1.5,{emit_r:2.6,radial:-4.5,v0:0,v1:.3,gravity:_(0,0,0),damp:.2,burst:.15,tex:"dot",size:.06,jitter:3,palette:[L(.75,.5,1),L(1,.4,.8),L(.45,.9,1)]}),this.mistAt(e+4,n.clone().add(_(0,-.4,0)),16,2.4,{emit_r:2.2,radial:-1.2,v0:0,v1:.2,damp:.4,size:1.1,alpha:.22,c:L(.55,.28,.9),burst:.3}),this.shakeAt(e,1,i-e),this.distortRing(e+4,_(0,0,0),3.2,30,.014),this.sparksAt(i-10,n,70,.4,{emit_r:2.4,radial:-14,v0:0,v1:.2,gravity:_(0,0,0),damp:.1,burst:.9,tex:"streak",size:.07}),this.hold(i+1,3),this.at(this.shape(3,3.2,n,!1,{intensity:3.4}),i+1,i+22,(s,a)=>{this.S(s,.4+1.3*O(a/.2)),this.P(s,"alpha",Math.pow(1-a,1.5)),this.P(s,"spin",a*.6)}),this.at(this.shape(0,1,_(0,.06,0),!0,{thick:.012,glow_w:.08,intensity:2.6}),i+2,i+34,(s,a)=>{this.S(s,.4+3*O(a)),this.P(s,"alpha",Math.pow(1-a,1.5))}),this.shards(n,20,1.5,5.5,.2,i+1,50,this.core,this.main,2.2),this.sparksAt(i+1,n,160,1.1,{v0:3.5,v1:9,gravity:_(0,-5,0),damp:2.2,size:.07}),this.impactAt(i+2,_(0,0,0),1.4),this.aberr=[[0,0],[t,0],[t+2,.012],[t+12,.004],[i-2,.004],[i+2,.03],[i+24,0]],this.dark=[[0,1],[10,.8],[e,.75],[i,.7],[i+2,1.25],[i+24,1]]},buildRiftSnap(){this.core=L(.98,.93,1),this.main=L(.76,.58,1),this.glow=L(.42,.18,.92),this.total=80;const n=_(0,1.1,0),t=8,e=30;this.at(this.shape(3,.5,n,!1,{intensity:3}),0,t+2,(i,s)=>{this.S(i,.3+.9*Math.sin(Math.PI*s)),this.P(i,"alpha",Math.sin(Math.PI*s))}),this.portal={pos:n,ang:-24,half:[[0,0],[t-1,0],[t+2,.12],[e,.13],[e+1,.14],[e+2,0]],hair:[[0,0],[t-1,1.4],[t+4,.5],[e-3,.5],[e,2.2],[e+6,0]],width:[[0,0],[t,0],[t+7,.045],[e-4,.05],[e,0],[e+6,0]],blob:[[0,0]],radius:[[0,.04]],glow:[[0,0],[t,1.4],[t+8,1],[e,1.5],[e+7,0]]},this.sparksAt(t+2,n,26,.9,{emit_r:.5,v0:.2,v1:.8,gravity:_(0,.2,0),damp:.5,burst:.3,tex:"star",size:.06}),this.at(this.shape(3,1.6,n,!1,{intensity:3.2}),e,e+14,(i,s)=>{this.S(i,.4+1.1*O(s/.2)),this.P(i,"alpha",Math.pow(1-s,1.6))}),this.shards(n,9,1.4,4.5,.16,e,36,this.core,this.main,1.8),this.sparksAt(e,n,70,.8,{v0:2.5,v1:7,gravity:_(0,-5,0),damp:2.4,size:.06}),this.impactAt(e+1,_(0,0,0),.6),this.aberr=[[0,0],[t,0],[t+1,.01],[t+8,0],[e,0],[e+1,.018],[e+12,0]],this.dark=[[0,1],[t,.9],[e,.88],[e+1,1.12],[e+14,1]]},buildParting(){this.core=L(.9,1,1),this.main=L(.5,.9,1),this.glow=L(.15,.55,.9),this.total=200;const n=20,t=_(4.4,1.1,0);this.sparksAt(0,_(0,1,0),70,.45,{emit_r:2.8,radial:-7,v0:0,v1:.2,gravity:_(0,0,0),damp:.1,burst:.2,tex:"dot",size:.05}),this.at(this.shape(2,1.2,_(.4,1,0),!1,{intensity:2.2}),4,n+2,(s,a)=>{this.S(s,.4+.8*a*a),this.P(s,"alpha",a)}),this.distortRing(2,_(0,0,0),2.5,18,-.012),this.parts.push({from:_(.3,1,0),to:t,width:.07,str:[[n,0],[n+5,.06],[n+18,.075],[n+50,.03],[n+90,0]],glow:[[n,0],[n+3,2.5],[n+20,1.2],[n+90,0]]});for(let s=0;s<7;s++){const a=.55+s*.17,o=(s%2?1:-1)*(.15+s*.05),r=this.addPath([_(.3,a,o),_(t.x,a,o)],n+s*.6,n+6,n+10,n+34,.025+(s===3?.03:0));r.taper=!1}for(const s of[-1,1])this.sparksAt(n+2,_(3,.5,0),40,1.2,{emit_r:2.6,dir:_(.3,.2,s),spread:25,v0:3,v1:8,gravity:_(0,-1,0),damp:2,tex:"dot",size:.8,mix:!0,c0:L(.18,.22,.24),c1:L(.18,.22,.24),c2:L(.18,.22,.24),a0:.1,a1:.45,burst:.8});const e=this.addPath([_(.5,.03,0),_(t.x,.03,0)],n,n+8,n+20,n+100,.04,!0);e.taper=!1,this.sprayAt(n,_(.6,1,0),30,{dir:_(1,.1,0),spread:12,v0:12,v1:22,life:.45,g:-1}),this.shakeAt(n,5),this.hold(n+2,4);const i=n+10;this.burstAt(i,_(t.x,0,0),1.6,{shake:3}),this.distortRing(i,_(t.x,0,0),4,30,.03),this.at(this.shape(0,1,t,!1,{thick:.012,glow_w:.09,intensity:3}),i,i+26,(s,a)=>{this.S(s,.4+2.8*O(a)),this.P(s,"alpha",Math.pow(1-a,1.5))}),this.shatter={pos:t.clone(),edge:[[0,0],[i-1,0],[i,.06],[i+4,.3],[i+10,.34]],prog:[[0,0],[i,0],[i+2,1],[i+20,.45]],alpha:[[0,0],[i-1,0],[i,1],[i+26,1],[i+95,0]]},this.hold(i+1,5),this.aberr=[[0,0],[n,0],[n+2,.035],[n+20,.01],[i+30,0]],this.dark=[[0,1],[12,.65],[n-1,.55],[n+1,1.35],[n+30,.9],[170,1]]},buildGlass(){this.core=L(1,.86,.86),this.main=L(1,.2,.28),this.glow=L(.8,.03,.1),this.total=280;const n=_(0,1.2,0),t=34,e=100;this.at(this.shape(6,7,n,!1,{count:110,thick:.0016,glow_w:.012,intensity:1.4}),0,t,(i,s)=>{this.P(i,"radius",.8-.55*O(s)),this.P(i,"alpha",vt(s,.25,.02)*.8)}),this.slashArc(3,1,130,1.2,.3,1.25,t-4,t+24,this.core,this.main,4),this.slashArc(3,1,130,1.2,3.4,-1.25,t-2,t+26,this.core,this.main,4),this.shatter={pos:n,edge:[[0,0],[t-16,0],[t-2,.1],[t+4,1.4],[e+146,1.4],[e+150,0]],prog:[[0,0],[t,0],[t+4,1],[t+30,.55],[e+150,.55]],fall:[[0,0],[e,0],[e+40,.3],[e+115,1.2],[e+150,1.85]]},this.desat=[[0,0],[t-2,0],[t+2,.85],[e+20,.85],[e+110,0]],this.desatTint=L(1.05,.88,.9),this.hold(t+1,6),this.invert(t+1,t+1,L(1,.9,.9)),this.shakeAt(t,9),this.shakeAt(t+2,1.2,e-t),this.sparksAt(t,n,240,1.2,{v0:4,v1:12,gravity:_(0,-5,0),damp:2.2,size:.08}),this.sparksAt(t+2,n,60,2.2,{v0:2,v1:6,gravity:_(0,-1,0),damp:1.2,spin:360,tex:"petal",size:.24,c0:L(1.5,.4,.5),c1:L(1.2,.15,.25),c2:this.glow}),this.at(this.shape(3,4.4,n,!1,{intensity:4.4}),e+6,e+30,(i,s)=>{this.S(i,.4+1.3*O(s/.2)),this.P(i,"alpha",Math.pow(1-s,1.5))}),this.at(this.shape(0,1,_(0,.06,0),!0,{thick:.012,glow_w:.09,intensity:3}),e+6,e+50,(i,s)=>{this.S(i,.4+5.5*O(s)),this.P(i,"alpha",Math.pow(1-s,1.5))}),this.impactAt(e+6,_(0,0,0),1.8),this.aberr=[[0,0],[t,0],[t+2,.03],[t+30,.01],[e,.01],[e+6,.04],[e+24,0]],this.dark=[[0,1],[10,.55],[t-1,.45],[t+1,1.4],[t+30,.8],[e+6,1.35],[e+40,1]]}});Object.assign(wi.prototype,{buildJudgement(){this.core=L(.9,.95,1),this.main=L(.55,.75,1),this.glow=L(.25,.45,1),this.total=220;const n=_(0,1.2,0),t=22,e=22,i=96,s=ge(2019);this.at(this.shape(3,1,_(-.8,1.3,.3),!1,{intensity:3.6}),8,20,(l,c)=>{this.S(l,.3+1.3*Math.sin(Math.PI*c)),this.P(l,"alpha",Math.sin(Math.PI*c)),this.P(l,"spin",c*1.2)}),this.sparksAt(0,n,60,.4,{emit_r:2.6,radial:-6,v0:0,v1:.2,gravity:_(0,0,0),damp:.1,burst:.3,tex:"dot",size:.05});const a=[];let o=t;for(let l=0;l<e;l++){const c=s.f()*Math.PI;a.push({x:s.range(-.32,.32),y:s.range(-.22,.22),ang:c,t:o}),this.slashArc(s.range(1.2,2.4),.35,s.range(90,160),s.range(.6,2),s.f()*Gt,s.range(-1.3,1.3),o-1,o+6,this.core,this.main,3.2),l%2===0&&this.sprayAt(o,n.clone().add(_(s.range(-1,1),s.range(-.6,.8),s.range(-1,1))),6,{v0:3,v1:8,spread:180,life:.35,g:-3}),this.shakeAt(o,.9),o+=Math.max(1.2,3.4-l*.12)}const r=o;this.jcut={lines:a,fade0:i+46,fade1:i+60,fall:[[0,0],[i,0],[i+50,1.15],[i+60,1.4]],shift:[[0,0],[t,0],[r,1],[i,1.2],[i+60,1.2]],desat:[[0,0],[10,0],[t,1],[i+8,1],[i+50,0]]},this.sparksAt(r,n,140,(i-r+20)/ae,{emit_r:3.2,v0:.02,v1:.12,gravity:_(0,-.05,0),damp:.2,burst:1,tex:"star",size:.06,c0:L(1.6,1.7,1.9),c1:L(1.2,1.3,1.6),c2:L(.6,.7,1)}),this.at(this.shape(3,5,n,!1,{intensity:3}),i,i+28,(l,c)=>{this.S(l,.4+1.4*O(c/.2)),this.P(l,"alpha",Math.pow(1-c,1.5)),this.P(l,"spin",c*.4)});for(let l=0;l<3;l++)this.at(this.shape(0,1,_(0,.06+l*.01,0),!0,{thick:.012-l*.003,glow_w:.09,intensity:3}),i+l*5,i+50+l*8,(c,h)=>{this.S(c,.4+6*O(h)),this.P(c,"alpha",Math.pow(1-h,1.5))});this.shards(n,44,1.5,7,.28,i,80,this.core,this.main,3),this.sparksAt(i,n,320,1.4,{v0:4,v1:13,gravity:_(0,-6,0),damp:2,size:.08}),this.sparksAt(i+4,_(0,4,0),160,2.2,{emit_r:4,dir:_(0,-1,0),spread:25,v0:.5,v1:2,gravity:_(0,-3,0),damp:.3,burst:.4,tex:"star",size:.08}),this.impactAt(i,_(0,0,0),2.4),this.shakeAt(i+2,4,40),this.aberr=[[0,0],[t,0],[t+2,.012],[i-1,.006],[i,.04],[i+30,.01],[i+60,0]],this.dark=[[0,1],[t-2,.85],[i-1,.8],[i+1,1.15],[i+30,.95],[210,1]]}});const Cr=[L(1,.86,.55),L(1,.5,.12),L(1,.25,.04)],ya=[L(.9,.97,1),L(.5,.85,1),L(.15,.45,1)],Pr=[L(1,.94,.78),L(1,.76,.35),L(.85,.45,.1)],Rr=[L(1,.88,.9),L(1,.3,.42),L(.75,.04,.2)],Rh=[L(1,.95,.85),L(1,.72,.4),L(.7,.35,1)],k0=[L(.9,.95,1),L(.55,.72,1),L(.3,.35,1)];Object.assign(wi.prototype,{pal(n){this.core=n[0].clone(),this.main=n[1].clone(),this.glow=n[2].clone()},pop(n,t,e,i=10,s=3){this.at(this.shape(3,e,t.clone(),!1,{intensity:s}),n,n+i,(a,o)=>{this.S(a,.5+.7*O(o/.3)),this.P(a,"alpha",Math.pow(1-o,1.4)),this.P(a,"spin",o*.5)})},groundRing(n,t,e,i=26,s={}){this.at(this.shape(0,1,_(t.x,.05+(s.y??0),t.z),!0,{thick:s.thick??.012,glow_w:.08,intensity:s.intensity??2.4,glow:s.glow}),n,n+i,(a,o)=>{this.S(a,.2+e*O(o)),this.P(a,"alpha",Math.pow(1-o,1.5))})},shot(n,t,e,i,s={}){return this.fireBolt(n,t,e,i,s.lift??0,s.side||_(0,0,0),{w:s.w??.05,head:s.head??.4})},zap(n,t,e,i,s,a=.04,o=.35){const r=ge(s),l=[],c=9;for(let d=0;d<=c;d++){const u=n.clone().lerp(t,d/c);d>0&&d<c&&u.add(_(r.range(-o,o)*.4,r.range(-o,o),r.range(-o,o))),l.push(u)}const h=this.addPath(l,e,e+2,e+4,e+i,a);return h.taper=!1,h},buildEmberBolt(n="code"){this.pal(Cr),this.total=80;const t=_(.5,1.1,0),e=_(5,.9,0);this.sparksAt(0,t,18,.3,{emit_r:.7,radial:-3,v0:0,v1:.2,gravity:_(0,0,0),damp:.1,burst:.4,tex:"dot",size:.05}),this.pop(5,t,.55,8);const i=this.shot(t,e,6,14,{w:.06,head:.45});n==="image"?(this.imgFx("impact_burst",_(e.x,.8,0),i,12,{size:1.8,s0:.3,s1:1.1,grow:.3,intensity:2.6,color:this.core,erodeAt:.2}),[[-.25,-.25,0],[.2,.3,2],[0,0,4]].forEach(([s,a,o])=>this.imgFx("flame_single",_(e.x+s,.75,0),i+o,26,{size:1.5,s0:.4,s1:1,grow:.4,intensity:2.2,spin0:a,vel:_(0,.012,0),erodeAt:.3})),this.imgFx("smoke_wisp",_(e.x,1.5,0),i+8,50,{size:2.2,s0:.6,s1:1.1,intensity:.45,color:L(.55,.5,.48),vel:_(0,.01,0),fin:.25,fout:.6,erode:.8,erodeAt:.3}),this.sparksAt(i,_(e.x,.8,0),22,.8,{v0:2,v1:5,gravity:_(0,-7,0),damp:2,size:.07}),this.shakeAt(i,.8)):(this.burstAt(i,_(e.x,.55,0),.7,{shake:.8}),this.smokeAt(i+2,e,6,1,L(.08,.05,.04),.3,{alpha:.45})),this.dark=[[0,1],[i,1.08],[i+16,1]]},buildEmberSplit(){this.pal(Cr),this.total=90;const n=_(.5,1.1,0);this.pop(4,n,.7,10),[-1.4,0,1.4].forEach((t,e)=>{const i=_(4.6-Math.abs(t)*.3,.8,t),s=this.shot(n,i,6+e*2,15,{w:.05,head:.38,lift:.6,side:_(0,0,t*.4)});this.burstAt(s,_(i.x,.5,i.z),.55,{shake:.6})}),this.dark=[[0,1],[24,1.08],[40,1]]},buildBurnPatch(){this.pal(Cr),this.total=150;const n=_(3,0,0),t=this.shot(_(.5,1.1,0),_(3,.1,0),0,18,{lift:1.6,w:.05,head:.4});this.pop(t,_(3,.4,0),.9,12),this.groundRing(t,n,1.7,22),this.at(this.shape(1,1.5,_(3,.04,0),!0,{count:18,skip:4,thick:.006,intensity:1.8}),t,140,(e,i,s)=>{this.P(e,"reveal",O(i/.15)),this.P(e,"spin",s*.01),this.P(e,"alpha",vt(i,.05,.2)*(.8+.2*Math.sin(s*.3)))});for(let e=0;e<4;e++)this.sparksAt(t+4+e*24,_(3,.1,0),26,.7,{emit_r:1.2,dir:_(0,1,0),spread:15,v0:.6,v1:1.6,gravity:_(0,1.2,0),damp:.5,burst:.05,tex:"dot",size:.11});this.burnCracks(91,6,t,t+30,140,.25,.03,n),this.mistAt(t+2,_(3,.4,0),10,1.6,{emit_r:1,v0:.1,v1:.4,gravity:_(0,.4,0),damp:.3,size:.8,alpha:.3,c:L(1,.45,.12),burst:.2}),this.heatHaze(t,140,_(3,.9,0),2.6,.01),this.dark=[[0,1],[t,1.06],[t+20,1]]},buildFrostLance(n="code"){this.pal(ya),this.total=90;const t=_(.5,1.1,0),e=_(5,1,0);this.sparksAt(0,t,14,.4,{emit_r:.6,radial:-2,v0:0,v1:.2,gravity:_(0,0,0),damp:.1,burst:.4,tex:"star",size:.05});const i=this.shot(t,e,6,9,{w:.08,head:.5});this.pop(i,e,.8,10),n==="image"?(this.imgFx("ice_glass_cracks",e.clone(),i,26,{size:1.8,s0:.25,s1:1,grow:.15,intensity:2.2,color:this.core,erodeAt:.35}),this.imgFx("glass_shards",e.clone(),i+2,32,{size:2.2,s0:.4,s1:1.7,intensity:1.6,spinV:.01,grav:8e-4,vel:_(0,0,0),erodeAt:.4}),this.imgFx("snowflake_single",e.clone().add(_(.2,.3,0)),i+4,46,{size:.45,s0:.5,s1:1,intensity:1.8,spinV:.03,vel:_(.004,.006,0),fin:.15,fout:.5,erode:.6})):this.shards(e,10,1.5,4,.15,i,40,this.core,this.main,2.5),this.mistAt(i,e,8,1.2,{emit_r:.4,v0:.3,v1:.8,gravity:_(0,-.1,0),damp:1,size:.6,alpha:.35,c:L(.7,.85,1),burst:.8}),this.sparksAt(i,e,30,1.2,{v0:.5,v1:2,gravity:_(0,-1.5,0),damp:1.5,tex:"star",size:.06}),this.shakeAt(i,.8),this.dark=[[0,1],[i,1.08],[i+16,1]]},buildChillNova(){this.pal(ya),this.total=110;const n=8;this.pop(n,_(0,1,0),1,12),this.groundRing(n,_(0,0,0),3.2,30,{thick:.016}),this.groundRing(n+5,_(0,0,0),2.4,30,{thick:.008}),this.at(this.shape(1,1.6,_(0,.04,0),!0,{count:24,skip:5,thick:.005,intensity:1.8}),0,70,(t,e,i)=>{this.P(t,"reveal",O(e/.15)),this.P(t,"spin",-i*.01),this.P(t,"alpha",vt(e,.05,.4))}),this.mistAt(n,_(0,.3,0),22,1.6,{dense:!0,shape:"ring",emit_r:.5,radial:3.5,spread:15,v0:0,v1:.2,damp:1.6,size:.8,alpha:.35,c:L(.75,.88,1),burst:.95}),this.sparksAt(n,_(0,.4,0),50,.9,{shape:"ring",emit_r:.5,radial:5,spread:25,v0:.2,v1:1,gravity:_(0,-1,0),damp:1.5,tex:"star",size:.07}),this.shards(_(0,.2,0),8,2,4,.12,n,36,this.core,this.main,2),this.shakeAt(n,1),this.dark=[[0,1],[n,1.1],[n+20,1]]},buildOathCleave(n="image"){this.pal(Pr),this.total=90,this.cut(n,2.3,.75,170,1,-.4,.55,6,22,this.core,this.main,3.8),n==="code"&&this.slashArc(2,.4,150,1.05,-.2,.55,8,24,this.core,this.glow,2.6),this.sprayAt(12,_(1.5,1,0),16,{dir:_(1,.2,0),spread:40,v0:4,v1:9,life:.4}),this.dustRing(12,_(1.6,.15,0),10,.4,L(.2,.17,.14),{radial:2.5,size:.7,life:.9,alpha:.4}),this.shakeAt(12,1.6),this.hold(12,3),this.dark=[[0,1],[12,1.08],[30,1]]},buildCompare(n,t={}){this.inCompare=!0;const e=this.root,i=_(.84,0,-.54),s=(r,l,c)=>{const h=new Ut;h.position.copy(i).multiplyScalar(r),h.userData.cmpOffset=h.position.clone(),e.add(h),this.root=h,n.call(this,l?"code":"image"),this.root=e;const d=document.createElement("canvas");d.width=256,d.height=96;const u=d.getContext("2d");u.font='800 54px "Noto Sans Thai", Inter, system-ui, sans-serif',u.textAlign="center",u.textBaseline="middle",u.fillStyle=l?"#d8d8e4":"#ffd27a",u.fillText(c,128,50);const f=new Ei(d),v=new en({map:f,transparent:!0,depthWrite:!1,toneMapped:!1}),m=new Q(new zt(2.2,.82),v);m.rotation.x=-Math.PI/2,m.position.copy(i).multiplyScalar(r).add(_(.6,.03,2.4)),e.add(m)},[a,o]=t.at||[-3.3,2.6];s(a,!0,"โค้ด"),s(o,!1,"รูปภาพ"),this.lightPos=_(0,2.2,1)},buildShieldBash(n="code"){this.pal(Pr),this.total=80;const t=_(.9,1,0);if(this.pop(6,t,.9,10,3.4),n==="image")this.imgFx("impact_burst",t.clone().add(_(.3,0,0)),6,14,{size:2.2,s0:.35,s1:1.1,grow:.3,intensity:2.4,color:this.core,erodeAt:.2,spin0:.3}),this.imgFx("shock_ring",t.clone().add(_(.5,0,0)),6,22,{size:3.4,s0:.2,s1:1.6,intensity:2.2,vel:_(.05,0,0)}),this.imgFx("shock_ring",t.clone().add(_(.8,0,0)),9,22,{size:3,s0:.2,s1:1.4,intensity:1.3,color:this.glow,vel:_(.06,0,0),spin0:1.2}),this.imgFx("debris_chunks",_(1.6,.6,0),7,30,{size:2.2,s0:.3,s1:1.4,intensity:.9,color:L(.75,.68,.6),vel:_(.02,.01,0),grav:.0012,erode:.7,erodeAt:.5});else for(let e=0;e<2;e++)this.at(this.shape(0,1,t.clone().add(_(e*.3,0,0)),!1,{thick:.02-e*.008,glow_w:.1,intensity:2.6,noDepth:!0}),6+e*3,28+e*3,(i,s)=>{this.S(i,.2+1.5*O(s)),i.node.position.x=t.x+e*.3+1.4*O(s),this.P(i,"alpha",Math.pow(1-s,1.5))});this.sprayAt(6,t,18,{dir:_(1,.15,0),spread:35,v0:5,v1:10,life:.35}),this.dustRing(7,_(1.6,.1,0),10,.4,L(.2,.17,.14),{radial:3,size:.7,life:.8,alpha:.4}),this.distortRing(6,_(1.4,0,0),2,18,.012),this.shakeAt(6,2),this.hold(7,4),this.dark=[[0,1],[6,1.1],[24,1]]},buildVowBrand(n="code"){this.pal(Pr),this.total=120;const t=_(3,0,0),e=34;this.at(this.shape(1,1.1,_(3,.04,0),!0,{count:12,skip:3,thick:.007,intensity:2.4}),0,e+30,(a,o,r)=>{this.P(a,"reveal",O(o/.35)),this.P(a,"spin",r*.02),this.P(a,"alpha",vt(o,.05,.3)*(1+1.5*me(r,e,6)))}),this.groundRing(0,t,1.2,e,{thick:.006,intensity:1.6}),n==="image"&&(this.imgFx("light_rays",_(3,1.55,0),e-3,30,{size:3,s0:.85,s1:1,intensity:1.5,fin:.12,fout:.55,erode:.6,erodeAt:.5,distort:.01}),this.imgFx("light_star",_(3,.5,0),e,18,{size:1.8,s0:.3,s1:1,grow:.3,intensity:2.6,color:this.core,erode:.4}));const i=this.beamMat(!1);i.uniforms.intensity.value=1.3*ee;const s=this.cyl(.14,.26,3.2,i);s.position.x=3,n!=="image"&&this.root.add(s),this.at({node:s,mat:i},e-2,e+22,(a,o,r)=>{const l=.3+.9*O(o/.15)-.8*o;this.S(a,l,1,l),this.P(a,"t",r/ae),this.P(a,"intensity",1.3),this.P(a,"alpha",vt(o,.05,.5)*.8)}),this.pop(e,_(3,.6,0),1,14),this.sparksAt(e,_(3,.2,0),40,1,{emit_r:.4,dir:_(0,1,0),spread:20,v0:2,v1:5,gravity:_(0,-1,0),damp:1,tex:"star",size:.07}),this.groundRing(e,t,2,24),this.shakeAt(e,1.2),this.dark=[[0,1],[e,1.1],[e+20,1]]},buildTwinFlurry(n="image"){this.pal(Rr),this.total=80,[[4,.3,.5],[10,3.3,-.6],[16,.9,.05]].forEach(([e,i,s],a)=>{this.cut(n,1.8+a*.15,.5,150,1,i,s*1.4+.25,e,e+12,this.core,a%2?this.glow:this.main,3.6),this.sprayAt(e+3,_(1.3,1,0),8,{dir:_(1,.2,0),spread:50,v0:3,v1:7,life:.3}),this.shakeAt(e+3,.6)}),this.sparksAt(20,_(1.3,1,0),18,.8,{v0:1,v1:4,gravity:_(0,-2,0),damp:1.5,spin:360,tex:"petal",size:.12}),this.dark=[[0,1],[10,1.05],[30,1]]},buildBackstepKnives(){this.pal(Rr),this.total=90;const n=this.addPath([_(0,.05,0),_(-1.6,.05,0)],0,6,8,30,.05,!0);n.taper=!1;for(let t=0;t<4;t++)this.at(this.shape(2,.6,_(-t*.45,1,0),!1,{intensity:1.4,glow:this.main}),t*1.5,20+t*2,(e,i)=>{this.S(e,.6,1.7,1),this.P(e,"alpha",Math.pow(1-i,1.5)*.7)});this.dustRing(0,_(0,.1,0),8,.3,L(.18,.15,.14),{radial:2,size:.6,life:.7,alpha:.35}),[-.7,0,.7].forEach((t,e)=>{const i=_(-1.4,1.05,0),s=_(4.2,1,t*1.6),a=this.shot(i,s,10+e*3,9,{w:.03,head:.22});this.burstAt(a,_(s.x,.6,s.z),.4,{shake:.5})}),this.dark=[[0,1],[20,1.05],[40,1]]},buildBleedMark(n="code"){this.pal(Rr),this.total=100;const t=_(2.2,1.1,0);this.cutLine(t.clone().add(_(-.5,.5,.2)),t.clone().add(_(.5,-.5,-.2)),4,22,.05),this.cutLine(t.clone().add(_(-.5,-.45,-.2)),t.clone().add(_(.5,.45,.2)),7,22,.05),this.pop(6,t,.5,8);const e=L(.55,.02,.06);if(n==="image"){this.imgFx("blood_droplets",t.clone(),7,26,{size:2.4,s0:.3,s1:1.3,grow:.5,intensity:1.8,color:L(1,.12,.16),grav:.0016,vel:_(0,.01,0),erodeAt:.4});const i=this.decal("blood_splatter",2,_(2.3,.02,0),{dark:!0,color:L(.22,0,.02)});this.at(i,14,96,(s,a)=>{this.S(s,.3+.7*O(a/.15)),this.P(s,"alpha",.85*vt(a,.05,.35))}),this.at(this.decal("blood_splatter",2,_(2.3,.025,0),{intensity:.5,color:L(.8,.05,.1)}),14,96,(s,a)=>{this.S(s,.3+.7*O(a/.15)),this.P(s,"alpha",vt(a,.05,.35)*.6)})}else this.sparksAt(7,t,36,.9,{dir:_(.3,1,0),spread:70,v0:1.5,v1:4,gravity:_(0,-10,0),damp:.5,tex:"dot",size:.06,c0:L(1.4,.2,.25),c1:e,c2:e}),this.at(this.shape(2,.9,_(2.4,.02,0),!0,{intensity:.8,glow:e,core:L(.6,.05,.08)}),18,96,(i,s)=>{this.S(i,.4+.6*O(s/.2)),this.P(i,"alpha",vt(s,.1,.4))});this.shakeAt(6,.7),this.dark=[[0,1],[100,1]]},buildNoteShot(n="image"){this.pal(Rh),this.total=90;const t=_(.5,1.1,0),e=_(5,1,0),i=4,s=18,a=this.shot(t,e,i,s,{w:.035,head:.35});if(n==="image")for(let o=0;o<4;o++){const r=this.layer("note_"+o,.8,t.clone(),{intensity:2.2,color:o%2?this.main:this.core,distort:.01});this.at(r,i+o*3,i+s+o*3,(l,c,h)=>{r.node.position.copy(t).lerp(e,Math.min(1,c*1.05)),r.node.position.y+=.14*Math.sin(c*9+o),this.S(r,.7+.4*Math.sin(c*Math.PI)),this.P(r,"spin",.25*Math.sin(h*.25+o)),this.P(r,"alpha",.95*pt(0,.1,c)*(1-pt(.7,1,c)))})}else for(let o=0;o<4;o++)this.at(this.shape(0,.35,t.clone(),!1,{thick:.02,glow_w:.1,intensity:2.2}),i+o*3,i+s+o*3,(r,l)=>{r.node.position.copy(t).lerp(e,Math.min(1,l*1.05)),r.node.position.y+=.12*Math.sin(l*9+o),this.S(r,.6+.5*Math.sin(l*Math.PI)),this.P(r,"alpha",.9*(1-l))});this.pop(a,e,.7,10);for(let o=0;o<3;o++)this.at(this.shape(0,1,e.clone(),!1,{thick:.012,glow_w:.08,intensity:2.2,glow:o===1?this.main:this.glow,noDepth:!0}),a+o*4,a+24+o*4,(r,l)=>{this.S(r,.2+1.3*O(l)),this.P(r,"alpha",Math.pow(1-l,1.5))});this.sparksAt(a,e,14,1.1,{v0:.5,v1:1.6,gravity:_(0,.4,0),damp:1,tex:"star",size:.08,palette:[this.main,this.glow]}),n==="image"&&[0,2,4].forEach((o,r)=>this.imgFx("note_"+o,e.clone().add(_(-.3+r*.3,.2,0)),a+r*3,50,{size:.7,s0:.6,s1:1,intensity:1.8,color:r===1?this.core:this.main,vel:_(.002*(r-1),.014,0),spin0:.3*(r-1),fin:.15,fout:.5,erode:.7,erodeAt:.5})),this.shakeAt(a,.5),this.dark=[[0,1],[90,1]]},buildChordRing(){this.pal(Rh),this.total=110,this.at(this.sigil(1,3.2,_(0,.04,0),{intensity:1.8}),0,80,(n,t,e)=>{this.P(n,"reveal",O(t/.15)),this.P(n,"spin",e*.015),this.P(n,"alpha",vt(t,.05,.3)*(1+.8*(me(e,8,4)+me(e,22,4)+me(e,36,4))))}),[8,22,36].forEach((n,t)=>{this.groundRing(n,_(0,0,0),2.2+t*.5,30,{thick:.012,glow:t===2?this.glow:this.main}),this.sparksAt(n,_(0,.3,0),14,1.2,{shape:"ring",emit_r:.6,radial:2,spread:20,v0:.5,v1:1.2,gravity:_(0,.6,0),damp:.6,tex:"star",size:.07}),this.shakeAt(n,.4)}),this.dark=[[0,1],[110,1]]},buildStaticChain(n="code"){this.pal(k0),this.total=90;const t=[_(.6,1.1,0),_(2.6,1,-.8),_(3.8,1,.9),_(5.2,1,-.3),_(6.2,1,1.1)];for(let e=0;e<t.length-1;e++){const i=4+e*4;n==="image"?(this.boltTex(t[e],t[e+1],i,14,{w:.8,intensity:4}),this.boltTex(t[e],t[e+1],i+1,10,{w:.5,intensity:2.2,color:this.glow}),this.imgFx("lightning_small",t[e+1].clone(),i+2,16,{size:1.1,s0:.5,s1:1,intensity:2.2,flicker:!0,spin0:e,erodeAt:.3})):(this.zap(t[e],t[e+1],i,12,77+e*13,.045),this.zap(t[e],t[e+1],i+1,9,191+e*7,.02,.5)),this.pop(i+2,t[e+1],.6,10),this.sparksAt(i+2,t[e+1],14,.4,{v0:2,v1:5,gravity:_(0,-4,0),damp:2,tex:"dot",size:.05})}this.shakeAt(6,.6),this.dark=[[0,1],[8,1.08],[30,1]]},buildParryFlash(n="code"){this.core=L(1,.98,.9),this.main=L(1,.86,.5),this.glow=L(.95,.65,.2),this.total=80;const t=_(.7,1.2,0);this.pop(2,t,1.3,14,4),n==="image"?(this.imgFx("light_star",t.clone(),2,22,{size:2.6,s0:.3,s1:1,grow:.25,intensity:3.2,color:this.core,spin0:.12,spinV:.004,noDepth:!0,erode:.5,erodeAt:.5}),this.imgFx("impact_burst",t.clone(),2,14,{size:1.6,s0:.3,s1:1.2,grow:.3,intensity:2.2,color:this.main,noDepth:!0,erodeAt:.2}),this.imgFx("shock_ring",t.clone(),3,22,{size:3.6,s0:.2,s1:1.4,intensity:1.8,color:this.glow,noDepth:!0})):(this.at(this.shape(0,1,t.clone(),!1,{thick:.016,glow_w:.1,intensity:3,noDepth:!0}),2,24,(e,i)=>{this.S(e,.2+1.6*O(i)),this.P(e,"alpha",Math.pow(1-i,1.5))}),this.cutLine(t.clone().add(_(0,.9,-.3)),t.clone().add(_(0,-.9,.3)),2,14,.04)),this.sprayAt(2,t,30,{spread:90,dir:_(1,.3,0),v0:5,v1:12,life:.4}),this.hold(3,7),this.shakeAt(3,2.2),this.distortRing(3,_(.7,0,0),2.4,20,.015),this.dark=[[0,1],[2,1.15],[20,1]]},buildPerfectDodge(n="code"){this.core=L(.88,1,1),this.main=L(.45,.9,1),this.glow=L(.2,.55,1),this.total=80;for(let t=0;t<6;t++)this.at(this.shape(2,.65,_(-t*.35,1,t*.12),!1,{intensity:1.3,glow:this.main}),t*1.5,26+t,(e,i)=>{this.S(e,.55,1.75,1),this.P(e,"alpha",Math.pow(1-i,1.6)*(.75-t*.08))});n==="image"?[[_(.2,1.25,.1),0,1],[_(-.4,.8,-.1),2,.6],[_(-.9,1.5,.2),4,.45]].forEach(([t,e,i])=>this.imgFx("wind_gust",t,e,24,{size:2.6,s0:.7,s1:1.1,intensity:1.6,alpha:i,vel:_(-.05,0,0),spin0:3.1416,fin:.1,fout:.6,erodeAt:.25})):this.at(this.shape(6,3,_(0,1,0),!1,{radius:.85,count:60,thick:.0016,glow_w:.012,intensity:1.4}),0,18,(t,e)=>{this.P(t,"radius",.45+.35*O(e)),this.P(t,"alpha",Math.pow(1-e,1.3)*.8)}),this.groundRing(2,_(0,0,0),1.6,22,{thick:.01}),this.sparksAt(2,_(0,1,0),20,.7,{emit_r:.5,v0:.3,v1:1.2,gravity:_(0,.3,0),damp:1,tex:"star",size:.06}),this.dark=[[0,1],[80,1]]}});const Go={};function Ho(n){if(Go[n])return Go[n];const t=128,e=document.createElement("canvas");e.width=e.height=t;const i=e.getContext("2d"),s=i.createImageData(t,t),a={steel:{dark:[18,20,26],mid:[112,118,130],hi:[235,240,248],rim:[150,170,205],warm:[255,190,110]},gold:{dark:[40,22,6],mid:[170,110,35],hi:[255,236,170],rim:[255,170,70],warm:[255,210,120]},leather:{dark:[14,8,6],mid:[60,36,26],hi:[130,90,70],rim:[90,50,40],warm:[150,90,60]}}[n],o=(l,c,h)=>l.map((d,u)=>d+(c[u]-d)*h);for(let l=0;l<t;l++)for(let c=0;c<t;c++){const h=(c+.5)/t*2-1,d=1-(l+.5)/t*2,u=h*h+d*d,f=(l*t+c)*4;if(u>1){s.data[f+3]=255;continue}const v=Math.sqrt(1-u),m=Math.max(0,d*.8+v*.25);let g=o(a.dark,a.mid,Math.min(1,m*1.1));const p=Math.exp(-Math.pow((d+.05)/.06,2))*.5;g=o(g,a.hi,p);const y=Math.pow(Math.max(0,-h*.45+d*.55+v*.7),40);g=o(g,a.hi,Math.min(1,y*1.4));const w=Math.pow(Math.max(0,h*.7-d*.5+v*.5),18);g=o(g,a.warm,Math.min(1,w*.8));const x=Math.pow(1-v,3);g=o(g,a.rim,x*.7),s.data[f]=g[0],s.data[f+1]=g[1],s.data[f+2]=g[2],s.data[f+3]=255}i.putImageData(s,0,0);const r=new Ei(e);return r.colorSpace=li,Go[n]=r,r}let fa=null;function zv(){return fa||(fa=new Ra(1,1,5,1),fa.translate(0,.5,0),fa.userData.shared=!0),fa}Object.assign(wi.prototype,{vignette(n,t,e,i=null){this.vig={kind:n,col:t.clone(),keys:e,tex:i}},sigil(n,t,e,i={}){const s=Di(bv,{core_col:k((i.core||this.core).clone()),glow_col:k((i.glow||this.main).clone()),intensity:k((i.intensity??2)*ee),alpha:k(1),reveal:k(1),spin:k(0),t:k(0),kind:k(n),hand:k(i.hand??.6)},"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }");s.extensions={derivatives:!0};const a=new Q(new zt(t,t),s);return a.rotation.x=-Math.PI/2,a.position.copy(e),a.frustumCulled=!1,(i.parent||this.root).add(a),{node:a,mat:s}},groundTex(n,t,e,i={}){const s=new se({uniforms:{map:k(Zi(n)),noise_tex:k(Gs()),col:k((i.color||this.main).clone()),intensity:k((i.intensity??1.5)*ee),alpha:k(1),reveal:k(1.2),tile:k(i.tile??1),spin:k(i.spin??0),erode:k(0)},vertexShader:tc,fragmentShader:xv,transparent:!0,depthWrite:!1,blending:be,toneMapped:!1}),a=new Q(new zt(t,t),s);return a.rotation.x=-Math.PI/2,a.position.copy(e),a.frustumCulled=!1,this.root.add(a),{node:a,mat:s}},imgFx(n,t,e,i,s={}){const a=this.layer(n,s.size??1,t,{color:s.color,intensity:s.intensity??2,flat:s.flat,noDepth:s.noDepth,gamma:s.gamma,distort:s.distort??.02,spin:s.spin0??0,parent:s.parent}),o=s.s0??.3,r=s.s1??1,l=s.fin??.08,c=s.fout??.45,h=t.clone();return this.at(a,e,e+i,(d,u,f)=>{const v=Math.min(1,u/(s.grow??1));if(this.S(a,o+(r-o)*O(v)),s.spinV&&this.P(a,"spin",(s.spin0??0)+s.spinV*(f-e)),s.vel){const g=f-e;a.node.position.copy(h).addScaledVector(s.vel,g),s.grav&&(a.node.position.y-=.5*s.grav*g*g)}const m=s.flicker?.65+.35*Math.sin(f*2.9+h.x*7):1;this.P(a,"alpha",pt(0,l,u)*(1-pt(1-c,1,u))*(s.alpha??1)*m),this.P(a,"erode",(s.erode??.9)*pt(s.erodeAt??.45,1,u))}),a},boltTex(n,t,e,i,s={}){const a=n.clone().lerp(t,.5),o=this.layer(s.key||"lightning_branch",1,a,{flat:!0,color:s.color,intensity:s.intensity??3,distort:.01,spin:Math.PI/2,noDepth:!0}),r=t.clone().sub(n),l=r.length();r.normalize();const c=this.camera?this.camera.position.clone().sub(a).normalize():_(.5,.8,1).normalize(),h=new I().crossVectors(c,r).normalize(),d=new I().crossVectors(r,h);o.node.quaternion.setFromRotationMatrix(new Ee().makeBasis(r,h,d));const u=s.w??.5;return this.at(o,e,e+i,(f,v,m)=>{const g=Math.floor(m/3)%2?-1:1;o.node.scale.set(l*1.05,l*u*g,1);const p=.7+.3*Math.sin(m*4.1+l);this.P(o,"alpha",pt(0,.06,v)*(1-pt(.4,1,v))*p),this.P(o,"erode",.8*pt(.5,1,v))}),o},layer(n,t,e,i={}){const s=new se({uniforms:{map:k(Zi(n)),noise:k(Zi("energy_noise")),color:k((i.color||this.main).clone()),intensity:k((i.intensity??2)*ee),alpha:k(1),spin:k(i.spin??0),gamma:k(i.gamma??1),erode:k(0),distort:k(i.distort??.04),pan:k(new et),nscale:k(i.nscale??1.2),wipe:k(1),stretch:k(i.stretch??1),arcA:k(new Yt((Gi[n]||Gi.slash_crescent).cx,(Gi[n]||Gi.slash_crescent).cy,(Gi[n]||Gi.slash_crescent).am,(Gi[n]||Gi.slash_crescent).lo)),arcHi:k((Gi[n]||Gi.slash_crescent).hi)},vertexShader:i.flat?"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }":sn.replace("uniform bool billboard;","const bool billboard = true;"),fragmentShader:Sv,transparent:!0,depthWrite:!1,depthTest:!i.noDepth,blending:be,side:Pe,toneMapped:!1}),a=new Q(new zt(t*(i.stretch??1),t),s);return i.flat&&(a.rotation.x=-Math.PI/2),a.position.copy(e),a.frustumCulled=!1,(i.parent||this.root).add(a),{node:a,mat:s}},slashFX(n,t,e,i,s={}){if(s.arc)return this.slashFXArc(s.arc,i,s);const a=s.len??18,o=s.color||this.main,r=s.core||this.core,l=s.glow||this.glow;this.at(this.layer("slash_crescent",t*1.35,n,{spin:e,gamma:.55,color:l,intensity:1.1,distort:.06,noDepth:!0}),i,i+a*.7,(c,h)=>{this.S(c,.85+.25*O(h)),this.P(c,"alpha",Math.pow(1-h,1.3))}),this.at(this.layer("slash_crescent",t,n,{spin:e,gamma:1,color:o,intensity:2.6,distort:.07,nscale:1.6,noDepth:!0}),i,i+a*1.4,(c,h,d)=>{this.S(c,.9+.2*O(h)),this.P(c,"wipe",Math.min(1,O(h/.18))),this.P(c,"erode",pt(.25,1,h)*.95),c.mat.uniforms.pan.value.set(d*.02,d*-.013),this.P(c,"alpha",1)}),this.at(this.layer("slash_crescent",t*.96,n,{spin:e,gamma:3.2,color:r,intensity:4,distort:.015,noDepth:!0}),i,i+a*.55,(c,h)=>{this.S(c,.92+.15*O(h)),this.P(c,"wipe",Math.min(1,O(h/.3))),this.P(c,"alpha",Math.pow(1-h,1.8))}),s.streak!==!1&&this.at(this.layer("slash_streaks",t*.55,n,{spin:e+(s.streakAng??.35),stretch:2.2,gamma:1.2,color:r,intensity:2,distort:.03,noDepth:!0}),i+1,i+a*.5,(c,h,d)=>{this.S(c,.7+.6*O(h),1-.5*h,1),c.mat.uniforms.pan.value.set(d*.05,0),this.P(c,"erode",h*.8),this.P(c,"alpha",Math.pow(1-h,1.4))}),this.at(this.layer("ember_sparks",t*.9,n,{spin:e*.5,gamma:.8,color:o,intensity:2.2,distort:.02,noDepth:!0}),i+2,i+a*1.8,(c,h)=>{this.S(c,.7+.5*O(h)),this.P(c,"erode",h*.9),this.P(c,"alpha",vt(h,.1,.6))})},slashFXArc(n,t,e={}){const i=e.len??18,s=new Ut;s.position.y=n.y,s.rotation.set(n.tilt,n.yaw0,0,"YXZ"),this.root.add(s);const a=n.arcDeg*Math.PI/180,o=n.r-n.w*.5,r=e.color||this.main,l=e.core||this.core,c=e.glow||this.glow,h=(u,f,v)=>{const m=Gi[u],g=f/m.r,p=new Ut;p.rotation.y=-(a*.5-(m.am+(m.lo+m.hi)*.5)),s.add(p);const y=new Ut;y.scale.z=-1,p.add(y);const w=this.layer(u,g,_(-m.cx*g,0,-m.cy*g),{...v,flat:!0,parent:y,noDepth:!0});return w.turn=p,w.baseTurn=p.rotation.y,w};this.at(h("slash_wisp_trail",o*1.06,{gamma:.9,color:c,intensity:1.2,distort:.06,nscale:1.3}),t,t+i*1.7,(u,f,v)=>{this.P(u,"wipe",Math.min(1,O(f/.3))),this.P(u,"erode",pt(.2,1,f)*.9),u.mat.uniforms.pan.value.set(v*.012,v*.008),this.P(u,"alpha",.9)}),this.at(h("slash_crescent",o*1.04,{gamma:.55,color:c,intensity:1,distort:.05}),t,t+i*.7,(u,f)=>{this.P(u,"wipe",Math.min(1,O(f/.25)*1.05)),this.P(u,"alpha",Math.pow(1-f,1.3))}),this.at(h("slash_crescent",o,{gamma:1,color:r,intensity:2.4,distort:.06,nscale:1.6}),t,t+i*1.4,(u,f,v)=>{this.P(u,"wipe",Math.min(1,O(f/.18))),this.P(u,"erode",pt(.25,1,f)*.95),u.mat.uniforms.pan.value.set(v*.02,v*-.013)}),this.at(h("slash_spark_arc",o*1.02,{gamma:.8,color:l,intensity:2.6,distort:.03,nscale:2}),t+2,t+i*1.3,(u,f,v)=>{this.P(u,"wipe",Math.min(1,O(f/.22))),this.P(u,"erode",pt(.3,1,f)*.95),u.mat.uniforms.pan.value.set(v*.03,0),u.node.scale.setScalar(1+.12*O(f))}),this.at(h("slash_thin_arc",n.r*.98,{gamma:1.4,color:l,intensity:4.5,distort:.004}),t,t+i*.6,(u,f)=>{const v=O(Math.min(1,f/.55));u.turn.rotation.y=u.baseTurn-(v-.5)*a*.85,this.P(u,"alpha",(1-pt(.55,1,f))*Math.min(1,f*6))}),this.at(h("slash_crescent",o*.99,{gamma:3.2,color:l,intensity:3.2,distort:.012}),t,t+i*.5,(u,f)=>{this.P(u,"wipe",Math.min(1,O(f/.3))),this.P(u,"alpha",Math.pow(1-f,1.8))});const d=this.layer("ember_sparks",o*1.4,_(o*Math.cos(a*.5),0,o*Math.sin(a*.5)),{flat:!0,parent:s,gamma:.8,color:r,intensity:2,distort:.02,noDepth:!0});this.at(d,t+2,t+i*1.8,(u,f)=>{this.S(u,.8+.4*O(f)),this.P(u,"erode",f*.9),this.P(u,"alpha",vt(f,.1,.6))})},frostScreen(n,t,e={}){const i=this.camera;if(!i)return;const s=ge(e.seed??4321),a=e.color||L(.62,.82,1),o=1,r=new Ut;this.root.add(r);const l=Zi("energy_noise"),c=(x,C,A,M)=>new se({uniforms:{map:k(Zi(x)),noise:k(l),color:k(a.clone()),intensity:k(M*ee),alpha:k(1),root:k(new et(C[0],C[1])),span:k(A),grow:k(0),erode:k(0),twinkle:k(0),time:k(0),phase:k(s.f()*6.283),wind:k(e.wind??1),bendDir:k(C[1]<.1&&C[0]<.1?new et(.707,-.707):new et(1,0))},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Ph,transparent:!0,depthWrite:!1,depthTest:!1,blending:si,side:Pe,toneMapped:!1}),h=new se({uniforms:{alpha:k(0),color:k(L(.01,.025,.05))},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:yv,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1}),d=new Q(new zt(1,1),h);d.renderOrder=9990,d.frustumCulled=!1,r.add(d);const u=[],f=(x,C,A,M,E)=>{const S=E==="frost_corner",U=c(E,S?[.02,.02]:[.5,0],S?1.25:.98,M===0?1.1:.75);U.uniforms.alpha.value=M===0?.92:.6;const D=new Q(new zt(1,1),U);D.renderOrder=9992+(M===0?2:0),D.frustumCulled=!1,r.add(D);const N=[0,Math.PI,-Math.PI/2,Math.PI/2][x],H=S?0:s.range(-.45,.45),Y=s.f()<.5?-1:1,J=1-Math.abs(C),X=n+(M===0?0:16)+J*30+s.range(0,6),st=s.range(26,44)*(M===0?.85:1.15);u.push({mesh:D,m:U,edge:x,s:C,size:A,rot:N+H,mirror:Y,corner:S,start:X,dur:st,ring:M})};[[0,-1],[0,1],[1,-1],[1,1]].forEach(([x,C],A)=>{f(x,C,s.range(.32,.38),0,"frost_corner");const M=u[u.length-1];M.cornerFlip=[C>0?-1:1,x===1?-1:1],M.rot=0,M.mirror=1});const v=["frost_sprig_a","frost_sprig_b","frost_sprig_c"];for(const[x,C,A,M]of[[0,.17,.08,.14],[1,.34,.13,.22]])for(let E=0;E<4;E++){const S=Math.round(2/C);for(let b=0;b<=S;b++){const R=-1+(b+(x?.5:0))/S*2+s.range(-C*.15,C*.15);if(Math.abs(R)>(E>=2?.62:.72))continue;const U=x===0&&s.f()<.35?"frost_sprig_c":v[Math.floor(s.f()*2.999)];f(E,R,s.range(A,M)*(E>=2?.9:1),x,U)}}const m=[];for(let x=0;x<9;x++){const C=new se({uniforms:{map:k(Zi("ice_crystal_star")),noise:k(l),color:k(L(.85,.95,1)),intensity:k(1.8*ee),alpha:k(1),root:k(new et(.5,.5)),span:k(.75),grow:k(0),erode:k(0),twinkle:k(0),time:k(0),phase:k(0),wind:k(0),bendDir:k(new et(1,0))},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Ph,transparent:!0,depthWrite:!1,depthTest:!1,blending:si,side:Pe,toneMapped:!1}),A=new Q(new zt(1,1),C);A.renderOrder=9998,A.frustumCulled=!1,r.add(A);const M=Math.floor(s.f()*3.999);m.push({mesh:A,m:C,e:M,s:s.range(-.9,.9),depth:s.range(.04,.16),size:s.range(.025,.05),start:n+s.range(24,60),spin:s.range(-.02,.02)})}const g=new I,p=new I,y=t+u.length*.6+34,w=(x,C,A,M)=>[[C*A,-M],[C*A,M],[-A,C*M],[A,C*M]][x];this.at({node:r},n,y,(x,C,A)=>{i.getWorldDirection(g),r.position.copy(i.position).addScaledVector(g,o),r.quaternion.copy(i.quaternion);const M=o*Math.tan((i.fov||50)*Math.PI/360),E=M*(i.aspect||1.6);d.scale.set(E*2,M*2,1),h.uniforms.alpha.value=.45*pt(n,n+30,A)*(1-pt(t,t+u.length*.6+30,A));const S=[...u].sort((b,R)=>R.start-b.start);for(const b of u){const R=b.size*M*2,U=A-b.start,D=Nt(U/b.dur,0,1),N=t+S.indexOf(b)*.6,H=Nt((A-N)/26,0,1);b.m.uniforms.grow.value=D*D*(3-2*D)*1.05,b.m.uniforms.erode.value=H,b.m.uniforms.time.value=A/ae,b.m.uniforms.twinkle.value=D>=1?.6:0,b.mesh.visible=U>0&&H<1;const Y=R*(.55+.45*O(D))*(1+.04*Math.sin(Math.min(1,D*1.2)*Math.PI)),[J,X]=w(b.edge,b.s,E,M);if(b.corner){const[st,dt]=b.cornerFlip;b.mesh.scale.set(Y*st,Y*dt,1),b.mesh.rotation.z=0;const Lt=(st>0?-E:E)+st*Y*.48,qt=(dt>0?-M:M)+dt*Y*.48;b.mesh.position.set(Lt,qt,0)}else b.mesh.scale.set(Y*b.mirror,Y,1),b.mesh.rotation.z=b.rot,p.set(0,Y*.5-Y*.04,0).applyAxisAngle(_(0,0,1),b.rot),b.mesh.position.set(J+p.x,X+p.y,0)}for(const b of m){const R=A-b.start,U=Nt(R/14,0,1),D=pt(t,t+28,A);b.mesh.visible=R>0&&D<1;const[N,H]=w(b.e,b.s,E,M),Y=[[0,1],[0,-1],[1,0],[-1,0]][b.e];b.mesh.position.set(N+Y[0]*b.depth*M,H+Y[1]*b.depth*M,.001);const J=b.size*M*2*(.2+.8*O(U))*(1+.15*Math.sin(A*.3+b.s*9));b.mesh.scale.set(J,J,1),b.mesh.rotation.z=A*b.spin,b.m.uniforms.grow.value=1.2,b.m.uniforms.erode.value=D,b.m.uniforms.alpha.value=O(U)*(1-D),b.m.uniforms.intensity.value=(1.4+1.2*Math.max(0,Math.sin(A*.25+b.s*13)))*ee}})},cut(n,t,e,i,s,a,o,r,l,c,h,d){n==="code"?this.slashArc(t,e,i,s,a,o,r,l,c,h,d):this.slashFX(null,0,0,r,{arc:{r:t,w:e,arcDeg:i,y:s,yaw0:a,tilt:o},len:(l-r)*1.1,core:c,glow:this.glow,color:h})},decal(n,t,e,i={}){const s=new se({uniforms:{map:k(Zi(n)),color:k((i.color||this.main).clone()),intensity:k((i.intensity??2)*ee),alpha:k(1),spin:k(i.spin??0),reveal:k(1),dark:k(i.dark?1:0),gamma:k(i.gamma??1)},vertexShader:i.flat===!1?sn.replace("uniform bool billboard;","const bool billboard = true;"):"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:uv,transparent:!0,depthWrite:!1,depthTest:!i.noDepth,blending:i.dark?si:be,side:Pe,toneMapped:!1}),a=new Q(new zt(t,t),s);return i.flat!==!1&&(a.rotation.x=-Math.PI/2),a.position.copy(e),a.frustumCulled=!1,i.dark&&(a.renderOrder=-2),(i.parent||this.root).add(a),{node:a,mat:s}},spikes(n,t,e={}){const i=this.beamMat(!0);i.uniforms.core_col.value.copy(e.core||this.core),i.uniforms.glow_col.value.copy(e.glow||this.main),i.uniforms.intensity.value=(e.intensity??1.8)*.7*ee;const s=new nn({color:e.solid||"#9fc4dd",metalness:.1,roughness:.15,emissive:(e.glow||this.main).clone(),emissiveIntensity:.25,flatShading:!0,transparent:!0,opacity:.88}),a=new Ut;this.root.add(a);const o=zv();for(const h of n){const d=new Q(o,s);d.frustumCulled=!1,d.position.copy(h.p),d.rotation.copy(h.tilt),d.scale.set(.001,.001,.001);const u=new Q(o,i);u.frustumCulled=!1,u.scale.set(1.12,1.03,1.12),d.add(u),a.add(d),h.mesh=d}const r=Math.min(...n.map(h=>h.t)),l=t+24;this.at({node:a,mat:i},r,l,(h,d,u)=>{const f=1-pt(t+2,t+22,u);s.opacity=.88*f,i.uniforms.alpha.value=f;for(const v of n){const m=u-v.t;if(m<0){v.mesh.visible=!1;continue}v.mesh.visible=!0;const g=m<5?O(m/5)*1.18:1.18-.18*pt(5,11,m),p=1-pt(t-1,t+18,u+v.h*1.5);v.mesh.scale.set(v.r*(.6+.4*g)*p,v.h*g*p,v.r*(.6+.4*g)*p)}});const c=[...n].sort((h,d)=>d.h-h.h).slice(0,e.breakN??6);for(const h of c){const d=h.p.clone().add(_(0,h.h*.6,0));this.shards(d,5,1.5,3.5,.1+h.h*.04,t+2,34,this.core,this.main,2.5)}},blade(n=1.5,t={}){const e=new Ut,i=new Do({matcap:Ho("steel"),transparent:!0,flatShading:!0}),s=new Do({matcap:Ho("gold"),transparent:!0,flatShading:!0}),a=new Do({matcap:Ho("leather"),transparent:!0}),o=(t.glow||this.main).clone(),r=new en({color:o.clone(),transparent:!0,blending:be,depthWrite:!1,toneMapped:!1,side:Pe}),l=.085*Math.sqrt(n/1.4),c=l*.24,h=16,d=[],u=[],f=D=>{const N=D/n,H=l*(1-.22*N);return N<.8?H:H*Math.pow(1-(N-.8)/.2,.75)};for(let D=0;D<=h;D++){const N=D/h*n,H=Math.max(5e-4,f(N)),Y=c*(H/l),J=[[H,0],[H*.42,Y],[-H*.42,Y],[-H,0],[-H*.42,-Y],[H*.42,-Y]];for(const[X,st]of J)d.push(X,-N,st)}for(let D=0;D<h;D++)for(let N=0;N<6;N++){const H=(N+1)%6,Y=D*6+N,J=D*6+H,X=(D+1)*6+N,st=(D+1)*6+H;u.push(Y,X,J,J,X,st)}for(let D=1;D<5;D++)u.push(0,D+1,D);const v=new we;v.setAttribute("position",new Xt(d,3)),v.setIndex(u),v.computeVertexNormals();const m=new Q(v,i),g=n*.62,p=new zt(l*.16,g);p.translate(0,-.12-g/2,0);const y=new Q(p,r);y.position.z=c*1.02;const w=new Q(p,r);w.position.z=-c*1.02;const x=new Nr([_(-l*4.2,-.09,0),_(-l*2.6,0,0),_(-l*.8,.02,0),_(l*.8,.02,0),_(l*2.6,0,0),_(l*4.2,-.09,0)]),C=new Q(new Ea(x,24,l*.3,6,!1),s),A=new Q(new Wn(l*1.9,l*1.1,c*3.2),s);A.position.y=0;const M=new Q(Aa(),r);M.scale.set(l*.45,l*.55,c*2.2),M.position.y=0;for(const D of[-1,1]){const N=new Q(Aa(),s);N.scale.setScalar(l*.42),N.position.set(D*l*4.25,-.1,0),e.add(N)}const E=n*.2,S=[];for(let D=0;D<=12;D++)S.push(new et(l*(.34+.06*(D%2)),D/12*E));const b=new Q(new Xr(S,8),a);b.position.y=l*.5;const R=new Q(new Xi(l*.62,6,4),s);R.scale.set(1,1.25,.8),R.position.y=l*.5+E+l*.55;for(const D of[m,y,w,C,A,M,b,R])e.add(D);e.traverse(D=>D.frustumCulled=!1),this.root.add(e);const U=[i,s,a];return{node:e,setFade:D=>{for(const N of U)N.opacity=D;r.opacity=D,e.visible=D>.01},setGlow:D=>r.color.copy(o).multiplyScalar(.5+D)}},crawlZap(n,t,e,i,s,a=.04,o=.35,r=2){const l=this.addPath([],e,e+1,i-4,i,a);l.instant=!0,l.noHead=!0,l.taper=!1;const c=new Ut;return this.root.add(c),this.at({node:c},e,i,(h,d,u)=>{const f=n(u),v=t(u),m=ge(s+Math.floor(u/r)*7919),g=[],p=10,y=f.distanceTo(v);for(let w=0;w<=p;w++){const x=f.clone().lerp(v,w/p);if(w>0&&w<p){const C=Math.sin(w/p*Math.PI)*o*Math.min(1,y/3);x.add(_(m.range(-C,C),m.range(-C,C)*.6,m.range(-C,C)))}g.push(x)}l.pts=g}),l},buildRimeTrail(){this.pal(ya),this.total=170;const n=new Nr([_(-3.5,0,2.2),_(-1.2,0,1.6),_(.8,0,-.4),_(2.2,0,-1.6),_(4.2,0,-.6)]),t=4,e=34,i=46,s=ge(2468);for(let c=0;c<i;c++){const h=c/(i-1),d=n.getPoint(h),u=qe(t,e,h);this.at(this.shape(2,s.range(.55,.9),_(d.x+s.range(-.15,.15),.02,d.z+s.range(-.15,.15)),!0,{intensity:.9,glow:this.main,core:L(.7,.85,1)}),u,150,(f,v)=>{this.S(f,.6+.4*O(v/.06)),this.P(f,"alpha",vt(v,.04,.35)*.8)})}const a=[];for(let c=0;c<26;c++){const h=s.range(.05,1),d=n.getPoint(h),u=n.getTangent(h),f=s.range(-.5,.5);a.push({p:_(d.x-u.z*f,0,d.z+u.x*f),h:s.range(.25,.7),r:s.range(.06,.13),tilt:new ci(s.range(-.5,.5),0,s.range(-.5,.5)),t:qe(t,e,h)+2})}this.spikes(a,128,{intensity:1.4,breakN:4});const o=this.shape(3,.8,n.getPoint(0).add(_(0,.5,0)),!1,{intensity:3});this.at(o,t,e,(c,h)=>{c.node.position.copy(n.getPoint(h)).add(_(0,.5,0)),this.P(c,"alpha",1-pt(.85,1,h)),this.P(c,"spin",h*3)});for(let c=0;c<8;c++){const h=c/7,d=n.getPoint(h);this.mistAt(qe(t,e,h),_(d.x,.15,d.z),6,1.8,{dense:!0,emit_r:.4,v0:.05,v1:.3,gravity:_(0,.05,0),damp:.8,size:.7,alpha:.2,c:L(.5,.62,.76),burst:.6}),this.sparksAt(qe(t,e,h),_(d.x,.4,d.z),14,1.4,{emit_r:.4,v0:.2,v1:1,gravity:_(0,-.4,0),damp:1,tex:"star",size:.06,burst:.4})}const r=n.getPoint(1);this.pop(e,r.clone().add(_(0,.8,0)),1.3,18),this.groundRing(e,r,2.6,30,{thick:.014});const l=[];for(let c=0;c<9;c++){const h=c/9*Gt;l.push({p:_(r.x+Math.cos(h)*.25,0,r.z+Math.sin(h)*.25),h:s.range(.9,1.6),r:s.range(.12,.2),tilt:new ci(Math.sin(h)*.55,0,-Math.cos(h)*.55),t:e+1+c*.4})}l.push({p:r.clone(),h:2,r:.22,tilt:new ci(0,0,0),t:e}),this.spikes(l,128,{intensity:2,breakN:6}),this.shakeAt(e,2.2),this.sparksAt(e,r.clone().add(_(0,.6,0)),60,1.3,{v0:1,v1:4,gravity:_(0,-1.5,0),damp:1.4,tex:"star",size:.07}),this.shakeAt(130,1.2),this.lightPos=r.clone().add(_(0,1.4,0)),this.dark=[[0,1],[6,.8],[e,1.25],[e+20,.9],[160,1]]},buildHoarfrostField(){this.pal(ya),this.total=245;const n=_(.8,0,0),t=30,e=ge(1357),i=this.addPath([n.clone().add(_(.3,7,0)),n.clone().add(_(0,.3,0))],16,t,t+1,t+12,.12);i.taper=!1,this.at(this.shape(1,1.8,_(n.x,.04,n.z),!0,{count:24,skip:5,thick:.005,intensity:1.6}),0,t+8,(r,l,c)=>{this.P(r,"reveal",O(l/.3)),this.P(r,"spin",c*.01),this.P(r,"alpha",vt(l,.1,.05))}),this.hold(t+1,6),this.pop(t,n.clone().add(_(0,.7,0)),2.4,20,4),this.at(this.shape(2,5,_(n.x,.02,n.z),!0,{intensity:.7,glow:this.main,core:L(.75,.88,1)}),t,200,(r,l)=>{this.S(r,.15+.85*O(l/.2)),this.P(r,"alpha",vt(l,.02,.3))});for(let r=0;r<3;r++)this.groundRing(t+r*6,n,5.6-r,40,{thick:.014-r*.004});const s=[];[[.6,7,2.2],[1.3,12,1.7],[2.1,17,1.25],[2.9,22,.9],[3.7,26,.6]].forEach(([r,l,c],h)=>{for(let d=0;d<l;d++){const u=d/l*Gt+e.range(-.15,.15)+h*.4,f=r+e.range(-.25,.25),v=.25+h*.12;s.push({p:_(n.x+Math.cos(u)*f,0,n.z+Math.sin(u)*f),h:c*e.range(.7,1.2),r:.1+c*.06,tilt:new ci(Math.sin(u)*v,0,-Math.cos(u)*v),t:t+2+h*4+e.range(0,2)})}}),s.push({p:n.clone(),h:3,r:.3,tilt:new ci(0,0,0),t:t+1});const o=178;this.spikes(s,o,{intensity:1.7,breakN:10}),this.mistAt(t+2,_(n.x,.3,n.z),34,2.6,{dense:!0,shape:"ring",emit_r:.8,radial:4.5,spread:15,v0:0,v1:.2,damp:1.3,size:1.3,alpha:.35,c:L(.6,.72,.86),burst:.9}),this.sparksAt(t,n.clone().add(_(0,.6,0)),160,1.6,{v0:2,v1:8,gravity:_(0,-3,0),damp:1.6,tex:"star",size:.07}),this.sparksAt(t+10,n.clone().add(_(0,1.4,0)),90,3,{emit_r:3.5,v0:0,v1:.3,gravity:_(0,-.15,0),damp:.3,burst:.3,tex:"star",size:.05}),this.shakeAt(t,7),this.shakeAt(t+6,2,20),this.distortRing(t,n,6,34,.03),this.pop(o+2,n.clone().add(_(0,1.2,0)),3,18,3),this.sparksAt(o+2,n.clone().add(_(0,.8,0)),200,1.4,{emit_r:2.5,v0:1,v1:5,gravity:_(0,-4,0),damp:1.2,tex:"star",size:.07}),this.shakeAt(o+2,4),this.desatTint=L(.8,.92,1.12),this.desat=[[0,0],[t,0],[t+50,.42],[o,.5],[o+55,0]],this.vignette(1,L(.72,.9,1),[[0,0],[t,0],[t+20,.35],[t+90,1],[o,1.1],[o+50,0]]),this.at(this.decal("ground_cracks",10,_(n.x,.025,n.z),{intensity:2,color:L(.6,.85,1)}),t,o+30,(r,l,c)=>{this.S(r,.3+.7*O((c-t)/14)),this.P(r,"alpha",1-pt(o,o+30,c))}),this.lightPos=n.clone().add(_(0,2,0)),this.dark=[[0,1],[10,.6],[t-1,.5],[t+1,1.45],[t+30,.9],[o+2,1.3],[o+30,1]]},buildSnowbloomField(){this.pal(ya),this.total=340;const n=16,t=3.7,e=ge(2468),i=228;this.sparksAt(2,_(0,1.3,0),30,.5,{emit_r:.9,v0:0,v1:.1,gravity:_(0,0,0),damp:.5,tex:"star",size:.05,burst:.3}),this.pop(n,_(0,.25,0),1,14,2),this.groundRing(n,_(0,0,0),t+.4,48,{thick:.01}),this.groundRing(n+8,_(0,0,0),t-.6,48,{thick:.006}),this.at(this.shape(2,t*2.2,_(0,.015,0),!0,{intensity:.22,glow:this.main,core:L(.75,.88,1)}),n,300,(v,m,g)=>{this.S(v,.1+.9*O((g-n)/60)),this.P(v,"alpha",(1-pt(i,300,g))*pt(n,n+10,g))});const s=460,a=new zt(1,1.6,1,6);a.translate(0,.8,0);const o=new Fl;o.index=a.index,o.setAttribute("position",a.getAttribute("position")),o.setAttribute("uv",a.getAttribute("uv"));const r=new Float32Array(s*3),l=new Float32Array(s*4),c=new Float32Array(s),h=[];for(let v=0;v<s;v++){const m=.35+(t-.35)*Math.pow(e.f(),.75),g=e.f()*Gt;h.push({x:Math.cos(g)*m,z:Math.sin(g)*m,r:m})}h.forEach((v,m)=>{const g=v.r/t;r.set([v.x,0,v.z],m*3),l.set([n+4+g*52+e.range(0,10),e.range(.2,.32)*(1.15-.35*g),e.f(),e.f()],m*4),c[m]=i+g*34+e.range(0,12)}),o.setAttribute("iPos",new is(r,3)),o.setAttribute("iData",new is(l,4)),o.setAttribute("iEnd",new is(c,1)),o.instanceCount=s;const d=new se({uniforms:{uFrame:k(0),uTime:k(0),uWind:k(1),intensity:k(.8*ee*2)},vertexShader:fv,fragmentShader:pv,side:Pe,toneMapped:!1}),u=new Q(o,d);u.frustumCulled=!1,this.root.add(u),this.at({node:u,mat:d},n,330,(v,m,g)=>{d.uniforms.uFrame.value=g,d.uniforms.uTime.value=g/ae,d.uniforms.uWind.value=1+.8*pt(i-20,i+40,g)});const f=(v,m,g)=>{const p=new Fl,y=new zt(1,1);p.index=y.index,p.setAttribute("position",y.getAttribute("position")),p.setAttribute("uv",y.getAttribute("uv"));const w=new Float32Array(v*3),x=new Float32Array(v*3),C=new Float32Array(v*4);for(let E=0;E<v;E++){const S=g(E);w.set(S.p,E*3),x.set(S.v,E*3),C.set(S.d,E*4)}p.setAttribute("iPos",new is(w,3)),p.setAttribute("iVel",new is(x,3)),p.setAttribute("iData",new is(C,4)),p.instanceCount=v;const A=new se({uniforms:{uFrame:k(0),uTime:k(0),uAir:k(m?1:0),intensity:k((m?1.1:.7)*ee*2),alpha:k(m?.9:.7)},vertexShader:mv,fragmentShader:gv,transparent:!0,depthWrite:!1,side:Pe,toneMapped:!1}),M=new Q(p,A);M.frustumCulled=!1,M.renderOrder=m?30:1,this.root.add(M),this.at({node:M,mat:A},0,this.total,(E,S,b)=>{A.uniforms.uFrame.value=b,A.uniforms.uTime.value=b/ae})};f(520,!1,()=>{const v=t*(.25+.95*Math.sqrt(e.f())),m=e.f()*Gt,g=n+8+v/t*50+e.range(0,10),p=i+40+v/t*30-g+e.range(0,10);return{p:[Math.cos(m)*v,.012+e.f()*.004,Math.sin(m)*v],v:[0,0,0],d:[g,p,e.range(.05,.085),e.f()]}}),f(170,!0,v=>{const m=v>60,g=t*Math.sqrt(e.f()),p=e.f()*Gt,y=m?e.range(i-10,i+50):e.range(n+20,i-20),w=Math.min(m?e.range(50,80):e.range(70,120),328-y),x=m?[e.range(.012,.03),e.range(.012,.026),e.range(-.012,.006)]:[e.range(.002,.01),e.range(.004,.012),e.range(-.006,.006)];return{p:[Math.cos(p)*g,e.range(.15,m?.4:1.2),Math.sin(p)*g],v:x,d:[y,w,e.range(.07,.11),e.f()]}}),this.sparksAt(n+30,_(0,.6,0),80,3.4,{emit_r:t*.9,v0:0,v1:.15,gravity:_(0,.05,0),damp:.3,burst:.25,tex:"star",size:.05}),this.sparksAt(i,_(0,.5,0),70,1.6,{emit_r:t*.9,v0:.1,v1:.6,gravity:_(.2,.25,0),damp:.5,burst:.5,tex:"star",size:.045}),this.mistAt(n+4,_(0,.1,0),26,4,{dense:!0,shape:"ring",emit_r:1.2,radial:2.2,spread:25,v0:0,v1:.1,damp:1.2,size:1.4,alpha:.07,c:L(.6,.72,.88),burst:.8}),this.frostScreen(n+10,i+10),this.lightPos=_(0,1.6,0),this.dark=[[0,1],[10,.8],[n+30,.7],[i+40,.7],[320,1]]},buildVesperClock(){this.pal(Pr),this.total=230;const n=_(2.2,0,0),t=2.5,e=12;this.at(this.sigil(2,6.4,_(n.x,.04,n.z),{intensity:1.7}),0,200,(r,l,c)=>{this.P(r,"reveal",O(l/.12)),this.P(r,"spin",-c*.002),this.P(r,"intensity",1.7+2.5*me(c,160,10)),this.P(r,"t",c/ae),this.P(r,"hand",-(c<70?0:Math.min(1,(c-70)/84))*(Math.PI*2)/12*11-0),this.P(r,"alpha",vt(l,.03,.15))}),this.at(this.shape(0,3,_(n.x,.045,n.z),!0,{thick:.004,intensity:1.6}),6,200,(r,l)=>this.P(r,"alpha",vt(l,.05,.15)));const i=70,s=7;for(let r=0;r<e;r++){const l=this.blade(1.5),c=-Math.PI/2+r/e*Gt,h=_(n.x+Math.cos(c)*2.2,t,n.z+Math.sin(c)*2.2),d=_(n.x+Math.cos(c)*1.1,0,n.z+Math.sin(c)*1.1),u=14+r*2.5,f=i+r*s;this.at(l,u,f+40,(m,g,p)=>{const y=O((p-u)/18),w=Math.sin(p*.08+r)*.08,x=_(n.x+Math.cos(c)*2.2*y,.2+(t-.2)*y+w,n.z+Math.sin(c)*2.2*y);if(p>=f){const C=Math.min(1,(p-f)/5);x.lerpVectors(h,d.clone().add(_(0,.75,0)),C*C)}m.node.position.copy(x),m.node.rotation.set(0,-c,p<f?Math.sin(p*.05+r)*.06:0),m.node.scale.setScalar(.4+.6*y),l.setFade(1-pt(f+20,f+40,p)),l.setGlow(.6*pt(f-14,f,p)+2.5*me(p,f+5,6))});const v=this.addPath([h.clone(),d.clone().add(_(0,.2,0))],f,f+5,f+6,f+16,.05);v.taper=!1,this.pop(f+5,d.clone().add(_(0,.3,0)),.7,10),this.groundRing(f+5,d,.9,18,{thick:.012}),this.sprayAt(f+5,d.clone().add(_(0,.1,0)),8,{v0:2,v1:5,spread:55,life:.35}),this.shakeAt(f+5,.9)}const a=i+e*s+6,o=this.blade(3.4);this.at(o,a-14,a+50,(r,l,c)=>{const h=Nt((c-(a-14))/14,0,1);r.node.position.set(n.x,9-7.4*h*h*h,n.z),r.node.scale.setScalar(1.3),o.setFade(1-pt(a+30,a+50,c)),o.setGlow(1+3*me(c,a,8))}),this.hold(a+1,6),this.pop(a,n.clone().add(_(0,.8,0)),3.6,24,4.2);for(let r=0;r<3;r++)this.groundRing(a+r*5,n,5.4-r*.8,44,{thick:.014-r*.003});this.sparksAt(a,n.clone().add(_(0,.5,0)),220,1.3,{v0:3,v1:10,gravity:_(0,-6,0),damp:2.2,size:.08}),this.sparksAt(a+2,n.clone().add(_(0,.2,0)),80,2.4,{emit_r:2.6,dir:_(0,1,0),spread:20,v0:.5,v1:1.6,gravity:_(0,.4,0),damp:.4,burst:.4,tex:"star",size:.1}),this.impactAt(a,n,2),this.dustRing(a+1,_(n.x,.2,n.z),30,1,L(.22,.19,.15),{radial:6,size:1.1,life:1.6,alpha:.45}),this.lightPos=n.clone().add(_(0,2.4,0)),this.dark=[[0,1],[12,.6],[a-1,.5],[a+1,1.45],[a+30,.9],[220,1]]},buildStormLegs(){this.pal(k0),this.total=200;const n=_(1.6,0,0),t=r=>_(n.x+Math.sin(r*.03)*.3,3+Math.sin(r*.11)*.12,n.z+Math.cos(r*.025)*.2),e=132;this.at(this.shape(3,1.4,t(0),!1,{intensity:3.4}),6,e+4,(r,l,c)=>{r.node.position.copy(t(c)),this.S(r,.4+.6*O(l/.2)+.12*Math.sin(c*.9)),this.P(r,"spin",c*.05),this.P(r,"alpha",1)}),this.at(this.shape(2,2.4,t(0),!1,{intensity:1.8}),6,e+4,(r,l,c)=>{r.node.position.copy(t(c)),this.S(r,.5+.5*O(l/.3)+.4*pt(e-30,e,c)),this.P(r,"alpha",.8)}),this.sparksAt(4,_(n.x,3,n.z),60,.6,{emit_r:2.2,radial:-6,v0:0,v1:.2,gravity:_(0,0,0),damp:.1,burst:.3,tex:"dot",size:.05});const i=ge(9090),s=8;for(let r=0;r<s;r++){const l=r/s*Gt+i.range(-.2,.2),c=i.range(1.6,2.8),h=i.f()*Gt,d=18+r*3,u=f=>{const v=l+Math.sin(f*.035+h)*.45,m=c+Math.sin(f*.05+h*2)*.5;return _(n.x+Math.cos(v)*m,.02,n.z+Math.sin(v)*m)};this.crawlZap(t,u,d,e+2,300+r*17,.04,.5,2),this.crawlZap(t,u,d+1,e+2,900+r*31,.018,.8,3),this.at(this.shape(2,.9,u(d),!0,{intensity:1.6}),d,e+2,(f,v,m)=>{const g=u(m);f.node.position.set(g.x,.03,g.z),this.S(f,.7+.3*Math.sin(m*1.3+r)),this.P(f,"alpha",vt(v,.05,.02))});for(let f=0;f<4;f++){const v=d+8+f*26+i.range(0,8);if(v>e-4)break;const m=u(v);this.sparksAt(v,_(m.x,.1,m.z),10,.4,{v0:2,v1:5,gravity:_(0,-6,0),damp:2,tex:"dot",size:.05}),this.burnCracks(500+r*9+f,4,v,v+20,v+60,.18,.025,m)}}this.hold(e+1,5);const a=this.beamMat(!1);a.uniforms.intensity.value=2.2*ee;const o=this.cyl(.35,.6,3.2,a);o.position.x=n.x,o.position.z=n.z,this.root.add(o),this.at({node:o,mat:a},e,e+26,(r,l,c)=>{const h=.3+1.4*O(l/.1)-1.2*l;this.S(r,h,1,h),this.P(r,"t",c/ae),this.P(r,"alpha",Math.pow(1-l,1.4))});for(let r=0;r<10;r++){const l=r/10*Gt;this.zap(_(n.x,.05,n.z),_(n.x+Math.cos(l)*3.4,.05,n.z+Math.sin(l)*3.4),e+1,22,4e3+r,.045,.5)}this.pop(e,_(n.x,.6,n.z),3.4,22,4);for(let r=0;r<2;r++)this.groundRing(e+r*5,n,4.8-r,40,{thick:.014-r*.004});this.sparksAt(e,_(n.x,.4,n.z),220,1,{v0:4,v1:12,gravity:_(0,-8,0),damp:2.4,size:.07}),this.impactAt(e,n,2),this.burnCracks(777,12,e,e+40,e+70,.5,.04,n),this.lightPos=_(n.x,2.6,n.z),this.dark=[[0,1],[10,.5],[e-1,.45],[e+1,1.5],[e+30,.9],[190,1]]},buildPyreStar(){this.pal(Cr),this.total=230;const n=_(1.8,0,0),t=40,e=4.4;this.sparksAt(0,_(n.x,.8,n.z),70,.6,{emit_r:2.6,radial:-6,v0:0,v1:.2,gravity:_(0,0,0),damp:.1,burst:.2,tex:"dot",size:.06});const i=this.addPath([_(n.x+.4,6.5,n.z),_(n.x,.2,n.z)],26,t,t+1,t+12,.11);i.taper=!1,this.hold(t+1,5),this.pop(t,_(n.x,.6,n.z),2.6,18,4);const s=ge(5555),a=[];for(let l=0;l<5;l++){const c=l/5*Gt-Math.PI/2;a.push(_(n.x+Math.cos(c)*e,.03,n.z+Math.sin(c)*e))}const o=(l,c,h,d)=>{const u=[];for(let f=0;f<=h;f++){const v=l.clone().lerp(c,f/h);f>0&&f<h&&v.add(_(s.range(-d,d),0,s.range(-d,d))),u.push(v)}return u},r=[];for(let l=0;l<5;l++)r.push({pts:o(_(n.x,.03,n.z),a[l],12,.12),t0:t,t1:t+12});for(let l=0;l<5;l++)r.push({pts:o(a[l],a[(l+2)%5],18,.1),t0:t+10,t1:t+30});for(const l of r){this.addPath(l.pts,l.t0,l.t1,175,215,.075,!0),this.addPath(l.pts.map(h=>h.clone().add(_(0,.005,0))),l.t0,l.t1,120,200,.32,!0).gain=.5;const c=6;for(let h=0;h<c;h++){const d=(h+.5)/c,u=Math.min(l.pts.length-1,Math.floor(d*(l.pts.length-1))),f=l.pts[u],v=qe(l.t0,l.t1,d);this.sparksAt(v,_(f.x,.05,f.z),22,.6,{streak:!0,emit_r:.3,dir:_(0,1,0),spread:12,v0:1.6,v1:3.6,gravity:_(0,1.5,0),damp:.4,burst:.05,jitter:6,size:.085,stretch:7,c0:L(1.8,1.2,.5),c1:L(1.6,.55,.1),c2:L(.9,.18,.02)}),h%2===0&&this.sparksAt(v+2,_(f.x,.1,f.z),10,1,{emit_r:.3,dir:_(0,1,0),spread:35,v0:1,v1:3,gravity:_(0,.8,0),damp:.6,burst:.1,jitter:4,tex:"dot",size:.06})}}this.at(this.decal("scorch_mark",e*2.3,_(n.x,.012,n.z),{dark:!0,color:L(.02,.01,.006)}),t,225,(l,c,h)=>{this.S(l,.4+.6*O((h-t)/12)),this.P(l,"alpha",.9*(1-pt(190,225,h)))}),this.at(this.decal("scorch_mark",e*2.3,_(n.x,.016,n.z),{intensity:2.2,gamma:3,color:L(1,.42,.08)}),t,225,(l,c,h)=>{this.S(l,.4+.6*O((h-t)/12)),this.P(l,"alpha",(.7+.3*Math.sin(h*.4))*(1-pt(170,225,h)))}),a.forEach((l,c)=>{const h=Math.atan2(-(l.z-n.z),l.x-n.x);this.slashArc(1.1,.4,150,.25,h-1.2,1.35,t+12+c,t+30+c,this.core,this.main,3),this.burstAt(t+12+c,_(l.x,.3,l.z),.6,{shake:.6})}),this.groundRing(t,n,5.5,40,{thick:.016}),this.rocks(n,16,1.5,5,.18,t,90),this.sparksAt(t,_(n.x,.4,n.z),220,1.2,{v0:4,v1:12,gravity:_(0,-8,0),damp:2.2,size:.08}),this.smokeAt(t+14,_(n.x,.4,n.z),30,2.6,L(.08,.05,.04),2.6,{alpha:.55}),this.heatHaze(t,200,_(n.x,1,n.z),7,.012),this.impactAt(t,n,2),this.shakeAt(t+2,2,50),this.vignette(0,L(1,.38,.08),[[0,0],[t,0],[t+6,1],[150,.7],[210,0]]),this.lightPos=_(n.x,1.6,n.z),this.dark=[[0,1],[10,.6],[t-1,.5],[t+1,1.45],[t+40,.95],[220,1]]},buildHeavenNeedle(){this.core=L(1,.82,.8),this.main=L(1,.15,.18),this.glow=L(.75,.02,.06),this.total=230;const n=_(2.4,0,0),t=54,e=96;this.at(this.shape(0,1.6,_(n.x,.05,n.z),!0,{thick:.01,dash:24,intensity:2.2}),0,e+6,(r,l,c)=>{this.S(r,1.8-.8*O(c/t)),this.P(r,"spin",c*.02),this.P(r,"alpha",vt(l,.05,.05))});const i=this.beamMat(!1);i.uniforms.intensity.value=2.4*ee;const s=this.cyl(.04,.04,14,i);s.position.set(n.x,0,n.z),this.root.add(s),this.at({node:s,mat:i},16,e+4,(r,l,c)=>{const h=c<t?.4+.6*pt(16,t,c):1+3.5*Math.exp(-(c-t)/6)+1.2*pt(t+10,e,c);this.S(r,h,1,h),this.P(r,"t",c/ae),this.P(r,"alpha",(c<22?(c-16)/6:1)*(1-pt(e,e+4,c)))}),this.pop(t,_(n.x,.3,n.z),1.6,14,4),this.sprayAt(t,_(n.x,.1,n.z),30,{v0:4,v1:10,spread:70,life:.4}),this.burnCracks(321,8,t,t+20,e+10,.3,.035,n),this.shakeAt(t,2.5),this.shakeAt(t+2,.8,e-t);const a=this.ink({mode:1,spread:.1,col:L(.004,0,.004),edge:L(2.2,.15,.18)}),o=new Q(new zt(4.4,4.4),a);o.rotation.x=-Math.PI/2,o.position.set(n.x,.015,n.z),o.frustumCulled=!1,this.root.add(o),this.at({node:o,mat:a},e,220,(r,l,c)=>{this.P(r,"spread",.12+.48*O((c-e)/10)-.5*pt(180,215,c)),this.P(r,"alpha",1-pt(200,220,c))}),this.at(this.shape(0,1,_(n.x,.06,n.z),!0,{thick:.02,glow_w:.14,intensity:3}),e,210,(r,l,c)=>{this.S(r,1.6+.6*O((c-e)/10)-1.8*pt(180,210,c)+.05*Math.sin(c*.5)),this.P(r,"alpha",1-pt(196,210,c))}),this.hold(e+1,5),this.pop(e,_(n.x,.4,n.z),2.8,18,4),this.distortRing(e,n,5,30,-.035),this.shakeAt(e,6),this.at(this.shape(3,1,_(n.x,.4,n.z),!1,{intensity:3.2}),e+6,205,(r,l,c)=>{r.node.position.y=.4+1.6*O((c-e-6)/40),this.S(r,.6+.1*Math.sin(c*.6)),this.P(r,"spin",c*.05),this.P(r,"alpha",1-pt(190,205,c))}),this.mistAt(e+4,_(n.x,.3,n.z),14,1.5,{dense:!0,emit_r:1.2,v0:0,v1:.3,gravity:_(0,.4,0),damp:.5,size:.8,alpha:.3,c:L(.25,.01,.04),burst:.7}),this.sparksAt(e+4,_(n.x,.2,n.z),120,2.2,{shape:"ring",emit_r:1.8,radial:-.8,v0:.5,v1:1.6,gravity:_(0,1.2,0),damp:.4,burst:.2,tex:"dot",size:.06}),this.vignette(2,L(.9,.05,.1),[[0,0],[e,0],[e+4,1],[180,.8],[215,0]]),this.lightPos=_(n.x,1.5,n.z),this.dark=[[0,1],[10,.55],[t-1,.5],[t+1,1.3],[e-1,.6],[e+1,1.35],[e+20,.6],[215,1]]},buildBloodRosary(){this.pal(Rr),this.total=170,_(0,1.2,0);const n=_(5,1,.3),t=7,e=50;this.at(this.shape(1,1.3,_(n.x,.04,n.z),!0,{count:14,skip:2,thick:.007,intensity:2.2}),30,150,(s,a,o)=>{this.P(s,"reveal",O(a/.15)),this.P(s,"spin",-o*.02),this.P(s,"alpha",vt(a,.05,.2)*(.35+.65*Nt((o-e)/(t*6+10),0,1)))});for(let s=0;s<t;s++){const a=s/t*Gt,o=4+s*3,r=e+s*6,l=u=>{const f=a+u*.08;return _(Math.cos(f)*1.1,1.2+Math.sin(f*2)*.15,Math.sin(f)*1.1)};this.at(this.shape(3,.45,l(o),!1,{intensity:3}),o,r,(u,f,v)=>{u.node.position.copy(l(v)),this.S(u,O((v-o)/8)*(.9+.1*Math.sin(v*.7+s))),this.P(u,"spin",v*.1),this.P(u,"alpha",1)});const c=this.addPath([],o,o+1,r,r+2,.03);c.instant=!0,c.noHead=!0;const h=new Ut;this.root.add(h),this.at({node:h},o,r,(u,f,v)=>{const m=[];for(let g=8;g>=0;g--)m.push(l(v-g*1.2));c.pts=m});const d=this.shot(l(r),n.clone().add(_(0,.1*Math.sin(s),.15*Math.cos(s*2))),r,9,{w:.045,head:.38,lift:.5,side:_(0,0,(s%2?1:-1)*.8)});this.pop(d,n,.7,10),this.sparksAt(d,n,14,.7,{v0:1,v1:4,gravity:_(0,-8,0),damp:.8,tex:"dot",size:.06,c0:L(1.4,.2,.25),c1:L(.6,.02,.06),c2:L(.4,.01,.04)}),this.shakeAt(d,.8)}const i=e+(t-1)*6+9;this.pop(i+2,n.clone().add(_(0,.2,0)),1.8,18,4),this.groundRing(i+2,n,2.2,30,{thick:.014}),this.sparksAt(i+2,n,80,1.2,{v0:2,v1:7,gravity:_(0,-6,0),damp:1.5,size:.07}),this.mistAt(i+3,_(n.x,.4,n.z),8,1.1,{dense:!0,emit_r:.5,v0:.2,v1:.6,damp:.8,size:.6,alpha:.28,c:L(.25,.01,.04),burst:.8}),this.hold(i+3,4),this.shakeAt(i+2,3),this.lightPos=_(2.5,1.6,0),this.dark=[[0,1],[10,.7],[i+1,.6],[i+3,1.3],[i+25,1]]},buildGemPrismHorizon(){this.pal([L(1,.94,1),L(.95,.42,.78),L(.28,.78,1)]),this.total=176;const n=_(.8,1.85,0),t=46,e=54,i=new Q(new Xi(.82,32,32),new en({color:131334,transparent:!0,opacity:1}));i.position.copy(n),i.renderOrder=2,this.root.add(i);const s=new se({uniforms:{time:k(0),alpha:k(0),intensity:k(2.3*ee)},vertexShader:"varying vec3 vN, vV; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`
        uniform float time, alpha, intensity;
        varying vec3 vN, vV;
        void main(){
          float fres = pow(1.0 - max(0.0, dot(normalize(vN), normalize(vV))), 2.8);
          float h = fres * 3.8 + time * 1.4;
          vec3 irid = 0.55 + 0.45 * cos(h + vec3(0.0, 2.094, 4.188));
          vec3 col = mix(vec3(1.0, 0.88, 0.55), irid, 0.72) * fres * intensity;
          gl_FragColor = vec4(col * alpha, fres * alpha);
        }`,transparent:!0,depthWrite:!1,blending:be,toneMapped:!1}),a=new Q(new Xi(.96,32,32),s);a.position.copy(n),this.root.add(a),this.at({node:i},2,e+26,(m,g,p)=>{const y=O(Nt((p-2)/18,0,1)),w=p>t?1-.35*pt(t,e,p):1,x=1-pt(e,e+22,p),C=Math.max(.001,y*w*(.25+.75*x));i.scale.setScalar(C),i.material.opacity=x,a.scale.setScalar(C*(1.02+.08*Math.sin(p*.4))),s.uniforms.time.value=p/ae,s.uniforms.alpha.value=y*x});const o=[],r=[{r:2.35,tube:.055,tilt:[.55,.2,.35],col:[1,.78,.35],spd:.09},{r:1.95,tube:.048,tilt:[-.8,.5,-.45],col:[.98,.32,.75],spd:-.12},{r:1.55,tube:.042,tilt:[.3,-.9,.85],col:[.25,.88,1],spd:.15}];for(let m=0;m<r.length;m++){const g=r[m],p=new se({uniforms:{time:k(0),alpha:k(0),col:k(new ht(...g.col)),intensity:k(2.2*ee)},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
          uniform float time, alpha, intensity; uniform vec3 col; varying vec2 vUv;
          void main(){
            float band = 0.45 + 0.55 * sin(vUv.x * 25.13 + time * 8.0);
            float pulse = 0.65 + 0.35 * sin(vUv.x * 6.283 - time * 4.5);
            float a = band * pulse * alpha;
            gl_FragColor = vec4(mix(col, vec3(1.0), band * 0.45) * intensity * a, a);
          }`,transparent:!0,depthWrite:!1,blending:be,toneMapped:!1}),y=new Q(new wa(g.r,g.tube,12,72),p);y.position.copy(n),this.root.add(y),o.push({mesh:y,d:g,gm:p})}this.at({node:new Ut},4,e+28,(m,g,p)=>{const y=pt(t-6,t+2,p),w=1-.38*pt(t,e,p)+.85*O(Nt((p-e)/14,0,1)),x=vt(Nt((p-4)/(e+24),0,1),.12,.25);for(const C of o)C.mesh.visible=x>.01,C.mesh.rotation.set(C.d.tilt[0]*(1-y)+Math.PI*.46*y+p*C.d.spd*(1-y),C.d.tilt[1]*(1-y)+p*C.d.spd*1.4,C.d.tilt[2]*(1-y)+.18*y),C.mesh.scale.setScalar(w),C.gm.uniforms.time.value=p/ae,C.gm.uniforms.alpha.value=x});const l=new se({uniforms:{time:k(0),alpha:k(0),intensity:k(2.1*ee)},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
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
        }`,transparent:!0,depthWrite:!1,blending:be,side:Pe,toneMapped:!1}),c=new Q(new zt(7.2,7.2),l);c.position.copy(n),c.rotation.set(-Math.PI*.44,0,.18),this.root.add(c),this.at({node:c,mat:l},t-4,152,(m,g,p)=>{const y=.35+.85*O(Nt((p-(t-4))/14,0,1))+.25*pt(e,152,p);c.scale.setScalar(y),l.uniforms.time.value=p/ae,l.uniforms.alpha.value=vt(g,.08,.32)}),this.sparksAt(2,n,85,.75,{emit_r:3.1,radial:-5.8,v0:0,v1:.4,gravity:_(0,0,0),damp:.12,burst:.25,tex:"dot",size:.055}),this.hold(e,5),this.shakeAt(e,3.8),this.distortRing(e,n,5.4,28,-.038),this.pop(e,n,3.2,20,3.2);const h=new se({uniforms:{time:k(0),alpha:k(0),intensity:k(1.9*ee)},vertexShader:"varying vec3 vN, vV, vW; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vW = (modelMatrix * vec4(position,1.0)).xyz; gl_Position = projectionMatrix * mv; }",fragmentShader:`
        uniform float time, alpha, intensity; varying vec3 vN, vV, vW;
        void main(){
          float ndv = max(0.0, dot(normalize(vN), normalize(vV)));
          float fres = pow(1.0 - ndv, 2.0);
          vec3 rainbow = 0.55 + 0.45 * cos(fres * 4.5 + vW.y * 1.8 + time * 2.5 + vec3(0.0, 2.1, 4.2));
          vec3 col = mix(rainbow * 0.6, vec3(1.0, 0.96, 1.0), fres * 0.65) * intensity;
          gl_FragColor = vec4(col * alpha, (0.55 + 0.45 * fres) * alpha);
        }`,transparent:!0,depthWrite:!1,blending:be,toneMapped:!1}),d=new ds(.32,0),u=new Ut;this.root.add(u);const f=ge(4207),v=[];for(let m=0;m<18;m++){const g=m/18*Gt+f.range(-.1,.1),p=2+m%3*.72,y=f.range(-.95,1.15),w=new Q(d,h);w.scale.set(f.range(.65,1.15),f.range(1.25,2.1),f.range(.65,1.15)),u.add(w);const x=_(n.x+Math.cos(g)*p,Math.max(.35,n.y+y),n.z+Math.sin(g)*p);if(v.push({mesh:w,a:g,rad:p,yOff:y,endPos:x,spin:f.range(-.12,.12)}),m%2===0){const C=n.clone().add(n.clone().sub(x).multiplyScalar(.85));this.addPath([x,n.clone(),C],e+12+m%6*2,e+18+m%6*2,118,146,.036)}}this.at({node:u,mat:h},e,162,(m,g,p)=>{const y=O(Nt((p-e)/18,0,1)),w=1-pt(128,160,p);h.uniforms.time.value=p/ae,h.uniforms.alpha.value=w;for(const x of v){const C=x.a+(p-e)*.012,A=x.rad*y;x.mesh.position.set(n.x+Math.cos(C)*A,Math.max(.3,n.y+x.yOff*y+Math.sin(p*.1+x.a)*.12),n.z+Math.sin(C)*A),x.mesh.rotation.set(p*x.spin,p*x.spin*1.4,C)}}),this.sparksAt(e+1,n,130,1.25,{emit_r:.5,v0:2.2,v1:8.5,gravity:_(0,-1.5,0),damp:1.5,tex:"dot",size:.06}),this.lightPos=n.clone(),this.dark=[[0,1],[10,.45],[e-1,.35],[e+1,1.45],[e+24,.65],[166,1]]},buildGemOrigamiGale(){this.pal([L(1,.96,.85),L(.98,.72,.22),L(.88,.18,.16)]),this.total=172;const n=_(1.1,.04,0),t=82,e=new we;e.setAttribute("position",new je(new Float32Array([0,0,.34,-.07,.04,0,.07,.04,0,0,0,-.32,.07,.04,0,-.07,.04,0,0,.11,.24,0,0,.34,0,.04,0]),3)),e.computeVertexNormals();const i=new we;i.setAttribute("position",new je(new Float32Array([0,.02,.14,-.44,.06,-.04,0,.02,-.16]),3)),i.computeVertexNormals();const s=new we;s.setAttribute("position",new je(new Float32Array([0,.02,.14,0,.02,-.16,.44,.06,-.04]),3)),s.computeVertexNormals();const a=new nn({color:"#fff5e4",emissive:L(.95,.62,.18),emissiveIntensity:.45,roughness:.55,side:Pe,transparent:!0,opacity:1,flatShading:!0}),o=new nn({color:"#ffe8c8",emissive:L(.95,.26,.16),emissiveIntensity:.65,roughness:.45,side:Pe,transparent:!0,opacity:1,flatShading:!0}),r=new Ut;this.root.add(r);const l=ge(5190),c=[];for(let m=0;m<42;m++){const g=new Ut,p=new Q(e,a),y=new Q(i,o),w=new Q(s,o);g.add(p,y,w);const x=l.range(.75,1.35);g.scale.setScalar(x),r.add(g),c.push({g,wL:y,wR:w,helix:m%2,a0:m/42*Gt*2,rad0:l.range(1.6,3.2),h0:l.range(.25,2.8),ph:l.range(0,Gt),flapSpd:l.range(.45,.72),burstDir:_(Math.cos(m*2.399),l.range(.2,1.1),Math.sin(m*2.399)).normalize(),burstSpd:l.range(2.2,5.4)})}this.at({node:r},2,160,(m,g,p)=>{const y=O(Nt((p-2)/14,0,1)),w=pt(t-14,t,p),x=Math.max(0,(p-t)/ae),C=1-pt(126,158,p);a.opacity=y*C,o.opacity=y*C;for(const A of c){const M=Math.sin(p*A.flapSpd+A.ph)*(.72+.25*w);if(A.wL.rotation.z=M,A.wR.rotation.z=-M,p<t){const E=A.a0+p*(.065+.05*w)+A.helix*Math.PI,S=A.rad0*(.4+.6*y)*(1-.88*w),b=.2+A.h0*(1-.55*w)+Math.sin(p*.08+A.ph)*.25+p/t*.8*(1-w),R=n.x+Math.cos(E)*S,U=n.z+Math.sin(E)*S;A.g.position.set(R,b,U);const D=-Math.sin(E)*(1-w)-Math.cos(E)*w,N=Math.cos(E)*(1-w)-Math.sin(E)*w;A.g.rotation.set(w*.6,Math.atan2(D,N),Math.sin(E)*.35)}else{const E=O(Nt(x/.85,0,1))*A.burstSpd;A.g.position.set(n.x+A.burstDir.x*E,Math.max(.12,1.15+A.burstDir.y*E-x*x*.65),n.z+A.burstDir.z*E),A.g.rotation.set(x*2.2+A.ph,x*3.1,Math.sin(x*4+A.ph)*.8)}}});const h=(m,g,p)=>{const w=[],x=[],C=[];for(let M=0;M<=96;M++){const E=M/96,S=m+E*Gt*2.2,b=g*(1.15-.55*E),R=.15+E*p,U=.34*Math.sin(E*Math.PI),D=Math.cos(S)*b,N=Math.sin(S)*b;if(w.push(D,R-U,N,D,R+U,N),x.push(E,0,E,1),M<96){const H=M*2;C.push(H,H+1,H+2,H+1,H+3,H+2)}}const A=new we;return A.setAttribute("position",new Xt(w,3)),A.setAttribute("uv",new Xt(x,2)),A.setIndex(C),A},d=new se({uniforms:{time:k(0),alpha:k(0),reveal:k(0),intensity:k(2*ee)},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
        uniform float time, alpha, reveal, intensity; varying vec2 vUv;
        void main(){
          float head = smoothstep(reveal, reveal - 0.15, vUv.x);
          float tail = smoothstep(0.0, 0.18, vUv.x);
          float edge = sin(vUv.y * 3.14159);
          float brush = 0.65 + 0.35 * sin(vUv.x * 28.0 - time * 12.0 + vUv.y * 6.0);
          float vein = exp(-pow((vUv.y - 0.5) * 7.0, 2.0));
          vec3 ink = vec3(0.06, 0.04, 0.07);
          vec3 gold = vec3(1.0, 0.74, 0.22) * intensity;
          vec3 verm = vec3(0.95, 0.2, 0.14) * intensity * 0.85;
          vec3 col = mix(ink, mix(verm, gold, vein), vein * 0.92 + 0.18);
          float a = head * tail * smoothstep(0.05, 0.45, edge) * brush * alpha;
          gl_FragColor = vec4(col, a * 0.92);
        }`,transparent:!0,depthWrite:!1,side:Pe,toneMapped:!1}),u=new Ut;u.position.set(n.x,0,n.z),u.add(new Q(h(0,2.35,3.6),d)),u.add(new Q(h(Math.PI,2.15,3.4),d)),this.root.add(u),this.at({node:u,mat:d},8,t+18,(m,g,p)=>{const y=pt(t-14,t,p);u.rotation.y=p*.075,u.scale.set(1-.72*y,1-.3*y,1-.72*y),d.uniforms.time.value=p/ae,d.uniforms.reveal.value=O(Nt((p-8)/26,0,1)),d.uniforms.alpha.value=1-pt(t-2,t+16,p)}),this.hold(t,5),this.shakeAt(t,3.5),this.distortRing(t,_(n.x,1,n.z),5,26,-.03),this.pop(t,_(n.x,1.05,n.z),2.8,18,3);const f=new se({uniforms:{time:k(0),alpha:k(0),expand:k(0),intensity:k(2*ee)},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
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
        }`,transparent:!0,depthWrite:!1,blending:be,side:Pe,toneMapped:!1}),v=new Q(new zt(7,7),f);v.rotation.x=-Math.PI/2,v.position.set(n.x,.04,n.z),this.root.add(v),this.at({node:v,mat:f},t,162,(m,g,p)=>{const y=.18+.92*O(Nt((p-t)/16,0,1));v.scale.setScalar(y),v.rotation.z=(p-t)*.012,f.uniforms.time.value=p/ae,f.uniforms.expand.value=y,f.uniforms.alpha.value=vt(g,.04,.38)}),this.sparksAt(t+1,_(n.x,1,n.z),120,1.3,{emit_r:.6,v0:2,v1:7.5,gravity:_(0,-2.5,0),damp:1.4,tex:"dot",size:.06}),this.lightPos=_(n.x,2,n.z),this.dark=[[0,1],[10,.65],[t-1,.52],[t+1,1.42],[t+26,.82],[164,1]]},buildGemAbyssalLeviathan(){this.pal([L(.88,1,.98),L(.18,1,.78),L(.05,.48,.92)]),this.total=176;const n=_(1.1,.03,0),t=34,e=88,i=new se({uniforms:{time:k(0),alpha:k(0),intensity:k(1.95*ee)},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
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
        }`,transparent:!0,depthWrite:!1,side:Pe,toneMapped:!1}),s=new Q(new zt(6.4,6.4),i);s.rotation.x=-Math.PI/2,s.position.copy(n),this.root.add(s),this.at({node:s,mat:i},2,166,(x,C,A)=>{const M=O(Nt((A-2)/18,0,1)),E=1-pt(136,166,A);s.scale.setScalar(Math.max(.01,M*(.25+.75*E))),i.uniforms.time.value=A/ae,i.uniforms.alpha.value=M*E});const a=new se({uniforms:{time:k(0),alpha:k(0),intensity:k(2*ee)},vertexShader:"varying vec3 vN, vV; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`
        uniform float time, alpha, intensity; varying vec3 vN, vV;
        void main(){
          float fres = pow(1.0 - max(0.0, dot(normalize(vN), normalize(vV))), 2.4);
          vec3 col = mix(vec3(0.15, 0.85, 1.0), vec3(0.4, 1.0, 0.85), 0.5 + 0.5 * sin(fres * 6.0 + time * 3.0)) * intensity;
          gl_FragColor = vec4(col * fres * alpha, fres * alpha);
        }`,transparent:!0,depthWrite:!1,blending:be,toneMapped:!1}),o=new Xi(.16,16,16),r=new Ut;this.root.add(r);const l=ge(6621),c=[];for(let x=0;x<16;x++){const C=new Q(o,a);C.scale.setScalar(l.range(.55,1.65)),r.add(C),c.push({m:C,a:l.range(0,Gt),r:l.range(.4,2.3),vy:l.range(.8,2.1),ph:l.range(0,3)})}this.at({node:r,mat:a},6,155,(x,C,A)=>{a.uniforms.time.value=A/ae,a.uniforms.alpha.value=vt(C,.1,.28);const M=(A-6)/ae;for(const E of c){const S=(M*E.vy+E.ph)%3.4;E.m.position.set(n.x+Math.cos(E.a+M)*E.r,S,n.z+Math.sin(E.a+M)*E.r)}});const h=new se({uniforms:{time:k(0),alpha:k(0),intensity:k(2.2*ee)},vertexShader:"varying vec3 vN, vV; varying vec2 vUv; void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`
        uniform float time, alpha, intensity; varying vec3 vN, vV; varying vec2 vUv;
        void main(){
          float fres = pow(1.0 - max(0.0, dot(normalize(vN), normalize(vV))), 1.8);
          float scaleWave = 0.55 + 0.45 * sin(vUv.y * 26.0 - time * 11.0);
          vec3 deep = vec3(0.04, 0.42, 0.88);
          vec3 bio = vec3(0.24, 1.0, 0.82);
          vec3 col = mix(deep, bio, fres * 0.75 + scaleWave * 0.35) * intensity;
          gl_FragColor = vec4(col * alpha, (0.48 + 0.52 * fres) * alpha);
        }`,transparent:!0,depthWrite:!1,blending:be,toneMapped:!1}),d=new Ut;this.root.add(d);const u=26,f=[],v=new ds(.36,1),m=new Ra(.14,.58,4);for(let x=0;x<u;x++){const C=x/(u-1),A=x===0?1.25:Math.sin(Math.pow(1-C,.75)*Math.PI*.88)*1.05+.18,M=new Ut,E=new Q(v,h);if(E.scale.set(A,A*.9,A*1.45),M.add(E),x>0&&x<u-2&&x%2===1){const S=new Q(m,h);S.position.set(0,A*.42,0),S.rotation.x=-.55,S.scale.setScalar(A*.85),M.add(S)}if(x===0){const S=new Q(m,h);S.position.set(-.22,.25,-.2),S.rotation.set(-.9,0,.35);const b=new Q(m,h);b.position.set(.22,.25,-.2),b.rotation.set(-.9,0,-.35),M.add(S,b)}d.add(M),f.push({g:M,lag:x*.032})}const g=x=>{const C=x*Gt*1.18,A=1.65*Math.sin(Nt(x,0,1)*Math.PI),M=-.9+Math.sin(Nt(x,0,1)*Math.PI)*4.55;return _(n.x+Math.cos(C)*A,M,n.z+Math.sin(C)*A)};this.at({node:d,mat:h},t-2,e+26,(x,C,A)=>{const M=(A-t)/(e-t);h.uniforms.time.value=A/ae,h.uniforms.alpha.value=1-pt(e+14,e+26,A);for(const E of f){const S=M-E.lag;if(S<-.04||S>1.06){E.g.visible=!1;continue}const b=g(S),R=g(S+.02);E.g.visible=b.y>-.35,E.g.position.copy(b),E.g.lookAt(R)}});const p=new se({uniforms:{time:k(0),alpha:k(0),intensity:k(2.1*ee)},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
        uniform float time, alpha, intensity; varying vec2 vUv;
        void main(){
          float crown = 0.5 + 0.5 * sin(vUv.x * 50.26 + time * 4.0);
          float tips = smoothstep(vUv.y, vUv.y - 0.18, 0.35 + 0.62 * crown);
          float baseFade = smoothstep(0.0, 0.15, vUv.y);
          vec3 col = mix(vec3(0.08, 0.58, 0.96), vec3(0.75, 1.0, 0.96), vUv.y * 0.8 + crown * 0.25) * intensity;
          float a = tips * baseFade * alpha;
          gl_FragColor = vec4(col * a, a * 0.9);
        }`,transparent:!0,depthWrite:!1,blending:be,side:Pe,toneMapped:!1}),y=new Je(2.3,1,2.2,40,1,!0);y.translate(0,1.1,0);const w=new Q(y,p);w.position.set(n.x,.02,n.z),this.root.add(w),this.at({node:w,mat:p},t,e+38,(x,C,A)=>{const M=A>=t&&A<t+24?(A-t)/24:-1,E=A>=e&&A<e+36?(A-e)/36:-1,S=E>=0?E:M,b=E>=0?1.35:.85;if(w.visible=S>=0,w.visible){const R=(.45+.95*O(S))*b,U=Math.sin(S*Math.PI)*1.25*b;w.scale.set(R,Math.max(.05,U),R),p.uniforms.time.value=A/ae,p.uniforms.alpha.value=Math.sin(S*Math.PI)}}),this.shakeAt(t+2,2),this.groundRing(t+1,n,3.6,28,{thick:.01}),this.hold(e,5),this.shakeAt(e,4),this.distortRing(e+1,n,5.2,28,-.032),this.pop(e,_(n.x,.65,n.z),3,20,3),this.groundRing(e+1,n,5.2,38,{thick:.014}),this.groundRing(e+8,n,3.8,34,{thick:.009}),this.sparksAt(e+1,_(n.x,.4,n.z),130,1.35,{emit_r:1.4,v0:2,v1:7.5,gravity:_(0,-5.5,0),damp:1.5,tex:"dot",size:.06}),this.lightPos=_(n.x,2.2,n.z),this.dark=[[0,1],[8,.58],[e-1,.48],[e+1,1.42],[e+28,.8],[168,1]]}});const U0={cmp_oath_cleave:{type:"slash",hits:[12],cue:"slashes"},cmp_twin_flurry:{type:"slash",hits:[7,13,19],cue:"slashes"},cmp_note_shot:{type:"arcane",hits:[22],cue:"mist"},cmp_sanctum_ward:{type:"blunt",hits:[40],cue:"holypush"},cmp_frost_bloom:{type:"frost",hits:[40],cue:"icewave"},cmp_moonwell:{type:"frost",hits:[44],cue:"orb"},cmp_moth_requiem:{type:"arcane",hits:[44],cue:"moths"},cmp_lotus_domain:{type:"arcane",hits:[44],cue:"petals"},cmp_astral_vigil:{type:"holy",hits:[30,38,47,55,64,90],cue:"rain"},cmp_penitent_maelstrom:{type:"ink",hits:[40],cue:"ink"},try_penitent_maelstrom:{type:"ink",hits:[40],cue:"ink"},cmp_shield_bash:{type:"blunt",hits:[8],cue:"holypush"},cmp_ember_bolt:{type:"fire",hits:[20],cue:"fireball"},cmp_frost_lance:{type:"frost",hits:[16],cue:"icewave"},cmp_static_chain:{type:"shock",hits:[10],cue:"bolt"},cmp_parry_flash:{type:"blunt",hits:[3],cue:"dash"},cmp_bleed_mark:{type:"slash",hits:[6],cue:"slashes"},cmp_perfect_dodge:{type:"slash",hits:[10],cue:"dash"},cmp_vow_brand:{type:"holy",hits:[34],cue:"beam"},rime_trail:{type:"frost",hits:[34],cue:"icewave"},hoarfrost_field:{type:"frost",hits:[32],cue:"icewave"},snowbloom_field:{type:"frost",hits:[16],cue:"icewave"},vesper_clock:{type:"holy",hits:[75,96,117,160],cue:"beam"},storm_legs:{type:"shock",hits:[60,100,133],cue:"bolt"},pyre_star:{type:"fire",hits:[40],cue:"fireball"},heaven_needle:{type:"crit",hits:[54,96],cue:"speed"},blood_rosary:{type:"slash",hits:[59,65,71,77,83,89,95],cue:"arrows"},gem_prism_horizon:{type:"arcane",hits:[54,70,84],cue:"orb"},gem_origami_gale:{type:"slash",hits:[34,58,82],cue:"petals"},gem_abyssal_leviathan:{type:"frost",hits:[36,88],cue:"wave"},ember_bolt:{type:"fire",hits:[20],cue:"fireball"},ember_split:{type:"fire",hits:[22],cue:"fireball"},burn_patch:{type:"fire",hits:[20],cue:"fireball"},frost_lance:{type:"frost",hits:[16],cue:"icewave"},chill_nova:{type:"frost",hits:[12],cue:"icewave"},oath_cleave:{type:"slash",hits:[12],cue:"slashes"},shield_bash:{type:"blunt",hits:[8],cue:"holypush"},vow_brand:{type:"holy",hits:[34],cue:"beam"},twin_flurry:{type:"slash",hits:[7,13,19],cue:"slashes"},backstep_knives:{type:"pierce",hits:[20,23,26],cue:"arrows"},bleed_mark:{type:"slash",hits:[6],cue:"slashes"},note_shot:{type:"arcane",hits:[22],cue:"mist"},chord_ring:{type:"arcane",hits:[8,22,36],cue:"mist"},static_chain:{type:"shock",hits:[10],cue:"bolt"},parry_flash:{type:"blunt",hits:[3],cue:"dash"},perfect_dodge:{type:"slash",hits:[10],cue:"dash"},star_verdict:{type:"holy",hits:[44],cue:"beam"},lotus_domain:{type:"arcane",hits:[44],cue:"petals"},cinder_nova:{type:"fire",hits:[36],cue:"fireball"},frost_bloom:{type:"frost",hits:[40],cue:"icewave"},crimson_waltz:{type:"slash",hits:[22,31,40,49,58,67,80],cue:"slashes"},sanctum_ward:{type:"blunt",hits:[40],cue:"holypush"},knell_thunder:{type:"shock",hits:[30,54,78],cue:"bolt"},astral_vigil:{type:"holy",hits:[30,38,47,55,64,90],cue:"rain"},moth_requiem:{type:"arcane",hits:[44],cue:"moths"},moonwell:{type:"frost",hits:[44],cue:"orb"},penitent_maelstrom:{type:"ink",hits:[40],cue:"ink"},vesper_gale:{type:"slash",hits:[30],cue:"wave"},penance_slam:{type:"blunt",hits:[36],cue:"fall"},flash_step:{type:"shock",hits:[24,44,50,56],cue:"dash",cuts:!0},ember_volley:{type:"pierce",hits:[32,38,44,50],cue:"arrows"},red_verdict:{type:"crit",hits:[40],cue:"speed"},choir_mist:{type:"arcane",hits:[44],cue:"mist"},censer_rite:{type:"smoke",hits:[36],cue:"smoke"},rift_cleave:{type:"slash",hits:[30],cue:"slashes"},rift_maw:{type:"arcane",hits:[116],cue:"orb"},rift_snap:{type:"slash",hits:[31],cue:"slashes"},judgement_cut:{type:"slash",hits:[24,30,35,40,44,48,52,70],cue:"slashes"},sky_parting:{type:"blunt",hits:[30],cue:"dash"},glass_requiem:{type:"crit",hits:[40],cue:"speed"}},Bv={slash:"รอยฟัน",blunt:"กระแทก",pierce:"ปักทะลุ + ติดไฟ",fire:"ติดไฟ (เผาต่อเนื่อง)",frost:"แช่แข็ง → แตก",shock:"ช็อตไฟฟ้า (กระตุก)",holy:"ตราศักดิ์สิทธิ์",arcane:"ตราเวท + กลีบลอยวน",ink:"คำสาปหมึก",crit:"คริติคอล",smoke:"ควันพิษ (ดาเมจต่อเนื่อง)"},Vv=n=>{var t;return Bv[(t=U0[n])==null?void 0:t.type]||""};function Lh(n,t,e){const i=document.createElement("canvas");i.width=256,i.height=128;const s=i.getContext("2d");s.font=`900 ${e?74:58}px "Noto Sans Thai", Inter, system-ui, sans-serif`,s.textAlign="center",s.textBaseline="middle",s.lineWidth=e?12:9,s.strokeStyle="rgba(10,6,8,0.95)",s.strokeText(n,128,66),s.fillStyle=t,s.fillText(n,128,66);const a=new Ei(i);return a.colorSpace=li,a}Object.assign(wi.prototype,{buildHit(n){const t=U0[n]||{type:"slash",hits:[30],cue:"slashes"},e=new wi(n,null);this.core=e.core.clone(),this.main=e.main.clone(),this.glow=e.glow.clone(),e.dispose();const i=t.type,s=t.hits,a=s[0],o=s[s.length-1];this.total=o+150;const r=ge(n.length*977+13),l=_(0,1.35,0),c=_(-.36,1.35,.05),h=_(-4.2,1.2,0);this.lightPos=_(-1.4,2.2,1.4);const d=new Ut;this.root.add(d);const u=new nn({color:"#4a3426",roughness:.85}),f=new nn({color:"#8f7a58",roughness:.95,emissive:new ht(0,0,0)}),v=(M,E,S,b,R,U=0,D=0)=>{const N=new Q(M,E);return N.position.set(S,b,R),N.rotation.set(U,0,D),d.add(N),N};v(new Je(.5,.56,.12,24),u,0,.06,0),v(new Je(.07,.08,1,10),u,0,.6,0),v(new jl(.33,.62,6,16),f,0,1.38,0),v(new Xi(.25,20,14),f,0,2.08,0),v(new Je(.05,.05,1.45,8),u,0,1.62,0,Math.PI/2),v(new wa(.335,.025,6,24),u,0,1.12,0,Math.PI/2),v(new wa(.31,.025,6,24),u,0,1.66,0,Math.PI/2);const m=f.color.clone(),g={fire:L(.16,.1,.07),frost:L(.32,.5,.75),ink:L(.12,.08,.1),smoke:L(.35,.3,.42),shock:m,holy:m,arcane:m,slash:m,blunt:m,pierce:L(.3,.2,.14),crit:m}[i]||m,p=i==="frost",y=this.core.clone(),w=new ht;this.at({node:d},0,this.total,(M,E,S)=>{let b=0,R=0;for(const D of s){const N=S-D;if(N<0)continue;const H=i==="crit"?2.2:i==="blunt"?2:1;p&&S>a+4||(b+=H*Math.exp(-N/8)*Math.cos(N*.45)),R+=Math.exp(-N/3)}i==="shock"&&S>a&&S<o+70&&(b+=(Math.sin(S*3.1)*.5+Math.sin(S*5.7)*.5)*.35*(1-(S-a)/(o+70-a))),d.position.x=Math.max(0,b)*.16,d.rotation.z=-b*.14;const U=pt(a,a+25,S)*(1-pt(this.total-50,this.total-10,S));w.copy(m).lerp(g,U),f.color.copy(w),f.emissive.copy(y).multiplyScalar(Math.min(2.5,R*1.6)),(i==="fire"||i==="pierce")&&f.emissive.add(w.setRGB(1,.35,.05).multiplyScalar(U*(.25+.12*Math.sin(S*.6)))),i==="shock"&&f.emissive.add(w.setRGB(.3,.45,1).multiplyScalar(U*(Math.sin(S*2.3)>.4?.8:.05))),i==="frost"&&f.emissive.add(w.setRGB(.04,.1,.2).multiplyScalar(U))}),this.at(this.shape(0,1.1,_(0,.04,0),!0,{thick:.004,dash:24,intensity:1.2}),0,this.total,(M,E,S)=>{this.P(M,"spin",S*.01),this.P(M,"alpha",vt(E,.05,.1)*.7)});const x=t.cue;if(x==="slashes"||x==="wave")s.forEach((M,E)=>{const S=E===s.length-1&&s.length>1;this.slashArc(S?1.6:1.1,S?.6:.42,160,1+E%3*.3,E*2.1+2.4,(E%2*2-1)*.5,M-5,M+16,this.core,this.main,3.4)}),x==="wave"&&this.sprayAt(a-6,h.clone().add(_(2,0,0)),16,{dir:_(1,.1,0),spread:10,v0:12,v1:18,life:.35,g:-1});else if(x==="fireball")this.fireBolt(h.clone(),c.clone(),a-18,18,1.2,_(0,0,.4),{head:.7,w:.1});else if(x==="arrows")s.forEach((M,E)=>this.fireBolt(h.clone().add(_(0,.2*E,0)),c.clone().add(_(0,(E-1.5)*.18,E%2*.12)),M-14,14,1.6,_(0,0,0),{head:.4,w:.05}));else if(x==="bolt")s.forEach((M,E)=>this.bolt(_(0,.4,0),M-1,M+12,6,.08,7+E));else if(x==="beam"||x==="rain")if(x==="beam"){const M=this.beamMat(!1),E=this.cyl(.35,.6,7,M);this.root.add(E),this.at({node:E,mat:M},a-4,a+46,(S,b,R)=>{const U=.3+1.1*O(b/.1)-.8*Nt((b-.2)/.8,0,1);this.S(S,U,1,U),this.P(S,"t",R/ae),this.P(S,"intensity",1.6),this.P(S,"alpha",vt(b,.05,.4))})}else s.forEach(M=>{const E=this.addPath([_(r.range(-.3,.3),6,r.range(-.3,.3)),_(0,1.6,0)],M-4,M,M+2,M+14,.04);E.taper=!1});else if(x==="icewave"||x==="orb")this.at(this.shape(0,1,_(0,.06,0),!0,{thick:.012,glow_w:.08,intensity:3}),a-20,a+2,(M,E)=>{this.S(M,5-4.3*O(E)),this.P(M,"alpha",E)}),x==="orb"&&this.sparksAt(a-24,l,70,.45,{emit_r:2.6,radial:-5.5,v0:0,v1:.2,gravity:_(0,0,0),damp:.1,burst:.3,tex:"dot",size:.06});else if(x==="holypush"||x==="fall"){const M=this.addPath([_(-.6,6.5,0),_(-.6,.5,0)],a-10,a,a+1,a+10,.14);if(M.taper=!1,x==="holypush"){const E=this.beamMat(!0);E.uniforms.hex.value=7;const S=this.cyl(0,1,1,E,!0);S.position.x=-1.6,this.root.add(S),this.at({node:S,mat:E},a-16,a+30,(b,R,U)=>{this.S(b,1.8*O(R/.3)),this.P(b,"t",U/ae),this.P(b,"alpha",vt(R,.05,.5))})}}else if(x==="ink"||x==="petals"||x==="moths"||x==="mist"||x==="smoke"){const M=x==="moths"?"moth":x==="petals"?"petal":"dot";x==="ink"||x==="smoke"||x==="mist"?this.mistAt(a-24,l,18,1.4,{dense:x!=="mist",emit_r:2.4,radial:-2,v0:0,v1:.2,gravity:_(0,0,0),damp:.2,size:1.1,alpha:.5,c:x==="ink"?L(.08,.02,.03):this.main,col2:this.glow.clone().multiplyScalar(.5),burst:.4}):this.sparksAt(a-24,l,50,.5,{emit_r:2.4,radial:-5,v0:0,v1:.3,gravity:_(0,0,0),damp:.2,burst:.3,tex:M,size:.22,spin:300})}else if(x==="dash"){const M=this.addPath([_(-4.5,1.1,.4),_(3.5,1.1,.4)],a-4,a,a+2,a+20,.1);M.taper=!1,this.bolt(_(0,.2,0),a-3,a+6,3,.05,9)}else x==="speed"&&(this.at(this.shape(6,6,l,!1,{count:110,thick:.0016,glow_w:.012,intensity:1.4}),0,a,(M,E)=>{this.P(M,"radius",.8-.55*O(E)),this.P(M,"alpha",vt(E,.25,.02)*.8)}),this.slashArc(1.8,.7,130,1.3,.3,1.25,a-4,a+20,this.core,this.main,4),this.slashArc(1.8,.7,130,1.3,3.4,-1.25,a-2,a+22,this.core,this.main,4));const C={fire:"#ffb347",pierce:"#ffb347",frost:"#9fe3ff",shock:"#b9c8ff",holy:"#ffe28a",arcane:"#f0a8ff",ink:"#ff5a5a",crit:"#ff2f4b",smoke:"#d4a8ff",slash:"#ffffff",blunt:"#ffffff"}[i];s.forEach((M,E)=>{const S=i==="crit"||t.cuts&&E===s.length-1||s.length>3&&E===s.length-1,b=c.clone().add(_(0,r.range(-.25,.3),r.range(-.15,.15)));this.at(this.shape(3,S?1.6:.9,b,!1,{intensity:S?4:3.4}),M,M+12,(Y,J)=>{this.S(Y,.5+1.2*O(J/.25)),this.P(Y,"alpha",Math.pow(1-J,1.4)),this.P(Y,"spin",J*.6)}),this.sprayAt(M,b,S?26:12,{dir:_(-1,.4,0),spread:55,v0:3,v1:S?10:7,life:.45}),this.shakeAt(M,S?5:i==="blunt"?4:1.6);const R=Math.round((S?2.6:1)*r.range(180,260)*(i==="blunt"?1.8:1)),U=(S?"!":"")+R.toLocaleString("en-US"),D=new gn({map:Lh(U,S?"#ff2f4b":C,S),transparent:!0,depthTest:!1,depthWrite:!1}),N=new Nn(D);N.renderOrder=10,this.root.add(N);const H=r.range(-.5,.5);this.at({node:N},M+1,M+60,(Y,J)=>{const X=J<.08?1.6-.6*(J/.08):1,st=(S?1.25:.8)*X;N.scale.set(st*1.4,st*.7,1),N.position.set(-.2+H*.4,2+.5*O(J)+E%3*.12,.3+H),D.opacity=1-pt(.6,1,J)}),S&&(this.hold(M+1,5),this.invert(M+1,M+1,L(1,.9,.9)))});const A=o+110;if((i==="slash"||i==="crit"||t.cuts)&&((t.cuts?s.slice(1):s).forEach((E,S)=>{const b=r.range(-.9,.9),R=i==="crit"?.75:.5,U=c.clone().add(_(-.04,r.range(-.25,.3),r.range(-.1,.1))),D=_(0,Math.sin(b)*R,Math.cos(b)*R);this.cutLine(U.clone().sub(D),U.clone().add(D),E,20,i==="crit"?.06:.045);const N=this.addPath([U.clone().sub(D.clone().multiplyScalar(.8)),U.clone().add(D.clone().multiplyScalar(.8))],E+2,E+4,E+20,A,.016);N.taper=!1,N.gain=.55,i==="crit"&&this.cutLine(U.clone().sub(_(0,D.z,-D.y)),U.clone().add(_(0,D.z,-D.y)),E+2,22,.06),this.sparksAt(E,U,16,.9,{dir:_(-.6,.6,0),spread:50,v0:1,v1:3,gravity:_(0,-6,0),damp:1,tex:"dot",size:.05,c0:L(.5,.05,.06),c1:L(.35,.03,.04),c2:L(.15,.01,.02)})}),i==="crit"&&(this.at(this.shape(7,1.3,c.clone().add(_(-.1,0,0)),!1,{thick:.006,glow_w:.04,intensity:3,noDepth:!0}),a,a+50,(E,S)=>this.P(E,"alpha",1-pt(.6,1,S))),this.shards(c,22,.6,3,.18,a+50,50,this.core,this.main,1.5))),i==="blunt"&&(this.at(this.shape(0,1,c,!1,{thick:.012,glow_w:.09,intensity:3}),a,a+22,(M,E)=>{this.S(M,.3+2.2*O(E)),this.P(M,"alpha",Math.pow(1-E,1.5))}),this.dustRing(a,_(0,.2,0),18,.5,L(.24,.2,.17),{radial:4,size:.9,life:1.4,alpha:.5}),this.rocks(_(.1,1.2,0),9,1.5,4,.08,a,70,{color:"#6b5a44",hot:L(.2,.12,.05),up0:1,up1:4}),this.at(this.shape(3,.5,_(0,2.5,0),!1,{intensity:2.4}),a+6,a+80,(M,E,S)=>{M.node.position.set(Math.cos(S*.15)*.35,2.45,Math.sin(S*.15)*.35),this.P(M,"alpha",vt(E,.1,.3))}),this.at(this.shape(3,.45,_(0,2.5,0),!1,{intensity:2.4}),a+6,a+80,(M,E,S)=>{M.node.position.set(Math.cos(S*.15+Math.PI)*.35,2.5,Math.sin(S*.15+Math.PI)*.35),this.P(M,"alpha",vt(E,.1,.3))})),i==="pierce"&&s.forEach((M,E)=>{const S=new en({color:L(1.6,.7,.2),transparent:!0}),b=new Q(new Je(.018,.018,.6,6),S);b.rotation.z=Math.PI/2+(E-1.5)*.12,b.position.copy(c).add(_(-.22,(E-1.5)*.18,E%2*.12)),this.root.add(b),this.at({node:b},M,A,(R,U)=>S.opacity=1-pt(.7,1,U))}),i==="fire"||i==="pierce"){for(let M=0;M<5;M++)this.mistAt(a+4+M*18,l.clone().add(_(0,-.2,0)),9,1.1,{emit_r:.32,spread:15,v0:.8,v1:1.6,gravity:_(0,1,0),damp:.4,size:.42,alpha:.22,c:L(.9,.28,.04),col2:L(1,.62,.15),burst:.2});this.sparksAt(a+2,l,60,2,{emit_r:.35,spread:25,v0:.6,v1:1.6,gravity:_(0,.6,0),damp:.3,burst:.05,tex:"dot",size:.05,jitter:1.5}),this.smokeAt(a+30,_(0,2.1,0),10,2.4,L(.12,.09,.08),.3,{alpha:.5}),this.heatHaze(a,A,_(0,1.8,0),1.8,.006)}if(i==="frost"){const M=this.beamMat(!0);M.uniforms.intensity.value=1.5*ee;const E=new Ut;this.root.add(E);const S=[];for(let R=0;R<22;R++){const U=r.range(.25,2.05),D=r.range(Math.PI*.5,Math.PI*1.5)+r.range(-.6,.6),N=U>1.85?.22:U<.9?.1:.32,H=new Q(Aa(),M);H.position.set(Math.cos(D)*N,U,Math.sin(D)*N),H.lookAt(_(Math.cos(D)*3,U+r.range(-.5,1),Math.sin(D)*3)),H.rotateX(Math.PI/2),E.add(H),S.push({mesh:H,h:r.range(.15,.38),t:a+2+r.f()*14})}const b=A-30;this.at({node:E,mat:M},a,b+8,(R,U,D)=>{for(const H of S){const Y=O((D-H.t)/8);H.mesh.scale.set(H.h*.35*Math.max(.001,Y),H.h*Math.max(.001,Y),H.h*.35*Math.max(.001,Y))}const N=Nt((D-b)/8,0,1);this.P(R,"alpha",(1+1.2*me(D,a+6,8))*(1-N))}),this.mistAt(a+4,l,12,2.4,{dense:!0,emit_r:.5,spread:40,v0:.1,v1:.3,gravity:_(0,-.05,0),damp:.5,size:.8,alpha:.3,c:L(.6,.8,.95),col2:L(.25,.4,.6),burst:.3}),this.shards(l,26,1,4,.12,b,50,this.core,this.main,2.5),this.sparksAt(b,l,80,1,{v0:2,v1:5,gravity:_(0,-5,0),damp:1.5,size:.06}),this.shakeAt(b,2)}if(i==="shock"){for(let M=0;M<3;M++){const E=this.addPath([],a,a+1,A-30,A-10,.025);E.instant=!0,E.noHead=!0;const S=new Ut;this.root.add(S),this.at({node:S},a,A-10,(b,R,U)=>{const D=Math.floor(U/2);if(b.step===D)return;b.step=D;const N=ge(D*41+M*7),H=[];let Y=N.range(.6,2),J=N.f()*Gt;for(let X=0;X<7;X++){J+=N.range(.3,.8),Y+=N.range(-.25,.25);const st=Y>1.85?.28:.37;H.push(_(Math.cos(J)*st+d.position.x,Nt(Y,.3,2.3),Math.sin(J)*st))}E.pts=N.f()<.75?H:[]})}this.sparksAt(a,l,50,1.8,{emit_r:.4,v0:.5,v1:2,gravity:_(0,-2,0),damp:1,burst:.1,tex:"dot",size:.04})}if(i==="holy"&&(this.at(this.shape(1,.9,l.clone().add(_(-.45,.1,0)),!1,{count:18,skip:5,thick:.007,intensity:2.6}),a,A,(M,E,S)=>{this.P(M,"reveal",O(E/.15)),this.P(M,"spin",S*.02),this.P(M,"alpha",vt(E,.02,.2))}),this.sparksAt(a,_(0,.2,0),60,2.2,{emit_r:.6,spread:12,v0:.6,v1:1.6,gravity:_(0,.3,0),damp:.2,burst:.3,tex:"star",size:.12})),i==="arcane"){this.at(this.shape(5,.8,l.clone().add(_(-.45,.15,0)),!1,{thick:.006,intensity:2.6}),a,A,(R,U,D)=>{this.P(R,"reveal",O(U/.2)),this.S(R,.8+.2*Math.cos(D*.12),1,1),this.P(R,"alpha",vt(U,.02,.25))});const M=14,E=this.sprites(M,t.cue==="moths"?"moth":"petal"),S=Array.from({length:M},()=>({a:r.f()*Gt,y:r.range(.5,2.2),r:r.range(.55,.85),w:r.range(.04,.07)})),b=new ht;this.at({node:E.node,mat:E.mat},a,A,(R,U,D)=>{for(let N=0;N<M;N++){const H=S[N],Y=H.a+D*H.w;E.pos.setXYZ(N,Math.cos(Y)*H.r+d.position.x,H.y+.1*Math.sin(D*.1+N),Math.sin(Y)*H.r),b.copy(this.main).multiplyScalar(1.8),E.col.setXYZW(N,b.r,b.g,b.b,vt(U,.1,.3)),E.par.setXYZW(N,.18,Y,1,t.cue==="moths"?.3+.7*Math.abs(Math.cos(D*.5+N)):1)}E.pos.needsUpdate=E.col.needsUpdate=E.par.needsUpdate=!0}),t.cue==="mist"&&this.mistAt(a,l,14,2.6,{emit_r:.6,v0:.1,v1:.3,damp:.5,size:.9,alpha:.4,c:this.main,col2:this.glow,burst:.4})}if(i==="ink"){const M=this.ink({mode:1,spread:.1,col:L(.03,.01,.015),edge:L(1.8,.15,.1)});M.uniforms.billboard=k(!0),M.vertexShader=sn;const E=new Q(new zt(1.4,1.4),M);E.position.copy(c).add(_(-.08,.05,0)),E.renderOrder=5,this.root.add(E),this.at({node:E,mat:M},a,A,(S,b)=>{this.P(S,"spread",.15+.5*O(b/.08)),this.P(S,"alpha",1-pt(.7,1,b))}),this.sparksAt(a+4,c,26,1.6,{emit_r:.3,dir:_(0,-1,0),spread:20,v0:.1,v1:.5,gravity:_(0,-2.5,0),damp:.5,burst:.2,tex:"dot",size:.08,mix:!0,c0:L(.05,.01,.02),c1:L(.05,.01,.02),c2:L(.05,.01,.02)}),this.smokeAt(a+6,l,8,2.4,L(.06,.015,.02),.35,{col2:L(.32,.03,.04),alpha:.5})}if(i==="smoke")for(let M=0;M<4;M++)this.smokeAt(a+M*22,l,9,2.4,L(.3,.18,.4),.5,{col2:L(.75,.45,.95),alpha:.55});if(["fire","pierce","smoke","ink"].includes(i))for(let M=1;M<=3;M++){const E=o+M*26,S=String(Math.round(r.range(30,55))),b=new gn({map:Lh(S,C,!1),transparent:!0,depthTest:!1,depthWrite:!1}),R=new Nn(b);R.renderOrder=10,this.root.add(R),this.at({node:R},E,E+45,(U,D)=>{R.scale.set(.75,.38,1),R.position.set(.25,1.9+.45*O(D),.35),b.opacity=1-pt(.55,1,D)}),this.at(this.shape(2,.9,l,!1,{intensity:1.6}),E,E+14,(U,D)=>this.P(U,"alpha",Math.sin(Math.PI*D)*.8))}this.dark=[[0,1],[a-2,.75],[a+1,1.3],[a+20,1],[this.total,1]]}});function Gv(){const n=new Ut,t=document.createElement("canvas");t.width=t.height=512;const e=t.getContext("2d"),i=ge(77);e.fillStyle="#3a3530",e.fillRect(0,0,512,512);const s=4,a=512/s;for(let h=0;h<s;h++)for(let d=0;d<s;d++){const u=46+Math.floor(i.f()*26);e.fillStyle=`rgb(${u+6},${u},${u-6})`,e.fillRect(h*a+3,d*a+3,a-6,a-6);for(let f=0;f<40;f++){const v=30+Math.floor(i.f()*40);e.fillStyle=`rgba(${v},${v-3},${v-6},0.35)`,e.fillRect(h*a+i.f()*a,d*a+i.f()*a,2+i.f()*10,2+i.f()*6)}}e.strokeStyle="rgba(15,12,10,0.6)",e.lineWidth=2;for(let h=0;h<6;h++){e.beginPath();let d=i.f()*512,u=i.f()*512;e.moveTo(d,u);for(let f=0;f<5;f++)d+=i.range(-30,30),u+=i.range(-30,30),e.lineTo(d,u);e.stroke()}const o=new Ei(t);o.colorSpace=li,o.wrapS=o.wrapT=Si,o.repeat.set(10,10),o.anisotropy=4;const r=new Q(new zt(40,40),new nn({map:o,roughness:.88,color:"#c8bcb0"}));r.rotation.x=-Math.PI/2,r.position.y=.003,n.add(r);const l=new nn({color:"#4a4440",roughness:.95,flatShading:!0});for(let h=0;h<10;h++){const d=h/10*Gt+.3,u=10+i.f()*2,f=i.f()<.3?1.5+i.f()*2:6+i.f()*2,v=new Ut;v.position.set(Math.cos(d)*u,0,Math.sin(d)*u),v.userData.pillar=!0;const m=new Q(new Je(.55,.65,f,8),l);m.position.y=f/2;const g=new Q(new Wn(1.5,.3,1.5),l);g.position.y=.15,v.add(m,g),n.add(v)}for(let h=0;h<14;h++){const d=i.f()*Gt,u=6+i.f()*6,f=new Q(new qr(.2+i.f()*.4,0),l);f.position.set(Math.cos(d)*u,.1,Math.sin(d)*u),f.rotation.set(i.f()*3,i.f()*3,0),n.add(f)}const c=new P0("#8fa4d8",1.1);return c.position.set(-6,10,4),n.add(c,new T0("#5d6482","#2a221c",.7)),n}class Hv{constructor(t){this.engine=t,this.seq=null,this.pass=new F0(Nv),t.composer.insertPass(this.pass,1),this.pass.enabled=!1,this.stage=Gv(),this.stage.visible=!1,t.scene.add(this.stage),this._v=new I,this._size=new et}get total(){return this.seq?Math.ceil(this.seq.total+this.seq.holdLen):0}load(t){return this.unload(),this.seq=new wi(t,this.engine.camera),this.engine.scene.add(this.seq.root),this.pass.enabled=!0,this.stage.visible=!0,this.total}unload(){this.seq&&this.seq.dispose(),this.seq=null,this.pass.enabled=!1,this.stage.visible=!1,this.engine.shakeOffset&&this.engine.shakeOffset.set(0,0,0)}project(t){const e=this._v.copy(t).project(this.engine.camera);return new et((e.x*.5+.5)*this._size.x,(e.y*.5+.5)*this._size.y)}evaluate(t){const e=this.seq;if(!e)return;const i=Nt(t,0,this.total),s=e.warp(i);e.tick(s);const a=e.postState(s);this.pass.uniforms.uInvert.value=a.invert,a.tint&&this.pass.uniforms.uInvTint.value.copy(a.tint);const o=this.engine;o.camera.updateMatrixWorld(),o.renderer.getDrawingBufferSize(this._size);const r=this.pass.uniforms;r.uRes.value.copy(this._size),r.uTime.value=s/ae,r.uBright.value=a.bright;let l=0;for(const m of e.rings){const g=s-m.t;if(g<0||g>m.dur||l>=8)continue;const p=g/m.dur,y=Math.max(.05,.6*m.maxR*O(p)),w=this.project(m.pos),x=this.project(m.pos.clone().add(_(y,0,0))).sub(w),C=this.project(m.pos.clone().add(_(0,0,y))).sub(w);r.uRingA.value[l].set(w.x,w.y,x.x,x.y),r.uRingB.value[l].set(C.x,C.y,.23,m.strength*Math.pow(1-p,1.2)),l++}r.uRingN.value=l;let c=0;for(const m of e.hazes){if(s<m.t0||s>m.t1||c>=4)continue;const g=(s-m.t0)/Math.max(1,m.t1-m.t0),p=this.project(m.pos),y=this.project(m.pos.clone().add(this._camRight().multiplyScalar(m.size*.5))).sub(p);r.uHaze.value[c].set(p.x,p.y,Math.max(8,y.length()),m.strength*vt(g,.1,.35)),c++}r.uHazeN.value=c;const h=o.camera.position.x,d=o.camera.position.z,u=Math.hypot(h,d)||1;for(const m of this.stage.children)if(m.userData.pillar){const g=Math.hypot(m.position.x,m.position.z)||1;m.visible=(m.position.x*h+m.position.z*d)/(g*u)<.2}const f=this._size.y;let v=0;for(const m of e.cuts){if(s<m.gap[0][0]-1||s>m.gap[m.gap.length-1][0]+1||v>=4)continue;const g=this.project(m.pos);r.uCutA.value[v].set(g.x,g.y,m.ang,m.half*f),r.uCutB.value[v].set(Ie(m.gap,s)*f,Ie(m.slide,s)*f,Ie(m.reveal,s),Ie(m.glow,s)),v++}r.uCutN.value=v,r.uRiftCol.value.copy(e.main),r.uPartA.value.set(0,0,0,0);for(const m of e.parts){if(s<m.str[0][0]||s>m.str[m.str.length-1][0])continue;const g=this.project(m.from),p=this.project(m.to),y=g.clone().add(p).multiplyScalar(.5),w=p.clone().sub(g);r.uPartA.value.set(y.x,y.y,Math.atan2(w.y,w.x),Ie(m.str,s)*f),r.uPartB.value.set(m.width*f,w.length()*.5+.05*f,Ie(m.glow,s),0)}if(r.uAberr.value=e.aberr.length?Ie(e.aberr,s):0,e.jcut){const m=e.jcut,g=this._size.x*.5,p=this._size.y*.5;let y=0;for(const w of m.lines){const x=s-w.t,C=x<0?0:Math.min(1,x/1.5)*(1+3*Math.exp(-x/3))*(1-pt(m.fade0,m.fade1,s));if(w.wa){const A=this.project(w.wa),M=this.project(w.wb);r.uJL.value[y].set(A.x,A.y,Math.atan2(M.y-A.y,M.x-A.x),C)}else r.uJL.value[y].set(g+w.x*f,p+w.y*f,w.ang,C);y++}r.uJ.value.set(s>m.fade1?0:y,Ie(m.fall,s),Ie(m.shift,s),Ie(m.desat,s))}else r.uJ.value.set(0,0,0,0);if(e.shatter){const m=this.project(e.shatter.pos);r.uShat.value.set(m.x,m.y,Ie(e.shatter.edge,s),Ie(e.shatter.prog,s)),r.uShatFall.value=e.shatter.fall?Ie(e.shatter.fall,s):0,r.uShatAlpha.value=e.shatter.alpha?Ie(e.shatter.alpha,s):1}else r.uShat.value.set(0,0,0,0),r.uShatFall.value=0;if(e.portal){const m=e.portal,g=this.project(m.pos);r.uPortA.value.set(g.x,g.y,m.ang*Math.PI/180,Ie(m.half,s)*f),r.uPortB.value.set(Ie(m.width,s)*f,Ie(m.blob,s),Ie(m.glow,s),0),r.uPortC.value.set(Ie(m.hair,s),Ie(m.radius,s)*f,0,0)}else r.uPortB.value.set(0,0,0,0);if(r.uDesat.value=e.desat?Ie(e.desat,s):0,r.uDesatTint.value.copy(e.desatTint),e.vig?(r.uVig.value.set(Ie(e.vig.keys,s),e.vig.kind,0,0),r.uVigCol.value.copy(e.vig.col),e.vig.tex&&(r.uVigTex.value=Zi(e.vig.tex))):r.uVig.value.set(0,0,0,0),o.shakeOffset){const m=a.shake*.012,g=Math.sin(i*1.91)*.6+Math.sin(i*3.37+1.3)*.4,p=Math.sin(i*2.53+.7)*.6+Math.sin(i*4.11+2.1)*.4;o.shakeOffset.copy(this._camRight().multiplyScalar(g*m)).add(this._camUp().multiplyScalar(p*m))}o.effectLight&&(o.effectLight.color.copy(e.main),o.effectLight.intensity=Math.min(60,18+a.flash*50),o.effectLight.position.copy(e.lightPos||_(0,1.3,0))),o.impactLight&&(o.impactLight.intensity=0)}_camRight(){return new I().setFromMatrixColumn(this.engine.camera.matrixWorld,0).normalize()}_camUp(){return new I().setFromMatrixColumn(this.engine.camera.matrixWorld,1).normalize()}}const ne=new ov(document.getElementById("threeContainer")),Hs=new Hv(ne);let Ii=null,rs=!1;const N0=()=>Ii?Hs.total:_t.totalFrames;let _t=B0(Xs[0]);var Fh,Ih;let $e=((Fh=_t.layers[2])==null?void 0:Fh.id)||((Ih=_t.layers[0])==null?void 0:Ih.id)||null,Is="seq",gr="all",vr="all",pa="sizeOverLife",os=!0,re=34,O0=1,z0=!0,_r=!1,as=null,va=.35,ks=!0,Hi=[];const Ws=[],zr=[];function $i(n){return JSON.parse(JSON.stringify(n))}function B0(n){return{name:n.name.replace(/\s+/g,""),fps:60,totalFrames:n.totalFrames||140,layers:n.layers.map(t=>({...$i(t),id:`L_${Math.random().toString(36).slice(2,8)}`}))}}function tn(){Ws.push($i(_t)),Ws.length>35&&Ws.shift(),zr.length=0}function fi(n,t=!1){const e=document.getElementById("toast");e.textContent=n,e.style.borderColor=t?"#ef4444":"#34d399",e.style.color=t?"#fecaca":"#d1fae5",e.classList.add("show"),clearTimeout(fi._t),fi._t=setTimeout(()=>e.classList.remove("show"),3200)}function Mi(n=!0){var e;Ii&&Wv(),document.getElementById("compTitle").value=_t.name,document.getElementById("compMeta").textContent=`COMPOSITION / ${_t.layers.length} LAYERS · ${_t.fps} FPS · ACES BLOOM (T:0.85)`;const t=document.getElementById("frameScrubber");t.max=_t.totalFrames,t.value=Math.floor(re),_t.layers.some(i=>i.id===$e)||($e=((e=_t.layers[0])==null?void 0:e.id)||null),n&&ne.rebuildLayers(_t.layers),ne.evaluate(_t.layers,re),Ta(),Ma()}function ec(n){const t=zn.find(a=>a.id===n);if(!t)return;const e=!Ii;Ii=n,Hs.load(rs?`hit:${n}`:n),ne.vfxRoot.visible=!1;const i=document.getElementById("btnHitView");i.style.display="block",i.classList.toggle("on",rs),i.textContent=rs?"✦ กลับไปดูท่า":"🎯 ดูหุ่นโดนท่านี้",e&&V0(),re=0,os=!0,document.getElementById("btnPlay").textContent="⏸ หยุด";const s=document.getElementById("frameScrubber");s.max=Hs.total,document.getElementById("compTitle").value=t.name,document.getElementById("compMeta").textContent=`SEQUENCE · ${t.th} · ${Hs.total} F @ 60 FPS`,Yv(t),vn()}function V0(){var t;const n=ne.camera.aspect<1?1.75:1;rs?(ne.camera.position.set(-2.6*n,1.5+.9*n,4.4*n),ne.controls.target.set(-.2,1.35,0)):(t=zn.find(e=>e.id===Ii))!=null&&t.small&&!String(Ii).startsWith("cmp_")?(ne.camera.position.set(2.4+3.6*n,1.4+1.6*n,6.4*n),ne.controls.target.set(2.4,1,0)):(ne.camera.position.set(6.6*n,1.9+1.5*n,10.2*n),ne.controls.target.set(0,1.9,0)),ne.controls.update()}function Wv(){document.getElementById("btnHitView").style.display="none",Ii=null,Hs.unload(),ne.vfxRoot.visible=!0}function Yv(n){document.getElementById("timelineBox").innerHTML=`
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
    </div>`}document.getElementById("btnHitView").addEventListener("click",()=>{if(!Ii)return;rs=!rs,ec(Ii),V0()});function vn(){var i,s,a;const n=document.getElementById("libraryBody"),t=(document.getElementById("libSearch").value||"").trim().toLowerCase(),e=document.getElementById("libCount");if(document.getElementById("libSearch").style.display=Is==="reference"||Is==="seq"?"none":"block",Is==="seq"){e.textContent=`${zn.length} ท่า`;const o=h=>`
      <button class="seq-card ${Ii===h.id?"selected":""}" data-seq="${h.id}" style="--acc:${h.accent}">
        <span class="seq-dot"></span>
        <span class="seq-text"><b>${h.name}</b><small>${h.th}${h.tag?` · <i>${h.tag}</i>`:""}</small></span>
      </button>`,r=zn.filter(h=>h.gemini),l=zn.filter(h=>h.small&&!h.gemini),c=zn.filter(h=>!h.small&&!h.gemini);n.innerHTML=`<div class="seq-list">
      ${r.length?`<div class="seq-head" style="color:#7dd3fc">✦ Gemini · สร้างสรรค์ใหม่ (${r.length})</div>${r.map(o).join("")}`:""}
      <div class="seq-head">ท่าเล็ก · ใช้บ่อย / การ์ดอัพเกรด (${l.length})</div>${l.map(o).join("")}
      <div class="seq-head">ท่าใหญ่ · ท่าวิวัฒน์ / ไม้ตาย (${c.length})</div>${c.map(o).join("")}
    </div>`,n.querySelectorAll("[data-seq]").forEach(h=>h.addEventListener("click",()=>ec(h.dataset.seq)));return}if(Is==="presets"){const o=Xs.filter(l=>(vr==="all"||l.group===vr)&&(!t||l.name.toLowerCase().includes(t)||l.tag.toLowerCase().includes(t)));e.textContent=`${o.length} ต้นแบบ`;const r=`<div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:8px;">
      ${Yo.map(l=>`<button class="btn sm ${vr===l.id?"active":""}" data-group="${l.id}" style="font-size:10px;padding:3px 6px;">${l.label}</button>`).join("")}
    </div>`;n.innerHTML=`${r}<div class="preset-grid">${o.map(l=>`
      <div class="preset-card" data-preset="${l.id}">
        <div class="preset-thumb" style="--glow:${l.accent}">✦</div>
        <div class="preset-name">+ ${l.name}</div>
        <div class="preset-tag">${l.tag}</div>
      </div>`).join("")}</div>`,n.querySelectorAll("[data-group]").forEach(l=>{l.addEventListener("click",()=>{vr=l.dataset.group,vn()})}),n.querySelectorAll("[data-preset]").forEach(l=>{l.addEventListener("click",()=>{var h,d;const c=Xs.find(u=>u.id===l.dataset.preset);c&&(tn(),_t=B0(c),$e=((h=_t.layers[2])==null?void 0:h.id)||((d=_t.layers[0])==null?void 0:d.id)||null,re=28,Mi(!0),fi(`โหลดพรีเซ็ต "${c.name}" (${_t.layers.length} เลเยอร์)`))})})}else if(Is==="components"){const o=Ys.filter(l=>(gr==="all"||l.cat===gr)&&(!t||l.label.toLowerCase().includes(t)||l.id.includes(t)));e.textContent=`${o.length} ชิ้นส่วน`;const r=`<div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:8px;">
      ${$0.map(l=>`<button class="btn sm ${gr===l.id?"active":""}" data-cat="${l.id}" style="font-size:10px;padding:3px 6px;">${l.label}</button>`).join("")}
    </div>`;n.innerHTML=`${r}<div class="preset-grid">${o.map(l=>`
      <div class="preset-card" data-comp="${l.id}">
        <div class="preset-thumb" style="--glow:${l.color}">${l.icon}</div>
        <div class="preset-name">+ ${l.label.split(" ")[0]}</div>
        <div class="preset-tag">${l.id}</div>
      </div>`).join("")}</div>`,n.querySelectorAll("[data-cat]").forEach(l=>{l.addEventListener("click",()=>{gr=l.dataset.cat,vn()})}),n.querySelectorAll("[data-comp]").forEach(l=>{l.addEventListener("click",()=>{const c=l.dataset.comp,h=Ys.find(u=>u.id===c);tn();const d=W(c,{name:h?h.label.split(" ")[0]:c,colorMain:(h==null?void 0:h.color)||"#ffaa33",colorGlow:(h==null?void 0:h.color)||"#ff6611",posY:c==="rune"||c==="ring"||c==="double_ring"||c==="ground_crack"?.08:c==="beam"||c==="tornado"||c==="helix_pillar"||c==="pillar_ring"||c==="ice_spikes"||c==="hex_shield"?0:1,startFrame:Math.min(Math.floor(re),_t.totalFrames-30),endFrame:Math.min(_t.totalFrames,Math.floor(re)+75)});_t.layers.push(d),$e=d.id,Mi(!0),fi(`เพิ่มเลเยอร์ "${d.name}" แล้ว`)})})}else{e.textContent="อ้างอิงรูปภาพ",n.innerHTML=`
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
    `;const o=document.getElementById("refDropZone"),r=document.getElementById("refFileInput");o.addEventListener("click",()=>r.click()),r.addEventListener("change",()=>{var d;const c=(d=r.files)==null?void 0:d[0];if(!c)return;const h=new FileReader;h.onload=()=>{as=h.result,ks=!0,Xv(as).then(u=>{Hi=u,xr(),vn(),fi("โหลดรูปอ้างอิงและดูดพาเลตต์สีแล้ว!")})},h.readAsDataURL(c)});const l=document.getElementById("refOpacitySlider");l&&l.addEventListener("input",()=>{va=Number(l.value),xr(),l.previousElementSibling.querySelector("b").textContent=`${Math.round(va*100)}%`}),(i=document.getElementById("btnToggleRefOverlay"))==null||i.addEventListener("click",()=>{ks=!ks,xr(),vn()}),(s=document.getElementById("btnClearRef"))==null||s.addEventListener("click",()=>{as=null,Hi=[],xr(),vn()}),n.querySelectorAll("[data-swatch]").forEach(c=>{c.addEventListener("click",()=>{var d;const h=_t.layers.find(u=>u.id===$e);h&&(tn(),h.colorMain=c.dataset.swatch,(d=h.colorOverLife)!=null&&d[1]&&(h.colorOverLife[1].hex=c.dataset.swatch),Mi(!0))})}),(a=document.getElementById("btnApplyPaletteAll"))==null||a.addEventListener("click",()=>{const c=_t.layers.find(h=>h.id===$e);!c||!Hi.length||(tn(),c.colorCore=Hi[0]||"#ffffff",c.colorMain=Hi[1]||Hi[0],c.colorGlow=Hi[2]||Hi[1]||Hi[0],c.colorOverLife=[{t:0,hex:c.colorCore},{t:.28,hex:c.colorMain},{t:.72,hex:c.colorGlow},{t:1,hex:Hi[3]||"#1c0b14"}],Mi(!0),fi("อัปเดต ColorOverLife จากรูปอ้างอิงแล้ว!"))})}}function xr(){const n=document.getElementById("refOverlay");as&&ks?(n.src=as,n.style.opacity=String(va),n.style.display="block"):n.style.display="none"}function Xv(n){return new Promise(t=>{const e=new Image;e.onload=()=>{const i=document.createElement("canvas");i.width=48,i.height=48;const s=i.getContext("2d");s.drawImage(e,0,0,48,48);const a=s.getImageData(0,0,48,48).data,o=new Map;for(let l=0;l<a.length;l+=4){const c=a[l],h=a[l+1],d=a[l+2],u=.299*c+.587*h+.114*d;if(u<32)continue;const f=`${Math.round(c/32)*32},${Math.round(h/32)*32},${Math.round(d/32)*32}`,v=Math.max(c,h,d)-Math.min(c,h,d);o.set(f,(o.get(f)||0)+1+v*.04+u*.015)}const r=[...o.entries()].sort((l,c)=>c[1]-l[1]).slice(0,6).map(([l])=>{const[c,h,d]=l.split(",").map(u=>Math.min(255,Number(u)));return"#"+[c,h,d].map(u=>u.toString(16).padStart(2,"0")).join("")});t(r.length?r:["#fff7cc","#ffaa33","#ff5511"])},e.src=n})}const Wo={anticipation:"#38bdf8",impact:"#fef08a",dissipation:"#fb923c"},qv={anticipation:"ANT",impact:"IMP",dissipation:"DIS"};function Ta(){const n=document.getElementById("timelineBox"),t=Math.max(1,_t.totalFrames),e=re/t*100;n.innerHTML=_t.layers.map(i=>{const s=(i.startFrame||0)/t*100,a=Math.max(2.5,((i.endFrame||60)-(i.startFrame||0))/t*100),o=i.id===$e?"selected":"",r=i.phase||"dissipation";return`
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
      `}).join(""),n.querySelectorAll("[data-layer]").forEach(i=>{i.addEventListener("click",s=>{s.target.matches("input[type='checkbox']")||($e=i.dataset.layer,Ta(),Ma())})}),n.querySelectorAll("[data-vis]").forEach(i=>{i.addEventListener("change",()=>{const s=_t.layers.find(a=>a.id===i.dataset.vis);s&&(s.visible=i.checked,ne.evaluate(_t.layers,re),Ta())})})}function $v(n,t,e){const i=n.getContext("2d"),s=n.width,a=n.height,o=e==="sizeOverLife"?2.5:1,r=10;let l=-1;const c=f=>({x:r+f.t*(s-r*2),y:a-r-Math.min(o,Math.max(0,f.v))/o*(a-r*2)}),h=(f,v)=>({t:Math.max(0,Math.min(1,(f-r)/(s-r*2))),v:Math.max(0,Math.min(o,(a-r-v)/(a-r*2)*o))}),d=()=>{const f=t[e]||[];i.clearRect(0,0,s,a),i.fillStyle="#090d16",i.fillRect(0,0,s,a),i.strokeStyle="#1c263b",i.lineWidth=1;for(let p=1;p<4;p++){const y=r+p/4*(a-r*2);i.beginPath(),i.moveTo(r,y),i.lineTo(s-r,y),i.stroke()}if(!f.length)return;const v=e==="sizeOverLife"?"#38bdf8":e==="alphaOverLife"?"#34d399":"#fb923c";i.beginPath();const m=c(f[0]);i.moveTo(m.x,a-r);for(const p of f){const y=c(p);i.lineTo(y.x,y.y)}const g=c(f[f.length-1]);i.lineTo(g.x,a-r),i.closePath(),i.fillStyle=v+"26",i.fill(),i.strokeStyle=v,i.lineWidth=2.2,i.beginPath(),f.forEach((p,y)=>{const w=c(p);y===0?i.moveTo(w.x,w.y):i.lineTo(w.x,w.y)}),i.stroke(),f.forEach((p,y)=>{const w=c(p);i.fillStyle=y===l?"#ffffff":v,i.beginPath(),i.arc(w.x,w.y,4.5,0,Math.PI*2),i.fill(),i.strokeStyle="#090d16",i.lineWidth=1.5,i.stroke()})},u=f=>{const v=n.getBoundingClientRect();return{x:(f.clientX-v.left)/v.width*s,y:(f.clientY-v.top)/v.height*a}};n.addEventListener("pointerdown",f=>{const v=u(f),m=t[e];let g=-1,p=14;m.forEach((y,w)=>{const x=c(y),C=Math.hypot(x.x-v.x,x.y-v.y);C<p&&(p=C,g=w)}),g>=0&&(l=g,n.setPointerCapture(f.pointerId),d())}),n.addEventListener("pointermove",f=>{if(l<0)return;const v=u(f),m=t[e],g=h(v.x,v.y);l===0?g.t=0:l===m.length-1?g.t=1:g.t=Math.max(m[l-1].t+.03,Math.min(m[l+1].t-.03,g.t)),m[l]={t:Number(g.t.toFixed(2)),v:Number(g.v.toFixed(2))},d(),ne.evaluate(_t.layers,re)}),n.addEventListener("pointerup",()=>{l=-1,d()}),d()}function Ma(){var o,r,l;const n=document.getElementById("inspectorBody"),t=_t.layers.find(c=>c.id===$e);if(!t){n.innerHTML='<div style="color:var(--muted);padding:12px;">เลือกเลเยอร์จากไทม์ไลน์ด้านล่าง หรือเพิ่มชิ้นส่วนจากฝั่งซ้าย</div>';return}const e=(c,h,d,u,f,v)=>`
    <div class="field">
      <div class="field-row"><span>${h}</span><b data-val="${c}">${v}</b></div>
      <input type="range" data-bind="${c}" min="${d}" max="${u}" step="${f}" value="${v}" />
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
      ${e("startFrame","Start f",0,_t.totalFrames-3,1,t.startFrame)}
      ${e("endFrame","End f",3,_t.totalFrames,1,t.endFrame)}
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
  `,$v(document.getElementById("curveCanvas"),t,pa),n.querySelectorAll("[data-curve]").forEach(c=>{c.addEventListener("click",()=>{pa=c.dataset.curve,Ma()})}),n.querySelectorAll("[data-cpre]").forEach(c=>{c.addEventListener("click",()=>{const h=Uh[c.dataset.cpre];h&&(t.sizeOverLife=$i(h.sizeOverLife),t.alphaOverLife=$i(h.alphaOverLife),t.erosionOverLife=$i(h.erosionOverLife),c.dataset.cpre==="impactFlash"&&(t.phase="impact",t.endFrame=Math.min(_t.totalFrames,(t.startFrame||0)+6)),Ma(),Ta(),ne.evaluate(_t.layers,re))})}),n.querySelectorAll("[data-cstop]").forEach(c=>{c.addEventListener("input",()=>{var d;const h=Number(c.dataset.cstop);(d=t.colorOverLife)!=null&&d[h]&&(t.colorOverLife[h].hex=c.value,h===1&&(t.colorMain=c.value)),ne.evaluate(_t.layers,re)})});const a=new Set(["type","colorCore","coreBoost","uvScrollX","uvScrollY","noiseStrength","erosionSoft","radius","count"]);n.querySelectorAll("[data-bind]").forEach(c=>{const h=c.dataset.bind,d=c.tagName==="SELECT"||c.type==="checkbox"?"change":"input";c.addEventListener(d,()=>{const u=c.type==="checkbox"?c.checked:c.type==="range"?Number(c.value):c.value;t[h]=u;const f=n.querySelector(`[data-val="${h}"]`);f&&(f.textContent=String(u)),a.has(h)&&ne.rebuildLayers(_t.layers),ne.evaluate(_t.layers,re),(h==="name"||h==="startFrame"||h==="endFrame"||h==="phase")&&Ta()})}),(o=document.getElementById("chkSubEmit"))==null||o.addEventListener("change",c=>{t.subEmitter={...s,enabled:c.target.checked},ne.rebuildLayers(_t.layers),ne.evaluate(_t.layers,re),Ma()}),(r=document.getElementById("selSubKind"))==null||r.addEventListener("change",c=>{t.subEmitter={...s,kind:c.target.value},ne.rebuildLayers(_t.layers),ne.evaluate(_t.layers,re)}),(l=document.getElementById("inpSubCount"))==null||l.addEventListener("change",c=>{t.subEmitter={...s,count:Math.max(4,Math.min(80,Number(c.target.value)||24))},ne.rebuildLayers(_t.layers),ne.evaluate(_t.layers,re)})}document.querySelectorAll(".tab").forEach(n=>{n.addEventListener("click",()=>{document.querySelectorAll(".tab").forEach(t=>t.classList.remove("active")),n.classList.add("active"),Is=n.dataset.tab,vn()})});document.getElementById("libSearch").addEventListener("input",vn);document.getElementById("compTitle").addEventListener("input",n=>_t.name=n.target.value);document.getElementById("btnAutoMix").addEventListener("click",()=>{var a,o;tn();const n=[["#fff8dc","#ffbd42","#ff5e14","#4a1208"],["#e6fcff","#66e0ff","#2563eb","#0f172a"],["#ffe6f8","#ff66d4","#9333ea","#2e1065"],["#e8fff2","#68f2a8","#fbbf24","#064e3b"]],t=n[Math.floor(Math.random()*n.length)],e=[{t:0,hex:t[0]},{t:.28,hex:t[1]},{t:.72,hex:t[2]},{t:1,hex:t[3]}],s=["spike_halo","slash","double_slash","beam","ring","rune","tornado","portal_vortex","hex_shield"].sort(()=>Math.random()-.5).slice(0,3);_t={name:`AutoMix_${Math.floor(100+Math.random()*899)}`,fps:60,totalFrames:130,layers:[W("orb",{name:"1. Anticipation",phase:"anticipation",startFrame:0,endFrame:18,colorCore:t[0],colorMain:t[1],colorOverLife:$i(e),posY:1.1,radius:.85}),W("starburst",{name:"2. Impact Flash",phase:"impact",startFrame:16,endFrame:23,colorCore:"#ffffff",colorMain:t[0],colorOverLife:$i(e),posY:1.1,radius:1.9,coreBoost:2.2}),...s.map((r,l)=>{var c;return W(r,{name:`${l+3}. ${((c=Ys.find(h=>h.id===r))==null?void 0:c.label.split(" ")[0])||r}`,phase:"dissipation",startFrame:17+l*4,endFrame:96+l*10,colorCore:t[0],colorMain:t[1],colorGlow:t[2],colorOverLife:$i(e),posY:r==="rune"||r==="ring"?.06:r==="beam"||r==="tornado"?0:1.1,subEmitter:l===0?{enabled:!0,kind:"sparks",count:28,speedMin:1.4,speedMax:3.8,sizeMin:.08,sizeMax:.22}:{enabled:!1}})})]},$e=((a=_t.layers[2])==null?void 0:a.id)||((o=_t.layers[0])==null?void 0:o.id)||null,re=28,Mi(!0),fi("สุ่มชุดสกิล 3-Phase (Anticipation → Impact → Dissolve) แล้ว!")});document.getElementById("btnReset").addEventListener("click",()=>{tn(),_t={name:"NewVfx",fps:60,totalFrames:120,layers:[]},$e=null,re=0,Mi(!0)});document.getElementById("btnUndo").addEventListener("click",()=>{Ws.length&&(zr.push($i(_t)),_t=Ws.pop(),Mi(!0))});document.getElementById("btnRedo").addEventListener("click",()=>{zr.length&&(Ws.push($i(_t)),_t=zr.pop(),Mi(!0))});const jv=["btnCamOrbit","btnCamGame","btnCamFront","btnCamTop"],$r=(n,t)=>{jv.forEach(e=>document.getElementById(e).classList.toggle("active",e===n)),ne.setCameraPreset(t)};document.getElementById("btnCamOrbit").addEventListener("click",()=>$r("btnCamOrbit","orbit"));document.getElementById("btnCamGame").addEventListener("click",()=>$r("btnCamGame","game"));document.getElementById("btnCamFront").addEventListener("click",()=>$r("btnCamFront","front"));document.getElementById("btnCamTop").addEventListener("click",()=>$r("btnCamTop","top"));document.getElementById("btnToggleGrid").addEventListener("click",n=>{_r=!_r,ne.setGridVisible(_r),n.target.textContent=_r?"ซ่อนกริด":"แสดงกริด"});document.getElementById("bloomSlider").addEventListener("input",n=>ne.setBloomStrength(n.target.value));document.getElementById("btnPlay").addEventListener("click",n=>{os=!os,n.target.textContent=os?"⏸ หยุด":"▶ เล่น"});document.getElementById("btnRestart").addEventListener("click",()=>{re=0,ne.evaluate(_t.layers,re)});document.getElementById("btnPrevF").addEventListener("click",()=>{os=!1,document.getElementById("btnPlay").textContent="▶ เล่น",re=Math.max(0,Math.floor(re)-1),ne.evaluate(_t.layers,re)});document.getElementById("btnNextF").addEventListener("click",()=>{os=!1,document.getElementById("btnPlay").textContent="▶ เล่น",re=Math.min(N0(),Math.floor(re)+1)});document.getElementById("chkLoop").addEventListener("change",n=>z0=n.target.checked);document.getElementById("selSpeed").addEventListener("change",n=>O0=Number(n.target.value));const G0=document.getElementById("selTheme");Br.forEach(n=>{const t=document.createElement("option");t.value=n.id,t.textContent=n.label,t.style.color=n.c[2],G0.appendChild(t)});G0.addEventListener("change",n=>{var e;const t=n.target.value;t&&(tn(),q0(_t,t),Mi(!0),fi(`เปลี่ยนธีมทั้งชุดเป็น "${(e=Br.find(i=>i.id===t))==null?void 0:e.label}" แล้ว (Undo ได้)`),n.target.value="")});document.getElementById("chkAnime").addEventListener("change",n=>{ne.setAnimeStep(n.target.checked),ne.evaluate(_t.layers,re)});document.getElementById("frameScrubber").addEventListener("input",n=>{re=Number(n.target.value),ne.evaluate(_t.layers,re)});document.getElementById("btnMirror").addEventListener("click",n=>{ne.mirror=!ne.mirror,n.target.classList.toggle("active",ne.mirror)});document.getElementById("btnDupLayer").addEventListener("click",()=>{const n=_t.layers.find(e=>e.id===$e);if(!n)return;tn();const t={...$i(n),id:`L_${Math.random().toString(36).slice(2,8)}`,name:`${n.name} Copy`};_t.layers.push(t),$e=t.id,Mi(!0)});document.getElementById("btnSoloLayer").addEventListener("click",()=>{const n=_t.layers.find(t=>t.id===$e);n&&(n.solo=!n.solo,document.getElementById("btnSoloLayer").classList.toggle("active",n.solo),ne.evaluate(_t.layers,re))});document.getElementById("btnDelLayer").addEventListener("click",()=>{var n;$e&&(tn(),_t.layers=_t.layers.filter(t=>t.id!==$e),$e=((n=_t.layers[0])==null?void 0:n.id)||null,Mi(!0))});function ic(n,t){const e=new Blob([t],{type:"text/plain;charset=utf-8"}),i=document.createElement("a");i.href=URL.createObjectURL(e),i.download=n,i.click(),URL.revokeObjectURL(i.href)}document.getElementById("btnSaveJson").addEventListener("click",()=>{const n=(_t.name||"vfx").replace(/[^a-zA-Z0-9_-]/g,"")||"vfx";ic(`${n}.uvfx.json`,JSON.stringify(_t,null,2)),fi(`บันทึก ${n}.uvfx.json เรียบร้อย!`)});document.getElementById("btnOpen").addEventListener("click",()=>document.getElementById("fileOpenInput").click());document.getElementById("fileOpenInput").addEventListener("change",n=>{var i;const t=(i=n.target.files)==null?void 0:i[0];if(!t)return;const e=new FileReader;e.onload=()=>{var s,a;try{tn(),_t=JSON.parse(String(e.result)),$e=((a=(s=_t.layers)==null?void 0:s[0])==null?void 0:a.id)||null,Mi(!0),fi(`เปิดไฟล์ ${t.name} สำเร็จ!`)}catch{fi("ไฟล์ JSON ไม่ถูกต้อง",!0)}},e.readAsText(t)});document.getElementById("btnExportLuau").addEventListener("click",()=>{const n=(_t.name||"CustomVfx").replace(/[^a-zA-Z0-9_]/g,"")||"CustomVfx";ic(`${n}.luau`,I0(_t)),fi(`ดาวน์โหลด ${n}.luau (พร้อม NumberSequence & ColorSequence) แล้ว!`)});document.getElementById("btnSaveRoblox").addEventListener("click",async()=>{const n=(_t.name||"CustomVfx").replace(/[^a-zA-Z0-9_]/g,"")||"CustomVfx",t=I0(_t);try{const i=await(await fetch("/api/save-roblox",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:n,luau:t})})).json();if(i.ok)fi(`⚡ ส่งเข้า ${i.file} แล้ว! Rojo ซิงค์อัตโนมัติ`);else throw new Error(i.error)}catch{ic(`${n}.luau`,t),fi(`ดาวน์โหลด ${n}.luau แทน`)}});let Dh=performance.now();function H0(n){requestAnimationFrame(H0);const t=Math.min(.05,(n-Dh)/1e3);Dh=n;const e=N0();os&&(re+=t*(Ii?60:_t.fps||60)*O0,re>e&&(re=z0?0:e),document.getElementById("frameScrubber").value=String(Math.floor(re))),document.getElementById("frameReadout").textContent=`${Math.floor(re)} / ${e} f`;const i=re/Math.max(1,e)*100;document.querySelectorAll(".tl-playhead").forEach(s=>s.style.left=`${i}%`),Ii?Hs.evaluate(re):ne.evaluate(_t.layers,re),ne.render()}vn();Mi(!0);ec((zn.find(n=>n.small)||zn[0]).id);requestAnimationFrame(H0);
