// Tenth part of the canvas theme: the World War 3 warning. Black and hazard yellow,
// which do not follow the accent, as the red of Level 3 and the plum of Level 4 do not.
// Nothing here flashes: one fade when it opens, then slow movement only.
export const CSS10 = `
.nk9{--ny:oklch(.87 .175 97);--nb:oklch(.165 .018 95);--nc:oklch(.23 .025 95);--nt:oklch(.97 .015 95);--nsb:oklch(.82 .03 95);position:absolute;inset:0;z-index:9;overflow:hidden;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.32fr);grid-template-rows:minmax(0,1fr) auto auto auto;gap:22px 56px;padding:64px 64px 20px;background:var(--nb);color:var(--nt);isolation:isolate}
.shell:has(>.nk9){min-height:1120px}
.nkz{position:absolute;left:0;right:0;top:0;height:26px;background:repeating-linear-gradient(-45deg,var(--ny) 0 26px,#14130c 26px 52px)}
.nkf{position:absolute;inset:0;z-index:5;pointer-events:none;background:var(--ny);opacity:0;animation:nkf 1.2s ease-out 1}
@keyframes nkf{0%{opacity:.55}100%{opacity:0}}
.nks{position:relative;align-self:center;justify-self:center;width:min(430px,100%);aspect-ratio:1;display:grid;place-items:center;z-index:-1}
.nks svg{width:74%;position:relative}.nkt{fill:var(--ny);transform-origin:100px 100px;animation:nkt 14s linear infinite}
@keyframes nkt{to{transform:rotate(360deg)}}
.nkh{position:absolute;inset:0;border-radius:50%;background:repeating-conic-gradient(var(--ny) 0 7.5deg,#14130c 7.5deg 15deg);-webkit-mask:radial-gradient(closest-side,transparent 88%,#000 88.4%);mask:radial-gradient(closest-side,transparent 88%,#000 88.4%)}
.nkw{position:absolute;inset:0;border-radius:50%;box-shadow:inset 0 0 0 5px var(--ny);opacity:0;animation:nkw 5s cubic-bezier(.15,.6,.4,1) infinite calc(.5s + var(--j) * 1.1s)}
@keyframes nkw{0%{opacity:.6;transform:scale(1)}80%,100%{opacity:0;transform:scale(3.1)}}
.nkc{display:flex;flex-direction:column;justify-content:center;gap:16px;min-width:0}
.nkk{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;font-size:15.5px;color:var(--nsb)}.nkk b{padding:3px 11px;border-radius:8px;background:var(--ny);color:var(--nb);font-weight:700}.nkk em{display:inline-flex;align-items:center;gap:7px;font-style:normal;font-weight:640;padding:3px 11px;border-radius:8px;background:oklch(.5 .19 27);color:#fff}
.nk9 h2{font-size:78px;font-weight:700;font-stretch:82%;letter-spacing:-.02em;line-height:1;color:var(--ny);text-wrap:balance}
.nkl{font-size:23px;font-weight:600;line-height:1.25;text-wrap:balance}
.nkm{display:grid;gap:16px;padding:20px 24px 22px;border-radius:20px;background:var(--nc);margin-top:8px}
.nkr{display:grid;grid-template-columns:1fr auto;gap:7px 16px;align-items:baseline;font-size:16px;color:var(--nsb)}.nkr b{font-size:20px;font-weight:660;color:var(--nt);font-variant-numeric:tabular-nums}.nkr i{grid-column:1/-1;height:18px;border-radius:5px;background:oklch(.3 .025 95);overflow:hidden;display:block}.nkr u{display:block;height:100%;width:var(--p);min-width:2px;background:var(--ny);transform-origin:left}.nkr.big u{background:oklch(.66 .2 38);animation:nku 1.6s cubic-bezier(.3,0,.2,1) both .5s}
@keyframes nku{from{transform:scaleX(0)}}
.nkn{display:flex;align-items:baseline;gap:14px;font-size:22px;font-weight:620}.nkn .disp{font-size:84px;line-height:.95;color:oklch(.72 .19 40)}
.nka{grid-column:1/-1;display:grid;grid-template-columns:1.3fr 1.1fr 1fr;gap:20px}.nkcalm .nka{grid-template-columns:minmax(0,1fr)}
.nka button{display:flex;align-items:center;justify-content:center;gap:12px;min-height:78px;padding:0 16px!important;border-radius:22px;font-weight:660!important;line-height:1.2;transition:transform .2s var(--spring),background .5s,color .5s}.nka button:hover{transform:scale(1.01)}.nka button:active{transform:scale(.98)}.nka span{text-wrap:balance}
.nkb{background:#fff!important;color:#1a1810!important;font-size:22px!important}.nkb.foc7{outline-color:#fff}
.nkw8{background:oklch(.33 .035 95)!important;color:var(--nt)!important;font-size:17px!important}
.nkx{position:relative;box-shadow:inset 0 0 0 2px oklch(.5 .05 95);color:var(--nsb)!important;font-size:16px!important}.n1 .nkx[aria-disabled=false]{box-shadow:inset 0 0 0 2.5px var(--ny);color:var(--ny)!important}
.nkq{width:44px;height:44px;flex:none;transform:rotate(-90deg)}.nkq circle{fill:none;stroke:oklch(.36 .03 95);stroke-width:4}.nkq .v{stroke:var(--ny);stroke-dasharray:100;animation:nkq 3s linear both}
@keyframes nkq{from{stroke-dashoffset:0}to{stroke-dashoffset:100}}
.nkd{position:relative;width:0;height:22px;left:-34px}.nkd i{position:absolute;left:-10px;width:20px;text-align:center;font-style:normal;font-size:17px;font-weight:700;color:var(--ny);line-height:22px;opacity:0}.nkd i:first-child{opacity:1}
.n0 .nkd i{animation:nkd 1s linear both}.n0 .nkd i:nth-child(2){animation-delay:1s}.n0 .nkd i:nth-child(3){animation-delay:2s}
@keyframes nkd{0%,96%{opacity:1}100%{opacity:0}}
.n0 .nkd i:nth-child(n+2){animation-fill-mode:forwards}
.nke{grid-column:1/-1;font-size:14px;color:var(--nsb)}.nk9 .scbar{grid-column:1/-1;margin:0;color:var(--nsb)}.nk9 .scbar .seg{background:var(--nc)}.nk9 .scbar .seg .ind{background:oklch(.36 .03 95)}.nk9 .scbar .seg button{color:var(--nsb)}
.nkg{display:inline-flex;align-self:flex-start;align-items:center;gap:10px;min-height:56px;padding:0 22px;border-radius:16px;font-weight:640;text-decoration:none;color:var(--ny)!important;box-shadow:inset 0 0 0 2px var(--ny)}
.nkcalm .nkw,.nkcalm .nkf{display:none}.nkcalm .nkt{animation-duration:60s}.nkcalm .nkc{animation:rise .5s var(--spring) both}.nkcalm h2{font-size:96px}
.n5 *,.n5 *::before,.n5 *::after{animation:none!important}.n5 .nkw,.calm .nkw,.std .nkw{opacity:.28}.n5 .nkw{transform:scale(calc(1.18 + var(--j) * .22))}.calm .nkw,.std .nkw{transform:scale(calc(1.18 + var(--j) * .22))}
.n5 .nkf,.calm .nkf,.std .nkf{display:none}
.std .nkt,.std .nkw,.std .nkr.big u{animation:none!important}
@media (prefers-reduced-motion:reduce){.mx .nkf{display:none}.mx .nkw{opacity:.28;transform:scale(calc(1.18 + var(--j) * .22))}}
.lang-both .nk9 h2{font-size:52px}.lang-both .nkl{font-size:18px}.lang-both .nkb{font-size:18px!important}.lang-both .nkw8,.lang-both .nkx{font-size:14.5px!important}.lang-both .nkr{font-size:14.5px}.lang-both .nkr b{font-size:17px}.lang-both .nkn{font-size:17px}.lang-both .nkn .disp{font-size:64px}
@media (min-width:800px) and (max-width:1280px){.nk9{padding:54px 36px 20px;gap:18px 32px}.nk9 h2{font-size:58px}.nkn .disp{font-size:64px}.nka{gap:12px}.nkb{font-size:18px!important}.nkw8,.nkx{font-size:14.5px!important}}

/* ---------- phone ---------- */
.nk9.pho{display:flex;flex-direction:column;gap:10px;padding:0 16px 34px}.nk9.pho .sb{margin:0 -16px;flex:none}.nk9.pho .nkz{top:auto;bottom:0;height:30px}
.nk9.pho .nks{width:176px;flex:0 1 176px;min-height:108px;aspect-ratio:auto;margin-top:8px}.nk9.pho .nks>*{width:auto}.nk9.pho .nkh,.nk9.pho .nkw{inset:0;margin:auto;height:100%;aspect-ratio:1;width:auto}.nk9.pho .nks svg{height:74%;width:auto}
.nk9.pho .nkw{animation-name:nkwp}@keyframes nkwp{0%{opacity:.5;transform:scale(1)}80%,100%{opacity:0;transform:scale(2.2)}}
.nk9.pho .nkc{flex:none;gap:8px;justify-content:flex-start;background:none}.nk9.pho .nkk{font-size:13.5px;gap:5px 9px}.nk9.pho h2{font-size:35px}.nk9.pho .nkl{font-size:16.5px}.nk9.pho .nkm{padding:13px 15px 14px;gap:10px;border-radius:17px;margin-top:2px}.nk9.pho .nkr{font-size:14px;gap:4px 10px}.nk9.pho .nkr b{font-size:15.5px}.nk9.pho .nkr i{height:13px}.nk9.pho .nkn{font-size:16px}.nk9.pho .nkn .disp{font-size:48px}
.nk9.pho .nka{display:flex;flex-direction:column;gap:8px;margin-top:auto}.nk9.pho .nka button{min-height:50px;border-radius:16px;font-size:15px!important}.nk9.pho .nkb{order:3;min-height:68px!important;font-size:19px!important;border-radius:20px!important}.nk9.pho .nkw8{order:2}.nk9.pho .nkx{order:1;font-size:14.5px!important}.nk9.pho .nkq{width:34px;height:34px}.nk9.pho .nkd{left:-29px}.nk9.pho .nkd i{font-size:15px}
.nk9.pho .nke{font-size:12px;line-height:1.3;text-align:center}.nk9.pho.nkcalm .nks{flex:0 1 176px}.nk9.pho.nkcalm .nkc{flex:1;justify-content:center}
.lang-both .nk9.pho h2{font-size:25px}.lang-both .nk9.pho .nkl{font-size:14px}.lang-both .nk9.pho .nkr{font-size:13px}.lang-both .nk9.pho .nkr b{font-size:13.5px}.lang-both .nk9.pho .nkn{font-size:14px}.lang-both .nk9.pho .nkn .disp{font-size:36px}.lang-both .nk9.pho{gap:6px}.lang-both .nk9.pho .nks{min-height:76px}.lang-both .nk9.pho .nkr.big{grid-template-columns:minmax(0,1fr);gap:2px}.lang-both .nk9.pho .nkk em{font-size:12px}.lang-both .nk9.pho .nkm{gap:6px;padding:9px 13px}.lang-both .nk9.pho .nka button{font-size:13.5px!important}.lang-both .nk9.pho .nke{font-size:12px}
`;
