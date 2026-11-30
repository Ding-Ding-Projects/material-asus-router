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
.sch{display:flex;align-items:flex-start;gap:24px}
.sck{display:inline-flex;align-items:center;gap:8px;font-size:14px;font-weight:550;color:var(--ink-s)}
.sch h2{font-size:60px;font-weight:650;font-stretch:88%;letter-spacing:-.018em;line-height:1.08;margin-top:8px;text-wrap:balance}
.sch p{font-size:17px;color:var(--ink-s);margin-top:10px;max-width:72ch;min-height:50px}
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
.c0 i,.g0 i,.s1 .c1 i.a,.s2 .c1 i,.s3 .c1 i,.s4 .c1 i,.s5 .c1 i,.s3 .c2 i,.s4 .c2 i,.s5 .c2 i,.s5 .c3 i,.s1 .g1 i.a,.s2 .g1 i,.s3 .g1 i,.s4 .g1 i,.s5 .g1 i,.s3 .g2 i,.s4 .g2 i,.s5 .g2 i{background:var(--ink-p);box-shadow:0 0 14px color-mix(in oklab,var(--ink-p) 55%,transparent)}
.s1 .c1 i.a,.s1 .g1 i.a{transition-delay:calc(var(--k) * 80ms + 160ms)}
.s2 .c1 i.b,.s2 .g1 i.b{transition-delay:calc(var(--k) * 360ms + 60ms)}
.s3 .c2 i,.s3 .g2 i,.s5 .c3 i{transition-delay:calc(var(--k) * 60ms)}
.s6 .c0 i,.s7 .c0 i,.s6 .g0 i,.s7 .g0 i{background:var(--ink-l);box-shadow:none;transition-delay:calc(var(--r) * 60ms + 640ms)}
.s7 .scell i,.s7 .pseg i{background:color-mix(in oklab,var(--warn) 45%,var(--ink))}
.s1 .c0 i,.s2 .c0 i,.s3 .c0 i,.s4 .c0 i,.s5 .c0 i,.s2 .c1 i.a{animation:cpulse 1.1s linear infinite;animation-delay:calc(var(--k) * 110ms)}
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
.sc.pho .sch{display:block;flex:none}.sc.pho .sch h2{font-size:24px;margin-top:4px}.sc.pho .sch p{font-size:13.5px;margin-top:4px;min-height:38px}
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
.bm2c{position:relative;width:min(480px,92%);border-radius:20px;background:var(--surf);color:var(--text);padding:18px 20px;display:flex;flex-direction:column;gap:10px;box-shadow:var(--e3);animation:shake .6s var(--ease) both .18s}
.bm2c::before{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;background:var(--surf)}
.bm2h{display:flex;align-items:center;gap:14px}
.bmr{position:absolute;inset:0;z-index:-1}.bmr i{position:absolute;inset:0;border-radius:20px;border:3px solid var(--warn);opacity:0;animation:ring5 1.8s var(--ease) infinite;animation-delay:calc(var(--d,0) * 1s)}.bmr i:nth-child(2){--d:.45}.bmr i:nth-child(3){--d:.9}
.whol{display:flex;flex-direction:column}
.whor{display:flex;align-items:center;gap:12px;min-height:46px;font-size:13.5px;animation:rise .4s var(--spring) both;animation-delay:calc(var(--j) * 90ms + 350ms)}
.whor+.whor{border-top:1px solid var(--line)}
.whor .grow{display:flex;gap:10px;align-items:baseline;min-width:0}.whor .grow>span{color:var(--sub);min-width:0}
.whoi{display:grid;color:var(--sub)}
.whor em{font-style:normal;font-weight:600;font-size:13px;white-space:nowrap}.whor .w3{color:var(--on-bad-c)}.whor .w2{color:var(--on-warn-c)}.whor .w1{color:var(--sub)}
.bm3{position:absolute;inset:0;z-index:2;overflow:hidden;background:oklch(.27 .105 24);color:#fff;display:grid;place-items:center;padding:34px 48px;animation:fade .2s both}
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
.snap svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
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
.lang-both .bm3t{font-size:46px}.lang-both .pho .bm3t{font-size:27px}.lang-both .sch h2{font-size:38px}.lang-both .sc.pho .sch h2{font-size:19px}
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

/* ---------- standard motion removes the dramatic set ---------- */
.std .sc,.std .s2 .k2 .cyl,.std .s0 .k1 .cb0,.std .s1 .k2 .cb0,.std .s3 .sbolt,.std .s4 .sbolt::after,.std .sflash,.std .sburst *,.std .scell i,.std .bm3::before,.std .hz,.std .siren i,.std .siren b,.std .bm3t,.std .snl,.std .snr,.std .spk circle,.std .sno.d,.std .bmr i,.std .bm2c{animation:none!important}
`;
