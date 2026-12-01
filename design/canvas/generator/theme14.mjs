// Fourteenth part of the canvas theme: how mad he gets in a meeting. The part keeps its own
// dark colours on every board. Flames light once, one after another; the call window talks,
// freezes and burns over 8 s. No strobe. Standard, calm, off and reduced motion show the end.
export const CSS14 = `
.mm23{--mk:oklch(.19 .045 28);--mw:oklch(.97 .015 70);--ms:oklch(.84 .05 65);--fo:oklch(.68 .2 42);--fn:oklch(.89 .15 88);--off:oklch(.36 .04 35);container-type:inline-size;width:100%;min-width:0;text-align:left;color:var(--mw)}
.mb23{display:grid;grid-template-columns:148px minmax(0,1fr);gap:16px;align-items:center;padding:12px 16px 12px 12px;border-radius:18px;background:var(--mk)}
.mt23{display:flex;flex-wrap:wrap;align-items:center;gap:5px 12px;min-width:0}.mt23>*{flex:1 0 100%}.mt23>h4,.mt23>.gu23{flex:0 1 auto}.mt23>h4{order:0}.mt23>.gu23{order:1}.mt23>.fl23{order:2}.mt23>p{order:3}
.mx .mt23 h4{font-size:15px;font-weight:660;line-height:1.25;color:var(--mw)}.mx .mt23 p{margin:0;font-size:15px;line-height:1.35;font-weight:560;color:var(--mw);text-wrap:pretty}.mt23 b{font-size:14px;font-weight:680;color:var(--ms)}
.gu23{font-style:normal;font-size:12.5px;font-weight:640;line-height:1.3;padding:1px 8px;border-radius:7px;box-shadow:inset 0 0 0 1.5px currentColor;color:var(--ms)}
.fl23{display:flex;align-items:flex-end;gap:2px;height:28px}.fl23 svg{flex:1 1 0;width:0;min-width:0;max-width:20px;height:26px;overflow:visible;transform-origin:50% 100%}.fl23 .fo23{fill:var(--off)}.fl23 .fn23{fill:none}.fl23 .on .fo23{fill:var(--fo)}.fl23 .on .fn23{fill:var(--fn)}
.fl23 .on{animation:lt23 .5s var(--spring) both calc(.3s + var(--j) * .14s),fk23 2.8s ease-in-out infinite calc(2.2s + var(--j) * .21s)}
@keyframes lt23{from{opacity:0;transform:translateY(10px) scale(.3)}}
@keyframes fk23{50%{transform:scale(1.06,1.12)}}
.m3 .fl23 .on .fo23{fill:oklch(.66 .22 34)}.m4 .fl23 .on .fo23{fill:oklch(.63 .24 29)}
.m4 .fl23{margin-top:14px}.m4 .fl23 svg{scale:calc(1 + var(--j) * .075)}.m4 .mb23{overflow:visible}

/* ---------- the call window ---------- */
.cw23{display:block;width:100%;height:auto;border-radius:11px;overflow:hidden;--sk:oklch(.82 .07 62)}.m4 .cw23{overflow:visible}
.bg23{fill:oklch(.43 .06 245)}.m4 .bg23{fill:oklch(.33 .09 30)}.bo23{fill:oklch(.66 .12 230)}.hd23,.sk23{fill:oklch(.84 .07 65)}.ha23{fill:oklch(.28 .04 50)}.ink23{fill:oklch(.22 .03 40)}.br23{fill:none;stroke:oklch(.22 .03 40);stroke-width:3;stroke-linecap:round}
.se23{fill:oklch(.33 .045 250)}.sb23{fill:oklch(.62 .08 170)}.ti23{fill:oklch(.55 .2 27)}.dt23 circle{fill:#fff}
.sl23{fill:oklch(.75 .05 235 / .85)}.sp23{fill:none;stroke:#fff;stroke-width:3.5;stroke-dasharray:36 15;stroke-linecap:round;transform-origin:20px 18px}.dk23{fill:oklch(.16 .02 250 / .72)}.wf23{fill:none;stroke:#fff;stroke-width:6;stroke-linecap:round}.hg23{fill:oklch(.57 .21 27)}.hp23{fill:none;stroke:#fff;stroke-width:7;stroke-linecap:round}.ck23{fill:none;stroke:oklch(.12 .03 30);stroke-width:4;stroke-linejoin:round}
.fi23{transform-origin:10px 26px}.cw23 .fo23{fill:var(--fo)}.cw23 .fn23{fill:var(--fn)}.m4 .cw23 .fo23{fill:oklch(.63 .23 32)}
.pe23{transform-origin:66px 108px}.m0 .pe23{animation:ta23 2.6s ease-in-out infinite}@keyframes ta23{50%{transform:translateY(-2.5px)}}
.mm23:not(.m0) .pe23{filter:saturate(.45);transform:rotate(-3deg);animation:fz23 8s linear infinite}@keyframes fz23{0%,17%{filter:none;transform:none}5%,13%{filter:none;transform:translateY(-3px)}9%{filter:none;transform:translateY(1px)}19%,94%{filter:saturate(.45);transform:rotate(-3deg)}100%{filter:none;transform:none}}
.ov23,.m3 .cw23>g:nth-of-type(2){animation:ov23 8s linear infinite}@keyframes ov23{0%,17%{opacity:0}20%,94%{opacity:1}100%{opacity:0}}.m3 .cw23>g:nth-of-type(2){animation:none}
.sp23{animation:sp23 1.6s linear infinite}@keyframes sp23{to{transform:rotate(360deg)}}
.fs23 .fi23{animation:fi23 8s var(--spring) infinite calc(var(--j) * .18s)}@keyframes fi23{0%,24%{opacity:0;transform:scaleY(.1)}36%{opacity:1;transform:none}60%{transform:scale(.96,1.08)}76%{transform:scale(1.03,.96)}92%{opacity:1;transform:none}98%,100%{opacity:0;transform:scaleY(.3)}}
.std .mm23 *,.p5 .mm23 *,.n5 .mm23 *{animation:none!important}

/* ---------- five side by side ---------- */
.ma23{display:flex;flex-direction:column;gap:14px}.ma23 header{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px}.mx .ma23 h3{font-size:18px;font-weight:640}.ma23 header .gu23{color:var(--sub)}
.mg23{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:14px}.mg23 .mm23,.mg23 .mb23{height:100%}
.col .mb23{grid-template-columns:minmax(0,1fr);gap:12px;padding:12px 14px 16px;align-content:start;box-sizing:border-box}.dark .mb23{box-shadow:inset 0 0 0 1px oklch(.4 .06 35)}

/* ---------- narrow: the window gets smaller, then the text goes under it ---------- */
@container (max-width:430px){.mm23:not(.col) .mb23,.mb23{gap:12px;padding:10px 12px 10px 10px}.mm23 .mb23{grid-template-columns:104px minmax(0,1fr)}.mx .mt23 h4,.mx .mt23 p{font-size:14px}}
@container (max-width:430px){.mb23{grid-template-columns:104px minmax(0,1fr)}.col>.mb23{grid-template-columns:minmax(0,1fr)}}

/* ---------- in the warnings ---------- */
@media (min-width:800px){.l4:not(.pho) .bup9{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);grid-template-rows:auto 1fr;gap:6px 24px}.l4:not(.pho) .bup9>b{align-self:end}.l4:not(.pho) .bup9>.grn11{align-self:start}.l4:not(.pho) .bup9>.mm23{grid-column:2;grid-row:1/3}.l4:not(.pho) .bul9{grid-column:1/-1}}
.l4 .mm23{--mk:oklch(.22 .075 330)}.bm3 .mm23{--mk:oklch(.17 .06 25)}.nk9 .mm23{--mk:oklch(.23 .03 60)}.wp22 .mm23{--mk:oklch(.16 .05 25 / .9)}
.bup9>.mm23{margin:4px 0}
.shell:has(>.l4){min-height:1410px}.lang-both .shell:has(>.l4),.lang-both.shell:has(>.l4){min-height:1560px}.shell:has(>.nk9){min-height:1180px}.lang-both .shell:has(>.nk9){min-height:1260px}
.lang-both .pho9 .mb23{grid-template-columns:minmax(0,1fr)}.lang-both .pho9 .mm23 .cw23{display:none}
.faux.l1,.bmst.four .faux.l1{height:590px}.faux.l2{height:900px}.bmst.four .faux.l2{height:900px}.faux.l3{height:1110px}.bmst.four .mini3{height:1210px}.bmst.four .faux.l3{height:566px}.faux.l4x{height:1080px}.bmst.four .mini4{height:1080px}.bmst.four .faux.l4x{height:532px}.bmfull{height:1180px}.fap9.big9:not(.tall9){height:680px}
.lang-both .faux.l1,.lang-both .bmst.four .faux.l1{height:800px}.lang-both .faux.l2,.lang-both .bmst.four .faux.l2{height:1270px}.lang-both .faux.l3{height:1260px}.lang-both .bmst.four .mini3{height:1260px}.lang-both .bmst.four .faux.l3{height:590px}.lang-both .faux.l4x{height:1240px}.lang-both .bmst.four .mini4{height:1240px}.lang-both .bmst.four .faux.l4x{height:611px}.lang-both .fap9.big9:not(.tall9){height:800px}
`;
