// Fourth part of the canvas theme: the parts used by the rebuilt Signal line
// boards. Ruled setting lists, tables that never break words, master and
// detail, the day bars, the signal scale, the phone menu sheet, Markdown.
export const CSS4 = `
/* ---------- panels with a header slot ---------- */
.pn2{position:relative;min-width:0;border-radius:18px;background:var(--surf);box-shadow:var(--e1);display:flex;flex-direction:column}
.pn2>.ph2{display:flex;align-items:center;gap:8px;min-height:56px;padding:6px 10px 6px 20px;border-bottom:1px solid var(--line)}
.ph2 h3{font-size:16px;font-weight:620;line-height:1.2;min-width:0}
.ph2 .sp2{margin-left:auto}
.pb2{padding:6px 20px 14px;display:flex;flex-direction:column;min-width:0}
.pb2.gap{gap:12px;padding-top:14px}
.cols{display:grid;gap:16px;align-items:start}
.cols.c84{grid-template-columns:minmax(0,2fr) minmax(300px,1fr)}.cols.c57{grid-template-columns:minmax(0,5fr) minmax(0,7fr)}.cols.c75{grid-template-columns:minmax(0,7fr) minmax(0,5fr)}.cols.c39{grid-template-columns:232px minmax(0,1fr)}.cols.c66{grid-template-columns:repeat(2,minmax(0,1fr))}
.stk{display:flex;flex-direction:column;gap:16px;min-width:0}
.toy{width:40px;height:40px;flex:none;border-radius:11px;display:grid;place-items:center;color:var(--sub)!important;transition:background .2s,color .2s}
.toy:hover{background:var(--surf-high)}
.toy[aria-pressed=true]{background:var(--primary-c);color:var(--on-primary-c)!important}
.lead{font-size:14.5px;color:var(--sub);max-width:70ch}

/* ---------- ruled settings ---------- */
.set{display:grid;grid-template-columns:minmax(0,1fr) 112px minmax(190px,282px) 40px;gap:4px 12px;align-items:center;min-height:64px;padding:8px 0}
.set+.set,.set+.sgroup{border-top:1px solid var(--line)}
.set>.ctl{display:flex;justify-content:flex-end;align-items:center;min-width:0}
.set .ctl>*{max-width:100%}
.set .pw .pv{flex:1 1 70px;padding:0 10px;letter-spacing:0}.set .pw{gap:4px 6px}.set .nm,.set .sl,.set .pw{flex:1 1 auto;min-width:0}
.set.dep{padding-left:18px;box-shadow:inset 2px 0 0 var(--line)}
.inf{width:40px;height:40px;border-radius:11px;display:grid;place-items:center;color:var(--sub)!important}
.inf:hover,.inf[aria-pressed=true]{background:var(--surf-high);color:var(--text)!important}
.sinfo{grid-column:1/-1;padding:10px 14px;border-radius:12px;background:var(--surf-low);font-size:13.5px;color:var(--sub);animation:rise .3s var(--spring) both}
.sgroup{font-size:13.5px;font-weight:600;padding:18px 0 6px}

/* ---------- tables: one line per cell, never a broken word ---------- */
.tb{display:grid;grid-template-columns:var(--t);min-width:0}
.tb>.tr{display:grid;grid-template-columns:subgrid;grid-column:1/-1;align-items:center;min-height:60px;padding:0 20px;gap:16px;border-top:1px solid var(--line);transition:background .15s;animation:rise .4s var(--spring) both;animation-delay:calc(var(--j,0) * 35ms)}
.tb>.tr.hd{min-height:40px;border-top:0;font-size:13px;color:var(--sub);animation:none}
.tb>.tr:not(.hd):hover{background:var(--surf-low)}
.tb>.tr.on{background:var(--primary-c)}
.tr>*{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tr>.act{overflow:visible;display:flex;justify-content:flex-end;gap:4px}
.tr .nmb{display:block;width:100%;text-align:left;min-height:44px;overflow:hidden;text-overflow:ellipsis}
.tr .nmb b{font-weight:600;font-size:14.5px;display:block;overflow:hidden;text-overflow:ellipsis}
.tr small{font-size:13px;color:var(--sub);display:block;overflow:hidden;text-overflow:ellipsis}
.tr .num{font-variant-numeric:tabular-nums;font-size:14px}
.ck{width:22px;height:22px;border-radius:7px;display:grid;place-items:center;box-shadow:inset 0 0 0 1.5px var(--line2);color:transparent!important;flex:none;position:relative;transition:background .2s}
.ck::before{content:'';position:absolute;inset:-11px}
.ck.on,.ck[aria-checked=true]{background:var(--primary)!important;color:var(--on-primary)!important;box-shadow:none}
.sig{display:inline-flex;align-items:flex-end;gap:2px;height:16px;vertical-align:-2px;margin-right:8px}
.sig i{width:4px;border-radius:1px;background:var(--line);height:calc(4px + var(--k) * 4px)}
.sig i.on{background:var(--good)}.sig.wk i.on{background:var(--warn)}.sig.b i.on{background:var(--bad)}
.fbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:10px 14px}
.fbar .srch{max-width:none;flex:1 1 260px}

/* ---------- bands, levels, pickers ---------- */
.bands{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-radius:18px;background:var(--surf);border:1px solid var(--line);overflow:hidden}
.bands button{text-align:left;padding:16px 20px!important;display:flex;flex-direction:column;gap:8px;border-left:1px solid var(--line)!important;transition:background .2s;position:relative}
.bands button:first-child{border-left:0!important}
.bands button:hover{background:var(--surf-low)}
.bands button[aria-pressed=true]{box-shadow:inset 0 -3px 0 var(--primary);background:var(--surf-low)}
.bands .bh{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}
.bands .disp{font-size:28px}
.air{display:flex;align-items:center;gap:10px;font-size:13px;color:var(--sub)}
.air i{flex:1;height:6px;border-radius:3px;background:linear-gradient(90deg,var(--ac,var(--primary)) var(--p),var(--surf-high) var(--p))}
.lad{display:flex;flex-direction:column}
.lad button{display:grid;grid-template-columns:28px minmax(0,1fr) auto;gap:12px;align-items:center;text-align:left;min-height:56px;padding:8px 12px!important;border-radius:12px;margin:0 -12px;transition:background .2s}
.lad button+button{box-shadow:0 -1px 0 var(--line)}
.lad button:hover{background:var(--surf-low)}
.lad button[aria-pressed=true]{background:var(--primary-c);box-shadow:none}
.lad .rd{width:22px;height:22px;border-radius:50%;box-shadow:inset 0 0 0 2px var(--line2);display:grid;place-items:center}
.lad [aria-pressed=true] .rd{box-shadow:inset 0 0 0 7px var(--primary)}
.mlist button.mrow{display:grid;grid-template-columns:28px minmax(0,1fr) auto;gap:12px;align-items:center;text-align:left;width:100%;min-height:60px;padding:8px 20px!important;border-top:1px solid var(--line)!important;transition:background .2s;position:relative}
.mlist button.mrow:first-child{border-top:0!important}
.mlist button.mrow:hover{background:var(--surf-low)}
.mlist button.mrow[aria-pressed=true]{background:var(--surf-low);box-shadow:inset 3px 0 0 var(--primary)}
.mlist .mrow .i{color:var(--sub)}.mlist .mrow[aria-pressed=true] .i{color:var(--primary)}
.mlist .t2{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ba{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) 22px minmax(0,1fr);gap:12px;align-items:center;min-height:52px;padding:8px 0;font-size:14px}
.ba+.ba{border-top:1px solid var(--line)}
.ba .old{color:var(--sub);text-decoration:line-through;text-decoration-color:var(--line2)}
.ba .new{font-weight:600}
.ba .i{color:var(--sub)}

/* ---------- the day, one bar per person ---------- */
.day{display:grid;grid-template-columns:150px minmax(0,1fr) 170px;gap:0 20px;align-items:center}
.day .hrs{grid-column:2;display:flex;justify-content:space-between;font-size:12.5px;color:var(--sub);font-variant-numeric:tabular-nums;padding:2px 0 4px}
.day .dl{display:contents}
.dbar{position:relative;height:36px;border-radius:8px;overflow:hidden;background:var(--surf-high);display:flex}
.dbar i{display:grid;place-items:center;flex:var(--f);font-style:normal;font-size:12.5px;white-space:nowrap;overflow:hidden;transform-origin:left;animation:growX .7s var(--ease) both}
.dbar .sleep{background:var(--ink);color:var(--ink-t)}.dbar .work{background:var(--surf-high);color:var(--sub)}.dbar .home{background:var(--primary-c);color:var(--on-primary-c)}
.day .now{position:absolute;top:0;bottom:0;width:2px;background:var(--tertiary);left:var(--x);z-index:1}
.day .who2{display:flex;flex-direction:column;min-height:56px;justify-content:center}
.day .st2{font-size:13.5px}

/* ---------- signal scale ---------- */
.scale{position:relative;margin:6px 0 4px;padding-left:72px}
.scale .sr{position:relative;height:58px;border-top:1px solid var(--line)}
.scale .sr>b{position:absolute;left:-72px;top:19px;font-size:14px;font-weight:600}
.scale .zone{position:absolute;inset:0 0 0 72px;display:flex}
.scale .zone i{flex:var(--f);background:var(--zc);opacity:.5}
.sd{position:absolute;top:50%;left:var(--x);transform:translate(-9px,-50%);display:flex;align-items:center;gap:14px;white-space:nowrap;font-size:13.5px;min-height:44px;border-radius:12px;padding-right:8px!important}
.sd::before{content:'';width:18px;height:18px;border-radius:50%;background:var(--primary);box-shadow:0 0 0 4px var(--surf);flex:none;animation:pop .5s var(--spring) both}
.sd.wk::before{background:var(--warn)}.sd[aria-pressed=true]::before{box-shadow:0 0 0 4px var(--surf),0 0 0 7px var(--primary)}
.sd.lft{flex-direction:row-reverse;transform:translate(calc(-100% + 9px),-50%);padding:0 0 0 8px!important}
.scax{display:flex;justify-content:space-between;padding-left:72px;font-size:12.5px;color:var(--sub);font-variant-numeric:tabular-nums}

/* ---------- stepper line, update line ---------- */
.uline{position:relative;display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));padding:8px 0 0}
.uline::before{content:'';position:absolute;left:calc(50% / var(--n));right:calc(50% / var(--n));top:26px;height:4px;border-radius:2px;background:var(--line)}
.uline::after{content:'';position:absolute;left:calc(50% / var(--n));top:26px;height:4px;border-radius:2px;background:var(--primary);width:calc((100% - 100% / var(--n)) * var(--p));transition:width .8s var(--spring)}
.uline .us{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;font-size:14px;padding:0 8px}
.uline .um{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:var(--surf);box-shadow:inset 0 0 0 2px var(--line2),0 0 0 5px var(--surf);color:var(--sub)}
.uline .done .um{background:var(--primary);color:var(--on-primary);box-shadow:0 0 0 5px var(--surf)}
.uline .now .um{box-shadow:inset 0 0 0 3px var(--primary),0 0 0 5px var(--surf);color:var(--primary);animation:breathe 1.4s infinite}
.uline .fail .um{background:var(--bad);color:#fff;box-shadow:0 0 0 5px var(--surf);animation:shake .6s both}
.uline b{font-weight:600}.uline small{display:block;font-size:13px;color:var(--sub)}
.vsteps{display:flex;flex-direction:column;position:relative}
.vsteps .vs{position:relative;display:grid;grid-template-columns:34px minmax(0,1fr);gap:12px;align-items:center;min-height:52px;text-align:left;border-radius:12px;padding:0 8px!important;width:100%}
.vsteps .vs:hover{background:var(--surf-low)}
.vsteps .vs[aria-current=step]{background:var(--surf-low)}
.vsteps .vs+.vs::after{content:'';position:absolute;left:24px;top:-12px;height:24px;width:2px;background:var(--line2)}
.vsteps .vm{position:relative;z-index:1;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-weight:600;font-size:14px;background:var(--surf);box-shadow:inset 0 0 0 2px var(--line2);color:var(--sub)}
.vs.done .vm{background:var(--primary);color:var(--on-primary);box-shadow:none}
.vs[aria-current=step] .vm{box-shadow:inset 0 0 0 3px var(--primary);color:var(--text)}

/* ---------- change history ---------- */
.hday{font-size:13.5px;font-weight:600;padding:16px 20px 6px;color:var(--sub)}
.hrow{display:grid;grid-template-columns:52px 14px minmax(0,1fr) auto;gap:14px;align-items:center;min-height:60px;padding:6px 14px 6px 20px!important;width:100%;text-align:left;position:relative;transition:background .2s}
.hrow:hover{background:var(--surf-low)}
.hrow[aria-pressed=true]{background:var(--surf-low);box-shadow:inset 3px 0 0 var(--primary)}
.hrow .tm{font-size:13.5px;font-variant-numeric:tabular-nums;color:var(--sub)}
.hrow .pt{width:12px;height:12px;border-radius:50%;background:var(--primary);box-shadow:0 0 0 4px var(--surf);position:relative;z-index:1}
.hrow .pt.u{background:var(--surf);box-shadow:inset 0 0 0 2px var(--line2),0 0 0 4px var(--surf)}.hrow .pt.b{background:var(--bad)}
.hrow::after{content:'';position:absolute;left:91px;top:0;bottom:0;width:2px;background:var(--line)}

/* ---------- navigation states, schematic ---------- */
.frame2{border-radius:18px;overflow:hidden;box-shadow:var(--e1);background:var(--bg);display:grid;min-width:0}
.frame2 .mx.rail{min-height:0}
.fkit{padding:14px 18px;display:flex;flex-direction:column;gap:10px;min-width:0}
.fkit .sk0{height:var(--h,12px);border-radius:6px;background:var(--surf-high);width:var(--w,100%)}
.dock2{display:flex;align-items:stretch;height:44px;background:var(--ink);color:var(--ink-t);padding:0 6px;gap:2px;overflow:hidden}
.dock2 .dt2{display:flex;align-items:center;gap:8px;padding:0 6px 0 12px;font-size:13.5px;white-space:nowrap;position:relative;border-radius:10px 10px 0 0;color:var(--ink-s)}
.dock2 .dt2::before{content:'';position:absolute;left:8px;right:8px;top:0;height:3px;border-radius:0 0 3px 3px;background:var(--gc)}
.dock2 .dt2.on{background:var(--bg);color:var(--text);font-weight:600}
.dock2 .rib{width:30px;height:30px;align-self:center}
.dock2 .dt2.on .rib{color:var(--sub)!important}
.catg{columns:3;column-gap:28px}
.catg section{break-inside:avoid;margin-bottom:18px}
.catg h4{display:flex;align-items:center;gap:8px;font-size:14px;font-weight:620;min-height:36px}
.catg .ci{display:flex;align-items:center;gap:10px;min-height:40px;width:100%;text-align:left;font-size:14px;border-radius:10px;padding:0 8px!important;margin:0 -8px;color:var(--text)!important;text-decoration:none}
.catg .ci:hover{background:var(--surf-low)}
.catg .ci .i{color:var(--sub)}
.catg .ci small{margin-left:auto;font-size:12.5px;color:var(--sub)}
.tpos{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.tpos button{display:flex;flex-direction:column;gap:8px;align-items:center;padding:12px!important;border-radius:14px;box-shadow:inset 0 0 0 1px var(--line);font-size:14px}
.tpos button[aria-pressed=true]{box-shadow:inset 0 0 0 2px var(--primary);background:var(--primary-c)}
.tpos .sch{width:100%;max-width:170px;aspect-ratio:1.6;border-radius:8px;background:var(--surf-high);display:grid;grid-template-columns:24% 1fr 14%;grid-template-rows:18% 1fr 18%;overflow:hidden}
.tpos .sch i{background:var(--ink);grid-area:1/1/4/2}.tpos .sch u{background:var(--primary)}

/* ---------- command palette, floating traffic ---------- */
.pal{border-radius:18px;background:var(--surf);box-shadow:var(--e3);overflow:hidden}
.pal .srch{box-shadow:none;border-radius:0;max-width:none;width:100%;border-bottom:1px solid var(--line);height:56px;font-size:15px;color:var(--text)}
.pal .mi.on{background:var(--primary-c)}
.pal .pbody{padding:6px}
.float{width:280px;border-radius:18px;background:var(--ink);color:var(--ink-t);padding:12px 16px;box-shadow:var(--e3)}
.float .disp{font-size:30px}.float .rowx{gap:18px}
.float small{color:var(--ink-s);font-size:13px}
.pb2 .spark,.pn2 .spark{color:var(--primary)}
.float .ch .gr{display:none}

/* ---------- full takeover, one line of truth ---------- */
.take.st{background:var(--ink);color:var(--ink-t);text-align:left;place-items:center;padding:64px}
.take.st .tki{align-items:stretch;gap:26px;width:min(980px,100%);max-width:none}
.take.st .tkh{font-size:72px;font-weight:650;font-stretch:88%;text-transform:none;letter-spacing:-.02em;line-height:1;text-align:left;text-wrap:balance}
.take.st p{font-size:17px;color:var(--ink-s);max-width:62ch}
.take.st.bad p,.take.st.bad .facts small,.take.st.bad .t2{color:rgb(255 255 255 / .86)}
.take.st.bad{background:oklch(.27 .075 22)}
.tkline{position:relative;height:64px}
.tkline svg{width:100%;height:64px;overflow:visible}
.tkline .a{fill:none;stroke:rgb(255 255 255 / .2);stroke-width:6;stroke-linecap:round}
.tkline .b{fill:none;stroke:var(--ink-p);stroke-width:6;stroke-linecap:round;stroke-dasharray:1;animation:draw 1.1s var(--ease) both .15s}
.take.st.bad .tkline .b{stroke:#ff8f7a}
.tkline circle{fill:var(--ink);stroke:var(--ink-p);stroke-width:4;animation:pop .5s var(--spring) both 1s;transform-box:fill-box;transform-origin:center}
.take.st.bad .tkline circle{fill:oklch(.27 .075 22);stroke:#ff8f7a}
.take.st.bad .tkh{animation:shake .6s both .2s}
.facts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-top:1px solid rgb(255 255 255 / .2)}
.facts div{padding:14px 18px 0 0;font-size:16px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.facts small{display:block;font-size:13.5px;color:var(--ink-s)}
.take.st .term{background:rgb(0 0 0 / .32);color:#fff}

/* ---------- feature inventory ---------- */
.inv{display:grid;grid-template-columns:118px minmax(0,1.1fr) minmax(0,1.6fr);gap:0 18px;align-items:center;min-height:52px;padding:8px 20px;border-top:1px solid var(--line);font-size:14px}
.inv .s0{display:inline-flex;align-items:center;gap:8px;font-size:13.5px}
.inv .s0 svg{width:16px;height:16px}
.inv .miss{color:var(--sub)}
.total{display:flex;height:14px;border-radius:7px;overflow:hidden;gap:2px}
.total i{flex:var(--f);background:var(--tc);transform-origin:left;animation:growX .9s var(--ease) both}
.stp3{display:inline-block;width:11px;height:11px;border-radius:3px;background:var(--tc);margin-right:8px;vertical-align:-1px}

/* ---------- data folders ---------- */
.fold{display:grid;grid-template-columns:40px minmax(0,1fr) auto;gap:14px;align-items:center;min-height:64px;padding:10px 0}
.fold+.fold{border-top:1px solid var(--line)}
.path{font-family:ui-monospace,Consolas,monospace;font-size:13px;padding:8px 12px;border-radius:10px;background:var(--surf-low);overflow-wrap:anywhere}
.graph{display:flex;flex-direction:column}
.graph .g1{display:grid;grid-template-columns:20px 70px minmax(0,1fr) auto;gap:12px;align-items:center;min-height:44px;font-size:14px;position:relative}
.graph .g1::before{content:'';grid-column:1;grid-row:1;width:12px;height:12px;border-radius:50%;background:var(--primary);z-index:1}
.graph .g1+.g1::after{content:'';position:absolute;left:5px;top:-16px;height:32px;width:2px;background:var(--line2)}
.graph code{font-family:ui-monospace,Consolas,monospace;font-size:13px;color:var(--sub)}

/* ---------- rendered Markdown ---------- */
.md{font-size:15px;line-height:1.6;max-width:72ch}
.md>*+*{margin-top:12px!important}
.md h1{font-size:26px;font-weight:650;line-height:1.2}.md h2{font-size:19px;font-weight:640;padding-top:8px}.md h3{font-size:16px;font-weight:620}
.md ul{margin:0;padding-left:22px}.md li+li{margin-top:4px}
.md code{font-family:ui-monospace,Consolas,monospace;font-size:13px;padding:2px 6px;border-radius:6px;background:var(--surf-high)}
.md pre{margin:0;font-family:ui-monospace,Consolas,monospace;font-size:13px;line-height:1.6;padding:14px 16px;border-radius:12px;background:var(--ink);color:var(--ink-t);white-space:pre-wrap}
.md blockquote{margin:0;padding:2px 0 2px 16px;box-shadow:inset 3px 0 0 var(--primary);color:var(--sub)}
.md table{border-collapse:collapse;width:100%;font-size:14px}.md td,.md th{text-align:left;padding:9px 12px 9px 0;border-bottom:1px solid var(--line);font-weight:450}.md th{font-weight:600}
.md .task{display:flex;gap:10px;align-items:center;list-style:none;margin-left:-22px}

/* ---------- phone lists and the menu sheet ---------- */
.pl2{display:flex;flex-direction:column;background:var(--surf);border-radius:18px;box-shadow:var(--e1)}
.pl2>.pr2{display:flex;align-items:center;gap:12px;min-height:58px;padding:5px 8px 5px 16px;width:100%;text-align:left;color:var(--text)!important;text-decoration:none}
.pl2>.pr2+.pr2{border-top:1px solid var(--line)!important}
.pr2>.grow{min-width:0}
.pr2 .t1,.pr2 .t2{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pr2 .i.lead0{color:var(--sub)}
.pr2 output{font-size:20px;font-weight:600;font-stretch:78%;font-variant-numeric:tabular-nums}
.pr2 output small{font-size:12px;font-weight:450;color:var(--sub);margin-left:3px;font-stretch:100%}
.pchips{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:0 -16px;padding:0 16px}
.pchips .chip{flex:none}
.menus{flex:1;min-height:0;display:flex;flex-direction:column;background:var(--ink);color:var(--ink-t);padding:8px 12px;gap:0;overflow:auto;scrollbar-width:none;animation:sheetY .45s var(--spring) both}
.menus .rfil{min-height:46px}
.menus .rfil input{height:46px;font-size:15px}
.menus .navi,.menus .rgrp{min-height:44px;font-size:15px!important;flex:none}
.menus .rgrp .i{color:var(--ink-s)}
.menus .rib{width:44px;height:44px}
.pbar2{display:flex;align-items:center;gap:10px}
.hero .chainf .cb{background:var(--surf-low);color:var(--text);border:1px solid var(--line)}
.hero .chainf .cb .t2{color:var(--sub)}
.hero .chainf .cb[aria-pressed=true],.chainf .cb[aria-pressed=true]{background:var(--primary);color:var(--on-primary)}
.hero .chainf .cb[aria-pressed=true] .t2,.chainf .cb[aria-pressed=true] *{color:inherit}
.pphone .scr,.pphone .scr h4,.pphone .scr .t2,.pphone .scr .sub,.pphone .scr p{color:#fff}
.pphone .scr .av,.pphone .scr .tag{background:rgb(255 255 255 / .2)!important;color:#fff!important}
.pphone .scr .tag *{color:#fff}
.hero .cdbig{text-shadow:none;font-size:72px;font-weight:600}
.pod:not(.p1){background:var(--surf-high);border:0}
.sky .kick,.sky .unit,.take .kick,.ink .kick{color:#fff}
.ink .dropz,.ink2 .dropz{color:#fff}
.ink .hb span,.ink2 .hb span{background:rgb(255 255 255 / .16)}.ink .hb span i,.ink2 .hb span i{background:var(--ink-p)}
.hero .htl .mk span{color:var(--text)}.ink .htl .mk span,.ink2 .htl .mk span{color:#fff}
@media (max-width:1100px){.cols{grid-template-columns:minmax(0,1fr)!important}}
`;
