// Eighth part of the canvas theme: Split view. Everything here is made of the
// existing tokens, so the same values can be handed to dockview as its theme.
export const CSS8 = `
/* ---------- split view: the tool row ---------- */
.dktool{position:relative;display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.dktool .rfil2,.dkdlg .rfil2,.dkps .rfil2{display:flex;align-items:center;gap:10px;flex:0 1 330px;height:46px;border-radius:12px;padding:0 5px 0 14px;background:var(--surf);box-shadow:inset 0 0 0 1px var(--line2);color:var(--sub)}
.dkdlg .rfil2,.dkps .rfil2{flex:1}
.dkname{display:flex;align-items:center;gap:8px;min-width:0}.dkname .i{color:var(--primary)}.dkname b{font-weight:640;font-size:15px}.dkname .t2{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dktool .sp2{margin-left:auto}
.dkfind{position:absolute;left:0;top:52px;z-index:7;width:330px;display:flex;flex-direction:column;padding:6px;border-radius:14px;background:var(--surf);box-shadow:var(--e3);animation:rise .25s var(--spring) both}
.dkfind button{display:flex;align-items:center;gap:10px;min-height:44px;padding:0 10px!important;border-radius:10px;text-align:left;font-size:14.5px;animation:rise .3s var(--spring) both}.dkfind button:hover{background:var(--surf-low)}.dkfind .t2{padding:10px}.dkfind .tag{align-self:flex-start;margin:6px}
/* ---------- the workspace ---------- */
.dkw{position:relative;height:724px;border-radius:16px;background:var(--bg)}
.dkp{position:absolute;padding:3px;display:flex;flex-direction:column;min-width:0;transition:left .45s var(--spring),top .45s var(--spring),width .45s var(--spring),height .45s var(--spring);container-type:inline-size}
.dkp::before{content:'';position:absolute;inset:3px;border-radius:14px;background:var(--surf);box-shadow:var(--e1);z-index:0}
.dkp>*{position:relative;z-index:1}
.dkg{display:flex;align-items:stretch;min-height:44px;flex:none;border-radius:11px 11px 0 0;background:var(--surf-low);border-bottom:1px solid var(--line);margin:1px 1px 0;overflow:hidden}
.dkt{display:flex;align-items:center;gap:8px;min-width:0;padding:0 4px 0 14px;font-size:14px;font-weight:550;color:var(--sub);position:relative;animation:dktin .4s var(--spring) both}
.dkt.on{background:var(--surf);color:var(--text);font-weight:640}
.dkt.on::after{content:'';position:absolute;left:10px;right:10px;top:0;height:3px;border-radius:0 0 3px 3px;background:var(--primary);transform-origin:left;animation:dkline .45s var(--ease) both .1s}
.dkl{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dkm{display:grid;color:var(--primary)}
.dkc{min-height:36px;padding:0 9px!important;border-radius:9px;font-size:13px!important;font-weight:550!important;color:var(--sub)!important;white-space:nowrap}.dkc:hover{background:var(--surf-high);color:var(--text)!important}
.dka{margin-left:auto;display:flex;align-items:center;padding:0 4px;gap:0}.dkb{width:38px;height:38px;border-radius:10px;display:grid;place-items:center;color:var(--sub)!important}.dkb:hover{background:var(--surf-high);color:var(--text)!important}
.dkgn{display:flex;align-items:center;margin:8px 2px 8px 8px;padding:0 11px;border-radius:9px;font-size:13px;font-weight:640;background:color-mix(in oklab,var(--gc) 20%,var(--surf));color:var(--text);box-shadow:inset 3px 0 0 var(--gc)}
.dkg:has(.dkgn) .dkt::before{content:'';position:absolute;left:0;right:0;bottom:0;height:3px;background:var(--gc)}.dkg:has(.dkgn) .dkb:not(:first-child){display:none}
.dkbody{flex:1;min-height:0;overflow:hidden;display:flex;flex-direction:column;padding:14px 18px 12px;gap:8px}
.dkh{display:flex;align-items:baseline;gap:12px}.dkh h3{font-size:19px;font-weight:650;white-space:nowrap}.dkh .t2{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dkov{display:grid;grid-template-columns:minmax(0,1fr);gap:14px;flex:1;min-height:0}.dkvl{min-width:0}.dkvl .vline{height:100%}.dkvl .vline li{flex:1}.dkvl .vline small{white-space:nowrap}.dkov2{justify-content:space-between}.dkov2 svg.ch{flex:0 1 250px;min-height:80px}.dkov2{display:flex;flex-direction:column;min-width:0}
@container (min-width:590px){.dkov{grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:26px}.dkov .vline li{min-height:64px}}
.dkl8{display:flex;flex-direction:column;flex:1;min-height:0}
.dkr{display:flex;align-items:center;gap:12px;flex:1 1 44px;max-height:92px;min-height:40px;font-size:14px;border-top:1px solid var(--line);animation:rise .4s var(--spring) both;animation-delay:calc(var(--j) * 40ms + 120ms)}.dkr:first-child{border-top:0}
.dkr .grow{min-width:0}.dkr b{display:block;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.dkr small{display:block;font-size:12.5px;color:var(--sub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.dkr b.mono{font-size:13px}
.dkri{display:grid;color:var(--sub)}.dkbd{display:inline-flex;align-items:center;gap:8px;color:var(--sub);font-size:13px;white-space:nowrap;font-variant-numeric:tabular-nums}.dkbd b{display:inline;color:var(--text)}
.dkn{min-width:64px;text-align:right;font-weight:640;font-size:17px;font-stretch:80%}.dkn small{display:inline;font-weight:450;margin-left:4px}
@container (max-width:470px){.dkn small{display:none}.dkn{min-width:40px}}
.max .dkr{max-height:none;font-size:17px}.max .dkr small{font-size:14px}.max .dkn{font-size:26px;min-width:150px}.max .dkbd{font-size:15px;min-width:130px;justify-content:flex-end}
.dkr.le{--lc:var(--bad)}.dkr.lw{--lc:var(--warn)}.dkr.li{--lc:var(--primary)}.dkr.ld{--lc:var(--line2)}
/* sashes: a hairline that glows under the pointer and while a tab is dragged */
.dks{position:absolute;z-index:3;border-radius:4px;background:var(--primary);opacity:0;transition:opacity .25s,box-shadow .25s}
.dks.v{width:6px;margin-left:-3px;cursor:col-resize}.dks.h{height:6px;margin-top:-3px;cursor:row-resize}
.dks:hover,.dks.lit{opacity:1;box-shadow:0 0 14px color-mix(in oklab,var(--primary) 60%,transparent)}.dks.lit{opacity:.55;animation:dkglow 1.4s ease-in-out infinite}
/* floating group */
.dkp.flo{z-index:4;animation:dkfl .45s var(--spring) both}.dkp.flo::before{box-shadow:0 0 0 1px var(--line2),0 24px 60px rgb(6 18 24 / .34)}
.dkgrip{position:absolute!important;right:8px;bottom:8px;width:14px;height:14px;border-right:3px solid var(--line2);border-bottom:3px solid var(--line2);border-radius:0 0 6px 0}
/* dragging */
.dkp.src{opacity:.5}
.dkdrop{position:absolute;z-index:3;left:3px;top:49px;width:calc(29% - 3px);bottom:3px;border-radius:0 0 0 14px;background:color-mix(in oklab,var(--primary) 24%,transparent);box-shadow:inset 0 0 0 3px var(--primary);display:grid;place-items:center;transform-origin:left;animation:dkdrop .45s var(--spring) both}
.dkdrop b{padding:6px 12px;border-radius:10px;background:var(--primary);color:var(--on-primary);font-size:14.5px;font-weight:640}
.dkcmp{position:absolute;z-index:4;left:36%;top:44%;display:grid;grid-template:repeat(3,46px)/repeat(3,46px);gap:6px}.dkcmp i{border-radius:11px;background:var(--surf);box-shadow:var(--e3)}.dkcmp i::after{content:'';display:block;margin:10px;height:26px;border-radius:5px;background:var(--primary-c)}.dkcmp .on{background:var(--primary)}.dkcmp .on::after{background:var(--on-primary)}.dkcmp .t{grid-area:1/2}.dkcmp .l{grid-area:2/1}.dkcmp .c{grid-area:2/2}.dkcmp .r{grid-area:2/3}.dkcmp .b{grid-area:3/2}
.dkcmp .l::after{width:12px}.dkcmp .r::after{width:12px;margin-left:24px}.dkcmp .t::after{height:12px}.dkcmp .b::after{height:12px;margin-top:0;transform:translateY(24px)}
.dkghost{position:absolute;z-index:5;left:17%;top:33%;display:inline-flex;align-items:center;gap:8px;padding:10px 16px;border-radius:12px;background:var(--surf);font-size:14px;font-weight:620;box-shadow:var(--e3);rotate:-3deg;animation:dkgh .5s var(--spring) both}
.dkmax{position:absolute;z-index:5;right:18px;top:56px;display:flex;align-items:center;gap:12px;padding:8px 8px 8px 16px;border-radius:14px;background:var(--surf);box-shadow:var(--e3);font-size:14px}
.dkmenu{position:absolute;z-index:6;left:59.5%;top:50px;width:372px;padding:6px;border-radius:16px;background:var(--surf);box-shadow:var(--e3);display:flex;flex-direction:column;transform-origin:20% 0;animation:mopen .3s var(--spring) both}
.dkmenu>button{display:flex;align-items:center;gap:12px;min-height:44px;padding:0 10px!important;border-radius:10px;text-align:left;font-size:14.5px}.dkmenu>button:hover{background:var(--surf-low)}.dkmenu .i{color:var(--sub)}
.dkmenu kbd{font:inherit;font-size:12.5px;color:var(--sub);white-space:nowrap}
.dkcol{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 10px;align-items:center;padding:8px 10px;font-size:14.5px;border-top:1px solid var(--line);border-bottom:1px solid var(--line);margin:4px 0}.dkcs{grid-column:1/-1;display:flex;gap:6px}.dkcs button{width:40px;height:40px;border-radius:50%;box-shadow:inset 0 0 0 6px var(--surf),inset 0 0 0 7px var(--line);transition:box-shadow .2s}.dkcs button[aria-pressed=true]{box-shadow:inset 0 0 0 3px var(--surf),0 0 0 2px var(--text)}
.dkfail{display:flex;align-items:center;gap:14px;padding:12px 16px;border-radius:14px;background:var(--bad-c);color:var(--on-bad-c);font-size:14px;animation:rise .35s var(--spring) both}.dkfail b{display:block;font-size:15px;font-weight:640}.dkfail .grow>span{display:block}.dkfail .btn.out{color:inherit!important;box-shadow:inset 0 0 0 1px currentColor}.dkfail .btn.fill{background:var(--on-bad-c)!important;color:var(--bad-c)!important}
.dkload{position:absolute;inset:0;display:grid;grid-template:55fr 45fr/58fr 42fr;gap:6px}.dkload .sk{min-height:0}.dkload .sk:first-child{grid-row:1/3}
.dkempty{position:absolute;inset:0;justify-content:center}.dkplan{width:220px;height:130px;margin-bottom:8px}.dkplan rect{fill:none;stroke:var(--line2);stroke-width:2.5;stroke-dasharray:6 8}
.dktoast{position:absolute;z-index:7;left:50%;bottom:20px;translate:-50% 0;display:flex;align-items:center;gap:12px;min-height:56px;padding:6px 8px 6px 18px;border-radius:16px;background:var(--ink);color:var(--ink-t);font-size:14.5px;box-shadow:var(--e3);white-space:nowrap;animation:rise .4s var(--spring) both}.dktoast .btn.txt{color:var(--ink-p)!important}
.dkst{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding-top:12px;border-top:1px dashed var(--line2);font-size:13px;color:var(--sub)}.dkst .chip{min-height:34px;font-size:13px}
.dkdlg{width:min(1000px,100%)}.dkcatw{max-height:640px;overflow-y:auto;overflow-x:clip;padding:0 10px}.dkcat .ci{width:calc(100% + 16px)}.dkcat .ci small{color:var(--on-good-c);font-weight:600}
.dialog p{font-size:14.5px;color:var(--sub)}
/* ---------- phone: one group ---------- */
.dkpt{display:flex;align-items:center;gap:8px}.dkpts{flex:1;display:flex;gap:2px;overflow-x:auto;min-width:0}.dkpts button{display:flex;align-items:center;gap:6px;min-height:48px;padding:0 9px!important;font-size:14px;font-weight:550;color:var(--sub);white-space:nowrap;position:relative}.dkpts button[aria-selected=true]{color:var(--text);font-weight:650}.dkpts button[aria-selected=true]::after{content:'';position:absolute;left:6px;right:6px;bottom:2px;height:3px;border-radius:2px;background:var(--primary);animation:dkline .4s var(--ease) both}
.dkpp{border-radius:18px;background:var(--surf);box-shadow:var(--e1);container-type:inline-size;animation:rise .35s var(--spring) both}.dkpp .dkbody{padding:14px 16px}.dkpp .dkr{flex-basis:auto;min-height:60px}.dkpp .dkov2 .ch{height:90px}
.ph .dkov2 .fld{flex-direction:row;align-items:center}
.dkps h2{font-size:20px;font-weight:650}.dkps .acts .btn{flex:1}.dkpr{display:flex;align-items:center;border-top:1px solid var(--line)}.dkpr>button:first-child{display:flex;align-items:center;gap:12px;min-height:56px;text-align:left;font-size:15.5px;font-weight:580}.dkpr .btn{min-height:44px}
.dkps.tall{height:720px}.dkps .dkcat{columns:1}.dkps .dkcatw{max-height:none;flex:1;min-height:0}.ph .dkpts .i{display:none}.ph .dktoast{flex-wrap:wrap}.ph .dktoast .grow{flex:1 1 220px}.ph .dkvl .vline li{flex:none}
.ph .dktoast{position:fixed;position:absolute;left:12px;right:12px;bottom:86px;translate:none;white-space:normal}
.ph .dkload{position:relative;height:520px;grid-template:1fr 1fr/1fr}.ph .dkload .sk:first-child{grid-row:auto}.ph .dkempty{position:relative;min-height:560px;padding:40px 20px}
.ph .dkfail{align-items:flex-start}
/* ---------- motion ---------- */
@keyframes dktin{from{opacity:0;transform:translateY(60%)}}
@keyframes dkline{from{transform:scaleX(0)}}
@keyframes dkglow{50%{opacity:1}}
@keyframes dkfl{from{opacity:0;transform:scale(.92) translateY(18px)}}
@keyframes dkdrop{from{transform:scaleX(0);opacity:.2}}
@keyframes dkgh{from{transform:translate(220px,170px);opacity:0}}
/* ---------- both languages, narrow frames ---------- */
.lang-both .dkt,.lang-both .dkc{font-size:13px!important}.lang-both .dkname .t2{max-width:230px}.lang-both .dkw{height:760px}.lang-both .dkpts button{font-size:12.5px;padding:0 5px!important}.lang-both .dkpts span{max-width:92px;overflow:hidden;text-overflow:ellipsis}.lang-both .dkst .chip{font-size:12.5px}.lang-both .dkmenu{width:430px}.lang-both .dkh{flex-wrap:wrap;gap:0 12px}.lang-both .dkr b{white-space:normal;line-height:1.25}
.lang-both .dktool .rfil2{flex-basis:240px}.lang-both .dkname .t2,.lang-both .dktool>.t2{display:none}.lang-both .dkvl .vf small{display:none}.lang-both .dkps .acts{flex-direction:column}.lang-both .dkps .acts .btn{width:100%}.lang-both .dkg:has(.dkgn) .dkl{max-width:74px}
@media (min-width:800px) and (max-width:1280px){.dkt .dkm{display:none}.dkb{width:32px}.dkt{padding-left:10px;gap:6px}.dkc{padding:0 6px!important}.dkname .t2{display:none}.dkmenu{left:auto;right:10px}}
.std .dkt,.std .dks.lit,.std .dkdrop,.std .dkghost{animation:none!important}
`;
