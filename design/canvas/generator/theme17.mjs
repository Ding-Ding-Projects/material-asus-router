// The one purpose: the line with his face, the bandwidth note, the short line, the poster.
export const CSS17 = `
/* ---------- the one purpose, on every board ---------- */
.pm-line{display:flex;gap:12px;align-items:center;margin-top:10px;padding:8px 14px 8px 10px;border-radius:14px;background:color-mix(in srgb,var(--bad) 9%,var(--surf));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--bad) 28%,transparent);overflow:hidden}
.pm-words{display:flex;flex-wrap:wrap;gap:0 10px;align-items:baseline;min-width:0;font-size:14.5px;line-height:1.35}
.pm-words b{font-weight:680}.pm-words span{color:var(--sub);font-size:13px}
.pm-face{position:relative;flex:none;width:34px;height:34px;border-radius:50%;background:oklch(.64 .21 30);animation:pm-redden 7s ease-in-out infinite}
.pm-face>*{position:absolute}
.pm-face i{top:13px;width:5px;height:6px;border-radius:50%;background:oklch(.22 .04 30)}
.pm-face i.l{left:9px}.pm-face i.r{right:9px}
.pm-face i::before{content:'';position:absolute;top:-6px;width:11px;height:3px;border-radius:2px;background:oklch(.22 .04 30);transform:rotate(var(--r));animation:pm-brow 7s ease-in-out infinite}
.pm-face i.l::before{left:-3px;--r:22deg}.pm-face i.r::before{right:-3px;--r:-22deg}
.pm-face b{left:11px;bottom:7px;width:12px;height:5px;border:3px solid oklch(.22 .04 30);border-bottom:0;border-radius:12px 12px 0 0}
.pm-face u{top:-1px;width:7px;height:7px;border-radius:50%;background:color-mix(in srgb,var(--text) 45%,transparent);opacity:0;animation:pm-steam 7s ease-out infinite}
.pm-face u.a{left:-1px;--x:-5px}.pm-face u.z{right:-1px;--x:5px;animation-delay:.25s}
@keyframes pm-redden{0%,45%,100%{background:oklch(.76 .15 65)}60%,85%{background:oklch(.62 .22 28)}64%,72%,80%{transform:translateX(1px)}68%,76%{transform:translateX(-1px)}}
@keyframes pm-brow{0%,45%,100%{transform:rotate(0)}58%,88%{transform:rotate(var(--r))}}
@keyframes pm-steam{0%,60%{opacity:0;transform:none}68%{opacity:.9}84%,100%{opacity:0;transform:translate(var(--x),-12px) scale(1.7)}}
.std .pm-face u{animation:none}.std .pm-face{animation-duration:10s}.std .pm-face i::before{animation-duration:10s}
.pm-lock{display:flex;gap:10px;align-items:center;margin-top:8px;padding:6px 6px 6px 14px;min-height:46px;border-radius:14px;background:var(--warn-c);color:var(--on-warn-c);font-size:14px;font-weight:560}
.pm-lock b{font-weight:700}.pm-lock .grow{flex:1;min-width:0}.pm-lock .btn{flex:none;min-height:36px}
.brand small.pm-short{font-style:italic;white-space:normal;line-height:1.25}
.pm-short.in17{font-style:italic;color:var(--sub);font-size:14px}.pn2>.pm-short.in17{padding:6px 10px 10px}
.sch5 p:has(+.sc-why){min-height:0!important}.mx p.sc-why{margin:6px 0 0;min-height:0;font-weight:650;color:inherit}
.lkr17{grid-column:1/-1}.lkr17 .lk22{margin:0;white-space:normal;line-height:1.25;min-height:28px}
.ph .pm-line{margin:0;padding:6px 10px 6px 8px;gap:9px;flex:none}.ph .pm-words{font-size:13.5px}.ph .pm-words span{font-size:12.5px}
.ph .pm-lock{margin:0;flex-wrap:wrap;font-size:13.5px;padding:8px 10px 8px 12px;flex:none}.ph .pm-lock .btn{min-height:44px;width:100%}
.lang-both.ph .pm-words b~span{display:none}.ph main.pc:has(>.pm-line){overflow-y:auto;scrollbar-width:none}

/* ---------- the poster ---------- */
.po27{--fc:oklch(.56 .23 25);--gw:oklch(.6 .23 30);--ba:28deg;--by:18px;--ps:.55;display:flex;flex-direction:column;gap:24px}
.po27.n0{--fc:oklch(.84 .14 95);--gw:oklch(.75 .1 200);--ba:-7deg;--by:-8px;--ps:1}
.po27.n1{--fc:oklch(.8 .16 78);--gw:oklch(.75 .14 80);--ba:5deg;--by:0px;--ps:.9}
.po27.n2{--fc:oklch(.73 .18 56);--gw:oklch(.68 .17 55);--ba:15deg;--by:8px;--ps:.8}
.po27.n3{--fc:oklch(.64 .21 36);--gw:oklch(.62 .2 38);--ba:24deg;--by:14px;--ps:.66}
.he27{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.08fr);align-items:center;gap:28px;min-height:640px;padding:28px 44px 28px 20px;border-radius:24px;overflow:hidden;isolation:isolate;background:oklch(.2 .035 30);color:oklch(.97 .012 60)}
.he27::before{content:'';position:absolute;z-index:-1;left:-18%;top:-12%;width:90%;aspect-ratio:1;border-radius:50%;background:radial-gradient(closest-side,color-mix(in oklch,var(--gw) 62%,transparent),transparent);animation:gw27 4s ease-in-out infinite}
@keyframes gw27{50%{transform:scale(1.07);opacity:.82}}
.face27{display:block;width:100%;height:auto;overflow:visible}
.mt27{fill:oklch(.27 .03 35)}.mc27{fill:none;stroke:var(--gw);stroke-width:5;stroke-linecap:round;stroke-linejoin:round;opacity:.1;transition:opacity .7s}.n2 .mc27{opacity:.4}.n3 .mc27{opacity:.75}.n4 .mc27{opacity:1}
.hd27{fill:var(--fc);transition:fill .7s}
.hg27{transform-origin:320px 546px;animation:hb27 5s ease-in-out infinite}@keyframes hb27{50%{transform:scale(1.012,.985)}}
.n3 .hg27{animation:hs27 2.4s ease-in-out infinite}.n4 .hg27{animation:hs27 1.4s ease-in-out infinite}
@keyframes hs27{0%,100%{transform:rotate(-1.1deg)}50%{transform:rotate(1.1deg)}}
.wt27{fill:oklch(.98 .01 90);transition:ry .7s}.n3 .wt27{ry:30px}.n4 .wt27{ry:40px}
.pu27{fill:oklch(.2 .03 30);transform-box:fill-box;transform-origin:center;transform:scale(var(--ps));transition:transform .7s var(--spring)}
.bw27{fill:oklch(.22 .04 30);transform-box:fill-box;transform-origin:center;transform:translateY(var(--by)) rotate(var(--ba));transition:transform .7s var(--spring)}.bw27.r{transform:translateY(var(--by)) rotate(calc(var(--ba) * -1))}
.mo27{opacity:0;transform-box:fill-box;transform-origin:center;transform:scale(.6);transition:opacity .25s,transform .7s var(--spring)}
path.mo27{fill:none;stroke:oklch(.22 .04 30);stroke-width:13;stroke-linecap:round}g.mo27{fill:oklch(.2 .05 25)}.mo27 .tt27{fill:none;stroke:oklch(.22 .04 30);stroke-width:5}.m3 rect{fill:oklch(.97 .01 90);stroke:oklch(.22 .04 30);stroke-width:8}.th27{fill:oklch(.97 .01 90)}.tg27{fill:oklch(.62 .2 20)}
.n0 .m0,.n1 .m1,.n2 .m2,.n3 .m3,.n4 .m4{opacity:1;transform:none}
.ck27 ellipse{fill:oklch(.55 .24 22);opacity:0;transition:opacity .7s}.n2 .ck27 ellipse{opacity:.3}.n3 .ck27 ellipse,.n4 .ck27 ellipse{opacity:.5}
.vn27{fill:none;stroke:oklch(.4 .18 22);stroke-width:7;stroke-linecap:round;stroke-linejoin:round;opacity:0;transition:opacity .5s}.n3 .vn27,.n4 .vn27{opacity:.9}
.pf27{opacity:0}.pf27 circle{fill:oklch(.94 .01 60)}.n2 .pf27,.n3 .pf27,.n4 .pf27{opacity:.5;transform:translateX(calc(10px + var(--k) * 24px)) scale(calc(.55 + var(--k) * .2));animation:pf27 2.6s ease-out calc(var(--k) * -.87s) infinite}.n2 .pf27{animation-duration:3.6s}
@keyframes pf27{0%{opacity:0;transform:translateX(-12px) scale(.35)}20%{opacity:.8}100%{opacity:0;transform:translate(92px,-34px) scale(1.35)}}
.er27,.cr27,.sm27,.eb27{opacity:0;transition:opacity .6s}.n4 .er27,.n4 .cr27{opacity:1}.n4 .sm27{opacity:.75}.n4 .eb27{opacity:1}.n3 .eb27{opacity:.6}
.er27{transform-origin:320px 190px;transform:scaleY(.2)}.n4 .er27{transform:none;transition:opacity .4s,transform 1.1s var(--spring)}
.ac27{fill:none;stroke:url(#la27);stroke-width:15;stroke-linecap:round;animation:ac27 2.2s ease-in-out calc(var(--k) * -.55s) infinite}@keyframes ac27{50%{stroke-width:9}}
.pl27{fill:url(#lv27);transform-origin:320px 190px;animation:pl27 1.9s ease-in-out infinite}.pn27{fill:oklch(.94 .15 98);transform-origin:320px 190px;animation:pl27 1.5s ease-in-out -.6s infinite}
@keyframes pl27{50%{transform:scale(1.06,.9) skewX(2deg)}}
.ce27{fill:oklch(.9 .17 90)}.dr27{fill:url(#lv27);transform-origin:320px 168px;transform:scaleY(.1)}.n4 .dr27{transform:none;transition:transform 2.2s var(--ease) .2s}
.rk27{transform:translateX(var(--x))}.rc27{fill:oklch(.66 .22 38);transform:translateY(var(--y))}
.n4 .rk27{animation:rx27 2.6s linear calc(var(--k) * -.217s) infinite}.n4 .rc27{animation:ry27 2.6s calc(var(--k) * -.217s) infinite}
@keyframes rx27{0%{transform:translateX(0)}100%{transform:translateX(calc(var(--x) * 1.7))}}
@keyframes ry27{0%{transform:none;opacity:1;animation-timing-function:cubic-bezier(.2,.7,.5,1)}45%{transform:translateY(var(--y));animation-timing-function:cubic-bezier(.5,0,.8,.4)}90%{opacity:1}100%{transform:translateY(230px);opacity:0}}
.sk27{fill:oklch(.34 .02 40);animation:sk27 5.2s ease-out calc(var(--k) * -1.3s) infinite}@keyframes sk27{0%{opacity:0;transform:translateY(70px) scale(.8)}30%{opacity:.8}100%{opacity:0;transform:translateY(-90px)}}
.em27{fill:oklch(.82 .17 70);animation:em27 4.4s linear calc(var(--k) * -.31s) infinite}@keyframes em27{0%{opacity:0;transform:none}15%{opacity:.9}100%{opacity:0;transform:translateY(-320px) translateX(calc((var(--k) - 7) * 6px))}}
.kk27{display:block;font-size:15px;font-weight:640;color:oklch(.86 .1 70)}
.mx .tw27{display:flex;flex-direction:column;gap:14px;margin-top:8px;font-weight:700}
.en27{font-size:54px;line-height:1.04;font-stretch:88%;letter-spacing:-.02em;text-wrap:balance}.zh27{font-size:34px;line-height:1.25;color:oklch(.92 .03 70);text-wrap:balance}.tw27 em{font-style:normal;color:oklch(.78 .18 45)}
.lang-yue .en27{font-size:30px;line-height:1.15;order:2;color:oklch(.92 .03 70)}.lang-yue .zh27{font-size:50px;line-height:1.14;color:inherit}
.mx .sy27{margin:20px 0 0;display:flex;flex-direction:column;gap:2px;min-height:58px;font-size:17px;line-height:1.35}.sy27 b{font-weight:700;color:oklch(.86 .13 70)}
.ct27{display:flex;flex-direction:column;gap:12px;align-items:flex-start;margin-top:18px}
.st27{position:relative;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));width:100%;padding:4px;border-radius:16px;background:oklch(1 0 0 / .1)}.st27>i{position:absolute;left:4px;top:4px;bottom:4px;width:calc((100% - 8px) / 5);border-radius:12px;background:var(--fc);transform:translateX(calc(var(--n) * 100%));transition:transform .5s var(--spring),background .5s}
.mx .st27 button{position:relative;min-height:56px;padding:4px 2px;border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:13px;line-height:1.15;color:inherit}.st27 b{font-size:18px;font-weight:720}.mx .st27 button[aria-pressed=true]{color:oklch(.16 .04 40);font-weight:660}
.mx .n3 .st27 button[aria-pressed=true],.mx .n4 .st27 button[aria-pressed=true],.mx.n4 button[aria-pressed=true]{color:#fff}
.mx .pb27{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 18px 0 14px;border-radius:14px;box-shadow:inset 0 0 0 1.5px oklch(1 0 0 / .35);font-weight:620;color:inherit}
.gs27{display:block;margin-top:14px;font-size:13px;color:oklch(.8 .02 60)}
.bd27{display:flex;align-items:center;gap:20px;padding:22px 26px;border-radius:20px;background:var(--warn-c);color:var(--on-warn-c)}.bd27 h3{font-size:22px;font-weight:680;line-height:1.25;text-wrap:balance}.bd27 p{margin-top:4px;font-size:14.5px}.tg27x{display:inline-flex;align-items:center;gap:7px;flex:none;max-width:270px;padding:8px 14px;border-radius:12px;background:var(--surf);color:var(--text);font-size:13px;font-weight:620;line-height:1.3}
.mx .sh27{font-size:22px;font-weight:660;margin-top:4px}
.gr27{columns:3;column-gap:16px}.ar27{break-inside:avoid;margin-bottom:16px;padding:16px 18px;border-radius:18px;background:var(--surf);box-shadow:inset 0 0 0 1px var(--line);animation:rise .45s var(--spring) calc(var(--i) * 40ms) both}
.ar27 header{display:flex;align-items:center;gap:9px;color:var(--sub)}.ar27 h3{font-size:14px;font-weight:640}.am27{margin-top:8px!important;font-size:18px;font-weight:680;line-height:1.28;color:var(--bad);text-wrap:balance}
.ar27 ul,.af27{list-style:none;margin:12px 0 0;padding:0}.ar27 li{padding:8px 0;border-top:1px solid var(--line);font-size:14px;line-height:1.35}.ar27 li b{display:block;font-size:12.5px;font-weight:560;color:var(--sub)}
.af27{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:0}.af27 li{display:flex;gap:9px;padding:14px 16px;border-radius:16px;background:var(--surf-high);font-size:14.5px;line-height:1.35}.af27 .i{color:var(--good)}
.lang-both .en27{font-size:46px}.lang-both .zh27{font-size:31px}.lang-both .st27{font-size:12px}.lang-both .am27{font-size:16.5px}
@media (max-width:1180px){.en27{font-size:40px}.lang-both .en27{font-size:36px}.zh27,.lang-both .zh27{font-size:26px}.gr27{columns:2}.af27{grid-template-columns:1fr 1fr}.he27{min-height:0;padding-right:28px}}
.ph main:has(>.po27.pho){overflow-y:auto!important;scrollbar-width:none}
.po27.pho{gap:14px;flex:none}.pho .he27{display:flex;flex-direction:column;align-items:stretch;gap:10px;min-height:0;padding:4px 16px 16px;border-radius:20px;flex:none}.pho .fa27{width:236px;margin:0 auto}.pho .he27::before{left:-8%;top:-14%;width:116%}
.pho .en27{font-size:25px;line-height:1.1}.pho .zh27{font-size:18px}.pho .tw27{gap:7px;margin:0}.lang-yue .pho .en27{font-size:17px}.lang-yue .pho .zh27{font-size:24px}.lang-both .pho .en27{font-size:23px}.lang-both .pho .zh27{font-size:17px}.mx .pho .sy27{font-size:14.5px;margin-top:10px;min-height:62px}.pho .st27{margin-top:8px}.pho .st27 button{font-size:11.5px;min-height:52px}.pho .pb27{width:100%;justify-content:center;margin-top:10px;min-height:48px}.pho .gs27{margin-top:10px}
.pho .bd27{flex-wrap:wrap;gap:12px;padding:16px;border-radius:18px;align-items:flex-start}.pho .bd27 .grow{flex:1;min-width:0}.pho .bd27 h3{font-size:17px}.pho .tg27x{max-width:100%;width:100%}.pho .gr27{columns:1}.pho .ar27{margin-bottom:10px;padding:13px 15px}.pho .am27{font-size:16px}.pho .af27{grid-template-columns:1fr;gap:8px}
.lang-both .pho .st27 button{font-size:10.5px}
.std .hg27,.std .sk27,.std .em27,.std .rk27,.std .rc27,.std .pf27,.std .he27::before{animation:none!important}.std .em27,.std .sk27{opacity:.5}
.calm .em27,.calm .sk27{opacity:.5}
@media (prefers-reduced-motion:reduce){.em27,.sk27{opacity:.5}}
`;
