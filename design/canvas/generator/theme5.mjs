// Fifth part of the canvas theme: the two-key scene, the warning in three
// strengths, the full history, the logs, the recorder and the motion language.
// Rule for every keyframe here: it only says where things come from. The resting
// value is an ordinary property, so calm, off and reduced motion show a complete
// frame. The dramatic set is removed under .std at the end of this file.
export const CSS5 = `
/* ---------- the two keys ---------- */
.sc{position:absolute;inset:0;z-index:9;height:1000px;background:var(--ink);color:var(--ink-t);display:flex;flex-direction:column;gap:26px;padding:52px 64px 30px;overflow:hidden;animation:fade .35s ease both}
.sc::before{content:'';position:absolute;inset:0;pointer-events:none;background:radial-gradient(90% 60% at 50% 40%,color-mix(in oklab,var(--ink-p) 16%,transparent),transparent 70%);opacity:0;transition:opacity .8s}
.sc.s2::before,.sc.s3::before,.sc.s4::before{opacity:.7}.sc.s5::before{opacity:1}
.sc>*{position:relative}
.sch5{display:flex;align-items:flex-start;gap:24px}
.sck{display:inline-flex;align-items:center;gap:8px;font-size:14px;font-weight:550;color:var(--ink-s)}
.sch5 h2{font-size:60px;font-weight:650;font-stretch:88%;letter-spacing:-.018em;line-height:1.08;margin-top:8px;text-wrap:balance}
.sch5 p{font-size:17px;color:var(--ink-s);margin-top:10px;max-width:72ch;min-height:50px}
.scx{display:flex;flex-direction:column;align-items:flex-end;gap:12px}
.sexit{display:inline-flex;align-items:center;gap:10px;min-height:56px;padding:0 22px!important;border-radius:16px;font-weight:650!important;font-size:16px!important;background:oklch(.5 .19 25)!important;color:#fff!important;white-space:nowrap;transition:transform .2s var(--spring),filter .2s}
.sexit:hover{filter:brightness(1.12)}.sexit:active{transform:scale(.96)}
.sc.s5 .sexit,.sc.s6 .sexit,.sc.s7 .sexit{background:var(--ink-l)!important}
.sc.s6 .sexit{animation:exitPop .5s var(--spring) both}
.sexp{display:flex;align-items:center;gap:10px;font-size:14px;color:var(--ink-s);font-variant-numeric:tabular-nums}
.sexp i{width:150px;height:4px;border-radius:2px;background:linear-gradient(90deg,var(--tertiary) var(--left),var(--ink-l) var(--left));--left:68%}
.sexp i{overflow:hidden;background:var(--ink-l);position:relative}.sexp i::after{content:'';position:absolute;inset:0;background:var(--tertiary);transform-origin:left;transform:scaleX(.68);animation:xdrain 60s linear both}
.sxd{--v:41;counter-reset:n var(--v);color:var(--ink-t);animation:xnum 60s linear both}.sxd::after{content:counter(n)}
.sline2{position:relative;height:344px;display:grid;grid-template-columns:72px minmax(40px,1fr) 216px minmax(60px,1.2fr) 216px minmax(40px,.6fr) 310px minmax(40px,.6fr) 72px;align-items:center;padding-bottom:52px}
.snode{position:relative;width:72px;height:72px;border-radius:50%;display:grid;place-items:center;color:var(--ink-p);background:var(--ink2);box-shadow:inset 0 0 0 2.5px var(--ink-p);z-index:1}
.snode.r{color:var(--ink-s);box-shadow:inset 0 0 0 2.5px var(--ink-l);transition:color .4s,box-shadow .4s,background .4s}
.s5 .snode.r{color:var(--ink);background:var(--ink-p);box-shadow:0 0 0 8px color-mix(in oklab,var(--ink-p) 30%,transparent);animation:hit .7s var(--spring) both}
.scell{display:flex;gap:5px;height:10px;padding:0 5px}
.scell i,.pseg i{flex:1;border-radius:3px;background:var(--ink-l);transition:background .22s,box-shadow .22s,transform .3s var(--spring);transition-delay:calc(var(--r) * 55ms)}
.scell.c0 i,.g0 i,.s1 .c1 i.a,.s2 .c1 i,.s3 .c1 i,.s4 .c1 i,.s5 .c1 i,.s3 .c2 i,.s4 .c2 i,.s5 .c2 i,.s5 .c3 i,.s1 .g1 i.a,.s2 .g1 i,.s3 .g1 i,.s4 .g1 i,.s5 .g1 i,.s3 .g2 i,.s4 .g2 i,.s5 .g2 i{background:var(--ink-p);box-shadow:0 0 14px color-mix(in oklab,var(--ink-p) 55%,transparent)}
.s1 .c1 i.a,.s1 .g1 i.a{transition-delay:calc(var(--k) * 80ms + 160ms)}
.s2 .c1 i.b,.s2 .g1 i.b{transition-delay:calc(var(--k) * 360ms + 60ms)}
.s3 .c2 i,.s3 .g2 i,.s5 .c3 i{transition-delay:calc(var(--k) * 60ms)}
.s6 .scell.c0 i,.s7 .scell.c0 i,.s6 .g0 i,.s7 .g0 i{background:var(--ink-l);box-shadow:none;transition-delay:calc(var(--r) * 60ms + 640ms)}
.s7 .scell i,.s7 .pseg i{background:color-mix(in oklab,var(--warn) 45%,var(--ink))}
.s1 .scell.c0 i,.s2 .scell.c0 i,.s3 .scell.c0 i,.s4 .scell.c0 i,.s5 .scell.c0 i,.s2 .c1 i.a{animation:cpulse 1.1s linear infinite;animation-delay:calc(var(--k) * 110ms)}
.skey{position:relative;width:216px;height:216px;border-radius:50%;display:block;z-index:1;transition:transform .25s var(--spring)}
.skey:hover{transform:scale(1.025)}.skey:active{transform:scale(.975)}
.skey:focus-visible{outline-color:#fff!important}
.cyl{width:100%;height:100%;overflow:visible;display:block}
.ctk path{stroke:var(--ink-l);stroke-width:3;stroke-linecap:round;transition:stroke .2s;transition-delay:calc(var(--k) * 9ms)}
.cpr0{fill:none;stroke:var(--ink3);stroke-width:5}
.cpr{fill:none;stroke:var(--tertiary);stroke-width:5;stroke-linecap:round;stroke-dasharray:100;stroke-dashoffset:100;transition:stroke-dashoffset .3s var(--ease)}
.cb0{fill:var(--ink2);stroke:var(--ink-l);stroke-width:2}.cb1{fill:var(--ink3);stroke:rgb(0 0 0 / .35);stroke-width:3}
.plug{transform-origin:80px 80px;transition:transform .42s var(--spring)}
.slot{stroke:rgb(0 0 0 / .45);stroke-width:12;stroke-linecap:round}
.bow{fill:var(--ink-s);transition:fill .3s}.eye{fill:var(--ink3)}.mark{stroke:var(--ink3);stroke-width:4;stroke-linecap:round}
.s0 .k1 .bow,.s1 .k2 .bow,.s2 .k2 .bow{fill:#fff}
.s0 .k1 .cb0,.s1 .k2 .cb0{stroke:var(--ink-p);stroke-width:3;animation:breathe 1.5s infinite}
.s1 .k1 .plug,.s2 .k1 .plug,.s3 .k1 .plug,.s4 .k1 .plug,.s5 .k1 .plug,.s3 .k2 .plug,.s4 .k2 .plug,.s5 .k2 .plug{transform:rotate(90deg)}
.s2 .k2 .plug{transform:rotate(58deg);transition:transform 2s cubic-bezier(.35,.05,.6,1)}
.s1 .k1 .bow,.s2 .k1 .bow,.s3 .k1 .bow,.s4 .k1 .bow,.s5 .k1 .bow,.s3 .k2 .bow,.s4 .k2 .bow,.s5 .k2 .bow{fill:var(--ink-p)}
.s1 .k1 .ctk path,.s2 .k1 .ctk path,.s3 .k1 .ctk path,.s4 .k1 .ctk path,.s5 .k1 .ctk path,.s3 .k2 .ctk path,.s4 .k2 .ctk path,.s5 .k2 .ctk path{stroke:var(--ink-p)}
.s2 .k2 .ctk path{stroke:var(--tertiary);transition-delay:calc(var(--k) * 60ms)}
.s2 .k2 .cpr{stroke-dashoffset:34;animation:cholding 2s linear both}
.s2 .k2 .cyl{animation:rumble .18s linear infinite}
.s1 .k1 .cyl,.s3 .k2 .cyl{animation:clunk .42s var(--spring) both .3s}
.schan{position:relative;height:88px;border-radius:20px;background:var(--ink2);box-shadow:inset 0 0 0 1.5px var(--ink-l);overflow:hidden;transition:box-shadow .3s}
.s3 .schan,.s4 .schan{box-shadow:inset 0 0 0 2px var(--tertiary)}
.schan::after{content:'';position:absolute;right:0;top:0;bottom:0;width:14px;background:repeating-linear-gradient(0deg,var(--ink-l) 0 8px,transparent 8px 14px)}
.sbolt{position:absolute;z-index:1;top:8px;bottom:8px;left:calc(8px + (100% - 130px) * var(--p) / 100);width:108px;border-radius:12px;background:var(--ink-l);display:flex;justify-content:center;align-items:center;gap:7px;transition:left .5s var(--spring),background .3s}
.sbolt i{width:5px;height:30px;border-radius:3px;background:rgb(0 0 0 / .35)}
.s3 .sbolt,.s4 .sbolt{background:var(--tertiary)}.s5 .sbolt{background:var(--ink-p)}
.s3 .sbolt{animation:beckon 1.4s var(--ease) infinite}
.s4 .sbolt::after{content:'';position:absolute;right:100%;top:30%;bottom:30%;width:70px;background:linear-gradient(90deg,transparent,var(--tertiary));opacity:.8;animation:breathe .25s infinite}
.sfill{position:absolute;left:0;top:40px;height:8px;width:calc(8px + (100% - 130px) * var(--p) / 100);background:var(--ink-p);transition:width .5s var(--spring)}
.schan input{position:absolute;inset:0;z-index:2;width:100%;height:100%;margin:0;opacity:0;cursor:grab}
.schan em{position:absolute;inset:0 18px 0 124px;display:grid;place-items:center;font-style:normal;font-size:14px;color:var(--ink-s)}
.slab{position:absolute;bottom:4px;transform:translateX(-50%);font-weight:550;font-size:14px;color:var(--ink-s);white-space:nowrap}
.sflash{position:absolute;left:0;right:0;top:calc(50% - 22px - 60px);height:120px;pointer-events:none;background:linear-gradient(90deg,transparent,color-mix(in oklab,var(--ink-p) 70%,transparent),transparent);opacity:0;transform:scaleX(.2)}
.s5 .sflash{animation:flashline .9s var(--ease) both}
.sburst{position:absolute;inset:50% auto auto 50%;width:0;height:0}
.sburst u,.sburst i{position:absolute;opacity:0}
.sburst u{left:-70px;top:-70px;width:140px;height:140px;border-radius:50%;border:3px solid var(--ink-p)}
.sburst i{left:-2px;top:-2px;width:4px;height:26px;border-radius:2px;background:var(--ink-p);transform:rotate(var(--a)) translateY(calc(-1 * var(--q)))}
.s5 .sburst u{animation:ringout 1.3s var(--ease) both .25s}.s5 .sburst u+u{animation-delay:.42s}.s5 .sburst u+u+u{animation-delay:.6s}
.s5 .sburst i{animation:ray .9s var(--ease) both .25s}
.scg{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr) minmax(0,1fr);gap:0;border-top:1px solid var(--ink-l)}
.scp{padding:22px 28px 0 0;min-height:290px;display:flex;flex-direction:column;gap:10px}
.scp+.scp{padding-left:28px;border-left:1px solid var(--ink-l)}
.scp h3{font-size:15px;font-weight:600;color:var(--ink-s)}
.sc .t2{color:var(--ink-s)}
.wr{display:flex;flex-direction:column}
.wrow{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr) 18px minmax(0,1fr);gap:10px;align-items:center;min-height:46px;font-size:14.5px;font-variant-numeric:tabular-nums;border-top:1px solid var(--ink-l);animation:rise .4s var(--spring) both;animation-delay:calc(var(--j) * 60ms + 200ms)}
.wrow:first-child{border-top:0}
.wrow code{font-family:ui-monospace,Consolas,monospace;font-size:13.5px}
.wrow .old{color:var(--ink-s);text-decoration:line-through;text-decoration-color:var(--ink-l)}.wrow .new{font-weight:620}
.wrow .i{color:var(--ink-s)}
.wrow.cmd{grid-template-columns:auto minmax(0,1fr);gap:16px}.wrow.cmd span{color:var(--ink-s);font-size:13.5px}
.runl{display:flex;flex-direction:column}
.runr{display:flex;align-items:center;gap:14px;min-height:50px;font-size:15px;border-top:1px solid var(--ink-l);animation:slideIn .5s var(--spring) both;animation-delay:calc(var(--j) * 170ms + 500ms)}
.runr:first-child{border-top:0}
.runr small{font-size:13.5px;color:var(--ink-s)}
.rm{width:26px;height:26px;border-radius:50%;display:grid;place-items:center;box-shadow:inset 0 0 0 2px var(--ink-l);flex:none}
.r1 .rm{background:var(--ink-p);color:var(--ink);box-shadow:none}
.r2 .rm{box-shadow:inset 0 0 0 3px var(--ink-l);border:3px solid transparent;border-top-color:var(--ink-p);animation:spin 1s linear infinite}
.sst{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}
.sstep{display:flex;align-items:center;gap:12px;min-height:44px;font-size:15px;color:var(--ink-s);transition:color .3s}
.sstep>span{width:24px;height:24px;border-radius:50%;flex:none;box-shadow:inset 0 0 0 2px var(--ink-l);display:grid;place-items:center;transition:background .3s,box-shadow .3s}
.sstep.now{color:var(--ink-t);font-weight:600}.sstep.now>span{box-shadow:inset 0 0 0 3px var(--ink-p)}
.sstep.on{color:var(--ink-t)}.sstep.on>span{background:var(--ink-p);box-shadow:none}
.sstep.on>span::after{content:'';width:10px;height:5px;border-left:2.4px solid var(--ink);border-bottom:2.4px solid var(--ink);transform:translateY(-1px) rotate(-45deg);animation:pop .35s var(--spring) both}
.sca{display:flex;gap:8px;flex-wrap:wrap;margin-top:6px}
.sc .btn.wh{background:#fff!important;color:var(--ink)!important}.sc .btn.gh{background:rgb(255 255 255 / .14)!important;color:#fff!important}
.scw{display:flex;flex-direction:column}
.scw span{display:grid;grid-template-columns:26px 48px minmax(0,1fr);align-items:center;gap:8px;min-height:44px;font-size:14px;color:var(--ink-s)}.scw b{color:var(--ink-t);font-weight:600}
.scbar{margin-top:auto;display:flex;align-items:center;gap:14px;font-size:13px;color:var(--ink-s)}
.scbar .seg{background:var(--ink2)}.scbar .seg .ind{background:var(--ink-l);box-shadow:none}.scbar .seg button{color:var(--ink-s);min-height:34px}.scbar .seg button[aria-pressed=true]{color:#fff}
.s6 .sline2,.s7 .sline2{filter:saturate(.7)}
.s7 .sexp{display:none}
/* phone form */
.sc.pho{height:844px;padding:0 18px 16px;gap:8px}
.sc.pho .sb{margin:0 -18px;flex:none}
.sc.pho .sch5{display:block;flex:none}.sc.pho .sch5 h2{font-size:24px;margin-top:4px}.sc.pho .sch5 p{font-size:13.5px;margin-top:4px;min-height:38px}
.sc.pho .sck{font-size:13px}
.sc.pho .wrow{grid-template-columns:78px minmax(0,1fr) 14px minmax(0,1fr);gap:6px;min-height:34px;font-size:13px}.sc.pho .wrow code{font-size:12px}
.sc.pho .wrow.cmd{grid-template-columns:minmax(0,1fr);gap:0;padding:5px 0}
.sc.pho .runr{min-height:34px;font-size:13.5px;gap:10px}
.pline{flex:1;min-height:0;display:grid;grid-template-columns:96px minmax(0,1fr);grid-template-rows:minmax(10px,.7fr) 96px minmax(16px,1.2fr) 96px minmax(10px,.8fr) 48px;align-items:center;justify-items:center;column-gap:16px}
.pline .skey{width:96px;height:96px;grid-column:1}
.pline .plab{grid-column:2;justify-self:start;font-size:14px;font-weight:550;color:var(--ink-s)}
.pseg{grid-column:1/-1;justify-self:start;margin-left:44px;width:8px;height:100%;display:flex;flex-direction:column;gap:3px;padding:3px 0}
.pline .snode{width:48px;height:48px;grid-column:1}
.sc.pho .schan{height:60px;flex:none}.sc.pho .sbolt{width:76px;left:calc(8px + (100% - 98px) * var(--p) / 100)}.sc.pho .sfill{top:26px;width:calc(8px + (100% - 98px) * var(--p) / 100)}.sc.pho .sbolt i{height:22px}.sc.pho .schan em{inset:0 18px 0 92px}
.s4 .schan em,.s5 .schan em{opacity:0}
.pexit{display:flex;gap:8px;flex:none}.pexit .sexit{flex:1;justify-content:center;min-height:52px}.pexit .btn{min-height:52px}

/* ---------- the warning, three strengths ---------- */
.bmgrid{display:flex;flex-direction:column;gap:18px}
.bmfig{margin:0;display:flex;flex-direction:column;gap:10px;min-width:0}
.bmfig figcaption{display:flex;align-items:center;gap:10px;min-height:40px;font-size:14px;color:var(--sub)}.bmfig figcaption b{font-size:16px;color:var(--text);font-weight:640}.bmfig figcaption span{flex:1}.bmfig figcaption .btn span{flex:none}
.bmh{font-size:16px;font-weight:640;margin-top:6px!important}
.faux{position:relative;height:300px;border-radius:18px;overflow:hidden;background:var(--bg);box-shadow:inset 0 0 0 1px var(--line);display:grid;grid-template-columns:54px minmax(0,1fr);isolation:isolate}
.faux.l3{height:640px;display:block;box-shadow:none}
.fxr{background:var(--ink);padding:18px 12px;display:flex;flex-direction:column;gap:14px}.fxr i{height:8px;border-radius:4px;background:var(--ink-l)}
.fxm{padding:22px 24px;display:flex;flex-direction:column;gap:12px}.fxm i{height:10px;border-radius:5px;background:var(--surf-high)}.fxm .h{width:34%;height:18px;border-radius:7px}.fxm .p{flex:1;border-radius:14px;background:var(--surf);box-shadow:inset 0 0 0 1px var(--line)}
.lnk{min-height:40px;padding:0 10px!important;font-weight:620!important;text-decoration:underline;text-underline-offset:3px;color:inherit!important;border-radius:10px}
.bm1{position:absolute;right:18px;bottom:18px;z-index:2}
.bm1c{display:flex;align-items:center;gap:12px;min-height:66px;width:372px;padding:8px 8px 8px 14px;border-radius:16px;background:var(--surf);color:var(--text);box-shadow:var(--e3);animation:nudge .42s var(--spring) both .25s}
.bm1c b,.bm2h b,.whor b{display:block;font-weight:620;font-size:14.5px}.bm1c .grow>span,.bm2h .grow>span{display:block;font-size:13px;color:var(--sub);line-height:1.35}
.bmf{width:46px;height:46px;border-radius:50%;flex:none;display:grid;place-items:center;background:var(--warn-c);color:var(--on-warn-c)}.bmf.s{width:36px;height:36px;background:var(--primary-c);color:var(--on-primary-c)}
.bm2{position:absolute;inset:0;z-index:2;display:grid;place-items:center;background:rgb(6 18 24 / .46);animation:fade .25s both}
.bm2{isolation:isolate}
.bm2c{position:relative;isolation:auto;width:min(480px,92%);border-radius:20px;background:var(--surf);color:var(--text);padding:18px 20px;display:flex;flex-direction:column;gap:10px;box-shadow:var(--e3);animation:shake .6s var(--ease) both .18s}
.bm2c::before{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;background:var(--surf)}
.bm2h{display:flex;align-items:center;gap:14px}
.bmr{position:absolute;inset:0;z-index:-1}.bmr i{position:absolute;inset:0;border-radius:20px;border:3px solid var(--warn);opacity:0;animation:ring5 1.8s var(--ease) infinite;animation-delay:calc(var(--d,0) * 1s)}.bmr i:nth-child(2){--d:.45}.bmr i:nth-child(3){--d:.9}
.whol{display:flex;flex-direction:column}
.whor{display:flex;align-items:center;gap:12px;min-height:46px;font-size:13.5px;animation:rise .4s var(--spring) both;animation-delay:calc(var(--j) * 90ms + 350ms)}
.whor+.whor{border-top:1px solid var(--line)}
.whor .grow{display:flex;gap:10px;align-items:baseline;min-width:0}.whor .grow>span{color:var(--sub);min-width:0}
.whoi{display:grid;color:var(--sub)}
.whor em{font-style:normal;font-weight:600;font-size:13px;white-space:nowrap}.whor .w3{color:var(--on-bad-c)}.whor .w2{color:var(--on-warn-c)}.whor .w1{color:var(--sub)}
.bm3{position:absolute;inset:0;z-index:2;overflow:hidden;background:oklch(.27 .105 24);color:#fff;display:grid;place-items:center;padding:34px 48px}
.bm3::before{content:'';position:absolute;inset:0;background:radial-gradient(70% 60% at 50% 45%,oklch(.5 .2 26),transparent 75%);animation:alarm 1.6s ease-in-out infinite}
.hz{position:absolute;left:-60px;right:-60px;height:26px;background:repeating-linear-gradient(-55deg,#ffd23f 0 24px,#1b0a08 24px 48px);background-size:58.6px 26px;animation:hz5 1.2s linear infinite}
.hz.t{top:0}.hz.b{bottom:0;animation-direction:reverse}
.siren{position:absolute;top:26px;width:0;height:0}.siren.l{left:0}.siren.r{right:0}
.siren i{position:absolute;left:-620px;top:-620px;width:1240px;height:1240px;border-radius:50%;background:conic-gradient(from 100deg,transparent 0 8deg,rgb(255 120 90 / .5) 22deg,rgb(255 190 120 / .16) 34deg,transparent 46deg);animation:sweep5 1.6s linear infinite}
.siren.r i{background:conic-gradient(from 214deg,transparent 0 8deg,rgb(255 120 90 / .5) 22deg,rgb(255 190 120 / .16) 34deg,transparent 46deg);animation-direction:reverse}
.siren b{position:absolute;left:-34px;top:-34px;width:68px;height:68px;border-radius:50%;background:radial-gradient(circle,#ffe2b8,#ff5a3c 55%,transparent 72%);animation:breathe .8s infinite}
.bm3i{position:relative;width:min(760px,100%);display:flex;flex-direction:column;align-items:stretch;gap:12px;text-align:center}
.bm3k{display:inline-flex;align-items:center;justify-content:center;gap:8px;font-size:14px;font-weight:600}
.bm3t{font-size:68px;font-weight:680;font-stretch:86%;letter-spacing:-.022em;line-height:1;text-wrap:balance;animation:slam5 .52s var(--spring) both}
.snap{position:relative;width:100%;max-width:620px;aspect-ratio:760/200;margin:2px auto -2px}
.snap>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.snap>svg path{fill:none;stroke:#ffd9c9;stroke-width:5;stroke-linecap:round;stroke-linejoin:round}
.sn0{animation:draw .7s var(--ease) both}
.snl{transform-origin:300px 100px;transform:rotate(16deg);animation:snapL .55s var(--spring) both .9s}
.snr{opacity:.45;transform-origin:640px 100px;transform:translate(6px,3px);animation:snapR .55s var(--spring) both .9s}
.snr path{stroke-dasharray:9 11}
.spk circle{fill:#ffd23f;opacity:0;animation:spark5 .8s var(--ease) both calc(.9s + var(--k) * 18ms)}
.sno{position:absolute;transform:translate(-50%,-50%);display:grid;place-items:center;border-radius:50%;background:#fff;color:oklch(.35 .14 24)}
.sno.r{width:52px;height:52px}.sno.d{width:40px;height:40px;background:oklch(.36 .07 24);color:#ffd9c9;animation:dark5 .5s ease both calc(1s + var(--k) * 160ms)}
.bm3 .whol{text-align:left;background:rgb(0 0 0 / .26);border-radius:14px;padding:2px 16px}
.pho .bm3k .i{display:none}
.bm3 .whor+.whor{border-color:rgb(255 255 255 / .16)}.bm3 .whor .grow>span,.bm3 .whoi{color:rgb(255 255 255 / .86)}.bm3 .whor em{color:#ffd9a8}
.bm3a{display:grid;grid-template-columns:1.35fr 1fr;gap:12px}
.bmout{display:flex;align-items:center;justify-content:center;gap:10px;min-height:64px;border-radius:18px;background:#fff!important;color:oklch(.32 .12 24)!important;font-size:18px!important;font-weight:680!important;transition:transform .2s var(--spring)}
.bmout:hover{transform:scale(1.015)}.bmout:active{transform:scale(.98)}
.bmhold{position:relative;overflow:hidden;min-height:64px;border-radius:18px;background:rgb(0 0 0 / .3)!important;color:#fff!important;box-shadow:inset 0 0 0 1.5px rgb(255 255 255 / .4);font-size:15px!important;font-weight:600!important}
.bmhold span{position:relative}
.bmhold .hf{position:absolute;inset:0;background:oklch(.55 .2 28);transform-origin:left;transform:scaleX(0);transition:transform .4s var(--spring)}
.bmhold.hold .hf{transform:scaleX(1);transition:transform 3s linear}.bmhold.went .hf{transform:scaleX(1)}
.bm3f{font-size:14px;color:rgb(255 255 255 / .9)}
.bmfull{position:absolute;inset:0;z-index:9;height:1000px}.bmfull .bm3t{font-size:92px}.bmfull .bm3i{width:min(1040px,100%);gap:18px}
.bmst{display:grid;grid-template-columns:1.6fr 1fr 1fr;gap:16px;align-items:start}
.bmst .faux{height:300px}.bmst .fxr{padding:16px 10px}.bmst .faux.l3{height:300px}
.mini3{position:absolute;left:0;top:0;width:960px;height:590px;transform-origin:0 0;transform:scale(.509)}
.bmst .bm2c{width:94%;padding:14px}.bmst .whor .grow{flex-direction:column;gap:0}.bmst .whor em{display:none}.bmst .bm1{left:12px;right:12px}.bmst .bm1c{width:auto}
.bmst .bm2c .acts .btn{padding:0 10px!important;font-size:13px}
.bmph{position:absolute;inset:0}
.bm3.pho{padding:38px 18px 40px}.pho .bm3i{gap:10px}.pho .bm3t{font-size:38px}.pho .bm3k{font-size:13px;text-wrap:balance}.pho .bm3a{grid-template-columns:minmax(0,1fr)}.pho .bmout{order:2;min-height:68px}.pho .bmhold{min-height:52px}.pho .whor{flex-wrap:wrap;padding:6px 0;gap:2px 12px}.pho .whor .grow{flex-direction:column;gap:0}.pho .whor em{margin-left:31px}.pho .siren i{left:-420px;top:-420px;width:840px;height:840px}
.lang-both .bm3t{font-size:46px}.lang-both .pho .bm3t{font-size:27px}.lang-both .sch5 h2{font-size:38px}.lang-both .sc.pho .sch5 h2{font-size:19px}
@container (max-width:860px){.bm3t{font-size:52px}}

@keyframes xdrain{from{transform:scaleX(1)}to{transform:scaleX(0)}}
@keyframes xnum{from{--v:60}to{--v:0}}
@keyframes cpulse{30%{filter:brightness(1.5)}}
@keyframes cholding{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}
@keyframes rumble{25%{transform:translate(1.5px,-1px)}50%{transform:translate(-1.5px,1px)}75%{transform:translate(1px,1.5px)}}
@keyframes clunk{30%{transform:scale(1.07)}60%{transform:scale(.985)}}
@keyframes beckon{0%,100%{transform:none}35%{transform:translateX(16px)}}
@keyframes hit{0%{transform:scale(1)}25%{transform:scale(1.35)}}
@keyframes flashline{0%{opacity:0;transform:scaleX(.1) translateX(-30%)}35%{opacity:1;transform:scaleX(1)}100%{opacity:0;transform:scaleX(1.2) translateX(20%)}}
@keyframes ringout{from{opacity:1;transform:scale(.25)}to{opacity:0;transform:scale(2.6)}}
@keyframes ray{0%{opacity:0;transform:rotate(var(--a)) translateY(-20px) scaleY(.3)}30%{opacity:1}100%{opacity:0;transform:rotate(var(--a)) translateY(calc(-1 * var(--q) - 90px)) scaleY(.5)}}
@keyframes exitPop{40%{transform:scale(1.08)}}
@keyframes nudge{0%{opacity:0;transform:translateX(40px)}55%{transform:translateX(-8px)}}
@keyframes ring5{from{opacity:.9;transform:scale(1)}to{opacity:0;transform:scale(1.17,1.32)}}
@keyframes alarm{50%{opacity:.45}}
@keyframes hz5{to{background-position-x:58.6px}}
@keyframes sweep5{to{transform:rotate(360deg)}}
@keyframes slam5{from{opacity:0;transform:scale(2.4)}60%{opacity:1;transform:scale(.96)}}
@keyframes snapL{from{transform:rotate(0) scaleX(1.32)}}
@keyframes snapR{from{opacity:1;transform:translate(-18px,0)}}
@keyframes spark5{0%{opacity:1;transform:translate(0,0)}100%{opacity:0;transform:translate(var(--x),var(--y))}}
@keyframes dark5{from{background:#fff;color:oklch(.35 .14 24)}}

/* ---------- full history ---------- */
.fhh{display:flex;align-items:center;gap:30px;flex-wrap:wrap}.fhh .disp{font-size:30px}.fhh .warnt{color:var(--tertiary-t)}
.dstrip{position:relative;height:118px;margin-top:8px;border-bottom:2px solid var(--line2)}
.dstrip svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.dz{stroke:var(--line2);stroke-width:1;vector-effect:non-scaling-stroke;fill:none;transition:opacity .3s}
.only .dz{opacity:.12}
.dgap{fill:color-mix(in oklab,var(--warn) 22%,var(--surf))}
.dgl{position:absolute;top:-18px;font-size:12px;color:var(--on-warn-c);white-space:nowrap;transform:translateY(-2px)}
.dmk{fill:var(--primary);transform-box:fill-box;transform-origin:bottom;animation:growY .6s var(--spring) both;animation-delay:calc(var(--k) * 2.6ms + 150ms)}
.dpick{position:absolute;top:0;bottom:0;width:30px;margin-left:-15px;z-index:1;transition:background .2s;border-radius:8px}
.dpick:hover{background:color-mix(in oklab,var(--primary) 12%,transparent)}
.dpick i{position:absolute;left:50%;bottom:-8px;width:14px;height:14px;margin-left:-7px;border-radius:50%;background:var(--surf);box-shadow:inset 0 0 0 3px var(--primary);transition:transform .3s var(--spring),background .2s}
.dpick.oth i{box-shadow:inset 0 0 0 3px var(--tertiary)}
.dpick[aria-pressed=true] i{background:var(--primary);transform:scale(1.4)}.dpick.oth[aria-pressed=true] i{background:var(--tertiary)}
.dpick[aria-pressed=true]{background:color-mix(in oklab,var(--primary) 10%,transparent)}
.drng{position:absolute;top:0;bottom:0;background:color-mix(in oklab,var(--primary) 14%,transparent);border-radius:8px;transition:left .5s var(--spring),width .5s var(--spring)}
.dpick b{position:absolute;top:2px;left:0;right:0;text-align:center;font-size:14px;font-weight:700;color:var(--primary)}
.dnow{position:absolute;top:0;bottom:-8px;width:2px;background:var(--tertiary)}
.dax{display:flex;justify-content:space-between;font-size:12.5px;color:var(--sub);font-variant-numeric:tabular-nums;margin-top:4px}
.lgnd{display:flex;gap:8px 22px;flex-wrap:wrap;font-size:13px;color:var(--sub)}.lgnd span{display:inline-flex;align-items:center;gap:8px}
.lgnd i{width:10px;height:14px;border-radius:3px}.lgnd .k1{background:var(--primary)}.lgnd .k2{background:var(--line);height:8px}.lgnd .k3{background:color-mix(in oklab,var(--warn) 30%,var(--surf))}.lgnd .k4{border-radius:50%;width:12px;height:12px;box-shadow:inset 0 0 0 3px var(--tertiary)}
.fhlist{display:flex;flex-direction:column}
.fhr{display:grid;grid-template-columns:56px minmax(0,1fr) auto;gap:14px;align-items:start;width:100%;text-align:left;padding:7px 20px!important;border-top:1px solid var(--line)!important;transition:background .2s}
.fhr:hover{background:var(--surf-low)}.fhr.on{background:var(--primary-c)}
.fht{font-variant-numeric:tabular-nums;font-size:14px;font-weight:600;line-height:30px;white-space:nowrap}
.fhid{font-size:12.5px;color:var(--sub);line-height:30px}
.fhc{display:flex;flex-direction:column;min-width:0}
.fhl{display:grid;grid-template-columns:200px minmax(0,1fr) 16px minmax(0,1.1fr) 150px;gap:12px;align-items:center;min-height:30px;font-size:13.5px;font-variant-numeric:tabular-nums}
.fhl code,.fhid,.g5 code,.ask5 code,.pdiff code{font-family:ui-monospace,Consolas,monospace;font-size:12.5px}
.fhl .old{color:var(--sub);text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.fhl .new{grid-column:4;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.fhl .i{color:var(--sub)}
.fhl .by{grid-column:5}
.by{font-size:13px;color:var(--sub);display:inline-flex;align-items:center;gap:8px;white-space:nowrap}.by::before{content:'';width:9px;height:9px;border-radius:50%;background:var(--primary);flex:none}.by.b1::before{background:var(--tertiary)}.by.b2::before{background:var(--line2)}.by.b3::before{background:none;box-shadow:inset 0 0 0 2px var(--primary)}
.by.b1{color:var(--tertiary-t);font-weight:600}
.lane5{position:relative;height:calc(var(--rows) * 46px)}
.ln5{position:absolute;top:calc(var(--y) * 46px + 6px);height:34px;border-radius:9px;background:var(--primary-c);color:var(--on-primary-c);display:flex;align-items:center;padding:0 10px;overflow:hidden;font-size:13.5px;font-variant-numeric:tabular-nums;box-shadow:inset 3px 0 0 var(--primary);transform-origin:left;animation:growX .5s var(--ease) both;animation-delay:calc(var(--j) * 120ms + 150ms)}
.ln5 b{white-space:nowrap}
.ln5.b1{background:var(--tertiary-c);color:var(--on-tertiary-c);box-shadow:inset 3px 0 0 var(--tertiary)}.ln5.b2{background:var(--surf-high);color:var(--text);box-shadow:inset 3px 0 0 var(--line2)}
.ln5.cur{background:var(--primary);color:var(--on-primary)}
.vrow{display:grid;grid-template-columns:150px minmax(0,1fr) 170px auto;gap:14px;align-items:center;min-height:54px;border-top:1px solid var(--line);font-size:14.5px;animation:rise .4s var(--spring) both}
.vrow b{font-weight:620;font-variant-numeric:tabular-nums}
.ask5{display:flex;align-items:center;gap:10px;padding:12px 16px;border-radius:14px;background:var(--primary-c);color:var(--on-primary-c);animation:rise .35s var(--spring) both}.ask5 .grow{display:flex;flex-direction:column;gap:2px}.ask5 .i{vertical-align:-2px}
.cgrp{display:grid;grid-template-columns:150px minmax(0,1fr);gap:14px;padding:10px 0;border-top:1px solid var(--line)}.cgrp:first-child{border-top:0}
.cgrp h4{font-size:14.5px;font-weight:620;line-height:36px}.cgrp h4 small{font-weight:450;color:var(--sub)}
.cgrp .fhl{min-height:36px;animation:rise .4s var(--spring) both;animation-delay:calc(var(--j) * 40ms)}
.seen{display:flex;flex-direction:column}
.sr5{display:grid;grid-template-columns:24px 170px minmax(0,1fr) 190px 90px;gap:14px;align-items:center;min-height:60px;border-top:1px solid var(--line);animation:rise .4s var(--spring) both;animation-delay:calc(var(--j) * 40ms)}.sr5:first-child{border-top:0}
.si{color:var(--sub);display:grid}.sn5 b{display:block;font-weight:600;font-size:14.5px}.sn5 small{color:var(--sub)}
.sbar5{position:relative;height:14px;border-radius:7px;background:var(--surf-high);overflow:hidden}.sbar5 i{position:absolute;top:0;bottom:0;background:var(--primary);transform-origin:left;animation:growX .7s var(--ease) both .2s}
.recg{display:grid;grid-template-columns:auto minmax(0,1fr);gap:36px;align-items:center}
.g5{display:flex;align-items:center;gap:12px;min-height:46px;font-size:14px;border-top:1px solid var(--line)}.g5:first-child{border-top:0}
.g5 .grow{min-width:0;overflow-wrap:anywhere}.g5.tall{min-height:58px}.g5.tall b{display:block;font-weight:560}.g5.tall small{color:var(--sub);font-size:13px}
/* ---------- outside addresses ---------- */
.wtop{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:28px;padding:18px 22px;align-items:center}
.wbig{display:block;font-size:44px;font-weight:640;font-stretch:82%;letter-spacing:-.01em;line-height:1.15;font-variant-numeric:tabular-nums;margin-bottom:8px}
.ph .wbig{font-size:27px;margin:0}
.expm{animation:slideIn .35s var(--spring) both}
.wfacts{margin:0;display:grid;grid-template-columns:1fr 1fr;gap:12px 24px}.wfacts div{border-left:2px solid var(--line);padding-left:14px}.wfacts dt{font-size:13px;color:var(--sub)}.wfacts dd{margin:0;font-weight:600;font-variant-numeric:tabular-nums}
.note{display:flex;align-items:center;gap:12px;padding:10px 22px;font-size:14px;border-radius:0 0 18px 18px;transition:background .4s,color .4s}.note.ok{background:var(--good-c);color:var(--on-good-c)}.note.warn{background:var(--warn-c);color:var(--on-warn-c)}
.note .t2{color:inherit}.note .rowx{flex-wrap:nowrap;white-space:nowrap}
.pnote{border-radius:14px;padding:10px 14px;font-size:13px;align-items:flex-start}
.wr5{display:grid;grid-template-columns:130px minmax(0,1fr) 150px;gap:16px;align-items:center;min-height:42px;font-variant-numeric:tabular-nums}
.wa{font-weight:600;font-size:14px}.wd{font-size:13.5px;color:var(--sub);text-align:right}
.wt{position:relative;height:26px;border-radius:8px;background:repeating-linear-gradient(90deg,var(--line) 0 1px,transparent 1px calc(100% / 30)),var(--surf-low)}
.wbar{position:absolute;top:0;bottom:0;min-width:10px;border-radius:8px;background:color-mix(in oklab,var(--primary) 42%,var(--surf))!important;transform-origin:left;animation:growX .7s var(--ease) both;animation-delay:calc((5 - var(--j)) * 120ms);transition:background .2s}
.wbar.cur{background:var(--primary)!important}.wbar.on{box-shadow:0 0 0 2px var(--surf),0 0 0 4px var(--primary)}.wbar:hover{filter:brightness(1.1)}
.wr5.o .wt{background:none;border-top:1px solid var(--line)}
.wout{position:absolute;top:6px;width:6px;height:16px;border-radius:3px;margin-left:-3px;background:var(--bad);animation:pop .5s var(--spring) both;animation-delay:calc(var(--j) * 90ms + 700ms)}
.wax{display:flex;justify-content:space-between;font-size:12.5px;color:var(--sub);padding:2px 166px 0 146px}
.wphone .wr5{grid-template-columns:minmax(0,1fr) auto;gap:0 8px;min-height:38px}.wphone .wt{grid-column:1/-1;grid-row:2;height:12px;border-radius:5px}.wphone .wbar{border-radius:5px}.wphone .wout{top:2px;height:9px}.wphone .wax{padding:2px 0 0}.wphone .wa{font-size:13px}.wphone .wd{font-size:12.5px}
/* ---------- logs ---------- */
.lgtop{display:grid;grid-template-columns:repeat(4,112px) minmax(0,1fr);gap:10px;align-items:stretch}
.lgc{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:0;padding:8px 14px!important;border-radius:14px;box-shadow:inset 0 0 0 1px var(--line);font-size:13.5px!important;color:var(--sub);transition:background .2s,opacity .2s;position:relative;min-height:72px}
.lgc .disp{font-size:26px;line-height:1.1;color:var(--text)}
.lgc::before{content:'';position:absolute;right:12px;top:12px;width:10px;height:10px;border-radius:50%;background:var(--lc)}
.lgc[aria-pressed=false]{opacity:.55}.lgc[aria-pressed=true]{background:color-mix(in oklab,var(--lc) 10%,var(--surf));box-shadow:inset 0 0 0 1.5px var(--lc)}
.le{--lc:var(--bad)}.lw{--lc:var(--warn)}.li{--lc:var(--primary)}.ld{--lc:var(--line2)}
.lhist{display:flex;align-items:flex-end;gap:4px;height:92px;padding-left:14px}.lhist+.dax{padding-left:14px}
.lhist i{flex:1;display:flex;flex-direction:column;justify-content:flex-end;transform-origin:bottom;animation:growY .5s var(--spring) both;animation-delay:calc(var(--k) * 25ms)}
.lhist u{display:block}.lhist .e{background:var(--bad);border-radius:3px 3px 0 0}.lhist .w{background:var(--warn)}.lhist .n{background:var(--primary-c);border-radius:0 0 3px 3px}
.lge{border-top:1px solid var(--line)}.lge.on{background:var(--surf-low)}
.lgb{display:flex;align-items:center;gap:14px;width:100%;min-height:60px;padding:8px 20px!important;text-align:left}.pb2>.lge>.lgb{padding:8px 0!important}
.cols .lge:last-child>.lgb{border-radius:0 0 18px 18px}
.lgb:hover{background:var(--surf-low)}
.lgd{width:11px;height:11px;border-radius:50%;background:var(--lc);flex:none}.le .lgd{box-shadow:0 0 0 4px color-mix(in oklab,var(--bad) 20%,transparent)}
.lgb>.grow{display:block}.lgb b{display:block;font-weight:560;font-size:14.5px;line-height:1.3}.lgb small{color:var(--sub);font-size:12.5px;display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lgs{font-size:13px;color:var(--sub);white-space:nowrap}
.lgn{font-weight:650;font-size:13.5px;padding:3px 9px;border-radius:9px;background:var(--surf-high);font-variant-numeric:tabular-nums}
.lgt{font-size:13.5px;font-variant-numeric:tabular-nums;color:var(--sub);width:42px;text-align:right}
.lgx{padding:0 20px 14px 45px;display:flex;flex-direction:column;gap:10px;animation:rise .35s var(--spring) both}
.lgnone{padding:34px 20px;text-align:center;color:var(--sub);border-top:1px solid var(--line)}
.lgrep{position:absolute;z-index:8;right:32px;bottom:110px;width:420px;border-radius:18px;background:var(--ink);color:var(--ink-t);padding:12px 18px 18px;box-shadow:var(--e3);animation:toastIn .45s var(--spring) both}
.lgrep header{display:flex;align-items:center;gap:10px}.lgrep header b{font-size:15px;flex:1}.lgrep .icb{color:inherit!important}
.lgrep pre{margin:6px 0 0;font-family:ui-monospace,Consolas,monospace;font-size:12.5px;line-height:1.65;white-space:pre-wrap}
/* ---------- recorder ---------- */
.rring{position:relative;width:264px;height:264px;margin:10px auto}.rring.sm{width:188px;height:188px;margin:0}
.rring svg{width:100%;height:100%;transform:rotate(-90deg)}.rring circle{fill:none;stroke-width:8;stroke-linecap:round}
.rring .a{stroke:var(--surf-high)}.rring .b{stroke:var(--primary);stroke-dasharray:100;stroke-dashoffset:38;animation:rfill 114s linear both}
.rring>div{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}.rring .disp{font-size:56px;line-height:1}.rring.sm .disp{font-size:38px}.rring .disp small{font-size:18px;margin-left:4px;color:var(--sub);font-weight:500}
.rsec{--v:114;counter-reset:n var(--v);animation:rsec 114s linear both}.rsec::after{content:counter(n)}
.rring .t2{max-width:110px}
.rec0.off .b{animation:none;stroke-dashoffset:100;transition:stroke-dashoffset .9s var(--ease)}.rec0.off .rsec{animation:none;--v:0}
.rfacts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-bottom:1px solid var(--line)}.rfacts div{padding:16px 20px;border-left:1px solid var(--line)}.rfacts div:first-child{border:0}.rfacts .disp{font-size:28px;display:block}.rfacts small{font-size:13px;color:var(--sub)}
.cgrid{display:grid;grid-template-columns:repeat(36,minmax(0,1fr));gap:3px}
.cgrid i{aspect-ratio:1;border-radius:3px;background:var(--line);animation:pop .3s var(--spring) both;animation-delay:calc(var(--k) * 3ms)}.cgrid .c{background:var(--primary)}.cgrid .g{background:var(--warn)}.cgrid .f{background:none;box-shadow:inset 0 0 0 1px var(--line)}
/* ---------- motion language ---------- */
.ez{width:64px;height:32px;overflow:visible}.ez path{fill:none;stroke:var(--primary);stroke-width:3;vector-effect:non-scaling-stroke}
.mgrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
.mcard{border-radius:18px;background:var(--surf);box-shadow:var(--e1);display:flex;flex-direction:column;overflow:hidden}
.mcard:nth-child(11),.mcard:nth-child(12){grid-column:span 2}
.mdemo{height:176px;background:var(--surf-low);display:grid;place-items:center;overflow:hidden;position:relative}
.mcard footer{display:flex;align-items:center;gap:8px;padding:8px 8px 8px 18px;border-top:1px solid var(--line)}.mcard footer b{display:block;font-size:14.5px;font-weight:600}.mcard footer small{font-size:13px;color:var(--sub)}
.mdx5{display:flex;flex-direction:column;gap:9px;width:150px;align-items:stretch}
.mdx5 i{height:14px;border-radius:7px;background:var(--line2);opacity:.55;display:block}.mdx5 b{display:block}
.m-page .mdx5 i{height:30px;border-radius:9px;opacity:1;background:var(--primary-c);animation:rise .5s var(--spring) both}.m-page .mdx5 i:nth-child(2){animation-delay:90ms}.m-page .mdx5 i:nth-child(3){animation-delay:180ms}
.m-group .mdx5 b{height:30px;border-radius:9px;background:var(--primary)}.m-group .mdx5 i{margin-left:18px;animation:mopen .32s var(--spring) both .15s;transform-origin:top}
.m-list .mdx5 i{height:20px;animation:rise .4s var(--spring) both}.m-list .mdx5 i:nth-child(2){animation-delay:90ms}.m-list .mdx5 i:nth-child(3){animation-delay:180ms}.m-list .mdx5 i:nth-child(4){animation-delay:270ms}
.m-press .mdx5 b{height:52px;border-radius:15px;background:var(--primary);animation:mpress .6s var(--spring) both .2s}
.m-switch .mdx5 b{width:92px;height:54px;border-radius:27px;background:var(--primary);align-self:center;position:relative;animation:msw .4s ease both .25s}.m-switch u{position:absolute;right:7px;top:7px;width:40px;height:40px;border-radius:50%;background:var(--on-primary);animation:mswt .4s var(--spring) both .25s}
.m-seg .mdx5{display:grid;grid-template-columns:repeat(3,1fr);gap:0;height:46px;border-radius:13px;background:var(--surf-high);position:relative;width:186px}.m-seg b{position:absolute;left:calc(200% / 3 + 4px);top:4px;bottom:4px;width:calc(100% / 3 - 8px);border-radius:10px;background:var(--surf);box-shadow:inset 0 0 0 1px var(--line);animation:mseg .4s var(--spring) both .25s}.m-seg u{z-index:1;place-self:center;width:28px;height:8px;border-radius:4px;background:var(--line2)}
.m-roll .mdx5{align-items:center}.m-roll .mdx5 span{display:block;height:58px;overflow:hidden}.m-roll em{display:block;font-style:normal;font-size:50px;line-height:58px;font-weight:620;font-stretch:78%;font-variant-numeric:tabular-nums;transform:translateY(-58px);animation:mroll .45s var(--ease) both .25s}
.m-chart .mdx5,.m-ok .mdx5,.m-no .mdx5,.m-reboot .mdx5{width:82%}.mdx5 svg{width:100%;overflow:visible}.mdx5 svg path{fill:none;stroke:var(--primary);stroke-width:5;stroke-linecap:round;stroke-linejoin:round}
.m-chart svg path{animation:wipe .9s var(--ease) both .15s}
.m-toast .mdx5{width:auto;position:absolute;right:14px;bottom:14px}.m-toast b{display:flex;align-items:center;gap:12px;width:190px;height:56px;border-radius:15px;background:var(--ink);padding:0 14px;animation:toastIn .45s var(--spring) both .15s}.m-toast u{width:26px;height:26px;border-radius:50%;background:var(--ink-p);flex:none}.m-toast i{flex:1;background:var(--ink-s)}
.m-dialog .mdx5{position:absolute;inset:0;width:auto;display:grid;place-items:center}.m-dialog u{position:absolute;inset:0;background:rgb(6 18 24 / .4);animation:fade .35s both}.m-dialog b{position:relative;width:150px;padding:18px;border-radius:16px;background:var(--surf);display:flex;flex-direction:column;gap:10px;animation:dlg .6s var(--spring) both .1s}
.mdx5 circle{fill:var(--surf);stroke:var(--line2);stroke-width:4}.mdx5 svg path.a{stroke:var(--line);stroke-width:6}.mdx5 svg path.b{stroke-width:6;stroke-dasharray:1;animation:draw 1.1s var(--ease) both .1s}
.m-ok svg,.m-no svg{max-height:100px}.m-ok circle{stroke:var(--primary);fill:var(--primary)}.m-ok .z{transform-box:fill-box;transform-origin:center;animation:hit .6s var(--spring) both 1.1s}
.m-no .mdx5 svg path.b{stroke:var(--bad);animation-duration:.5s}.m-no circle{stroke:var(--bad)}.m-no .z{fill:var(--bad);animation:shake .6s both .5s}
.m-unlock .mdx5{width:80px}.m-unlock svg path.s{stroke:var(--primary);stroke-width:8;transform-origin:56px 42px;transform:rotate(26deg);animation:munl .52s var(--spring) both .35s}.m-unlock rect{fill:var(--primary)}.m-unlock circle{fill:var(--on-primary);stroke:none}
.m-reboot circle{fill:var(--primary);stroke:var(--primary)}.m-reboot g circle{animation:mreb 2.4s ease both}.m-reboot g circle:nth-child(2){animation-delay:.18s}.m-reboot g circle:nth-child(3){animation-delay:.36s}.m-reboot g circle:nth-child(4){animation-delay:.54s}
/* ---------- live without redrawing ---------- */
.ltab>.tr{min-height:52px}.ltab>.tr{animation:none!important}
.lv5{display:inline-block;width:max-content;min-width:64px;padding:4px 10px;margin-left:-10px;border-radius:9px;font-weight:600;overflow:hidden!important;transition:background .9s}
.lv5 em{font-style:normal;display:block}
.lgood .lv5.ch{background:var(--primary-c);animation:ltint .9s ease both}.lgood .lv5.ch em{animation:lroll .45s var(--ease) both}
.lchart{height:110px;overflow:hidden;margin:0 20px 6px;border-top:1px solid var(--line)}
.lchart svg{width:1320px;height:104px;display:block}.lchart path{fill:none;stroke:var(--primary);stroke-width:2.5}.lgood .lchart g{transition:transform 1.2s linear}
.lcount{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-top:1px solid var(--line)}.lcount div{padding:14px 20px;border-left:1px solid var(--line)}.lcount div:first-child{border:0}.lcount .disp{font-size:30px;display:block}.lcount small{font-size:13px;color:var(--sub)}
.lgood{box-shadow:inset 0 0 0 1.5px var(--good)}.lbad{box-shadow:inset 0 0 0 1.5px var(--bad)}.lbad .lcount .disp{color:var(--on-bad-c)}
.flash{animation:fullflash .7s ease both}.flash .lv5{background:none!important}
/* ---------- phone forms ---------- */
.pscroll{flex:1!important;min-height:0;overflow:auto;scrollbar-width:none;margin:0 -16px;padding:0 16px 4px;display:flex;flex-direction:column;gap:12px}.pscroll>*{flex:none}
.dstrip.ph5{height:74px;margin-top:12px}.dstrip.ph5 .dpick{width:24px;margin-left:-12px}.dstrip.ph5 .dpick i{width:10px;height:10px;margin-left:-5px;bottom:-6px}.ph5 .dgl{display:none}.ph .dax{font-size:11.5px}.ph .dax span:nth-child(even){display:none}
.fhp .fhr{grid-template-columns:46px minmax(0,1fr);gap:8px;padding:6px 14px!important}.fhp .fhr:first-of-type{border-top:0!important}.fhp .fhid{display:none}.fhp .fhl{display:flex;flex-wrap:wrap;gap:0 8px;min-height:0;padding:4px 0}.fhp .fhl code{flex:1 1 100%;font-weight:600}.fhp .fhl .old{text-align:left}.fhp .fhl .by{margin-left:auto;font-size:12px}.fhp .fhl .by.b0{display:none}.fhp .fht{line-height:26px;font-size:13.5px}
.lane5.ph5 .ln5{padding:0 5px;font-size:12px}
.pdiff{display:flex;justify-content:space-between;gap:10px;min-height:36px;align-items:center;font-size:13px;border-top:1px solid var(--line)}.pdiff>span{text-align:right}.pdiff .old{color:var(--sub);text-decoration:line-through}
.plv{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.plv .lgc{min-height:58px;padding:6px 10px!important;font-size:12.5px!important}.plv .lgc .disp{font-size:22px}
.plog .lge:first-child{border-top:0}.plog,.fhp,.fhlist{overflow:hidden}.fhlist{border-radius:0 0 18px 18px}.plog .lgb{min-height:58px;padding:6px 12px 6px 16px!important;gap:10px}.plog .lgs{display:none}.plog .lgb b{font-size:14px}.plog .lgx{padding:0 14px 12px 16px}.plog .lgb>.grow{min-width:0}
@keyframes rfill{from{stroke-dashoffset:38}to{stroke-dashoffset:0}}
@keyframes rsec{from{--v:114}to{--v:0}}
@keyframes mopen{from{opacity:0;transform:scaleY(0) translateY(-20px)}}
@keyframes mpress{40%{transform:scale(.9);filter:brightness(.85)}}
@keyframes msw{from{background:var(--surf-high)}}
@keyframes mswt{from{transform:translateX(-38px) scale(.75);background:var(--line2)}}
@keyframes mseg{from{transform:translateX(calc(-200% - 16px))}}
@keyframes mroll{from{transform:none}}
@keyframes munl{from{transform:none}}
@keyframes mreb{0%,100%{opacity:1}20%,55%{opacity:.12}}
@keyframes ltint{from{background:color-mix(in oklab,var(--primary) 45%,var(--surf))}}
@keyframes lroll{from{opacity:0;transform:translateY(70%)}}
@keyframes fullflash{from{opacity:0;transform:translateY(10px)}35%{opacity:0}}

/* ---------- panels that used to stop short of their frame ---------- */
.foot5{display:flex;flex-direction:column;gap:8px;border-top:1px solid var(--line);padding-top:8px;margin-top:2px}
.rows+.foot5{border-top:1px solid var(--line);padding-top:0}
.ink .foot5,.ink2 .foot5{border-color:var(--ink-l)}
.foot5 .tag{align-self:flex-start}.foot5 .row .tag{align-self:center}
.tile:not(.stat)>svg.ch{flex:1 1 auto;min-height:90px}
.tile:not(.stat)>.bars{flex:1 1 auto;height:auto;min-height:var(--h)}
/* state motion for every board: a panel answers when something inside it changes */
.tag{animation:tagin .35s var(--spring) both}
.diff .new,.ba .new,.fhl .new{animation:newin .45s var(--ease) both}
.sw.on i::after{animation:pop .3s var(--spring) both}
.chip[aria-pressed=true]::before{animation:pop .25s var(--spring) both}
@keyframes tagin{from{opacity:0;transform:scale(.8)}}
@keyframes newin{from{opacity:0;transform:translateX(-10px)}}

/* ---------- narrower frames and both languages ---------- */
.pho .sno.d{width:30px;height:30px}.pho .sno.d svg{width:15px;height:15px}.pho .sno.r{width:42px;height:42px}
.lang-both .pho .whor em{flex:1 0 100%;white-space:normal}.lang-both .pho .snap{max-width:210px}.lang-both .pho .whor .grow>span{font-size:12.5px;line-height:1.3}.lang-both .pho .bm3i{gap:6px}.lang-both .pho .bm3f{font-size:12.5px}.lang-both .bm3.pho{padding:30px 14px}.lang-both .pho .bm3k{font-size:12px}.lang-both .pho .bmhold,.lang-both .pho .bmout{min-height:50px;font-size:14px!important}
.lang-both .fhid{display:none}.lang-both .fhr{grid-template-columns:56px minmax(0,1fr)}.lang-both .fhl{grid-template-columns:170px minmax(0,1fr) 16px minmax(0,1.1fr) 230px}.lang-both .fhl .by{overflow:hidden;text-overflow:ellipsis}
.seg.wide button{padding:0 6px;overflow:hidden;text-overflow:ellipsis}
.lang-both .bmst .faux{height:430px}.lang-both .bmst .faux.l3{height:300px}.lang-both .bmfig figcaption span{font-size:13px}
@media (min-width:800px) and (max-width:1280px){
.sline2{grid-template-columns:56px minmax(20px,1fr) 150px minmax(30px,1.2fr) 150px minmax(16px,.5fr) 216px minmax(16px,.5fr) 56px}.skey{width:150px;height:150px}.snode{width:56px;height:56px}.sc{padding-left:40px;padding-right:40px}.sline2 .slab{font-size:13px}
.sch5 h2{font-size:48px}.scw span{grid-template-columns:24px 40px minmax(0,1fr)}
.fhl{grid-template-columns:128px minmax(0,1fr) 16px minmax(0,1fr) 128px;gap:8px}.fhid{display:none}.fhr{grid-template-columns:50px minmax(0,1fr)}
.faux.l3{height:760px}.bmst{grid-template-columns:minmax(0,1fr)}.bmst .faux.l3{height:760px}.mini3{width:100%;height:100%;transform:none}.bmst .bm2c{width:min(480px,92%)}.bmst .bm1{left:auto}
.lgtop{grid-template-columns:repeat(4,minmax(0,1fr))}.lgtop>.grow{grid-column:1/-1}.lgc{min-height:60px}
.mgrid{grid-template-columns:repeat(2,minmax(0,1fr))}.seg.wide button{font-size:12.5px}
}

/* ---------- standard motion removes the dramatic set ---------- */
.std .sc,.std .s2 .k2 .cyl,.std .s0 .k1 .cb0,.std .s1 .k2 .cb0,.std .s3 .sbolt,.std .s4 .sbolt::after,.std .sflash,.std .sburst *,.std .scell i,.std .bm3::before,.std .hz,.std .siren i,.std .siren b,.std .bm3t,.std .snl,.std .snr,.std .spk circle,.std .sno.d,.std .bmr i,.std .bm2c,.std .m-ok path.b,.std .m-ok .z,.std .m-no .z,.std .m-no path.b,.std .m-unlock path,.std .m-reboot g circle{animation:none!important}
`;
