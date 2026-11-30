// Sixth part of the canvas theme: Level 4. Deep plum and black with one hot
// accent, so it never reads as the red of Level 3. Keyframes only say where
// things come from; they run in state p0 only, and the resting value is ordinary.
export const CSS6 = `
.mx{--l4:oklch(.4 .15 325);--l4c:oklch(calc(.93 - var(--dark) * .63) calc(.045 + var(--dark) * .05) 330);--on-l4c:oklch(calc(.36 + var(--dark) * .52) .13 335)}
.risk.r4{color:var(--on-l4c);font-weight:600}.risk.r4::before{background:oklch(calc(.45 + var(--dark) * .25) .19 335);border-radius:2px;width:9px;height:9px;transform:rotate(45deg)}
.tag.l4t{background:var(--l4c);color:var(--on-l4c)}

/* ---------- the scene ---------- */
.l4{--pl0:oklch(.13 .03 320);--pl1:oklch(.2 .07 322);--pl2:oklch(.28 .085 324);--pll:oklch(.42 .09 326);--pls:oklch(.83 .045 330);--hot:oklch(.75 .22 345);--hot2:oklch(.56 .23 345);position:absolute;inset:0;z-index:9;display:flex;flex-direction:column;gap:20px;padding:38px 64px 20px;overflow:hidden;color:#fff;background:radial-gradient(90% 70% at 28% 100%,var(--pl1),transparent 70%),var(--pl0);text-align:left}
.shell:has(>.l4){min-height:1060px}
.l4>*{position:relative}
.l4h{display:flex;gap:24px}
.l4k{display:inline-flex;align-items:center;gap:12px;font-size:15px;font-weight:600;color:var(--pls)}
.l4b{width:34px;height:34px;border-radius:9px;display:grid;place-items:center;background:var(--hot);color:var(--pl0);font-size:19px;font-weight:720;transform:rotate(-4deg)}
.l4h h2{font-size:64px;font-weight:680;font-stretch:84%;letter-spacing:-.02em;line-height:1.06;margin-top:8px;text-wrap:balance}
.l4h p{font-size:17px;color:var(--pls);margin-top:8px}
/* act one: the house */
.h4{position:relative;display:grid;grid-template-columns:1.5fr 1fr 1fr 1.5fr 1.5fr 1.5fr;gap:3px;height:168px;padding-top:34px;flex:none}
.h4roof{position:absolute;left:0;right:0;top:0;height:31px;background:var(--pl2);clip-path:polygon(4% 100%,50% 0,96% 100%)}
.h4r{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;background:var(--pl1);min-width:0;transition:background .8s}
.h4r:nth-of-type(1){border-radius:0}
.h4r::before{content:'';position:absolute;left:-3px;right:0;top:50%;height:4px;margin-top:-2px;background:repeating-linear-gradient(90deg,var(--pll) 0 6px,transparent 6px 16px);transition:background .5s}
.h4r.rt{background:var(--pl2);flex-direction:row;gap:14px;padding:0 10px}
.h4r.rt::before{left:34%;right:0}
.h4r em{position:absolute;left:12px;top:8px;font-style:normal;font-size:13px;color:var(--pls)}
.h4d{position:relative;display:flex;gap:26px}
.h4n{position:relative;flex:none;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;background:var(--pl0);color:oklch(.66 .06 328);box-shadow:inset 0 0 0 2px var(--pll),0 0 0 5px var(--pl1);transition:background .5s,color .5s,box-shadow .5s}
.h4n.on{background:var(--hot);color:var(--pl0);box-shadow:0 0 0 5px var(--pl2)}
.h4ssid{position:relative;display:grid;gap:1px;padding:4px 10px;border-radius:10px;background:var(--pl2);font-size:14px;line-height:1.25;white-space:nowrap}.h4ssid s{color:var(--pls);text-decoration-color:var(--hot);text-decoration-thickness:2px}.h4ssid b{font-weight:640;color:#fff}
/* back out: the house is lit again and the old name stands */
.p4 .h4r:not(.rt){background:oklch(.8 .115 84)}.p4 .h4r::before{background:oklch(.98 .03 95)}.p4 .h4r:not(.rt) .h4n{background:oklch(.98 .03 95);color:oklch(.3 .07 70);box-shadow:0 0 0 5px oklch(.8 .115 84)}.p4 .h4n.on{background:oklch(.9 .1 85)}.p4 .h4ssid s{text-decoration:none;color:#fff;font-weight:640}.p4 .h4ssid b{display:none}.p4 .h4r em{color:oklch(.3 .07 70)}.p4 .h4roof{background:oklch(.62 .1 80)}
/* act two: what he may make up */
.l4m{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:40px;flex:1;min-height:0}
.sy4{display:flex;flex-direction:column;gap:10px;min-width:0}
.sy4 header,.lg4 header{display:flex;align-items:center;gap:10px;font-size:16px;min-height:32px}.sy4 header b,.lg4 header b{font-weight:640}
.sy4f{display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:var(--pl2);color:var(--hot)}
.sy4p{position:relative;flex:1;min-height:0}
.b4{position:absolute;left:var(--x);top:var(--y);display:block;padding:17px 26px;border-radius:26px;background:oklch(.95 .02 330);color:oklch(.22 .08 325);font-weight:660;font-stretch:90%;line-height:1.15;white-space:nowrap;transform:rotate(var(--r));box-shadow:0 0 0 3px var(--pl0);font-size:34px}
.b4::after{content:'';position:absolute;left:30px;bottom:-15px;width:24px;height:18px;background:inherit;clip-path:polygon(0 0,100% 0,12% 100%)}
.b4.b{font-size:46px;background:var(--hot);color:var(--pl0)}
.b4.l{font-size:62px;padding:22px 34px;border-radius:34px;z-index:2}.b4.lie>span:first-child{color:oklch(.5 .07 325)}
.b4:nth-child(4){z-index:3}.b4:nth-child(5){z-index:3}
.st4{position:absolute;right:-58px;top:-22px;padding:5px 16px;border-radius:10px;background:var(--pl0);color:var(--hot);box-shadow:inset 0 0 0 4px var(--hot);font-size:26px;font-weight:760;transform:rotate(9deg)}
.sy4n{position:absolute;right:0;bottom:0;max-width:210px;font-size:13.5px;color:var(--pls);text-align:right;text-wrap:balance}
.sy4.ok{justify-content:center}.sy4.ok p{font-size:72px;font-weight:660;font-stretch:88%;line-height:1.1;text-wrap:balance}.sy4.ok span{font-size:17px;color:var(--pls)}
.p4 .l4m{grid-template-columns:minmax(0,1fr)}
/* act three: the ledger */
.lg4{display:flex;flex-direction:column;gap:6px;min-width:0;padding:12px 24px 16px;border-radius:20px;background:var(--pl1);align-self:stretch}
.lg4n{display:grid;grid-template-columns:auto 20px auto 1fr;gap:12px;align-items:center;font-size:18px;min-height:38px}.lg4n .old{color:var(--pls);text-decoration:line-through;text-decoration-color:var(--hot);text-decoration-thickness:2px}.lg4n .new{font-weight:660}
.lg4h{display:flex;align-items:baseline;gap:12px;font-size:15px;border-top:1px solid var(--pll);padding-top:8px}.lg4h .disp{font-size:44px;line-height:1;color:var(--hot)}
.lg4 ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;flex:1;justify-content:space-evenly}
.lg4 li{display:grid;grid-template-columns:28px minmax(0,1fr) auto;gap:8px;align-items:baseline;min-height:29px;font-size:14.5px}.lg4 li b{font-variant-numeric:tabular-nums;font-weight:650}.lg4 li em{font-style:normal;color:var(--pls);font-size:13.5px;text-align:right}
.lg4u{display:grid;grid-template-columns:1fr 1fr;gap:20px;border-top:1px solid var(--pll);padding-top:10px;margin-top:auto;font-size:13.5px;line-height:1.35}.lg4u div{display:flex;flex-direction:column;gap:3px}.lg4u b{display:flex;align-items:center;gap:7px;font-weight:640;font-size:14px}.lg4u span{color:var(--pls)}.lg4u .no b{color:var(--hot)}
.nx{justify-content:center;gap:18px}.nx header{font-size:20px}.nx p{font-size:17px;color:var(--pls)}
.nx4{display:flex;gap:12px}.nx4 span{width:62px;height:62px;border-radius:16px;display:grid;place-items:center;background:var(--pl2);box-shadow:inset 0 0 0 2px var(--pll)}.nx4 .t{background:var(--hot);color:var(--pl0);box-shadow:none}
.l4go{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:56px;border-radius:16px;background:var(--pl2);color:#fff;font-weight:640;text-decoration:none;box-shadow:inset 0 0 0 2px var(--hot)}
/* the two ways on */
.l4a{display:grid;grid-template-columns:1.35fr 1fr;gap:40px;flex:none}
.p3 .l4a,.p4 .l4a{grid-template-columns:minmax(0,1fr)}
.l4out{display:flex;align-items:center;justify-content:center;gap:12px;min-height:76px;border-radius:22px;background:#fff!important;color:oklch(.24 .09 325)!important;font-size:21px!important;font-weight:680!important;transition:transform .2s var(--spring)}
.l4out:hover{transform:scale(1.012)}.l4out:active{transform:scale(.98)}
.l4hold{position:relative;overflow:hidden;min-height:76px;border-radius:22px;background:var(--pl1)!important;color:#fff!important;box-shadow:inset 0 0 0 2px var(--hot2);font-size:17px!important;font-weight:620!important}
.l4hold span{position:relative}.l4hold[aria-disabled=true]{box-shadow:inset 0 0 0 2px var(--pll);color:var(--pls)!important}
.hf4{position:absolute;inset:0;background:var(--hot2);transform-origin:left;transform:scaleX(0);transition:transform .4s var(--spring)}
.p2 .hf4{transform:scaleX(1);transition:transform 4s linear}
.l4f{font-size:14px;color:var(--pls)}
.l4 .scbar{margin-top:0}.l4 .scbar .seg{background:var(--pl1)}.l4 .scbar .seg .ind{background:var(--pl2)}.l4 .scbar{color:var(--pls)}.l4 .scbar .seg button{color:var(--pls)}
/* the calm still keeps the words upright and in a row of their own */
.p5 .b4{transform:none}.p5 .st4{transform:none}

/* motion: only while it plays */
.p0 .h4r:not(.rt){animation:l4room .7s ease both calc(.75s + var(--k) * .3s)}
.p0 .h4r:not(.rt)::before{animation:l4seg .4s ease both calc(.6s + var(--f) * .3s)}
.p0 .h4r:not(.rt) .h4n{animation:l4off .55s var(--ease) both calc(.6s + var(--k) * .3s)}
.p0 .h4n.on{animation:l4ping .6s var(--spring) both .3s}
.p0 .h4ssid b{animation:l4name .45s var(--spring) both .35s}
.p0 .l4h h2{animation:l4head .5s var(--spring) both}
.p0 .b4{animation:l4slam .42s var(--spring) both calc(3.1s + var(--k) * .26s),l4jit .5s linear calc(3.6s + var(--k) * .26s) 2}
.p0 .sy4 header{animation:fade .4s ease both 2.8s}
.p0 .st4{animation:l4stamp .34s var(--ease) both 5.3s}.p0 .sy4n{animation:fade .4s ease both 5.8s}
.p0 .lg4{animation:fade .35s ease both 5.9s}.p0 .lg4n .new{animation:l4name .45s var(--spring) both 6.2s}
.p0 .lg4 li{animation:slideIn .4s var(--spring) both calc(6.4s + var(--k) * .1s)}.p0 .lg4u{animation:fade .4s ease both 7s}
.p2 .b4{animation:l4jit .32s linear infinite;animation-delay:calc(var(--k) * -.07s)}
.p3 .nx4 span{animation:pop .4s var(--spring) both calc(var(--k) * 90ms)}
.p4 .h4n{transition-delay:calc(var(--k,0) * 60ms)}
.p4 .sy4.ok{animation:rise .5s var(--spring) both .3s}
@keyframes l4room{from{background:oklch(.8 .115 84)}}
.p0 .h4r:not(.rt) em{animation:l4em .7s ease both calc(.75s + var(--k) * .3s)}
@keyframes l4em{from{color:oklch(.3 .07 70)}}
@keyframes l4seg{from{background:oklch(.98 .03 95)}}
@keyframes l4off{0%{background:oklch(.98 .03 95);color:oklch(.3 .07 70);box-shadow:0 0 0 5px oklch(.8 .115 84)}30%{background:#fff;transform:scale(1.18)}}
@keyframes l4ping{0%{transform:scale(.4)}}
@keyframes l4name{from{opacity:0;transform:translateY(60%)}}
@keyframes l4head{from{opacity:0;transform:translateY(26px)}}
@keyframes l4slam{0%{opacity:0;transform:rotate(calc(var(--r) * -5)) scale(2.1) translateY(-60px)}18%{opacity:1}60%{opacity:1;transform:rotate(var(--r)) scale(.94)}}
@keyframes l4jit{25%{transform:rotate(calc(var(--r) + 1.6deg)) translate(2px,-2px)}75%{transform:rotate(calc(var(--r) - 1.6deg)) translate(-2px,2px)}}
@keyframes l4stamp{0%{opacity:0;transform:rotate(24deg) scale(3.2)}70%{opacity:1;transform:rotate(9deg) scale(.9)}}

/* ---------- inside the warning board ---------- */
.faux.l4x{height:790px;display:block;box-shadow:none}
.l4.fig{z-index:2;padding:24px 34px 18px;gap:14px}.l4.fig .l4h h2{font-size:46px}.l4.fig .l4h p{font-size:15px}.l4.fig .h4{height:118px;padding-top:26px}.l4.fig .h4roof{height:24px}.l4.fig .h4n{width:36px;height:36px}.l4.fig .h4n svg{width:17px;height:17px}.l4.fig .h4r em{left:8px;top:4px;font-size:12.5px}
.l4.fig .b4{font-size:25px;padding:12px 19px}.l4.fig .b4.b{font-size:33px}.l4.fig .b4.l{font-size:44px;padding:15px 24px}.l4.fig .s4n{max-width:170px}.l4.fig .st4{font-size:20px;right:-44px;top:-22px}.l4.fig .lg4{padding:8px 18px 12px;gap:4px}.l4.fig .lg4h .disp{font-size:32px}.l4.fig .lg4 li{min-height:24px;font-size:13.5px}.l4.fig .lg4 li em{font-size:12.5px}.l4.fig .lg4u{font-size:12.5px;padding-top:6px}.l4.fig .l4m{gap:28px}.l4.fig .l4a{gap:28px}.l4.fig .l4out,.l4.fig .l4hold{min-height:58px;font-size:17px!important}.l4.fig .l4f{font-size:13px}.l4.fig .lg4n{min-height:30px;font-size:16px}
.bmst.four{grid-template-columns:repeat(2,minmax(0,1fr))}.bmst.four .faux.l3,.bmst.four .faux.l4x{height:389px}.bmst.four .mini3{width:960px;height:676px;transform:scale(.575)}.mini4{position:absolute;left:0;top:0;width:1120px;height:790px;transform-origin:0 0;transform:scale(.4928)}
.bmst.four .bm1{left:auto;right:18px}.bmst.four .bm1c{width:372px}.bmst.four .bm2c{width:min(480px,92%)}

/* ---------- phone ---------- */
.l4.pho{padding:0 16px 12px;gap:9px}
.l4.pho .sb{margin:0 -16px;flex:none}
.l4.pho .l4h h2{font-size:27px;margin-top:5px}.l4.pho .l4h p{display:none}.l4.pho.p2 .l4h p,.l4.pho.p3 .l4h p,.l4.pho.p4 .l4h p{display:block;font-size:13px;margin-top:3px;line-height:1.35}.l4.pho .l4k{font-size:13px;gap:9px}.l4.pho .l4b{width:26px;height:26px;font-size:15px;border-radius:7px}
.l4.pho .h4{grid-template-columns:repeat(3,minmax(0,1fr));height:104px;padding-top:16px}.l4.pho .h4roof{height:14px}.l4.pho .h4n{width:28px;height:28px;box-shadow:inset 0 0 0 1.5px var(--pll),0 0 0 3px var(--pl1)}.l4.pho .h4n svg{width:14px;height:14px}.l4.pho .h4d{gap:16px}.l4.pho .h4r em{display:none}.l4.pho .h4r.rt{padding:0 6px;gap:6px;justify-content:flex-start}.l4.pho .h4ssid{font-size:10.5px;padding:2px 4px;white-space:normal;line-height:1.15}.l4.pho .h4r.rt::before{display:none}
.l4.pho .l4m{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr) auto;gap:9px}
.l4.pho .sy4 header,.l4.pho .lg4 header{font-size:14px;min-height:26px}.l4.pho .sy4{gap:4px}.l4.pho .sy4f{width:26px;height:26px}
.l4.pho .b4{font-size:15.5px;padding:8px 13px;border-radius:15px;box-shadow:0 0 0 2px var(--pl0)}.l4.pho .b4.b{font-size:20px}.l4.pho .b4.l{font-size:27px;padding:11px 16px;border-radius:19px}.l4.pho .b4:nth-child(2){--x:28%;--y:-4%}.l4.pho .b4:nth-child(3){--x:6%;--y:25%}.l4.pho .b4:nth-child(4){--x:39%;--y:58%}.l4.pho .b4:nth-child(5){--x:1%;--y:69%}.l4.pho .b4::after{left:18px;bottom:-9px;width:15px;height:11px}.l4.pho .st4{font-size:16px;right:-38px;top:-12px;padding:3px 10px;box-shadow:inset 0 0 0 3px var(--hot)}.l4.pho .sy4n{display:none}
.l4.pho .lg4{padding:6px 14px 10px;gap:3px;border-radius:16px}.l4.pho .lg4n{font-size:14.5px;min-height:26px;gap:8px}.l4.pho .lg4h{font-size:13.5px;padding-top:4px;gap:8px}.l4.pho .lg4h .disp{font-size:26px}.l4.pho .lg4 ul{display:grid;grid-template-columns:1fr 1fr;gap:0 10px}.l4.pho .lg4 li{min-height:22px;font-size:13px;grid-template-columns:20px minmax(0,1fr);gap:6px}.l4.pho .lg4 li:first-child{grid-column:1/-1}.l4.pho .lg4 li em{display:none}.l4.pho .lg4u{gap:12px;font-size:12px;padding-top:6px;line-height:1.3}.l4.pho .lg4u b{font-size:12.5px;gap:5px}
.l4.pho .l4a{grid-template-columns:minmax(0,1fr);gap:8px}.l4.pho .l4out{order:2;min-height:60px;border-radius:18px;font-size:17px!important}.l4.pho .l4hold{min-height:48px;border-radius:16px;font-size:15px!important}.l4.pho .l4f{font-size:12px;text-align:center}
.l4.pho .sy4.ok p{font-size:30px}.l4.pho .sy4.ok span{font-size:15px}.l4.pho .nx4 span{width:50px;height:50px}.l4.pho .nx{gap:10px}.l4.pho .nx p{font-size:14px}
.lvsw{position:absolute;right:12px;top:40px;z-index:4;min-height:36px;padding:0 12px!important;border-radius:12px;background:rgb(0 0 0 / .5)!important;color:#fff!important;font-size:12.5px!important;font-weight:600!important}

/* ---------- the five levels ---------- */
.lvs{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:0 14px;align-items:end}
.lvh{display:flex;flex-direction:column;justify-content:space-between;gap:10px;border-radius:18px 18px 0 0;padding:14px 16px;min-height:calc(96px + var(--n) * 24px);background:var(--c);color:var(--o);animation:lvgrow .6s var(--spring) both calc(var(--n) * 80ms + 120ms);transform-origin:bottom}
.lvh>div{display:flex;align-items:center;justify-content:space-between}.lvh .disp{font-size:40px;line-height:1}.lvh b{font-size:17px;font-weight:650;line-height:1.2}
.lvc{align-self:stretch;display:flex;flex-direction:column;background:var(--surf);border-radius:0 0 18px 18px;box-shadow:inset 1px 0 0 var(--line),inset -1px 0 0 var(--line),inset 0 -1px 0 var(--line);padding:12px 16px 14px;min-width:0}
.lvc>p{font-size:14px;min-height:60px}.lvc h4{gap:10px;margin:10px 0 2px;font-size:13px;font-weight:600;color:var(--sub);border-top:1px solid var(--line);padding-top:10px;display:flex;justify-content:space-between}
.lva{display:flex;flex-direction:column;min-height:140px}.lva span{display:flex;align-items:center;gap:9px;min-height:34px;padding:3px 0;font-size:13.5px;line-height:1.25}.lva .i{color:var(--ct)}
.lvi{display:flex;align-items:center;min-height:38px;padding:4px 0;font-size:14px;line-height:1.25;border-top:1px solid var(--line);animation:rise .35s var(--spring) both}.lvi:first-of-type{border-top:0}
.lvi.nomatch{color:var(--sub)}
.l4col.lvc{box-shadow:inset 0 0 0 2px var(--l4)}
.lvlim{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:0 14px;font-size:13.5px;margin-top:14px}
.lvlim>div{grid-column:span 4;border-top:3px solid var(--primary);padding-top:8px;color:var(--sub)}.lvlim>div+div{grid-column:span 1;border-color:var(--l4);color:var(--on-l4c);font-weight:600;display:flex;gap:7px;align-items:flex-start}
.lvs0{display:flex;gap:14px;align-items:center}.lvs0 .rfil2{display:flex;align-items:center;gap:10px;flex:1;max-width:460px;height:46px;border-radius:12px;padding:0 5px 0 14px;background:var(--surf);box-shadow:inset 0 0 0 1px var(--line2);color:var(--sub)}.rfil2 input{flex:1;min-width:0;border:0;background:none;outline:0;font:inherit;color:var(--text);height:44px}.rfil2:focus-within{box-shadow:inset 0 0 0 2px var(--primary)}.rfil2 .rx[aria-pressed=true]{background:var(--primary);color:var(--on-primary)}
.dec4{display:grid;grid-template-columns:minmax(0,1fr) 24px minmax(0,1fr);gap:14px;align-items:center;min-height:52px;font-size:14.5px}.dec4+.dec4{border-top:1px solid var(--line)}.dec4 .i{color:var(--sub)}
@keyframes lvgrow{from{transform:scaleY(.2);opacity:0}}
.never4{display:grid;grid-template-columns:28px minmax(0,1fr) auto;gap:12px;align-items:center;min-height:56px;padding:8px 12px;margin:6px -12px 0;border-radius:12px;background:var(--l4c);color:var(--on-l4c)}.never4 .t2{color:inherit}.never4 .lnk{display:inline-flex;align-items:center}
/* ---------- four keys at Level 4 ---------- */
.tk5{display:flex;flex-direction:column;width:100%;text-align:left}.tk5 button{display:grid;grid-template-columns:24px minmax(0,1fr);gap:10px;align-items:center;min-height:44px;padding:4px 0!important;font-size:13.5px;line-height:1.3;text-align:left;border-top:1px solid var(--line)!important}.tk5 button:first-child{border-top:0!important}.tk5 .bx{width:22px;height:22px;border-radius:7px;display:grid;place-items:center;box-shadow:inset 0 0 0 2px var(--line2);color:transparent;transition:background .2s}.tk5 [aria-checked=true] .bx{background:var(--primary);color:var(--on-primary);box-shadow:none}.tk5 .five{font-weight:640;color:var(--on-l4c)}.tk5 .five[aria-checked=true] .bx{background:var(--l4);color:#fff}
.keyc.on .tk5 button{border-color:color-mix(in oklab,currentColor 20%,transparent)!important}.keyc.on .tk5 .five{color:inherit}
.h4s{position:relative;overflow:hidden;width:100%;min-height:52px;border-radius:14px;background:var(--l4)!important;color:#fff!important;font-weight:620!important}.h4s i{position:absolute;inset:0;background:oklch(.56 .23 345);transform:scaleX(0);transform-origin:left;transition:transform .3s}.h4s.go i{transform:scaleX(1);transition:transform 4s linear}.h4s span{position:relative}
.dmk.p4{fill:oklch(calc(.45 + var(--dark) * .25) .19 335)}.lgnd .k5{background:oklch(calc(.45 + var(--dark) * .25) .19 335)}

/* ---------- both languages and narrow frames ---------- */
.lang-both .l4h h2{font-size:38px}.lang-both .l4.fig .l4h h2{font-size:28px}.lang-both .l4h p{font-size:14px}.lang-both .b4{font-size:20px}.lang-both .b4.b{font-size:24px}.lang-both .b4.l{font-size:28px}.lang-both .l4.fig .b4{font-size:15px}.lang-both .l4.fig .b4.b{font-size:17px}.lang-both .l4.fig .b4.l{font-size:21px}.lang-both .lg4 li em{white-space:normal}.lang-both .lg4 li{font-size:12.5px;grid-template-columns:24px minmax(0,1fr) minmax(0,1fr)}.lang-both .lg4 li em{font-size:12px}.lang-both .lg4u{font-size:12px}.lang-both .faux.l4x{height:860px}.lang-both .bmst.four .faux.l4x{height:424px}.lang-both .mini4{height:860px}.lang-both .h4r em{font-size:12px}.lang-both .l4out{font-size:17px!important}.lang-both .lg4h{font-size:14px}
.lang-both .l4.pho{gap:6px}.lang-both .l4.pho .l4h h2{font-size:19px}.lang-both .l4.pho .l4h p{display:none}.lang-both .l4.pho .b4{font-size:12.5px;padding:6px 11px}.lang-both .l4.pho .b4.b{font-size:14px}.lang-both .l4.pho .b4.l{font-size:16px}.lang-both .l4.pho .st4{font-size:13px;right:-20px}.lang-both .l4.pho .lg4 li{grid-template-columns:20px minmax(0,1fr)}.lang-both .l4.pho .lg4u{font-size:12px}.lang-both .l4.pho .h4{height:126px}.lang-both .l4.pho{overflow-y:auto}.lang-both .l4.pho>*{flex:none}.lang-both .l4.pho .l4m{display:flex;flex-direction:column;flex:1 0 auto}.lang-both .set .risk{white-space:normal;align-items:flex-start}.lang-both .set .risk::before{margin-top:6px}.lang-both .l4.pho .sy4p{flex:none;height:218px}.lang-both .l4.pho .b4{white-space:normal;max-width:176px}.lang-both .l4.pho .b4.l{max-width:250px}.lang-both .l4.pho .b4:nth-child(2){--x:46%}.lang-both .l4.pho .b4:nth-child(3){--y:32%}.lang-both .l4.pho .b4:nth-child(4){--x:47%;--y:56%}.lang-both .l4.pho .b4:nth-child(5){--y:83%;max-width:150px}.lang-both .l4.pho .l4a{position:sticky;bottom:-12px;background:var(--pl0);padding:8px 0 12px;z-index:5}.lang-both .l4.pho .l4out{min-height:54px;font-size:15px!important}.lang-both .l4.pho .l4hold{min-height:44px;font-size:13px!important}
@media (min-width:800px) and (max-width:1280px){.l4{padding-left:36px;padding-right:36px}.l4h h2{font-size:50px}.h4r.rt{gap:8px;padding:0 6px}.h4ssid{font-size:12px;padding:3px 4px}.h4r.rt .h4n{width:36px;height:36px}.l4m,.l4a{gap:24px}.b4{font-size:22px}.b4.b{font-size:27px}.b4.l{font-size:32px}.lg4 li em{font-size:12.5px}.lvs,.lvlim{gap:0 8px}.lvh,.lvc{padding-left:11px;padding-right:11px}.lvh b{font-size:15px}.faux.l4x{height:880px}.mini4{width:100%;height:100%;transform:none}.bmst.four{grid-template-columns:minmax(0,1fr)}.bmst.four .faux.l4x{height:880px}.bmst.four .faux.l3{height:760px}.bmst.four .mini3{transform:none;width:100%;height:100%}.l4.fig .l4h h2{font-size:38px}.l4.fig .lg4n{font-size:13.5px;gap:8px}.l4.fig .h4r.rt .h4n{width:30px;height:30px}.l4.fig .h4ssid{font-size:10.5px;padding:2px 3px}.l4.fig .h4r.rt{gap:4px}.l4.fig .h4{grid-template-columns:2fr 1fr 1fr 1.5fr 1.5fr 1.5fr}.l4.fig .lg4 li em{white-space:normal}.l4.fig .b4:nth-child(4){--x:26%}.l4.fig .st4{right:-20px;font-size:17px}.l4.fig .s4n{display:none}.l4.fig .l4m{grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:20px}.l4.fig .b4{font-size:16px}.l4.fig .b4.b{font-size:20px}.l4.fig .b4.l{font-size:26px}}
@media (max-width:375px){.l4.pho{gap:7px}.l4.pho .l4h h2{font-size:24px}.l4.pho .h4{height:112px}.l4.pho .b4{font-size:13.5px;padding:7px 11px}.l4.pho .b4.b{font-size:17px}.l4.pho .b4.l{font-size:22px}.l4.pho .b4:nth-child(2){--x:29%}.l4.pho .b4:nth-child(4){--x:43%;--y:60%}.l4.pho .st4{right:-24px;font-size:14px}.l4.pho .l4f{font-size:11.5px}.l4.pho .lg4u{gap:14px}.l4.pho .l4out{min-height:54px}.l4.pho .l4hold{min-height:44px}.l4.pho .lg4 header{min-height:22px}.l4.pho .sy4 header{min-height:22px}}
.std .l4 *,.std .l4 *::before,.std .lvh{animation:none!important}
`;
