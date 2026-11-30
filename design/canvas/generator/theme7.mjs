// Seventh part of the canvas theme: the made-up words at Levels 2, 3 and 4, the
// questions that come before them, and the board that lists the whole pool.
export const CSS7 = `
/* ---------- the stamp, the bubbles, the questions ---------- */
.qs7{display:contents}
.mu{font-style:normal;display:inline-block;padding:1px 7px;border-radius:6px;font-size:12px;font-weight:700;line-height:1.35;letter-spacing:0;white-space:nowrap;box-shadow:inset 0 0 0 2px currentColor;transform:rotate(-4deg);vertical-align:2px;margin-left:8px}
.wh7{display:flex;align-items:center;gap:8px;font-size:13.5px;font-weight:620}
.wl7{display:flex;flex-wrap:wrap;gap:8px}
.wb7{display:inline-block;padding:7px 12px;border-radius:14px 14px 14px 4px;font-size:14px;font-weight:580;line-height:1.3;background:var(--warn-c);color:var(--on-warn-c);animation:wpop7 .4s var(--spring) both calc(.7s + var(--k) * .16s)}
.says7{display:flex;flex-direction:column;gap:8px}
.tf7{display:flex;flex-direction:column;gap:2px;padding:9px 12px;border-radius:12px;background:var(--surf-low);font-size:14px}
.tf7 b{display:flex;align-items:center;gap:8px;font-size:13.5px;font-weight:640}.tf7 span{padding-left:26px;line-height:1.35}
.aw7{display:inline-flex;align-items:center;gap:8px;padding:4px 12px;border-radius:10px;font-size:13.5px;font-weight:620;background:var(--primary-c);color:var(--on-primary-c);align-self:flex-start}
/* Back out holds the focus when a warning opens; the ring is part of the picture */
.foc7{outline:3px solid currentColor;outline-offset:3px}
.l4out.foc7{outline-color:#fff}.bmout.foc7{outline-color:#fff}.bm2c .foc7{outline-color:var(--link)}
@keyframes wpop7{from{opacity:0;transform:scale(1.7) rotate(-6deg)}}
/* Level 2 */
.faux.l2{height:528px}.bm2c{width:min(500px,94%);gap:9px;padding:16px 20px}
.bmside7{display:flex;flex-direction:column;gap:14px}
/* Level 3: the words stand on both sides of the line */
.bm3{isolation:isolate}.bm3::before,.bm3>.hz,.bm3>.siren{z-index:-1}
.bm3i{position:static;width:min(700px,calc(100% - 400px))}.faux.l3{height:744px}
.bmfull .bm3i{width:min(820px,100%)}.bmfull .bm3t{font-size:76px}
.fl7{display:contents}.fl7 .wh7{position:absolute;left:34px;top:74px}.fl7 .wb7{position:absolute;max-width:190px;text-align:left;background:oklch(.95 .03 40);color:oklch(.28 .1 24);font-size:17px;font-weight:660;padding:11px 15px;border-radius:17px 17px 17px 4px;animation:wslam7 .42s var(--spring) both calc(1.5s + var(--k) * .22s)}
.fl7 .mu{display:table;margin:6px 0 0;color:oklch(.5 .2 25)}
.fl7 .n0{left:34px;top:116px;rotate:-3deg}.fl7 .n1{right:34px;top:110px;rotate:3deg}.fl7 .n2{left:44px;top:282px;rotate:2deg}.fl7 .n3{right:40px;top:288px;rotate:-2deg}.fl7 .n4{left:34px;top:446px;rotate:-2deg}
.bmfull .fl7 .wh7{left:60px}.bmfull .fl7 .wb7{font-size:20px;max-width:220px}.bmfull .fl7 .n0{left:60px;top:130px}.bmfull .fl7 .n1{right:60px}.bmfull .fl7 .n2{left:74px;top:340px}.bmfull .fl7 .n3{right:66px;top:340px}.bmfull .fl7 .n4{left:60px;top:560px}
.bm3 .tf7{background:rgb(0 0 0 / .26);flex-direction:row;flex-wrap:wrap;gap:2px 18px;justify-content:center;text-align:left}.bm3 .tf7 span{padding:0}.bm3 .aw7{background:#fff;color:oklch(.32 .12 24);align-self:center}
.bm3t{font-size:58px}
@keyframes wslam7{0%{opacity:0;transform:scale(2) translateY(-30px)}18%{opacity:1}60%{opacity:1;transform:scale(.94)}}
.bmst.four .mini3{width:1180px;height:927px;transform:scale(.468)}.bmst.four .faux.l3{height:434px}.bmst.four .faux.l2{height:500px}.bmst.four .faux.l1{height:300px}
.bmst.four .whor em{display:block}.bmst.four .whor .grow{flex-direction:row;gap:10px}
/* Level 4: questions first, large while the house goes dark, then a strip */
.shell:has(>.l4){min-height:1150px}.faux.l4x{height:880px}
.l4 .tf7{flex-direction:row;align-items:center;gap:10px 30px;padding:12px 22px;border-radius:16px;background:var(--pl1);font-size:16px;flex:none}.l4 .tf7 b{font-size:15px;color:var(--hot);flex:none}.l4 .tf7 span{padding:0}
.l4m{position:relative}
.tfb7{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;gap:18px;opacity:0;pointer-events:none;font-size:60px;font-weight:660;font-stretch:86%;line-height:1.1}
.tfb7 i{font-style:normal;display:block}
.p0 .tfb7{animation:tfout7 3.1s linear both}.p0 .tfb7 i{animation:l4head .45s var(--spring) both calc(.25s + var(--j) * .75s)}
.p0 .tf7{animation:fade .4s ease both 2.9s}
@keyframes tfout7{0%,90%{opacity:1}100%{opacity:0}}
.b4 .mu{position:absolute;right:-16px;top:-13px;margin:0;font-size:14px;background:var(--pl0);color:var(--hot);transform:rotate(7deg);z-index:1}.b4.lie .mu{display:none}.b4:nth-child(1) .mu,.b4:nth-child(5) .mu,.wk7 .b4:nth-child(3) .mu{right:auto!important;left:-10px;transform:rotate(-7deg)}.l4k .w7{margin-left:-8px}.l4 .scbar .lnk{white-space:nowrap}.wk7 .b4.l{font-size:56px}.lang-both .scbar .lnk{font-size:12px;padding:0 5px!important}.lang-both .wk7 .b4.l{font-size:26px}.lang-both .l4.fig .wk7 .b4.l{font-size:20px}.lang-both .l4:not(.pho) .wk7 .b4:nth-child(2){--x:22%!important}.lang-both .l4:not(.pho) .wk7 .b4:nth-child(4){--x:27%!important}
.hid7{display:flex;flex-direction:column;justify-content:center;gap:8px}.hid7 p{font-size:34px;font-weight:660;line-height:1.15;text-wrap:balance}.hid7 span{color:var(--pls);font-size:16px}
.l4.fig .tf7{padding:8px 16px;font-size:14px;gap:6px 20px}.l4.fig .tfb7{font-size:32px;gap:12px}.l4.fig .b4 .mu{font-size:12px;right:-12px;top:-10px}.l4.fig .wk7 .b4.l{font-size:38px}.mini4{height:880px}.bmst.four .faux.l4x{height:434px}.l4.fig .hid7 p{font-size:26px}
.kd7{display:none}

/* ---------- phone ---------- */
.l4.pho{gap:8px}
.l4.pho .h4{grid-template-columns:repeat(6,minmax(0,1fr));height:58px;padding-top:12px}.l4.pho .h4roof{height:11px}.l4.pho .h4ssid{display:none}.l4.pho .h4r.rt{justify-content:center;padding:0}.l4.pho .h4n{width:23px;height:23px}.l4.pho .h4n svg{width:12px;height:12px}.l4.pho .h4d{gap:5px}.l4.pho .h4r{border-radius:0}
.l4.pho .tf7{display:grid;grid-template-columns:auto minmax(0,1fr);gap:0 12px;padding:5px 12px;font-size:13px;border-radius:13px}.l4.pho .tf7 b{grid-row:1/4;width:62px;flex-direction:column;align-items:flex-start;gap:1px;line-height:1.2}.l4.pho .tf7 b{font-size:13px}.l4.pho .tfb7{font-size:22px;gap:8px;inset:0 0 auto;height:150px}
.l4.pho .b4 .mu{font-size:12px;padding:0 5px;right:-8px;top:-10px;box-shadow:inset 0 0 0 1.5px currentColor}
.l4.pho .b4{font-size:15px;padding:7px 12px;line-height:1.15}.l4.pho .b4.b{font-size:19px}.l4.pho .b4.l{font-size:25px;padding:10px 15px}
.l4.pho .l4k:has(.aw7) .w7{display:none}.l4.pho .aw7{font-size:12px;padding:3px 8px;gap:5px}
.l4.pho .st4{display:none}.l4.pho .b4.lie .mu{display:inline-block}.l4.pho .l4k{white-space:nowrap}.l4b{flex:none}.l4.pho .l4k .w7{margin-left:-4px}.l4.pho .wk7 .b4:nth-child(2){--x:41%!important;--y:34%!important}.lang-both .l4.pho .wk7 .b4.l{font-size:12px}.l4.pho .aw7{white-space:normal;line-height:1.2}.l4 .scbar>span{white-space:nowrap}
.l4.pho .lg4>header{display:none}.l4.pho .lg4u b{font-size:12px;gap:4px;line-height:1.25}.l4.pho .lg4u b .i{width:13px;height:13px}.l4.pho .l4h h2{font-size:25px}.l4.pho .l4hold{min-height:44px}.l4.pho .l4out{min-height:54px}
.l4.pho .lg4u span{line-height:1.25}
.l4.pho .hid7 p{font-size:20px}.l4.pho .hid7 span{font-size:13px}
.bm3.pho .bm3i{width:100%;gap:8px}.bm3.pho{padding:34px 14px 34px}.bm3.pho .bm3t{font-size:33px}.bm3.pho .snap{max-width:250px}
.pho .fl7{display:flex;flex-direction:column;gap:6px}.pho .fl7 .wh7{position:static;justify-content:center}.pho .fl7 .wl7{justify-content:center;gap:6px}.pho .fl7 .wb7{position:static;max-width:100%;rotate:none;font-size:13.5px;padding:5px 10px;border-radius:12px 12px 12px 4px;line-height:1.25}.pho .fl7 .mu{display:inline-block;margin:0 0 0 7px;font-size:12px;padding:0 5px;box-shadow:inset 0 0 0 1.5px currentColor}
.bm3.pho .tf7{flex-direction:column;align-items:center;gap:0;padding:6px 10px;font-size:13px}.bm3.pho .tf7 b{font-size:13px}
.bm3.pho .whor{flex-wrap:nowrap;padding:4px 0;min-height:40px;gap:10px;line-height:1.25;font-size:13px}.bm3.pho .whor em{margin:0;font-size:12.5px}.bm3.pho .bmout{min-height:58px}.bm3.pho .bmhold{min-height:46px}.bm3.pho .bm3f{font-size:13px}.bm3.pho .bm3f .lnk{min-height:32px}.bm3.pho .aw7{font-size:13px;padding:3px 10px}
.bm3.pho .whor:nth-child(3){display:none}
.bm3.pho .whol{padding:0 12px}
.lvsw{top:auto;bottom:34px;right:50%;transform:translateX(50%);min-height:30px;font-size:12px!important}
.sw7{display:flex;gap:8px;flex-wrap:wrap;align-items:center;font-size:14px}.sw7 .t2{margin-left:8px}
.cv7{position:absolute;left:12px;right:12px;bottom:1px;z-index:6;display:flex;gap:5px;justify-content:center}.cv7 button{min-height:24px;padding:0 9px!important;border-radius:9px;font-size:12px!important;font-weight:600!important;color:#fff!important;background:rgb(0 0 0 / .62)!important}.cv7 button[aria-pressed=true]{background:#fff!important;color:#222!important}
.l4.pho{padding-bottom:28px;gap:7px}.lang-both .cv7{left:4px;right:4px;gap:3px}.lang-both .cv7 button{padding:0 5px!important;white-space:nowrap;background:#1b0a16!important}.lang-both .cv7 button[aria-pressed=true]{background:#fff!important}

/* ---------- the whole pool ---------- */
.mwg7{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:28px;padding:2px 20px 10px}.mwg7 .mwr7{border-top:1px solid var(--line)}.mwt7{display:flex;align-items:center;gap:12px;padding:14px 20px 8px;font-size:15px;font-weight:640}.mwt7+.mwg7 .mwr7:nth-child(-n+2){border-top:0}.mwt7 .t2{margin-left:auto;font-weight:450}.mwt7 .disp{font-size:26px}.mwb7+.mwb7{border-top:1px solid var(--line)}
.mw7{display:grid;grid-template-columns:104px repeat(2,minmax(0,1fr));border-top:1px solid var(--line)}.mw7:first-of-type{border-top:0}
.mw7>.lv7{padding:16px 0 16px 20px;display:flex;flex-direction:column;gap:2px;font-size:13px;color:var(--sub)}.lv7 .disp{font-size:38px;line-height:1}.lv7.c2 .disp{color:var(--on-warn-c)}.lv7.c3 .disp{color:var(--bad)}.lv7.c4 .disp{color:var(--on-l4c)}
.mwc7{padding:10px 18px 12px;border-left:1px solid var(--line);min-width:0}
.mwr7{display:flex;align-items:center;gap:10px;min-height:42px;font-size:14.5px;font-weight:560;line-height:1.3;animation:rise .35s var(--spring) both}.mwr7+.mwr7{border-top:1px solid var(--line)}.mwr7 .mu{margin-left:auto;flex:none;color:var(--bad)}
.off7 .mwr7>span:not(.t2){color:transparent;text-shadow:none;background:var(--surf-high);border-radius:6px;user-select:none}
.mwh7{display:grid;grid-template-columns:104px repeat(2,minmax(0,1fr));font-size:13.5px;font-weight:600;color:var(--sub);min-height:44px;align-items:center;border-bottom:1px solid var(--line)}.mwh7 span+span{padding-left:18px;display:flex;gap:8px;align-items:center}
.pv7 .bm2c{padding:14px 14px!important}.pv7 .acts{gap:6px}.pv7{position:relative;border-radius:16px;background:rgb(6 18 24 / .46);padding:12px;display:grid;place-items:center}.pv7 .bm2c{width:100%}.pv7 .bmr{display:none}.pv7 .bm2{position:static;background:none;display:contents}
.pv7 .bm2c .acts .btn{padding:0 10px!important;font-size:13px}
.cols.c74{grid-template-columns:minmax(0,1.5fr) minmax(380px,1fr)}.pv7 .whor .grow{flex-direction:column;gap:0}.mwr7{min-height:41px!important}

/* ---------- both languages ---------- */
.lang-both .wb7{font-size:13px}.lang-both .fl7 .wb7{font-size:14px}.lang-both .faux.l2{height:640px}.lang-both .faux.l3{height:800px}.lang-both .bmst.four .faux.l2{height:640px}.lang-both .bmst.four .faux.l1{height:300px}.lang-both .bmst.four .faux.l3{height:389px}.lang-both .bm3t{font-size:38px}.lang-both .l4 .tf7{font-size:13.5px;gap:4px 20px}.lang-both .faux.l4x{height:950px}.lang-both .mini4{height:950px}.lang-both .bmst.four .faux.l4x{height:468px}.lang-both .tfb7{font-size:34px}.lang-both .b4 .mu{font-size:12px}.lang-both .tfb7 i{line-height:1.2}
.lang-both .l4.pho{overflow:hidden;gap:6px}.lang-both .l4.pho .h4{height:50px}.lang-both .l4.pho .l4k .w7{display:none}.lang-both .l4.pho .l4f{display:none}.lang-both .l4.pho .l4h h2{font-size:18px}
.lang-both .l4.pho .l4m{display:flex;flex-direction:column;flex:1;min-height:0;justify-content:space-between;gap:6px}
.lang-both .l4.pho .sy4p{height:auto;display:flex;flex-direction:column;align-items:flex-start;gap:5px}.lang-both .l4.pho .b4,.lang-both .l4.pho .b4.l,.lang-both .l4.pho .b4.b,.lang-both .l4.pho .b4:nth-child(n){position:relative;left:auto;top:auto;max-width:100%;white-space:normal;font-size:12px;padding:5px 9px;border-radius:12px;rotate:none;--r:0deg!important}.lang-both .l4.pho .b4:nth-child(even){align-self:flex-end}.lang-both .l4.pho .b4::after{display:none}.lang-both .l4.pho .b4 .mu{position:static;display:inline-block;margin:0 0 0 5px;padding:0 4px;transform:none}.lang-both .l4.pho .b4.lie .mu{display:inline-block}.lang-both .l4.pho .b4 .st4{display:none}
.lang-both .l4.pho .tf7{font-size:12px;line-height:1.25;padding:6px 10px}.lang-both .l4.pho .tf7 span{line-height:1.25}
.lang-both .l4.pho .lg4{padding:5px 12px 8px}.lang-both .l4.pho .lg4u{gap:10px}.lang-both .l4.pho .lg4u span{line-height:1.2}
.lang-both .l4.pho .kd7{display:flex;min-height:40px;align-items:center;gap:8px;font-size:13px!important;font-weight:620!important;color:var(--hot)!important;padding:0!important;text-align:left}
.lang-both .l4.pho:not(.kd) .lg4u{display:none}.lang-both .l4.pho .lg4 ul{flex:none}.lang-both .l4.pho:not(.kd):has(.wk7) .lg4 ul{display:none}.lang-both .l4.pho.kd .sy4{display:none}.lang-both .l4.pho.kd .lg4 li{min-height:28px}
.lang-both .l4.pho .l4a{position:static;background:none;padding:0}.lang-both .l4.pho .l4out{min-height:52px}.lang-both .l4.pho .l4out,.lang-both .l4.pho .l4hold{padding:0 10px!important}
.lang-both .pho .fl7 .wb7{font-size:12px;padding:3px 8px}.lang-both .bm3.pho .bm3i{gap:5px}.lang-both .bm3.pho .snap{display:none}.lang-both .bm3.pho .tf7{font-size:12px}.lang-both .bm3.pho .bm3t{font-size:24px}.lang-both .bm3.pho .whor .grow>span{font-size:12px}.lang-both .bm3.pho .whor em{flex:0 1 96px;font-size:12px;text-align:right}.lang-both .bm3.pho{padding:32px 12px 46px}.lang-both .bm3.pho .bmout,.lang-both .bm3.pho .bmhold{min-height:46px}.lang-both .pho .fl7 .wl7{gap:4px}.lang-both .bm3.pho .bm3f{font-size:12px}
.lang-both .mwr7{font-size:13.5px}
@media (max-width:375px){.l4.pho .h4{height:54px}.l4.pho .h4n{width:21px;height:21px}.l4.pho .b4{font-size:13.5px;padding:6px 10px}.l4.pho .b4.b{font-size:17px}.l4.pho .b4.l{font-size:22px}.l4.pho .wk7 .b4.l{font-size:21px}.l4.pho .tf7{font-size:12.5px}.l4.pho .l4hold{min-height:44px}.l4.pho .l4out{min-height:52px}.bm3.pho .bm3t{font-size:30px}.bm3.pho .snap{max-width:200px}.l4.pho .lg4u span{font-size:12px}}
@media (min-width:800px) and (max-width:1280px){.bm3:not(.pho) .bm3i{width:100%}.bm3:not(.pho) .fl7{display:flex;flex-direction:column;gap:8px}.bm3:not(.pho) .fl7 .wh7{position:static;justify-content:center}.bm3:not(.pho) .fl7 .wl7{justify-content:center}.bm3:not(.pho) .fl7 .wb7{position:static;max-width:100%;rotate:none;font-size:14px;padding:6px 11px}.bm3:not(.pho) .fl7 .mu{display:inline-block;margin:0 0 0 8px}.faux.l3,.bmst.four .faux.l3{height:860px}.bmst.four .mini3{transform:none;width:100%;height:100%}.faux.l4x,.bmst.four .faux.l4x{height:980px}.mini4{height:100%}.bm3t{font-size:50px}.l4 .tf7{flex-wrap:wrap;font-size:14.5px}.cols.c74{grid-template-columns:minmax(0,1fr)}.tfb7{font-size:36px}.wk7 .b4.l{font-size:36px}.l4.fig .wk7 .b4.l{font-size:23px}.l4.fig .wk7 .b4:nth-child(2){--x:30%!important}.l4.fig .wk7 .b4:nth-child(4){--x:34%!important}.l4.fig .b4:nth-child(4){--x:28%}}
.std .wb7,.std .tfb7,.std .tf7{animation:none!important}
`;
