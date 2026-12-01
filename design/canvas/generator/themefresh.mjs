// The fresh Material 3 Expressive look for every board, laid over the older theme. Only the
// everyday parts change: surfaces, the side bar, panels, buttons, fields, chips, switches, the
// search bar and the type. The dramatic scenes (the warnings, Level 4, War prevented, the record,
// the meters) keep their own colours and motion, so nothing they say or do is lost.
export const CSSF = `
/* ==== fresh Material 3 Expressive ==== */
.mx{
  --c1:oklch(from var(--accent) calc(.968 - var(--dark) * .765) calc(.008 + var(--dark) * .004) h);
  --c2:oklch(from var(--accent) calc(.952 - var(--dark) * .74) calc(.011 + var(--dark) * .004) h);
  --c3:oklch(from var(--accent) calc(.936 - var(--dark) * .70) calc(.014 + var(--dark) * .004) h);
  --c4:oklch(from var(--accent) calc(.918 - var(--dark) * .655) calc(.017 + var(--dark) * .004) h);
  --pcx:oklch(from var(--accent) calc(.9 - var(--dark) * .56) calc(c * .55) h);
  --on-pcx:oklch(from var(--accent) calc(.25 + var(--dark) * .66) calc(c * .8) h);
  --scx:oklch(from var(--accent) calc(.92 - var(--dark) * .6) .035 calc(h + 40));
  --on-scx:oklch(from var(--accent) calc(.26 + var(--dark) * .64) .05 calc(h + 40));
  --bg:oklch(from var(--accent) calc(.985 - var(--dark) * .83) .007 h);
  --surf:var(--c1);--surf-low:var(--c2);--surf-high:var(--c4);
  --e1:none;--e2:0 1px 2px rgb(8 16 24 / .12),0 2px 6px 2px rgb(8 16 24 / .08);
  --spring:cubic-bezier(.42,1.67,.21,.9);
}
/* side bar: a tonal drawer with pill indicators, not a dark slab */
.mx.rail{--ink:var(--c1);--ink2:var(--c2);--ink3:var(--scx);--ink-t:var(--text);--ink-s:var(--sub);--ink-p:var(--primary);background:var(--c1);color:var(--text);padding:16px 12px 18px}
.mx.rail .navi{min-height:48px;border-radius:999px;padding:0 6px 0 16px;font-size:14px}
.mx.rail .navi.on{background:var(--scx);color:var(--on-scx)!important;font-weight:650}
.mx.rail .rgrp{min-height:44px;border-radius:999px;padding:0 16px!important}
.mx.rail .rib{border-radius:999px}
.mx.rail .logo{border-radius:16px;background:var(--pcx);color:var(--on-pcx)}
.shell{background:var(--bg)}
/* top bar and the search bar */
.tb1{border-bottom:0;height:80px}
.srch{height:56px;border-radius:999px;background:var(--c3);box-shadow:none;padding:0 8px 0 20px;max-width:640px}
.icb{border-radius:999px}
.lr{border-radius:999px;background:var(--c4);gap:2px;padding:0}
/* page head: emphasised type */
.phead h1,.phead .h1{font-size:40px;font-weight:600;font-stretch:112%;letter-spacing:-.6px}
.disp{font-stretch:88%}
/* panels: tonal containers with the large shape */
.pn2{border-radius:28px;background:var(--c1);box-shadow:none}
.pn2>.ph2{border-bottom:0;min-height:64px;padding:12px 16px 4px 24px;font-size:18px}
.pb2{padding:4px 24px 20px}
.card{border-radius:20px;box-shadow:none;background:var(--c2)}
.sk{border-radius:28px}
.tile{border-radius:28px}
/* buttons: pills that squish when pressed */
.btn{border-radius:999px!important;transition:border-radius .35s var(--spring),transform .2s var(--spring),background-color .2s}
.btn:active{border-radius:14px!important}
.btn.ton,.btn.gh{background:var(--scx)!important;color:var(--on-scx)!important}
.btn.out{box-shadow:inset 0 0 0 1px var(--line2)}
.toy{border-radius:999px}
.mi{border-radius:999px}
/* connected button groups, chips, tags */
.seg{border-radius:999px;background:var(--c4)}
.chip{border-radius:8px;min-height:32px}
.tag{border-radius:8px}
/* settings rows and fields */
.set{border-top:1px solid var(--line)}
.set:first-child{border-top:0}
.sw{border-radius:999px}
.mx input[type=text],.mx input[type=password],.mx input[type=search]:not(.srch input),.mx select{border-radius:4px 4px 0 0!important;background:var(--c4)!important;box-shadow:inset 0 -1px 0 var(--line2)!important}
@media (prefers-reduced-motion:reduce){.btn{transition:none}}
`;
