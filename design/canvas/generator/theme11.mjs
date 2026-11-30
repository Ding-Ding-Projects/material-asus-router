// Eleventh part of the canvas theme: the line that says why a limit is there, and the
// note about busy settings. Small and calm on purpose; nothing here moves.
export const CSS11 = `
.mx .ctl11{display:flex;align-items:flex-start;gap:9px;margin:0;font-size:14px;line-height:1.35;color:var(--sub);text-wrap:pretty}.ctl11 .i{flex:none;margin-top:1px;color:var(--link)}.ctl11 span{min-width:0}
.content>.ctl11{padding:0 4px}
.mx .nk9 .ctl11{color:var(--nsb);font-size:15px}.nk9 .ctl11 .i{color:var(--ny)}
.mx .sky .ctl11{color:inherit;opacity:.92;margin-top:10px;font-size:14px;max-width:330px}.sky .ctl11 .i{color:inherit}
.mx .rf9 .ctl11{font-size:14px;color:var(--text)}
.mx.ph .ctl11{font-size:13.5px;flex:none}.mx.ph .nk9 .ctl11{font-size:13.5px}.lang-both.ph .nk9 .ctl11{font-size:12.5px}
.bz11{display:flex;flex-wrap:wrap;align-items:center;gap:4px 12px;padding:0 16px 10px;font-size:13.5px;color:var(--sub)}.bz11 b{color:var(--text);font-weight:620}.bz11>span{display:flex;flex-wrap:wrap;gap:4px 12px;flex:1 1 auto;min-width:0}.bz11 code{font-size:12.5px}
.ph .bz11{padding:4px 0 6px}.ph .bz11 .lnk{min-height:48px}.ph .bz11 b{flex:1}.ph .bz11>span{order:3;flex-basis:100%}.ph .bzr11 .chip{min-height:48px}
.dbz{stroke:var(--sub);stroke-width:1.4;vector-effect:non-scaling-stroke;fill:none;opacity:0;transition:opacity .3s}.dstrip.busy .dbz{opacity:.55}

/* ---------- super high expectations: the resting frame is the still; nothing flashes, the light goes out once in six seconds ---------- */
.mx .grn11{display:flex;align-items:center;gap:9px;margin:0;font-size:13.5px;line-height:1.3;font-weight:600;text-align:left;color:inherit}.grn11 svg{flex:none;overflow:visible}.grn11 ellipse,.gn11 ellipse{fill:#fffdf3;stroke:oklch(.5 .07 80);stroke-width:1.4}.grn11 circle,.gn11 circle{fill:oklch(.62 .12 75)}.gt11{transform-origin:13px 13px;transform:rotate(180deg);animation:gt11 6s cubic-bezier(.4,0,.2,1) infinite}
@keyframes gt11{0%,22%{transform:rotate(0)}32%,82%{transform:rotate(180deg)}92%,100%{transform:rotate(360deg)}}
.mx .nk9 .grn11{font-size:16px;color:var(--ny);font-weight:640}.mx .bm3 .grn11,.mx .l4 .grn11{font-size:14.5px}.mx .l4 .grn11{color:#fff}
.exp11{display:grid;grid-template-columns:minmax(0,.72fr) minmax(0,1.6fr);gap:20px 32px;align-items:center;padding:22px 26px;border-radius:22px;background:var(--surf);box-shadow:var(--e1);overflow:hidden}.exp11 h3{font-size:24px;font-weight:660;line-height:1.15}.exp11 header p{margin:10px 0 0;font-size:16px;line-height:1.4;text-wrap:pretty}
.exg11{display:grid;grid-template-columns:1fr 1fr;gap:16px}.ex11{margin:0;border-radius:18px;background:var(--surf-low);padding:8px 14px 14px;overflow:hidden}.exs11{display:block;width:100%;height:auto;max-height:230px}.ex11 figcaption{display:grid;gap:2px;font-size:14px;color:var(--sub)}.ex11 figcaption b{display:flex;align-items:center;gap:8px;font-size:15.5px;color:var(--text)}
.rg11{fill:none;stroke:oklch(calc(.5 + var(--dark) * .18) .19 27);stroke-width:4;opacity:.34;transform-box:fill-box;transform-origin:center;animation:rg11 6s ease-out infinite backwards calc(var(--j) * .35s)}
@keyframes rg11{0%,31%{opacity:0;transform:scale(.25)}36%{opacity:.6}62%{opacity:0;transform:scale(1.5)}100%{opacity:0;transform:scale(1.5)}}
.rc11 ellipse{fill:#fffdf3;stroke:oklch(.78 .05 85);stroke-width:1.2}.bw11{fill:var(--primary)}.bb11{stroke:#fff;stroke-opacity:.55;stroke-width:5;fill:none}.gn11{transform-origin:180px 40px;transform:rotate(180deg);animation:gt11 6s cubic-bezier(.4,0,.2,1) infinite}.gn11 ellipse{stroke:var(--war);stroke-width:2.4}
.an11 path{stroke:var(--text);stroke-width:9;stroke-linecap:round;opacity:.75}.rb11{fill:var(--text);opacity:.88}.rl11 circle{fill:oklch(.75 .15 150)}.ld11{fill:oklch(.35 .02 150);stroke:oklch(.75 .15 150);stroke-width:3;animation:ld11 6s linear infinite}.rf11{stroke:var(--text);stroke-width:9;stroke-linecap:round}
@keyframes ld11{0%,30%{fill:oklch(.82 .19 150)}30.1%,31.7%{fill:oklch(.35 .02 150)}31.8%,100%{fill:oklch(.82 .19 150)}}
.std .gt11,.std .gn11,.std .rg11,.std .ld11,.std .shn11,.nk9.n5 .gt11{animation:none!important}
/* area of an incident */
.ar11{display:inline-flex;align-items:center;gap:5px;padding:2px 9px 2px 7px;border-radius:8px;font-size:12.5px;font-weight:620;white-space:nowrap;background:var(--primary-c);color:var(--on-primary-c)}.ar11.c{background:var(--good-c);color:var(--on-good-c)}.arf11{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.ph .arf11 .chip{min-height:48px}.mx .arf11.on11{flex-basis:100%}
/* cleanliness check */
.chk11{position:relative;overflow:hidden}.ckl11{display:grid;grid-template-columns:1fr 1fr;padding:0 12px;gap:0 6px}.ckl11 button{display:flex;align-items:center;gap:11px;min-height:48px;padding:5px 8px!important;border-radius:12px;text-align:left;font-size:14.5px;line-height:1.25}.ckl11 button:hover{background:var(--surf-low)}.bx11{width:26px;height:26px;flex:none;border-radius:9px;display:grid;place-items:center;box-shadow:inset 0 0 0 2px var(--line2);color:transparent;transition:background .25s,transform .35s var(--spring)}.ckl11 [aria-checked=true] .bx11{background:var(--good);box-shadow:none;color:var(--on-good,#fff);transform:scale(1.06)}
.chk11 footer{display:flex;align-items:center;gap:12px;padding:8px 20px 12px;font-size:13.5px;color:var(--sub)}.chk11 footer span{flex:1}.chk11.ok footer span{color:var(--on-good-c);font-weight:620}.chk11.ok{background:var(--good-c)}.chk11 .lnk{min-height:40px}.ph .chk11 .lnk{min-height:48px}.ph .ckl11{grid-template-columns:minmax(0,1fr) minmax(0,1fr);padding:0 4px}.lang-both .ckl11{grid-template-columns:minmax(0,1fr)}
.shn11{position:absolute;inset:0;pointer-events:none;opacity:0;background:linear-gradient(105deg,transparent 35%,rgb(255 255 255 / .75) 50%,transparent 65%)}.chk11.ok .shn11{animation:shn11 1.5s cubic-bezier(.3,0,.2,1) 1 both .2s}@keyframes shn11{0%{opacity:1;transform:translateX(-100%)}100%{opacity:1;transform:translateX(100%)}}
.ph .exp11{display:flex;flex-direction:column;align-items:stretch;gap:12px;padding:14px 16px;border-radius:18px}.ph .exp11 h3{font-size:18px}.ph .exp11 header p{font-size:14.5px;margin-top:5px}.ph .exg11{gap:10px}.ph .ex11{padding:4px 8px 10px}.ph .ex11 figcaption{font-size:13px}.ph .ex11 figcaption b{font-size:14px}

/* ---------- room for the new lines in the pictures of the warnings ---------- */
.faux.l1,.bmst.four .faux.l1{height:450px}.faux.l2{height:760px}.bmst.four .faux.l2{height:740px}.faux.l3{height:950px}.bmst.four .mini3{height:1090px}.bmst.four .faux.l3{height:510px}.fap9.big9:not(.tall9){height:560px}
.lang-both .faux.l1,.lang-both .bmst.four .faux.l1{height:620px}.lang-both .faux.l2,.lang-both .bmst.four .faux.l2{height:1020px}.lang-both .faux.l3{height:1080px}.lang-both .bmst.four .faux.l3{height:510px}.lang-both .fap9.big9:not(.tall9){height:640px}
.keys{margin-top:8px}.lang-both .keyc .btn{white-space:normal;line-height:1.2}.lang-both .hero .chip,.lang-both .hero .chips span{white-space:normal}
.sky .mid{top:204px}.ph .pw9+.pw9{margin-top:0}
.nk9.pho .nkc{flex:0 1 auto;min-height:0;overflow-y:auto;scrollbar-width:none}.nk9.pho .nka,.nk9.pho .nke{flex:none}.nk9.pho .nkc>*{flex:none}.mx .nk9.pho .grn11{font-size:14px}.lang-both .nk9.pho .grn11{font-size:12.5px;gap:6px}.lang-both .nk9.pho .nks{flex-basis:96px;min-height:60px;margin-top:0}.lang-both .nk9.pho .nka{gap:6px}.lang-both .nk9.pho .nkb{min-height:58px!important}.lang-both .nk9.pho .nke{font-size:12px;line-height:1.2}
`;
