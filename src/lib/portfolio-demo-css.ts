// Scoped styles for the ten display-only demo sites in the Portfolio section.
// Every rule is prefixed with `.demo-slot` so none of it leaks into the rest
// of the site. Copied verbatim from the Web Automate Demo Portfolio artifact's
// current iPhone views (360x640 design stage, scaled to the 270x480 slot) —
// base rules plus every fit/color pass the artifact has since received
// (uniform lock, clean fit, true-fit, final content fit, Round 10 hero fit +
// color, Round 11 color pass, NightRide eyebrow fix). Updated 2026-12-01.
// One addition vs the artifact: the artifact sets Manrope on <body> and the
// minis inherit it, and its body line-height is the browser default (normal);
// the live site's body uses Tailwind's default sans stack with line-height
// 1.5, so the minis get font-family:Manrope and line-height:normal here
// (Manrope is already loaded by the site's Google Fonts link). Without them
// the fallback font's wider/taller metrics squeeze the heroes and clip hero
// copy (e.g. NightRide's eyebrow, Wag & Wander's tag). Two more Tailwind
// preflight restores sit at the top of the CSS: <p> margins (preflight zeroes
// them, the artifact relies on the 1em browser default — without it the
// Steakhouse and Limo intros shrink and their heroes grow ~17px) and <h3>
// font-weight 700 (preflight inherits 400; the artifact's Tree headline is
// bold, which wraps it to two lines). Both are written at the lowest possible
// specificity (.demo-slot p / .demo-slot h3) so every explicit rule in the
// file still wins — e.g. the Lawn sub's margin:0 auto. A higher-specificity
// version of the <p> rule broke the Lawn hero by overriding it.
export const DEMO_CSS = `
.demo-slot img{display:block;max-width:100%}
.demo-slot .display-only{pointer-events:none;user-select:none;-webkit-user-select:none}
.demo-slot p{margin:1em 0}
.demo-slot h3{font-weight:700}
.demo-slot .mini{font-family:Manrope,system-ui,sans-serif;line-height:normal;position:relative;color:#0f172a;overflow:hidden;aspect-ratio:9/16;width:100%;display:flex;flex-direction:column;flex:none;background:#fff}
.demo-slot .m-plumb{background:#fff}
.demo-slot .p-util{background:#082f49;color:#bae6fd;font-size:9px;font-weight:700;letter-spacing:.04em;display:flex;justify-content:space-between;padding:6px 12px;flex:none}
.demo-slot .p-util b{color:#fff}
.demo-slot .p-nav{background:#fff;display:flex;align-items:center;justify-content:space-between;padding:9px 12px;border-bottom:1px solid #e0f2fe;flex:none}
.demo-slot .p-logo{display:flex;align-items:center;gap:7px}
.demo-slot .p-logo-mark{width:28px;height:28px;border-radius:8px;background:linear-gradient(135deg,#0ea5e9,#0369a1);display:grid;place-items:center;color:#fff;font-size:15px}
.demo-slot .p-logo b{font-family:Sora,sans-serif;font-size:13px;line-height:.95;color:#082f49;display:block}
.demo-slot .p-logo span{font-size:8px;letter-spacing:.16em;font-weight:800;color:#0284c7}
.demo-slot .p-links{font-size:9.5px;font-weight:700;color:#475569;display:flex;gap:9px}
.demo-slot .p-links b{color:#0369a1}
.demo-slot .p-call{background:#facc15;color:#422006;font-size:10.5px;font-weight:900;padding:7px 9px;border-radius:999px;box-shadow:0 3px 0 #a16207;white-space:nowrap}
.demo-slot .p-hero{position:relative;flex:0 0 44%;min-height:0;overflow:hidden}
.demo-slot .p-hero img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.demo-slot .p-hero:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(8,47,73,.92) 0%,rgba(3,105,161,.82) 52%,rgba(3,105,161,.15) 100%)}
.demo-slot .p-hero-in{position:absolute;inset:0;z-index:2;padding:16px 14px;color:#fff;display:flex;flex-direction:column;justify-content:center}
.demo-slot .p-badge{align-self:flex-start;background:#facc15;color:#422006;font-size:8.5px;font-weight:900;letter-spacing:.12em;padding:5px 7px;border-radius:999px}
.demo-slot .p-hero-in h3{font-family:Sora,sans-serif;font-size:29px;line-height:.95;letter-spacing:-.03em;margin:9px 0 7px;max-width:230px}
.demo-slot .p-hero-in h3 span{color:#fde047}
.demo-slot .p-hero-in p{font-size:12px;line-height:1.5;color:#e0f2fe;margin:0 0 11px;max-width:235px}
.demo-slot .p-ctas{display:flex;gap:7px}
.demo-slot .p-ctas span{padding:9px 11px;border-radius:8px;font-size:12px;font-weight:800}
.demo-slot .p-ctas .y{background:#facc15;color:#111827}
.demo-slot .p-ctas .o{border:1.5px solid rgba(255,255,255,.9);color:#fff}
.demo-slot .p-trust{margin-top:11px;display:flex;align-items:center;gap:7px;font-size:10.5px;font-weight:700}
.demo-slot .p-trust .g{background:#fff;color:#0369a1;border-radius:999px;padding:4px 7px;font-size:10px}
.demo-slot .p-trust i{color:#fde047;font-style:normal;letter-spacing:1px}
.demo-slot .p-seal{position:absolute;right:11px;bottom:11px;z-index:3;width:56px;height:56px;border-radius:50%;background:#fff;border:2px dashed #0284c7;color:#0369a1;display:grid;place-items:center;text-align:center;font-size:7px;font-weight:900;letter-spacing:.06em;line-height:1.3;transform:rotate(-8deg);box-shadow:0 10px 20px rgba(0,0,0,.3);padding:5px}
.demo-slot .p-strip{background:#f0f9ff;border-bottom:1px solid #e0f2fe;display:flex;justify-content:space-between;padding:8px 12px;font-size:9.5px;font-weight:800;color:#0369a1;letter-spacing:.02em;flex:none}
.demo-slot .p-sec{padding:11px 12px 0;flex:none}
.demo-slot .p-sec-head{display:flex;justify-content:space-between;align-items:baseline}
.demo-slot .p-sec-head b{font-family:Sora,sans-serif;font-size:13.5px;color:#082f49}
.demo-slot .p-sec-head span{font-size:10.5px;font-weight:800;color:#0284c7}
.demo-slot .p-services{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:8px}
.demo-slot .p-services div{background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:9px 10px;box-shadow:0 4px 12px rgba(2,44,74,.06)}
.demo-slot .p-services i{font-style:normal;width:26px;height:26px;border-radius:8px;background:#e0f2fe;color:#0369a1;display:grid;place-items:center;font-size:13px;margin-bottom:5px}
.demo-slot .p-services b{font-size:12px;color:#0f172a;display:block}
.demo-slot .p-services span{font-size:10.5px;color:#64748b;line-height:1.35;display:block;margin-top:1px}
.demo-slot .p-review{margin:10px 12px 0;background:linear-gradient(135deg,#0369a1,#082f49);border-radius:14px;padding:11px 12px;color:#fff;display:flex;gap:10px;flex:none}
.demo-slot .p-review .av{width:34px;height:34px;border-radius:50%;background:#facc15;color:#422006;display:grid;place-items:center;font-weight:900;font-size:13px;flex:none}
.demo-slot .p-review p{margin:0;font-size:11.5px;line-height:1.45}
.demo-slot .p-review span{color:#fde047;font-size:11px;letter-spacing:1px}
.demo-slot .p-review small{color:#bae6fd;font-weight:700}
.demo-slot .p-book{margin:10px 12px 0;background:#fffbeb;border:1px solid #fde68a;border-radius:12px;padding:10px 12px;display:flex;justify-content:space-between;align-items:center;flex:none}
.demo-slot .p-book b{font-size:12.5px;color:#422006;display:block}
.demo-slot .p-book span{font-size:11px;color:#92400e;font-weight:600}
.demo-slot .p-book em{font-style:normal;background:#082f49;color:#fff;font-size:11.5px;font-weight:800;padding:8px 10px;border-radius:999px;white-space:nowrap}
.demo-slot .p-foot{margin-top:auto;background:#082f49;color:#7dd3fc;text-align:center;padding:9px 10px;font-size:8.5px;font-weight:700;letter-spacing:.06em;line-height:1.5;flex:none}
.demo-slot .p-foot b{color:#fff}
.demo-slot .m-hvac{background:#fff7ed}
.demo-slot .h-util{background:#431407;color:#fed7aa;font-size:9px;font-weight:700;display:flex;justify-content:space-between;padding:6px 12px;flex:none}
.demo-slot .h-util b{color:#fff}
.demo-slot .h-nav{background:#fff;display:flex;align-items:center;justify-content:space-between;padding:9px 12px;border-bottom:1px solid #ffedd5;flex:none}
.demo-slot .h-logo{display:flex;gap:7px;align-items:center}
.demo-slot .h-logo-mark{width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,#f97316,#dc2626);color:#fff;display:grid;place-items:center;font-size:14px}
.demo-slot .h-logo b{font-family:Sora,sans-serif;font-size:13px;color:#431407;line-height:.95;display:block}
.demo-slot .h-logo span{font-size:8px;letter-spacing:.14em;font-weight:800;color:#ea580c}
.demo-slot .h-links{font-size:9.5px;font-weight:700;color:#78716c;display:flex;gap:9px}
.demo-slot .h-links b{color:#c2410c}
.demo-slot .h-quote{background:#ea580c;color:#fff;font-size:10.5px;font-weight:800;padding:7px 9px;border-radius:999px;white-space:nowrap}
.demo-slot .h-hero{position:relative;flex:0 0 40%;overflow:hidden}
.demo-slot .h-hero img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.demo-slot .h-hero:after{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(67,20,7,.88) 0%,rgba(67,20,7,.25) 55%,transparent)}
.demo-slot .h-hero-in{position:absolute;left:13px;right:13px;bottom:12px;z-index:2;color:#fff}
.demo-slot .h-hero-in .tag{display:inline-block;background:rgba(255,255,255,.95);color:#9a3412;font-size:8.5px;font-weight:900;letter-spacing:.11em;padding:5px 7px;border-radius:999px}
.demo-slot .h-hero-in h3{font-family:Sora,sans-serif;font-size:26px;line-height:.98;letter-spacing:-.02em;margin:7px 0 5px;text-shadow:0 2px 12px rgba(0,0,0,.3)}
.demo-slot .h-hero-in p{margin:0;font-size:11.5px;color:#ffedd5;line-height:1.45;max-width:250px}
.demo-slot .h-dial{position:absolute;right:12px;top:12px;z-index:3;width:60px;height:60px;border-radius:50%;background:#fff;border:4px solid #ffedd5;box-shadow:0 10px 22px rgba(0,0,0,.3);display:grid;place-items:center;text-align:center;color:#9a3412}
.demo-slot .h-dial b{font-family:Sora,sans-serif;font-size:16px;line-height:1;display:block}
.demo-slot .h-dial span{font-size:6.5px;font-weight:900;letter-spacing:.1em;color:#ea580c}
.demo-slot .h-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;padding:10px 12px 0;flex:none}
.demo-slot .h-stats div{background:#fff;border:1px solid #fed7aa;border-radius:12px;padding:8px 4px;text-align:center;box-shadow:0 4px 10px rgba(154,52,18,.06)}
.demo-slot .h-stats b{font-family:Sora,sans-serif;font-size:15px;color:#9a3412;display:block}
.demo-slot .h-stats span{font-size:9.5px;font-weight:700;color:#78716c;line-height:1.3;display:block}
.demo-slot .h-sec{padding:10px 12px 0;flex:none}
.demo-slot .h-sec b{font-family:Sora,sans-serif;font-size:13.5px;color:#431407}
.demo-slot .h-services{margin-top:7px;display:grid;gap:6px}
.demo-slot .h-services div{background:#fff;border:1px solid #ffedd5;border-radius:11px;padding:9px 11px;display:flex;justify-content:space-between;align-items:center;box-shadow:0 3px 8px rgba(0,0,0,.04)}
.demo-slot .h-services b{font-size:12.5px;color:#431407;display:block}
.demo-slot .h-services small{font-size:10.5px;color:#a8a29e;font-weight:600}
.demo-slot .h-services span{font-size:11px;font-weight:800;color:#ea580c;white-space:nowrap}
.demo-slot .h-plan{margin:10px 12px 0;background:linear-gradient(90deg,#f59e0b,#dc2626);color:#fff;border-radius:14px;padding:11px 12px;display:flex;justify-content:space-between;align-items:center;gap:9px;flex:none;box-shadow:0 10px 20px rgba(220,38,38,.25)}
.demo-slot .h-plan b{font-size:13px;display:block}
.demo-slot .h-plan span{font-size:11px;color:#fff7ed}
.demo-slot .h-plan em{font-style:normal;background:#431407;color:#fde68a;font-weight:800;font-size:11px;padding:8px 9px;border-radius:999px;white-space:nowrap}
.demo-slot .h-review{margin:10px 12px 0;background:#fff;border:1px solid #fed7aa;border-radius:12px;padding:9px 11px;font-size:11.5px;line-height:1.5;color:#57534e;flex:none}
.demo-slot .h-review span{color:#f59e0b;letter-spacing:1px}
.demo-slot .h-review b{color:#431407}
.demo-slot .h-foot{margin-top:auto;background:#431407;color:#fed7aa;text-align:center;padding:9px;font-size:8.5px;font-weight:700;letter-spacing:.05em;line-height:1.5;flex:none}
.demo-slot .h-foot b{color:#fff}
.demo-slot .m-roof{background:#f9fafb}
.demo-slot .r-util{background:#dc2626;color:#fff;font-size:9px;font-weight:800;letter-spacing:.06em;text-align:center;padding:6px 10px;flex:none}
.demo-slot .r-nav{background:#111827;color:#fff;display:flex;align-items:center;justify-content:space-between;padding:10px 12px;flex:none}
.demo-slot .r-logo b{font-family:"Bebas Neue",sans-serif;font-size:20px;letter-spacing:.07em;font-weight:400;line-height:1;display:block}
.demo-slot .r-logo b i{font-style:normal;color:#f87171}
.demo-slot .r-logo span{font-size:7.5px;letter-spacing:.18em;font-weight:800;color:#9ca3af}
.demo-slot .r-links{font-size:9.5px;font-weight:700;color:#d1d5db;display:flex;gap:9px}
.demo-slot .r-links b{color:#fff}
.demo-slot .r-call{background:#dc2626;color:#fff;font-size:10.5px;font-weight:800;padding:7px 9px;border-radius:6px;white-space:nowrap}
.demo-slot .r-hazard{height:7px;background:repeating-linear-gradient(45deg,#dc2626 0 10px,#111827 10px 20px);flex:none}
.demo-slot .r-hero{position:relative;flex:0 0 42%;overflow:hidden}
.demo-slot .r-hero img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.demo-slot .r-hero:after{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(3,7,18,.92),rgba(3,7,18,.25) 60%,transparent)}
.demo-slot .r-hero-in{position:absolute;left:13px;right:13px;bottom:12px;z-index:2;color:#fff}
.demo-slot .r-hero-in .loc{color:#fca5a5;font-size:9px;font-weight:900;letter-spacing:.14em}
.demo-slot .r-hero-in h3{font-family:"Bebas Neue",sans-serif;font-weight:400;font-size:34px;line-height:.92;letter-spacing:.02em;margin:5px 0 6px;text-shadow:0 3px 0 rgba(220,38,38,.4)}
.demo-slot .r-hero-in p{margin:0;font-size:11.5px;line-height:1.45;color:#e5e7eb;max-width:255px}
.demo-slot .r-form{margin:-2px 12px 0;position:relative;z-index:3;background:#fff;border-radius:14px;box-shadow:0 14px 28px rgba(0,0,0,.16);border:1px solid #e5e7eb;padding:11px 12px;flex:none}
.demo-slot .r-form b{font-family:Sora,sans-serif;font-size:13px;color:#111827;display:block}
.demo-slot .r-form span{font-size:11px;color:#6b7280}
.demo-slot .r-fields{display:flex;gap:6px;margin-top:8px}
.demo-slot .r-fields i{font-style:normal;flex:1;background:#f3f4f6;border:1px solid #e5e7eb;border-radius:8px;padding:8px 9px;font-size:11px;color:#9ca3af;font-weight:600}
.demo-slot .r-fields em{font-style:normal;background:#dc2626;color:#fff;font-weight:800;font-size:11.5px;padding:8px 10px;border-radius:8px;white-space:nowrap}
.demo-slot .r-checks{padding:10px 14px 0;display:grid;gap:5px;flex:none}
.demo-slot .r-checks div{font-size:12px;font-weight:700;color:#374151;display:flex;gap:8px;align-items:center}
.demo-slot .r-checks div:before{content:"✓";width:19px;height:19px;border-radius:50%;background:#fee2e2;color:#b91c1c;display:grid;place-items:center;font-size:11px;flex:none;font-weight:900}
.demo-slot .r-stats{display:grid;grid-template-columns:1fr 1fr 1fr;gap:7px;margin:10px 12px 0;flex:none}
.demo-slot .r-stats div{background:#111827;border-radius:11px;padding:9px 6px;text-align:center;color:#fff}
.demo-slot .r-stats b{font-family:"Bebas Neue",sans-serif;font-size:17px;color:#f87171;display:block;letter-spacing:.04em;line-height:1}
.demo-slot .r-stats span{font-size:9px;font-weight:700;color:#d1d5db;line-height:1.3;display:block;margin-top:2px}
.demo-slot .r-strip{margin:10px 12px 0;background:#fff;border:1px solid #e5e7eb;border-radius:11px;padding:9px 11px;font-size:11.5px;line-height:1.5;color:#4b5563;flex:none}
.demo-slot .r-strip span{color:#f59e0b;letter-spacing:1px}
.demo-slot .r-strip b{color:#111827}
.demo-slot .r-foot{margin-top:auto;background:#030712;color:#9ca3af;text-align:center;padding:9px;font-size:8.5px;font-weight:700;letter-spacing:.05em;line-height:1.5;flex:none}
.demo-slot .r-foot b{color:#fff}
.demo-slot .m-lawn{background:#fefce8}
.demo-slot .l-util{background:#14532d;color:#bbf7d0;font-size:9px;font-weight:700;text-align:center;padding:6px 10px;letter-spacing:.03em;flex:none}
.demo-slot .l-util b{color:#fef08a}
.demo-slot .l-nav{background:#fefce8;display:flex;align-items:center;justify-content:space-between;padding:9px 12px;border-bottom:1px solid #dcfce7;flex:none}
.demo-slot .l-logo{display:flex;align-items:center;gap:7px}
.demo-slot .l-logo-mark{width:28px;height:28px;border-radius:50%;background:#16a34a;color:#fff;display:grid;place-items:center;font-size:14px}
.demo-slot .l-logo b{font-family:"Fraunces",serif;font-size:14px;color:#14532d;line-height:.95;display:block}
.demo-slot .l-logo span{font-size:7.5px;letter-spacing:.15em;font-weight:800;color:#65a30d}
.demo-slot .l-links{font-size:9.5px;font-weight:700;color:#57534e;display:flex;gap:9px}
.demo-slot .l-links b{color:#166534}
.demo-slot .l-quote-btn{background:#14532d;color:#fff;font-size:10.5px;font-weight:800;padding:7px 9px;border-radius:999px;white-space:nowrap}
.demo-slot .l-hero{padding:13px 16px 0;text-align:center;flex:none}
.demo-slot .l-eyebrow{color:#65a30d;font-size:9px;font-weight:900;letter-spacing:.16em}
.demo-slot .m-lawn h3{font-family:"Fraunces",serif;font-size:28px;line-height:1.02;color:#14532d;margin:6px auto 5px;max-width:290px}
.demo-slot .m-lawn h3 em{font-style:italic;color:#16a34a;text-decoration:underline;text-decoration-color:#facc15;text-decoration-thickness:3px;text-underline-offset:4px}
.demo-slot .l-sub{color:#57534e;font-size:12px;line-height:1.5;margin:0 auto;max-width:275px}
.demo-slot .l-photo{position:relative;margin:12px 14px 0;flex:0 0 34%;min-height:0}
.demo-slot .l-photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:120px 120px 16px 16px;border:4px solid #fff;box-shadow:0 14px 28px rgba(20,83,45,.2)}
.demo-slot .l-badge{position:absolute;left:10px;bottom:10px;z-index:2;background:rgba(255,255,255,.96);border-radius:999px;padding:6px 9px;font-size:9.5px;font-weight:800;color:#14532d;box-shadow:0 8px 16px rgba(0,0,0,.15)}
.demo-slot .l-badge span{color:#eab308}
.demo-slot .l-services{display:grid;grid-template-columns:1fr 1fr;gap:7px;padding:12px 12px 0;flex:none}
.demo-slot .l-services div{background:#fff;border:1px solid #dcfce7;border-radius:12px;padding:9px 10px;box-shadow:0 4px 10px rgba(20,83,45,.06)}
.demo-slot .l-services b{font-size:12px;color:#14532d;display:block}
.demo-slot .l-services span{font-size:10.5px;color:#78716c;line-height:1.35;display:block;margin-top:1px}
.demo-slot .l-services i{font-style:normal;font-size:14px;display:block;margin-bottom:4px}
.demo-slot .l-review{margin:10px 12px 0;background:#14532d;border-radius:14px;padding:10px 12px;color:#dcfce7;font-size:11.5px;line-height:1.5;flex:none}
.demo-slot .l-review span{color:#fde047;letter-spacing:1px}
.demo-slot .l-review b{color:#fff}
.demo-slot .l-cta{margin:10px 12px 0;background:linear-gradient(90deg,#84cc16,#16a34a);color:#fff;padding:11px;border-radius:999px;font-weight:800;font-size:13px;text-align:center;box-shadow:0 10px 20px rgba(22,163,74,.28);flex:none}
.demo-slot .l-foot{margin-top:auto;background:#052e16;color:#86efac;text-align:center;padding:9px;font-size:8.5px;font-weight:700;letter-spacing:.05em;line-height:1.5;flex:none}
.demo-slot .l-foot b{color:#fff}
.demo-slot .m-dental{background:#f5f3ff;padding:0}
.demo-slot .d-util{background:#4c1d95;color:#ddd6fe;font-size:9px;font-weight:700;text-align:center;padding:6px 10px;flex:none}
.demo-slot .d-util b{color:#fff}
.demo-slot .d-nav{background:#fff;display:flex;align-items:center;justify-content:space-between;padding:9px 12px;border-bottom:1px solid #ede9fe;flex:none}
.demo-slot .d-logo{display:flex;gap:7px;align-items:center}
.demo-slot .d-logo-mark{width:28px;height:28px;border-radius:10px;background:linear-gradient(135deg,#7c3aed,#0d9488);color:#fff;display:grid;place-items:center;font-size:14px}
.demo-slot .d-logo b{font-family:Sora,sans-serif;font-size:13px;color:#1e1b4b;line-height:.95;display:block}
.demo-slot .d-logo span{font-size:7.5px;letter-spacing:.14em;font-weight:800;color:#0d9488}
.demo-slot .d-links{font-size:9.5px;font-weight:700;color:#64748b;display:flex;gap:9px}
.demo-slot .d-links b{color:#6d28d9}
.demo-slot .d-book-btn{background:#7c3aed;color:#fff;font-size:10.5px;font-weight:800;padding:7px 9px;border-radius:999px;white-space:nowrap}
.demo-slot .d-hero{margin:11px 12px 0;background:#fff;border-radius:20px;padding:13px;box-shadow:0 12px 26px rgba(76,29,149,.10);border:1px solid #ede9fe;flex:none}
.demo-slot .d-pill{display:inline-block;background:#ccfbf1;color:#115e59;font-size:8.5px;font-weight:900;letter-spacing:.09em;padding:5px 7px;border-radius:999px}
.demo-slot .d-hero h3{font-family:Sora,sans-serif;font-size:23px;line-height:1.02;letter-spacing:-.03em;color:#1e1b4b;margin:8px 0 6px}
.demo-slot .d-hero h3 span{color:#0d9488}
.demo-slot .d-hero p{font-size:11.5px;line-height:1.5;color:#64748b;margin:0}
.demo-slot .d-hero-img{position:relative;margin-top:11px}
.demo-slot .d-hero-img img{width:100%;height:118px;object-fit:cover;border-radius:14px}
.demo-slot .d-hero-img span{position:absolute;left:9px;bottom:9px;background:rgba(255,255,255,.96);border-radius:999px;padding:5px 8px;font-size:9.5px;font-weight:800;color:#312e81}
.demo-slot .d-hero-img span i{color:#f59e0b;font-style:normal}
.demo-slot .d-feats{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;padding:10px 12px 0;text-align:center;flex:none}
.demo-slot .d-feats div{background:#fff;border:1px solid #ede9fe;border-radius:14px;padding:9px 5px;box-shadow:0 4px 10px rgba(0,0,0,.04)}
.demo-slot .d-feats i{font-style:normal;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;margin:0 auto 5px;font-size:13px;color:#fff}
.demo-slot .d-feats b{font-size:10.5px;display:block;color:#312e81;line-height:1.25}
.demo-slot .d-feats span{font-size:9.5px;color:#94a3b8;font-weight:600}
.demo-slot .d-list{padding:10px 12px 0;display:grid;gap:6px;flex:none}
.demo-slot .d-list div{background:#fff;border:1px solid #e0e7ff;border-radius:11px;padding:8px 11px;display:flex;justify-content:space-between;align-items:center}
.demo-slot .d-list b{font-size:12px;color:#312e81;display:block}
.demo-slot .d-list small{font-size:10px;color:#94a3b8;font-weight:600}
.demo-slot .d-list span{font-size:11px;font-weight:800;color:#0d9488;white-space:nowrap}
.demo-slot .d-insure{margin:10px 12px 0;background:linear-gradient(90deg,#7c3aed,#0d9488);color:#fff;border-radius:12px;padding:9px 11px;font-size:10.5px;font-weight:700;text-align:center;line-height:1.5;flex:none}
.demo-slot .d-insure b{font-size:11.5px}
.demo-slot .d-foot{margin-top:auto;background:#1e1b4b;color:#c4b5fd;text-align:center;padding:9px;font-size:8.5px;font-weight:700;letter-spacing:.05em;line-height:1.5;flex:none}
.demo-slot .d-foot b{color:#fff}
.demo-slot .m-steak{background:#0c0a09;color:#e7e5e4}
.demo-slot .s-util{background:#000;color:#a8a29e;font-size:8.5px;font-weight:700;letter-spacing:.12em;text-align:center;padding:6px 10px;border-bottom:1px solid rgba(212,175,55,.25);flex:none}
.demo-slot .s-util b{color:#facc15}
.demo-slot .s-nav{padding:11px 14px 9px;text-align:center;border-bottom:1px solid rgba(212,175,55,.18);flex:none}
.demo-slot .s-nav .name{font-family:"Playfair Display",serif;font-size:19px;letter-spacing:.06em;color:#fff}
.demo-slot .s-nav .name em{color:#facc15;font-style:normal}
.demo-slot .s-nav-links{margin-top:6px;font-size:9px;font-weight:800;letter-spacing:.14em;color:#a8a29e;display:flex;justify-content:center;gap:13px}
.demo-slot .s-nav-links b{color:#facc15}
.demo-slot .s-hero{position:relative;flex:0 0 38%;overflow:hidden;margin:12px 14px 0;border:1px solid rgba(212,175,55,.6);padding:5px;background:#1c1917}
.demo-slot .s-hero img{position:absolute;inset:5px;width:calc(100% - 10px);height:calc(100% - 10px);object-fit:cover}
.demo-slot .s-hero:after{content:"";position:absolute;inset:5px;background:linear-gradient(to top,rgba(0,0,0,.82),transparent 55%)}
.demo-slot .s-hero-in{position:absolute;left:14px;right:14px;bottom:12px;z-index:2;text-align:center;color:#fff}
.demo-slot .s-hero-in span{font-size:8.5px;font-weight:800;letter-spacing:.2em;color:#facc15}
.demo-slot .s-hero-in h3{font-family:"Playfair Display",serif;font-size:26px;line-height:1.02;margin:5px 0 0}
.demo-slot .s-hero-in h3 em{background:linear-gradient(100deg,#fde68a,#d97706);-webkit-background-clip:text;background-clip:text;color:transparent}
.demo-slot .s-seal{position:absolute;top:10px;right:10px;z-index:3;width:52px;height:52px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#d97706,#92400e 72%);border:2px dashed rgba(255,235,190,.8);color:#fef3c7;display:grid;place-items:center;text-align:center;font-size:7px;font-weight:800;letter-spacing:.08em;line-height:1.4;transform:rotate(9deg);box-shadow:0 10px 20px rgba(0,0,0,.5);padding:5px}
.demo-slot .s-intro{text-align:center;padding:11px 20px 0;font-size:11.5px;line-height:1.55;color:#d6d3d1;flex:none}
.demo-slot .s-intro b{color:#fff}
.demo-slot .s-menu{margin:11px 16px 0;font-family:"Playfair Display",serif;font-size:13px;flex:none}
.demo-slot .s-menu span{display:flex;justify-content:space-between;gap:10px;border-bottom:1px dotted #57534e;padding:7px 0;color:#e7e5e4}
.demo-slot .s-menu span small{font-family:Manrope,sans-serif;font-size:10px;color:#a8a29e;font-weight:600;display:block;margin-top:1px}
.demo-slot .s-menu b{color:#facc15;white-space:nowrap}
.demo-slot .s-events{margin:11px 14px 0;border:1px solid rgba(212,175,55,.45);background:linear-gradient(135deg,rgba(217,119,6,.18),rgba(0,0,0,.2));border-radius:10px;padding:10px 12px;display:flex;justify-content:space-between;align-items:center;gap:9px;flex:none}
.demo-slot .s-events b{font-family:"Playfair Display",serif;font-size:13px;color:#fff;display:block}
.demo-slot .s-events span{font-size:10.5px;color:#d6d3d1}
.demo-slot .s-events em{font-style:normal;border:1px solid #d4af37;color:#facc15;font-size:10.5px;font-weight:800;letter-spacing:.06em;padding:7px 8px;white-space:nowrap}
.demo-slot .s-btns{display:flex;gap:8px;margin:11px 14px 0;flex:none}
.demo-slot .s-btns span{flex:1;text-align:center;padding:10px;border-radius:2px;font-size:11.5px;font-weight:800;letter-spacing:.07em}
.demo-slot .s-btns .gold{background:linear-gradient(120deg,#f59e0b,#b45309);color:#fff}
.demo-slot .s-btns .line{border:1px solid #d4af37;color:#facc15}
.demo-slot .s-foot{margin-top:auto;background:#000;border-top:1px solid rgba(212,175,55,.3);color:#a8a29e;text-align:center;padding:9px;font-size:8.5px;font-weight:700;letter-spacing:.06em;line-height:1.5;flex:none}
.demo-slot .s-foot b{color:#facc15}
.demo-slot .m-tree{background:#f7fee7}
.demo-slot .t-util{background:#1a2e05;color:#d9f99d;font-size:9px;font-weight:700;display:flex;justify-content:space-between;padding:6px 12px;flex:none}
.demo-slot .t-util b{color:#fff}
.demo-slot .t-nav{background:#fff;display:flex;align-items:center;justify-content:space-between;padding:9px 12px;border-bottom:1px solid #ecfccb;flex:none}
.demo-slot .t-logo{display:flex;align-items:center;gap:7px}
.demo-slot .t-logo-mark{width:28px;height:28px;border-radius:8px;background:linear-gradient(135deg,#65a30d,#365314);display:grid;place-items:center;color:#fff;font-size:15px}
.demo-slot .t-logo b{font-family:Sora,sans-serif;font-size:13px;line-height:.95;color:#1a2e05;display:block}
.demo-slot .t-logo span{font-size:8px;letter-spacing:.16em;font-weight:800;color:#65a30d}
.demo-slot .t-links{font-size:9.5px;font-weight:700;color:#57534e;display:flex;gap:9px}
.demo-slot .t-links b{color:#365314}
.demo-slot .t-call{background:#f97316;color:#fff;font-size:10.5px;font-weight:900;padding:7px 9px;border-radius:999px;box-shadow:0 3px 0 #9a3412;white-space:nowrap}
.demo-slot .t-hero{position:relative;flex:0 0 42%;min-height:0;overflow:hidden}
.demo-slot .t-hero img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.demo-slot .t-hero:after{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(26,46,5,.93) 0%,rgba(26,46,5,.28) 58%,transparent)}
.demo-slot .t-hero-in{position:absolute;left:13px;right:13px;bottom:12px;z-index:2;color:#fff}
.demo-slot .t-badge{display:inline-block;background:#f97316;color:#fff;font-size:8.5px;font-weight:900;letter-spacing:.11em;padding:5px 7px;border-radius:999px}
.demo-slot .t-hero-in h3{font-family:Sora,sans-serif;font-size:27px;line-height:.98;letter-spacing:-.02em;margin:7px 0 5px}
.demo-slot .t-hero-in h3 span{color:#bef264}
.demo-slot .t-hero-in p{margin:0;font-size:11.5px;color:#ecfccb;line-height:1.45;max-width:255px}
.demo-slot .t-strip{background:#365314;color:#d9f99d;display:flex;justify-content:space-between;padding:8px 12px;font-size:9.5px;font-weight:800;flex:none}
.demo-slot .t-sec{padding:11px 12px 0;flex:none}
.demo-slot .t-sec-head{display:flex;justify-content:space-between;align-items:baseline}
.demo-slot .t-sec-head b{font-family:Sora,sans-serif;font-size:13.5px;color:#1a2e05}
.demo-slot .t-sec-head span{font-size:10.5px;font-weight:800;color:#65a30d}
.demo-slot .t-services{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:8px}
.demo-slot .t-services div{background:#fff;border:1px solid #d9f99d;border-radius:12px;padding:9px 10px;box-shadow:0 4px 10px rgba(54,83,20,.06)}
.demo-slot .t-services i{font-style:normal;font-size:14px;display:block;margin-bottom:4px}
.demo-slot .t-services b{font-size:12px;color:#1a2e05;display:block}
.demo-slot .t-services span{font-size:10.5px;color:#78716c;line-height:1.35;display:block;margin-top:1px}
.demo-slot .t-review{margin:10px 12px 0;background:#fff;border:1px solid #ecfccb;border-radius:12px;padding:9px 11px;font-size:11.5px;line-height:1.5;color:#57534e;flex:none}
.demo-slot .t-review span{color:#f59e0b;letter-spacing:1px}
.demo-slot .t-review b{color:#1a2e05}
.demo-slot .t-book{margin:10px 12px 0;background:linear-gradient(90deg,#65a30d,#365314);color:#fff;border-radius:12px;padding:10px 12px;display:flex;justify-content:space-between;align-items:center;flex:none}
.demo-slot .t-book b{font-size:12.5px;display:block}
.demo-slot .t-book span{font-size:11px;color:#ecfccb;font-weight:600}
.demo-slot .t-book em{font-style:normal;background:#fff;color:#365314;font-size:11.5px;font-weight:800;padding:8px 10px;border-radius:999px;white-space:nowrap}
.demo-slot .t-foot{margin-top:auto;background:#1a2e05;color:#a3e635;text-align:center;padding:9px 10px;font-size:8.5px;font-weight:700;letter-spacing:.06em;line-height:1.5;flex:none}
.demo-slot .t-foot b{color:#fff}
.demo-slot .m-dog{background:#fff7f7}
.demo-slot .w-util{background:#881337;color:#fecdd3;font-size:9px;font-weight:700;text-align:center;padding:6px 10px;flex:none}
.demo-slot .w-util b{color:#fff}
.demo-slot .w-nav{background:#fff;display:flex;align-items:center;justify-content:space-between;padding:9px 12px;border-bottom:1px solid #ffe4e6;flex:none}
.demo-slot .w-logo{display:flex;align-items:center;gap:7px}
.demo-slot .w-logo-mark{width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,#fb7185,#e11d48);display:grid;place-items:center;color:#fff;font-size:14px}
.demo-slot .w-logo b{font-family:Sora,sans-serif;font-size:13px;line-height:.95;color:#881337;display:block}
.demo-slot .w-logo span{font-size:8px;letter-spacing:.14em;font-weight:800;color:#0d9488}
.demo-slot .w-links{font-size:9.5px;font-weight:700;color:#78716c;display:flex;gap:9px}
.demo-slot .w-links b{color:#be123c}
.demo-slot .w-book-btn{background:#0d9488;color:#fff;font-size:10.5px;font-weight:800;padding:7px 9px;border-radius:999px;white-space:nowrap}
.demo-slot .w-hero{position:relative;flex:0 0 40%;min-height:0;overflow:hidden}
.demo-slot .w-hero img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.demo-slot .w-hero:after{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(136,19,55,.9) 0%,rgba(136,19,55,.2) 58%,transparent)}
.demo-slot .w-hero-in{position:absolute;left:13px;right:13px;bottom:12px;z-index:2;color:#fff}
.demo-slot .w-hero-in .tag{display:inline-block;background:rgba(255,255,255,.95);color:#9f1239;font-size:8.5px;font-weight:900;letter-spacing:.11em;padding:5px 7px;border-radius:999px}
.demo-slot .w-hero-in h3{font-family:Sora,sans-serif;font-size:26px;line-height:.98;letter-spacing:-.02em;margin:7px 0 5px}
.demo-slot .w-hero-in p{margin:0;font-size:11.5px;color:#ffe4e6;line-height:1.45;max-width:250px}
.demo-slot .w-feats{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;padding:10px 12px 0;text-align:center;flex:none}
.demo-slot .w-feats div{background:#fff;border:1px solid #ffe4e6;border-radius:14px;padding:9px 5px;box-shadow:0 4px 10px rgba(0,0,0,.04)}
.demo-slot .w-feats i{font-style:normal;font-size:15px;display:block;margin-bottom:4px}
.demo-slot .w-feats b{font-size:10.5px;display:block;color:#881337;line-height:1.25}
.demo-slot .w-feats span{font-size:9.5px;color:#a8a29e;font-weight:600}
.demo-slot .w-sec{padding:10px 12px 0;flex:none}
.demo-slot .w-sec b{font-family:Sora,sans-serif;font-size:13.5px;color:#881337}
.demo-slot .w-services{margin-top:7px;display:grid;gap:6px}
.demo-slot .w-services div{background:#fff;border:1px solid #ffe4e6;border-radius:11px;padding:9px 11px;display:flex;justify-content:space-between;align-items:center;box-shadow:0 3px 8px rgba(0,0,0,.04)}
.demo-slot .w-services b{font-size:12.5px;color:#881337;display:block}
.demo-slot .w-services small{font-size:10.5px;color:#a8a29e;font-weight:600}
.demo-slot .w-services span{font-size:11px;font-weight:800;color:#0d9488;white-space:nowrap}
.demo-slot .w-review{margin:10px 12px 0;background:linear-gradient(135deg,#e11d48,#881337);border-radius:14px;padding:11px 12px;color:#fff;flex:none}
.demo-slot .w-review span{color:#fde68a;font-size:11px;letter-spacing:1px}
.demo-slot .w-review p{margin:3px 0 0;font-size:11.5px;line-height:1.45}
.demo-slot .w-review small{color:#fecdd3;font-weight:700}
.demo-slot .w-foot{margin-top:auto;background:#881337;color:#fda4af;text-align:center;padding:9px;font-size:8.5px;font-weight:700;letter-spacing:.05em;line-height:1.5;flex:none}
.demo-slot .w-foot b{color:#fff}
.demo-slot .m-party{background:#0f0a2e;color:#e0e7ff}
.demo-slot .pb-util{background:#db2777;color:#fff;font-size:9px;font-weight:800;letter-spacing:.07em;text-align:center;padding:6px 10px;flex:none}
.demo-slot .pb-nav{background:#171038;display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-bottom:1px solid rgba(219,39,119,.35);flex:none}
.demo-slot .pb-logo b{font-family:"Bebas Neue",sans-serif;font-size:20px;letter-spacing:.07em;font-weight:400;line-height:1;display:block;color:#fff}
.demo-slot .pb-logo b i{font-style:normal;color:#f472b6}
.demo-slot .pb-logo span{font-size:7.5px;letter-spacing:.18em;font-weight:800;color:#a5b4fc}
.demo-slot .pb-links{font-size:9.5px;font-weight:700;color:#c7d2fe;display:flex;gap:9px}
.demo-slot .pb-links b{color:#fff}
.demo-slot .pb-quote{background:linear-gradient(90deg,#db2777,#7c3aed);color:#fff;font-size:10.5px;font-weight:800;padding:7px 9px;border-radius:999px;white-space:nowrap}
.demo-slot .pb-hero{position:relative;flex:0 0 42%;min-height:0;overflow:hidden}
.demo-slot .pb-hero img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.demo-slot .pb-hero:after{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(15,10,46,.95) 0%,rgba(15,10,46,.22) 58%,transparent)}
.demo-slot .pb-hero-in{position:absolute;left:13px;right:13px;bottom:12px;z-index:2;color:#fff}
.demo-slot .pb-hero-in .loc{color:#f9a8d4;font-size:9px;font-weight:900;letter-spacing:.14em}
.demo-slot .pb-hero-in h3{font-family:"Bebas Neue",sans-serif;font-weight:400;font-size:34px;line-height:.92;letter-spacing:.02em;margin:5px 0 6px}
.demo-slot .pb-hero-in h3 span{color:#f472b6}
.demo-slot .pb-hero-in p{margin:0;font-size:11.5px;line-height:1.45;color:#e0e7ff;max-width:255px}
.demo-slot .pb-fleet{display:grid;grid-template-columns:1fr 1fr 1fr;gap:7px;margin:10px 12px 0;flex:none}
.demo-slot .pb-fleet div{background:#1e1b4b;border:1px solid #3730a3;border-radius:11px;padding:9px 6px;text-align:center;color:#fff}
.demo-slot .pb-fleet b{font-family:"Bebas Neue",sans-serif;font-size:17px;color:#f472b6;display:block;letter-spacing:.04em;line-height:1}
.demo-slot .pb-fleet span{font-size:9px;font-weight:700;color:#c7d2fe;line-height:1.3;display:block;margin-top:2px}
.demo-slot .pb-sec{padding:10px 12px 0;flex:none}
.demo-slot .pb-sec b{font-family:Sora,sans-serif;font-size:13.5px;color:#fff}
.demo-slot .pb-occ{margin-top:7px;display:grid;gap:6px}
.demo-slot .pb-occ div{background:#171038;border:1px solid #312e81;border-radius:11px;padding:9px 11px;display:flex;justify-content:space-between;align-items:center}
.demo-slot .pb-occ b{font-size:12.5px;color:#fff;display:block}
.demo-slot .pb-occ small{font-size:10.5px;color:#a5b4fc;font-weight:600}
.demo-slot .pb-occ span{font-size:11px;font-weight:800;color:#f472b6;white-space:nowrap}
.demo-slot .pb-review{margin:10px 12px 0;background:#171038;border:1px solid #4338ca;border-radius:12px;padding:9px 11px;font-size:11.5px;line-height:1.5;color:#c7d2fe;flex:none}
.demo-slot .pb-review span{color:#fbbf24;letter-spacing:1px}
.demo-slot .pb-review b{color:#fff}
.demo-slot .pb-foot{margin-top:auto;background:#07051a;border-top:1px solid rgba(219,39,119,.35);color:#818cf8;text-align:center;padding:9px;font-size:8.5px;font-weight:700;letter-spacing:.05em;line-height:1.5;flex:none}
.demo-slot .pb-foot b{color:#f472b6}
.demo-slot .m-limo{background:#09090b;color:#e4e4e7}
.demo-slot .lm-util{background:#000;color:#a1a1aa;font-size:8.5px;font-weight:700;letter-spacing:.12em;text-align:center;padding:6px 10px;border-bottom:1px solid rgba(212,175,55,.25);flex:none}
.demo-slot .lm-util b{color:#e7c873}
.demo-slot .lm-nav{padding:11px 14px 9px;text-align:center;border-bottom:1px solid rgba(255,255,255,.1);flex:none}
.demo-slot .lm-nav .name{font-family:"Playfair Display",serif;font-size:19px;letter-spacing:.08em;color:#fff}
.demo-slot .lm-nav .name em{color:#e7c873;font-style:normal}
.demo-slot .lm-nav-links{margin-top:6px;font-size:9px;font-weight:800;letter-spacing:.14em;color:#a1a1aa;display:flex;justify-content:center;gap:13px}
.demo-slot .lm-nav-links b{color:#e7c873}
.demo-slot .lm-hero{position:relative;flex:0 0 38%;overflow:hidden;margin:12px 14px 0;border:1px solid rgba(212,175,55,.5);padding:5px;background:#18181b;min-height:0}
.demo-slot .lm-hero img{position:absolute;inset:5px;width:calc(100% - 10px);height:calc(100% - 10px);object-fit:cover}
.demo-slot .lm-hero:after{content:"";position:absolute;inset:5px;background:linear-gradient(to top,rgba(0,0,0,.85),transparent 55%)}
.demo-slot .lm-hero-in{position:absolute;left:14px;right:14px;bottom:12px;z-index:2;text-align:center;color:#fff}
.demo-slot .lm-hero-in span{font-size:8.5px;font-weight:800;letter-spacing:.2em;color:#e7c873}
.demo-slot .lm-hero-in h3{font-family:"Playfair Display",serif;font-size:25px;line-height:1.05;margin:5px 0 0}
.demo-slot .lm-hero-in h3 em{font-style:italic;color:#e7c873}
.demo-slot .lm-intro{text-align:center;padding:11px 20px 0;font-size:11.5px;line-height:1.55;color:#d4d4d8;flex:none}
.demo-slot .lm-intro b{color:#fff}
.demo-slot .lm-services{margin:11px 16px 0;font-size:13px;flex:none}
.demo-slot .lm-services span{display:flex;justify-content:space-between;gap:10px;border-bottom:1px dotted #52525b;padding:7px 0;color:#e4e4e7}
.demo-slot .lm-services span small{font-family:Manrope,sans-serif;font-size:10px;color:#a1a1aa;font-weight:600;display:block;margin-top:1px}
.demo-slot .lm-services b{color:#e7c873;white-space:nowrap;font-size:11px;letter-spacing:.04em}
.demo-slot .lm-strip{margin:11px 14px 0;border:1px solid rgba(212,175,55,.4);background:linear-gradient(135deg,rgba(212,175,55,.14),rgba(0,0,0,.2));border-radius:10px;padding:10px 12px;display:flex;justify-content:space-between;align-items:center;gap:9px;flex:none}
.demo-slot .lm-strip b{font-family:"Playfair Display",serif;font-size:13px;color:#fff;display:block}
.demo-slot .lm-strip span{font-size:10.5px;color:#d4d4d8}
.demo-slot .lm-strip em{font-style:normal;border:1px solid #d4af37;color:#e7c873;font-size:10.5px;font-weight:800;letter-spacing:.06em;padding:7px 8px;white-space:nowrap}
.demo-slot .lm-btns{display:flex;gap:8px;margin:11px 14px 0;flex:none}
.demo-slot .lm-btns span{flex:1;text-align:center;padding:10px;border-radius:2px;font-size:11.5px;font-weight:800;letter-spacing:.07em}
.demo-slot .lm-btns .gold{background:linear-gradient(120deg,#d4af37,#92700c);color:#fff}
.demo-slot .lm-btns .line{border:1px solid #a1a1aa;color:#e4e4e7}
.demo-slot .lm-foot{margin-top:auto;background:#000;border-top:1px solid rgba(212,175,55,.3);color:#a1a1aa;text-align:center;padding:9px;font-size:8.5px;font-weight:700;letter-spacing:.06em;line-height:1.5;flex:none}
.demo-slot .lm-foot b{color:#e7c873}
@media(max-width:420px){.demo-slot .p-links, .demo-slot .h-links, .demo-slot .r-links, .demo-slot .l-links, .demo-slot .d-links, .demo-slot .t-links, .demo-slot .w-links, .demo-slot .pb-links{display:none}}
.demo-slot .mini{aspect-ratio:9/16;width:100%}
.demo-slot .p-hero{flex-basis:38%}
.demo-slot .h-hero{flex-basis:35%}
.demo-slot .r-hero{flex-basis:37%}
.demo-slot .t-hero{flex-basis:37%}
.demo-slot .w-hero{flex-basis:35%}
.demo-slot .pb-hero{flex-basis:37%}
.demo-slot .l-photo{flex-basis:30%}
.demo-slot .s-hero{flex-basis:34%}
.demo-slot .lm-hero{flex-basis:34%}
.demo-slot .p-sec{padding-top:8px}
.demo-slot .p-services div{padding:7px 9px}
.demo-slot .p-review{margin-top:8px;padding:9px 11px}
.demo-slot .p-book{margin-top:8px;padding:8px 11px}
.demo-slot .p-seal{width:50px;height:50px;right:9px;bottom:9px;font-size:6.5px;padding:4px}
.demo-slot .p-hero-in p{max-width:222px}
.demo-slot .h-stats{padding-top:8px}
.demo-slot .h-sec{padding-top:8px}
.demo-slot .h-plan{margin-top:8px;padding:9px 11px}
.demo-slot .h-review{margin-top:8px}
.demo-slot .r-form{padding:9px 11px}
.demo-slot .r-checks{padding-top:8px}
.demo-slot .r-stats{margin-top:8px}
.demo-slot .r-strip{margin-top:8px}
.demo-slot .t-sec{padding-top:8px}
.demo-slot .t-services div{padding:7px 9px}
.demo-slot .t-review{margin-top:8px}
.demo-slot .t-book{margin-top:8px;padding:8px 11px}
.demo-slot .w-feats{padding-top:8px}
.demo-slot .w-sec{padding-top:8px}
.demo-slot .w-review{margin-top:8px;padding:9px 11px}
.demo-slot .pb-fleet{margin-top:8px}
.demo-slot .pb-sec{padding-top:8px}
.demo-slot .pb-review{margin-top:8px}
.demo-slot .l-services{padding-top:9px}
.demo-slot .l-review{margin-top:8px}
.demo-slot .l-cta{margin-top:8px;padding:9px}
.demo-slot .d-hero-img img{height:100px}
.demo-slot .d-feats{padding-top:8px}
.demo-slot .d-list{padding-top:8px}
.demo-slot .d-insure{margin-top:8px}
.demo-slot .s-menu{margin-top:8px}
.demo-slot .s-events{margin-top:8px}
.demo-slot .s-btns{margin-top:8px}
.demo-slot .lm-services{margin-top:8px}
.demo-slot .lm-strip{margin-top:8px}
.demo-slot .lm-btns{margin-top:8px}
.demo-slot .h-services>div>div, .demo-slot .d-list>div>div, .demo-slot .w-services>div>div, .demo-slot .pb-occ>div>div{flex:1;min-width:0}
.demo-slot .h-services>div>span, .demo-slot .d-list>div>span, .demo-slot .w-services>div>span, .demo-slot .pb-occ>div>span{flex:none;margin-left:8px}
.demo-slot .r-fields i{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.demo-slot .t-strip span, .demo-slot .p-strip span{white-space:nowrap}
.demo-slot .r-slide{flex:0 0 min(270px,78vw);scroll-snap-align:start}
.demo-slot .r-slide.active .r-phone{border-color:var(--blue);box-shadow:0 0 0 1px var(--blue),0 18px 36px rgba(0,0,0,.4)}
.demo-slot .r-cap{display:flex;justify-content:space-between;align-items:baseline;gap:8px;padding:10px 4px 0}
.demo-slot .r-cap b{font-size:13px;font-family:Sora,sans-serif;white-space:nowrap}
.demo-slot .r-cap span{font-size:10px;color:var(--muted);font-weight:800;letter-spacing:.08em;text-transform:uppercase;text-align:right}
.demo-slot .mini{min-width:0}
.demo-slot .p-hero, .demo-slot .h-hero, .demo-slot .r-hero, .demo-slot .t-hero, .demo-slot .w-hero, .demo-slot .pb-hero, .demo-slot .l-photo, .demo-slot .s-hero, .demo-slot .lm-hero{flex:1 1 0;min-height:0}
.demo-slot .d-hero{flex:1 1 auto;display:flex;flex-direction:column;min-height:0}
.demo-slot .d-hero-img{flex:1 1 auto;min-height:92px}
.demo-slot .d-hero-img img{position:absolute;inset:0;height:100%}
.demo-slot .p-hero-in h3{font-size:27px}
.demo-slot .h-hero-in h3{font-size:25px}
.demo-slot .p-util span, .demo-slot .t-util span, .demo-slot .h-util span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.demo-slot .r-util, .demo-slot .pb-util, .demo-slot .w-util, .demo-slot .l-util, .demo-slot .d-util, .demo-slot .s-util, .demo-slot .lm-util{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.demo-slot .p-strip, .demo-slot .t-strip{gap:6px}
.demo-slot .p-strip span, .demo-slot .t-strip span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.demo-slot .r-slide{flex:0 0 270px;min-width:0}
.demo-slot .mini{width:360px;height:640px;aspect-ratio:auto}
.demo-slot .r-cap b{font-size:12.5px}
.demo-slot .r-cap span{font-size:9.5px}
.demo-slot .mini *{min-width:0}
.demo-slot .mini h3, .demo-slot .mini p{overflow-wrap:break-word}
.demo-slot .p-util, .demo-slot .h-util, .demo-slot .t-util{white-space:normal;flex-wrap:wrap;row-gap:1px}
.demo-slot .p-util span, .demo-slot .h-util span, .demo-slot .t-util span{white-space:normal;overflow:visible;text-overflow:clip}
.demo-slot .r-util, .demo-slot .pb-util, .demo-slot .w-util, .demo-slot .l-util, .demo-slot .d-util, .demo-slot .s-util, .demo-slot .lm-util{white-space:normal;overflow:visible;text-overflow:clip;line-height:1.5}
.demo-slot .p-nav, .demo-slot .h-nav, .demo-slot .t-nav, .demo-slot .w-nav, .demo-slot .d-nav, .demo-slot .l-nav, .demo-slot .r-nav, .demo-slot .pb-nav{padding-left:10px;padding-right:10px}
.demo-slot .p-links, .demo-slot .h-links, .demo-slot .t-links, .demo-slot .w-links, .demo-slot .d-links, .demo-slot .l-links, .demo-slot .r-links, .demo-slot .pb-links{font-size:8.5px;gap:6px}
.demo-slot .p-call, .demo-slot .h-quote, .demo-slot .t-call, .demo-slot .w-book-btn, .demo-slot .d-book-btn, .demo-slot .l-quote-btn, .demo-slot .r-call, .demo-slot .pb-quote{font-size:10px;padding:6px 8px}
.demo-slot .p-hero-in{padding:14px}
.demo-slot .p-hero-in h3{font-size:23px;line-height:1;max-width:300px;margin:7px 0 5px}
.demo-slot .p-hero-in p{font-size:11px;line-height:1.45;max-width:298px;margin-bottom:9px}
.demo-slot .p-ctas span{padding:8px 10px;font-size:11.5px}
.demo-slot .p-trust{margin-top:9px;max-width:252px;flex-wrap:wrap;row-gap:4px}
.demo-slot .p-seal{width:46px;height:46px;font-size:6px;right:10px;bottom:10px}
.demo-slot .h-hero-in h3{font-size:24px}
.demo-slot .t-hero-in h3{font-size:24px}
.demo-slot .w-hero-in h3{font-size:25px}
.demo-slot .p-services div, .demo-slot .t-services div{padding:7px 9px}
.demo-slot .p-services i{width:22px;height:22px;font-size:12px;margin-bottom:4px}
.demo-slot .p-review, .demo-slot .w-review{padding:9px 11px}
.demo-slot .p-book, .demo-slot .t-book{padding:8px 11px}
.demo-slot .l-services div{padding:8px 9px}
@media(max-width:420px){.demo-slot .p-links, .demo-slot .h-links, .demo-slot .r-links, .demo-slot .l-links, .demo-slot .d-links, .demo-slot .t-links, .demo-slot .w-links, .demo-slot .pb-links{display:flex}}
.demo-slot .p-links, .demo-slot .h-links, .demo-slot .t-links, .demo-slot .w-links, .demo-slot .d-links, .demo-slot .l-links, .demo-slot .r-links, .demo-slot .pb-links{font-size:8px;gap:5px}
.demo-slot .p-call, .demo-slot .h-quote, .demo-slot .t-call, .demo-slot .w-book-btn, .demo-slot .d-book-btn, .demo-slot .l-quote-btn, .demo-slot .r-call, .demo-slot .pb-quote{font-size:9.5px;padding:6px 7px}
.demo-slot .p-hero-in h3{font-size:21px}
.demo-slot .p-services div{padding:6px 8px}
.demo-slot .p-services i{width:20px;height:20px;font-size:11px;margin-bottom:3px}
.demo-slot .p-review{padding:8px 11px}
.demo-slot .p-review p{font-size:11px}
.demo-slot .p-book{padding:7px 11px}
.demo-slot .p-strip{padding-top:7px;padding-bottom:7px}
.demo-slot .p-seal{width:48px;height:48px;font-size:5.8px;line-height:1.25;padding:3px}
.demo-slot .h-hero-in h3{font-size:23px}
.demo-slot .h-services>div{padding:8px 11px}
.demo-slot .h-review{padding:8px 11px}
.demo-slot .h-dial{width:56px;height:56px}
.demo-slot .h-dial b{font-size:15px}
.demo-slot .h-dial span{font-size:6px;letter-spacing:.06em}
.demo-slot .r-hero-in h3{font-size:31px}
.demo-slot .r-checks div{font-size:11.5px}
.demo-slot .w-hero-in h3{font-size:23px}
.demo-slot .w-services>div{padding:8px 11px}
.demo-slot .w-feats div{padding:8px 5px}
.demo-slot .pb-hero-in .loc{font-size:8.5px;letter-spacing:.08em;line-height:1.35;white-space:nowrap}
.demo-slot .pb-hero-in h3{font-size:26px;line-height:.95;margin:4px 0 5px}
.demo-slot .pb-hero-in p{font-size:11px;line-height:1.4}
.demo-slot .pb-occ>div{padding:6px 11px}
.demo-slot .pb-review{padding:8px 11px}
.demo-slot .pb-fleet div{padding:6px 6px}
.demo-slot .s-nav-links{gap:10px;font-size:8.5px}
.demo-slot .s-hero-in h3{font-size:24px}
.demo-slot .s-menu span{padding:6px 0}
.demo-slot .s-events{padding:9px 12px}
.demo-slot .s-intro{padding-top:9px}
.demo-slot .d-hero{padding:11px}
.demo-slot .d-hero h3{font-size:22px}
.demo-slot .d-hero-img{min-height:84px}
.demo-slot .d-feats div{padding:8px 5px}
.demo-slot .d-list>div{padding:7px 11px}
.demo-slot .lm-hero-in h3{font-size:24px}
.demo-slot .p-hero-in{padding:12px 14px}
.demo-slot .p-hero-in h3{font-size:20px}
.demo-slot .p-hero-in p{margin-bottom:7px}
.demo-slot .p-ctas{flex-wrap:wrap}
.demo-slot .p-ctas span{padding:7px 10px}
.demo-slot .p-trust{margin-top:7px}
.demo-slot .p-strip{padding:6px 12px}
.demo-slot .p-sec{padding-top:6px}
.demo-slot .p-services div{padding:5px 8px}
.demo-slot .p-review{margin-top:6px;padding:7px 11px}
.demo-slot .p-book{margin-top:6px;padding:6px 11px}
.demo-slot .h-hero-in{bottom:10px}
.demo-slot .h-hero-in .tag{font-size:8px;padding:4px 6px}
.demo-slot .h-hero-in h3{font-size:20px;margin:5px 0 4px}
.demo-slot .h-hero-in p{font-size:11px;line-height:1.4}
.demo-slot .h-stats{padding-top:6px}
.demo-slot .h-stats div{padding:5px 4px}
.demo-slot .h-sec{padding-top:6px}
.demo-slot .h-services>div{padding:6px 11px}
.demo-slot .h-plan{margin-top:6px;padding:7px 11px}
.demo-slot .h-review{margin-top:6px;padding:6px 11px}
.demo-slot .h-foot{padding:7px}
.demo-slot .t-hero-in{bottom:10px}
.demo-slot .t-hero-in h3{font-size:21px;margin:5px 0 4px}
.demo-slot .t-hero-in p{font-size:11px;line-height:1.4}
.demo-slot .t-sec{padding-top:6px}
.demo-slot .t-services div{padding:5px 8px}
.demo-slot .t-review{margin-top:6px;padding:7px 11px}
.demo-slot .t-book{margin-top:6px;padding:6px 11px}
.demo-slot .t-strip{padding:6px 12px}
.demo-slot .w-hero-in{bottom:10px}
.demo-slot .w-hero-in .tag{font-size:8px;padding:4px 6px}
.demo-slot .w-hero-in h3{font-size:20px;margin:5px 0 4px}
.demo-slot .w-hero-in p{font-size:11px;line-height:1.4}
.demo-slot .w-feats{padding-top:6px}
.demo-slot .w-feats div{padding:6px 5px}
.demo-slot .w-sec{padding-top:6px}
.demo-slot .w-services>div{padding:6px 11px}
.demo-slot .w-review{margin-top:6px;padding:7px 11px}
.demo-slot .r-hero-in{bottom:10px}
.demo-slot .r-hero-in h3{font-size:28px;margin:4px 0 5px}
.demo-slot .r-hero-in p{font-size:11px;line-height:1.4}
.demo-slot .r-form{padding:8px 11px}
.demo-slot .r-checks{padding-top:6px;gap:4px}
.demo-slot .r-checks div{font-size:11px}
.demo-slot .r-stats{margin-top:6px}
.demo-slot .r-stats div{padding:7px 6px}
.demo-slot .r-strip{margin-top:6px;padding:7px 11px}
.demo-slot .pb-hero-in{bottom:10px}
.demo-slot .pb-hero-in h3{font-size:23px}
.demo-slot .pb-hero-in p{font-size:11px;line-height:1.4}
.demo-slot .pb-fleet{margin-top:6px}
.demo-slot .pb-fleet div{padding:5px 6px}
.demo-slot .pb-sec{padding-top:6px}
.demo-slot .pb-occ>div{padding:5px 11px}
.demo-slot .pb-review{margin-top:6px;padding:7px 11px}
.demo-slot .m-plumb{background:#eff6ff}
.demo-slot .m-roof{background:#fef2f2}
.demo-slot .p-strip{background:#0284c7;color:#fff}
.demo-slot .p-services div{border-top:3px solid #0284c7}
.demo-slot .t-services div{border-top:3px solid #65a30d}
.demo-slot .l-services div{border-top:3px solid #16a34a}
.demo-slot .d-feats div{border-top:3px solid #7c3aed}
.demo-slot .w-feats div{border-top:3px solid #e11d48}
.demo-slot .h-stats div{border-top:3px solid #ea580c;background:linear-gradient(165deg,#fff,#ffedd5)}
.demo-slot .pb-fleet div{border-top:3px solid #db2777}
.demo-slot .m-plumb{background:linear-gradient(175deg,#eff6ff,#dbeafe)}
.demo-slot .m-hvac{background:linear-gradient(175deg,#fff7ed,#ffedd5)}
.demo-slot .m-roof{background:linear-gradient(175deg,#fef2f2,#fee2e2)}
.demo-slot .m-lawn{background:linear-gradient(175deg,#fefce8,#f0fdf4)}
.demo-slot .m-dental{background:linear-gradient(175deg,#f5f3ff,#ede9fe)}
.demo-slot .m-steak{background:linear-gradient(175deg,#1c1917,#0c0a09)}
.demo-slot .m-tree{background:linear-gradient(175deg,#f7fee7,#ecfccb)}
.demo-slot .m-dog{background:linear-gradient(175deg,#fff7f7,#ffe4e6)}
.demo-slot .m-party{background:linear-gradient(175deg,#2e1065,#0f0a2e)}
.demo-slot .m-limo{background:linear-gradient(175deg,#18181b,#09090b)}
.demo-slot .p-util{background:linear-gradient(90deg,#082f49,#0369a1)}
.demo-slot .h-util{background:linear-gradient(90deg,#431407,#9a3412)}
.demo-slot .t-util{background:linear-gradient(90deg,#1a2e05,#3f6212)}
.demo-slot .w-util{background:linear-gradient(90deg,#881337,#be123c)}
.demo-slot .d-util{background:linear-gradient(90deg,#4c1d95,#6d28d9)}
.demo-slot .l-util{background:linear-gradient(90deg,#14532d,#166534)}
.demo-slot .r-util{background:linear-gradient(90deg,#b91c1c,#ef4444 55%,#b91c1c)}
.demo-slot .pb-util{background:linear-gradient(90deg,#db2777,#7c3aed)}
.demo-slot .p-call{box-shadow:0 3px 0 #a16207,0 7px 14px rgba(250,204,21,.5)}
.demo-slot .h-quote{background:linear-gradient(120deg,#f97316,#dc2626);box-shadow:0 4px 10px rgba(234,88,12,.45)}
.demo-slot .t-call{background:linear-gradient(120deg,#fb923c,#ea580c)}
.demo-slot .d-book-btn{background:linear-gradient(120deg,#8b5cf6,#6d28d9);box-shadow:0 4px 10px rgba(124,58,237,.4)}
.demo-slot .l-quote-btn{background:linear-gradient(120deg,#16a34a,#14532d);box-shadow:0 4px 10px rgba(20,83,45,.4)}
.demo-slot .w-book-btn{background:linear-gradient(120deg,#14b8a6,#0f766e);box-shadow:0 4px 10px rgba(13,148,136,.4)}
.demo-slot .r-call{background:linear-gradient(120deg,#ef4444,#b91c1c);box-shadow:0 4px 10px rgba(220,38,38,.4)}
.demo-slot .p-logo-mark{box-shadow:0 4px 10px rgba(3,105,161,.4)}
.demo-slot .h-logo-mark{background:linear-gradient(135deg,#fb923c,#dc2626);box-shadow:0 4px 10px rgba(234,88,12,.4)}
.demo-slot .t-logo-mark{box-shadow:0 4px 10px rgba(101,163,13,.4)}
.demo-slot .w-logo-mark{box-shadow:0 4px 10px rgba(225,29,72,.35)}
.demo-slot .d-logo-mark{box-shadow:0 4px 10px rgba(124,58,237,.35)}
.demo-slot .l-logo-mark{background:linear-gradient(135deg,#22c55e,#15803d);box-shadow:0 4px 10px rgba(22,163,74,.35)}
.demo-slot .p-badge{box-shadow:0 4px 10px rgba(250,204,21,.55)}
.demo-slot .h-dial{border-color:#fdba74}
.demo-slot .p-hero:after{background:linear-gradient(90deg,rgba(8,47,73,.95) 0%,rgba(2,132,199,.88) 52%,rgba(2,132,199,.22) 100%)}
.demo-slot .h-hero:after{background:linear-gradient(to top,rgba(67,20,7,.92) 0%,rgba(154,52,18,.45) 55%,rgba(234,88,12,.12) 100%)}
.demo-slot .t-hero:after{background:linear-gradient(to top,rgba(26,46,5,.95) 0%,rgba(54,83,20,.5) 58%,rgba(101,163,13,.1) 100%)}
.demo-slot .w-hero:after{background:linear-gradient(to top,rgba(136,19,55,.94) 0%,rgba(190,18,60,.45) 58%,rgba(225,29,72,.12) 100%)}
.demo-slot .r-hero:after{background:linear-gradient(to top,rgba(69,10,10,.94) 0%,rgba(3,7,18,.35) 60%,transparent 100%)}
.demo-slot .pb-hero:after{background:linear-gradient(to top,rgba(46,16,101,.96) 0%,rgba(131,24,67,.4) 58%,transparent 100%)}
.demo-slot .p-services div{background:linear-gradient(160deg,#fff,#e0f2fe)}
.demo-slot .t-services div{background:linear-gradient(160deg,#fff,#ecfccb)}
.demo-slot .l-services div{background:linear-gradient(160deg,#fff,#dcfce7)}
.demo-slot .d-feats div{background:linear-gradient(160deg,#fff,#ede9fe)}
.demo-slot .w-feats div{background:linear-gradient(160deg,#fff,#ffe4e6)}
.demo-slot .h-services div{background:linear-gradient(120deg,#fff,#ffedd5)}
.demo-slot .d-list div{background:linear-gradient(120deg,#fff,#ede9fe)}
.demo-slot .r-stats div{background:linear-gradient(150deg,#111827 55%,#7f1d1d)}
.demo-slot .pb-fleet div{background:linear-gradient(160deg,#2e1065,#1e1b4b)}
.demo-slot .pb-occ div{background:linear-gradient(120deg,#1e1b4b,#2e1065)}
.demo-slot .d-hero{background:linear-gradient(165deg,#fff,#f5f3ff)}
.demo-slot .d-pill{background:linear-gradient(90deg,#0d9488,#7c3aed);color:#fff}
.demo-slot .h-review{background:linear-gradient(135deg,#9a3412,#431407);color:#ffedd5;border-color:transparent}
.demo-slot .h-review b{color:#fff}
.demo-slot .h-review span{color:#fde047}
.demo-slot .t-review{background:linear-gradient(135deg,#4d7c0f,#1a2e05);color:#ecfccb;border-color:transparent}
.demo-slot .t-review b{color:#fff}
.demo-slot .t-review span{color:#fde047}
.demo-slot .l-review{background:linear-gradient(135deg,#16a34a,#14532d)}
.demo-slot .pb-review{background:linear-gradient(135deg,#312e81,#500724);border-color:#db2777}
.demo-slot .p-book{background:linear-gradient(120deg,#fef3c7,#fde68a);border-color:#f59e0b}
.demo-slot .h-plan{box-shadow:0 10px 22px rgba(220,38,38,.45)}
.demo-slot .d-insure{box-shadow:0 8px 18px rgba(124,58,237,.35)}
.demo-slot .r-form{box-shadow:0 14px 28px rgba(0,0,0,.16),inset 0 4px 0 #dc2626}
.demo-slot .s-events{background:linear-gradient(135deg,rgba(245,158,11,.38),rgba(120,53,15,.38))}
.demo-slot .lm-strip{background:linear-gradient(135deg,rgba(212,175,55,.3),rgba(0,0,0,.25))}
.demo-slot .s-hero{border-color:#d4af37;box-shadow:0 0 0 1px rgba(212,175,55,.35),0 14px 30px rgba(0,0,0,.5)}
.demo-slot .lm-hero{border-color:#d4af37;box-shadow:0 0 0 1px rgba(212,175,55,.3),0 14px 30px rgba(0,0,0,.5)}
.demo-slot .s-btns .gold{box-shadow:0 8px 18px rgba(217,119,6,.45)}
.demo-slot .lm-btns .gold{box-shadow:0 8px 18px rgba(212,175,55,.4)}
.demo-slot .p-foot{box-shadow:inset 0 3px 0 #38bdf8}
.demo-slot .h-foot{box-shadow:inset 0 3px 0 #f97316}
.demo-slot .r-foot{box-shadow:inset 0 3px 0 #dc2626}
.demo-slot .l-foot{box-shadow:inset 0 3px 0 #22c55e}
.demo-slot .d-foot{box-shadow:inset 0 3px 0 #7c3aed}
.demo-slot .s-foot{box-shadow:inset 0 3px 0 #d4af37}
.demo-slot .t-foot{box-shadow:inset 0 3px 0 #f97316}
.demo-slot .w-foot{box-shadow:inset 0 3px 0 #fb7185}
.demo-slot .pb-foot{box-shadow:inset 0 3px 0 #db2777}
.demo-slot .lm-foot{box-shadow:inset 0 3px 0 #d4af37}
.demo-slot .pb-hero-in .loc{background:rgba(7,5,26,.93);border-radius:999px;padding:3px 7px;margin-left:-7px;margin-right:-7px;text-shadow:0 1px 3px rgba(0,0,0,.8);box-shadow:0 2px 10px rgba(0,0,0,.45)}
`;
