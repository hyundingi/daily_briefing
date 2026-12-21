export const APP_CSS = `
:root {
  --primary-50: #f8e8e7;
  --primary-100: #f4d8d6;
  --primary-200: #edc3c0;
  --primary-300: #e6adaa;
  --primary-500: #dd7f78;
  --primary-800: #94403c;
  --primary-900: #6f302d;
  --ink: #242020;
  --muted: #756f6f;
  --soft: #faf7f6;
  --line: #eadfdd;
  --card: rgba(255, 255, 255, 0.86);
  --shadow: 0 18px 50px rgba(111, 48, 45, 0.11);
  --radius-lg: 28px;
  --radius-md: 20px;
  --radius-sm: 14px;
}

* { box-sizing: border-box; }

body {
  margin: 0;
  min-height: 100vh;
  color: var(--ink);
  font-family: "Pretendard", "Apple SD Gothic Neo", "Malgun Gothic", system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
  background:
    radial-gradient(circle at 10% 6%, rgba(230, 173, 170, 0.24), transparent 30%),
    radial-gradient(circle at 88% 12%, rgba(244, 216, 214, 0.34), transparent 28%),
    linear-gradient(135deg, #ffffff 0%, #fffdfc 46%, #faf7f6 100%);
}

a { color: inherit; text-decoration: none; }
button, input, select { font: inherit; }
button { border: 0; cursor: pointer; }

.boot-screen {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 18px;
  color: var(--primary-900);
}
.boot-mark, .brand-mark {
  width: 48px;
  height: 48px;
  border-radius: 18px;
  display: grid;
  place-items: center;
  color: #fff;
  font-weight: 900;
  letter-spacing: -0.04em;
  background: linear-gradient(145deg, var(--primary-500), var(--primary-900));
  box-shadow: 0 14px 26px rgba(148, 64, 60, 0.23);
}
.boot-title { margin: 0; font-weight: 900; font-size: 18px; }
.boot-subtitle { margin: 4px 0 0; color: var(--muted); font-size: 13px; }

.app-shell {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr);
}

.sidebar {
  position: sticky;
  top: 0;
  height: 100vh;
  padding: 26px 18px;
  background: rgba(255, 255, 255, 0.78);
  backdrop-filter: blur(24px);
  border-right: 1px solid rgba(234, 223, 221, 0.85);
}
.brand { display: flex; gap: 12px; align-items: center; margin-bottom: 28px; }
.brand-eyebrow { margin: 0; color: var(--primary-800); font-size: 12px; font-weight: 800; letter-spacing: 0.02em; }
.brand-title { margin: 2px 0 0; font-size: 17px; font-weight: 900; letter-spacing: -0.04em; }

.nav-group { display: grid; gap: 8px; }
.nav-button {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 13px;
  border-radius: 16px;
  color: #5f5655;
  background: transparent;
  text-align: left;
  transition: 0.18s ease;
}
.nav-button:hover { background: rgba(244, 216, 214, 0.55); color: var(--primary-900); transform: translateX(2px); }
.nav-button.active {
  background: linear-gradient(135deg, var(--primary-300), var(--primary-100));
  color: var(--primary-900);
  box-shadow: 0 12px 26px rgba(148, 64, 60, 0.12);
}
.nav-icon { width: 26px; height: 26px; border-radius: 10px; display: grid; place-items: center; background: rgba(255,255,255,0.58); }
.nav-label { font-size: 14px; font-weight: 800; }

.side-note {
  position: absolute;
  left: 18px;
  right: 18px;
  bottom: 20px;
  padding: 16px;
  border-radius: 22px;
  background: rgba(255,255,255,0.64);
  border: 1px solid rgba(230, 173, 170, 0.5);
}
.side-note-title { margin: 0 0 6px; font-size: 13px; font-weight: 900; color: var(--primary-900); }
.side-note-text { margin: 0; color: var(--muted); font-size: 12px; line-height: 1.55; }

.main { min-width: 0; padding: 28px 34px 72px; }
.topbar { display: flex; justify-content: space-between; align-items: flex-start; gap: 24px; margin-bottom: 22px; }
.page-kicker { margin: 0 0 6px; color: var(--primary-800); font-size: 13px; font-weight: 900; }
.page-title { margin: 0; font-size: clamp(28px, 3vw, 42px); letter-spacing: -0.055em; line-height: 1.08; }
.page-desc { margin: 10px 0 0; color: var(--muted); font-size: 14px; line-height: 1.65; max-width: 700px; }
.updated-chip { white-space: nowrap; padding: 11px 15px; border-radius: 999px; background: rgba(255,255,255,0.68); border: 1px solid rgba(230,173,170,0.55); color: var(--primary-900); font-size: 13px; font-weight: 800; }
.topbar-actions { display: flex; align-items: center; justify-content: flex-end; flex-wrap: wrap; gap: 8px; }

.kpi-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; margin-bottom: 18px; }
.kpi-card {
  padding: 18px;
  border-radius: var(--radius-md);
  background: var(--card);
  border: 1px solid rgba(255,255,255,0.9);
  box-shadow: var(--shadow);
}
.kpi-label { margin: 0 0 10px; color: var(--muted); font-size: 13px; font-weight: 800; }
.kpi-value { display: flex; align-items: baseline; gap: 6px; margin: 0; color: var(--primary-900); font-size: 28px; font-weight: 950; letter-spacing: -0.05em; }
.kpi-unit { font-size: 13px; color: var(--muted); font-weight: 800; }
.kpi-foot { margin: 8px 0 0; color: #8d8584; font-size: 12px; }

.dashboard-grid { display: grid; grid-template-columns: minmax(0, 1.48fr) minmax(360px, 0.92fr); gap: 18px; align-items: start; }
.stack { display: grid; gap: 18px; }
.panel {
  overflow: hidden;
  border-radius: var(--radius-lg);
  background: var(--card);
  border: 1px solid rgba(255,255,255,0.9);
  box-shadow: var(--shadow);
}
.schedule-panel.featured {
  background: linear-gradient(145deg, rgba(255,255,255,0.94), rgba(248,232,231,0.74));
  border-color: rgba(230, 173, 170, 0.52);
}
.schedule-panel.featured .panel-inner { padding: 24px; }
.schedule-panel.featured .panel-title { font-size: 21px; }
.panel-inner { padding: 22px; }
.industry-treemap-panel { position: relative; z-index: 2; overflow: visible; }
.panel-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; margin-bottom: 16px; }
.panel-head-side { display: inline-flex; align-items: center; gap: 8px; flex: 0 0 auto; }
.panel-title { margin: 0; font-size: 19px; font-weight: 950; letter-spacing: -0.04em; }
.panel-subtitle { margin: 5px 0 0; color: var(--muted); font-size: 13px; line-height: 1.5; }
.pill { display: inline-flex; align-items: center; gap: 6px; padding: 7px 10px; border-radius: 999px; background: var(--primary-50); color: var(--primary-900); font-size: 12px; font-weight: 900; }

.chart-card { height: 260px; padding: 18px; border-radius: 24px; background: linear-gradient(180deg, rgba(255,255,255,0.7), rgba(248,232,231,0.5)); position: relative; }
.chart-grid { position: absolute; inset: 22px 22px 42px 52px; background: repeating-linear-gradient(to bottom, transparent 0 45px, rgba(117,111,111,0.12) 46px); border-left: 1px solid var(--line); border-bottom: 1px solid var(--line); }
.chart-line { position: absolute; left: 58px; right: 30px; top: 66px; height: 106px; border-radius: 999px; border-top: 5px solid var(--primary-500); transform: skewY(-9deg); box-shadow: 0 12px 22px rgba(221,127,120,0.22); }
.chart-line.alt { top: 118px; border-color: #94403c; opacity: 0.75; transform: skewY(6deg); }
.chart-legend { position: absolute; left: 22px; bottom: 14px; display: flex; gap: 12px; color: var(--muted); font-size: 12px; font-weight: 800; }
.legend-dot { display: inline-block; width: 9px; height: 9px; margin-right: 5px; border-radius: 50%; background: var(--primary-500); }
.legend-dot.dark { background: var(--primary-800); }

.division-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
.division-card { padding: 16px; border-radius: 22px; background: rgba(248,232,231,0.54); }
.division-name { margin: 0 0 8px; font-weight: 950; color: var(--primary-900); }
.division-value { margin: 0; font-size: 24px; font-weight: 950; letter-spacing: -0.04em; }
.division-note { margin: 8px 0 0; color: var(--muted); font-size: 12px; line-height: 1.5; }

.industry-toolbar { display: flex; align-items: flex-end; gap: 10px; flex-wrap: wrap; padding: 14px; border-radius: 20px; background: rgba(248,232,231,0.42); border: 1px solid rgba(234,223,221,0.8); }
.industry-toolbar label { display: grid; gap: 6px; color: var(--primary-900); font-size: 11px; font-weight: 950; }
.industry-toolbar select { min-width: 106px; padding: 9px 10px; border: 1px solid var(--line); border-radius: 11px; outline: none; color: var(--ink); background: rgba(255,255,255,0.92); font-size: 13px; font-weight: 750; }
.industry-toolbar label:nth-child(3) select { min-width: 148px; }
.industry-segment-tabs { display: inline-flex; align-items: center; gap: 3px; padding: 3px; border: 1px solid rgba(234,223,221,.96); border-radius: 12px; background: rgba(255,255,255,.88); }
.industry-segment-tabs button { min-width: 38px; padding: 6px 8px; border: 0; border-radius: 8px; background: transparent; color: var(--muted); font-size: 11px; font-weight: 900; transition: background .18s ease, color .18s ease, box-shadow .18s ease; }
.industry-segment-tabs button:hover { color: var(--primary-900); background: var(--primary-50); }
.industry-segment-tabs button.active { background: var(--primary-800); color: #fff; box-shadow: 0 4px 10px rgba(111,48,45,.18); }
.industry-graph-tabs { display: inline-flex; align-items: center; justify-content: flex-end; gap: 7px; flex-wrap: wrap; }
.industry-mode-tabs { display: inline-flex; align-items: center; gap: 2px; padding: 3px; border: 1px solid rgba(218,226,238,.96); border-radius: 12px; background: rgba(246,249,253,.92); }
.industry-mode-tabs button { min-width: 38px; padding: 6px 8px; border: 0; border-radius: 8px; background: transparent; color: #61718a; font-size: 11px; font-weight: 900; transition: background .18s ease, color .18s ease, box-shadow .18s ease; }
.industry-mode-tabs button:hover { color: #24466d; background: #eaf1f9; }
.industry-mode-tabs button.active { background: #355c8a; color: #fff; box-shadow: 0 4px 10px rgba(53,92,138,.2); }
.industry-updated { margin: 0 0 2px auto; color: var(--muted); font-size: 12px; font-weight: 750; }
.industry-kpi-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
.industry-kpi-card { padding: 17px; border: 1px solid rgba(255,255,255,0.92); border-radius: 20px; background: var(--card); box-shadow: var(--shadow); }
.industry-kpi-value { margin: 0; color: var(--primary-900); font-size: 24px; font-weight: 950; letter-spacing: -0.05em; }
.industry-kpi-value.change.up { color: #178054; }
.industry-kpi-value.change.down { color: #b34c4b; }
.industry-chart-wrap { padding: 16px 14px 10px; border: 1px solid rgba(234,223,221,0.8); border-radius: 22px; background: linear-gradient(180deg, rgba(255,255,255,0.9), rgba(248,232,231,0.48)); }
.industry-chart-legend { display: flex; justify-content: flex-end; gap: 14px; color: var(--muted); font-size: 12px; font-weight: 850; }
.industry-chart-legend span { display: inline-flex; align-items: center; gap: 5px; }
.industry-chart-with-axis { display: grid; grid-template-columns: 48px minmax(0, 1fr); gap: 7px; align-items: start; }
.industry-chart-axis { height: 275px; display: flex; flex-direction: column; justify-content: space-between; box-sizing: border-box; padding: 18px 0 24px; color: var(--muted); font-size: 10px; font-weight: 800; line-height: 1; text-align: right; }
.industry-chart-legend i { width: 9px; height: 9px; border-radius: 50%; }
.industry-chart-legend i.target { width: 15px; height: 0; border-radius: 0; border-top: 2px dashed var(--primary-900); }
.industry-chart-legend i.actual { background: var(--primary-800); }
.industry-chart-legend i.etc, .stack-etc { background: #355c8a; }
.industry-chart-legend i.otc, .stack-otc { background: #d9685a; }
.industry-chart-legend i.export, .stack-export { background: #2f938c; }
.industry-chart-legend i.other, .stack-other { background: #c89537; }
.industry-monthly-chart { position: relative; height: 275px; display: grid; grid-template-columns: repeat(12, minmax(22px, 1fr)); gap: 7px; align-items: end; padding-top: 18px; background: repeating-linear-gradient(to bottom, transparent 0 58px, rgba(117,111,111,0.1) 59px); border-bottom: 1px solid var(--line); }
.industry-target-line { position: absolute; top: 18px; right: 0; left: 0; width: 100%; height: calc(100% - 42px); z-index: 3; overflow: visible; pointer-events: none; clip-path: inset(0 100% 0 0); animation: targetLineReveal .72s cubic-bezier(.2,.8,.2,1) .08s forwards; }
.industry-target-line polyline { fill: none; stroke: var(--primary-900); stroke-width: 2.2; stroke-dasharray: 6 5; vector-effect: non-scaling-stroke; }
.industry-target-line ellipse { fill: #fff; stroke: var(--primary-900); stroke-width: 2.2; vector-effect: non-scaling-stroke; }
.industry-month-bar { position: relative; z-index: 2; min-width: 0; height: 100%; display: grid; grid-template-rows: 1fr 24px; gap: 6px; align-items: end; padding: 0; border: 0; background: transparent; color: inherit; text-align: center; }
.industry-month-bar.active::before { content: ""; position: absolute; inset: 0 2px 20px; border-radius: 10px 10px 3px 3px; background: rgba(148,64,60,.08); }
.industry-month-bar:focus-visible { outline: 2px solid var(--primary-500); outline-offset: 2px; border-radius: 10px; }
.industry-bar-pair { height: 100%; display: flex; align-items: end; justify-content: center; }
.industry-stack { width: min(24px, 62%); height: 100%; display: flex; flex-direction: column-reverse; justify-content: flex-start; overflow: hidden; border-radius: 7px 7px 2px 2px; box-shadow: 0 5px 13px rgba(111,48,45,0.08); }
.industry-stack i { display: block; min-height: 0; transform-origin: bottom; animation: stackRise .62s cubic-bezier(.2,.8,.2,1) both; }
.industry-month-bar small { color: var(--muted); font-size: 11px; font-weight: 800; }
.industry-month-focus { display: grid; gap: 9px; margin-top: 14px; padding: 13px 14px; border: 1px solid rgba(234,223,221,.9); border-radius: 16px; background: rgba(255,255,255,.72); }
.industry-month-focus-head { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 8px 14px; }
.industry-month-focus-head strong { color: var(--primary-900); font-size: 14px; font-weight: 950; }
.industry-month-kpis { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
.industry-month-kpis article { min-width: 0; padding: 10px 11px; border: 1px solid rgba(234,223,221,.9); border-radius: 12px; background: rgba(248,232,231,.52); }
.industry-month-kpis article.achievement { background: rgba(148,64,60,.08); border-color: rgba(148,64,60,.18); }
.industry-month-kpis span { display: block; color: var(--muted); font-size: 10px; font-weight: 850; }
.industry-month-kpis strong { display: block; margin-top: 4px; overflow: hidden; color: var(--primary-900); font-size: 16px; font-weight: 950; letter-spacing: -.04em; text-overflow: ellipsis; white-space: nowrap; }
.industry-month-kpis .achievement strong { color: var(--primary-800); }
.industry-month-segments { display: flex; flex-wrap: wrap; gap: 7px; }
.industry-month-segments span { display: inline-flex; align-items: center; gap: 5px; padding: 5px 7px; border-radius: 999px; background: var(--primary-50); color: var(--primary-900); font-size: 11px; font-weight: 850; }
.industry-month-segments i { width: 8px; height: 8px; border-radius: 50%; }
.industry-month-focus > p { margin: 0; color: #5f5655; font-size: 12px; font-weight: 750; line-height: 1.5; }
.industry-company-chart-scroll { overflow-x: auto; padding-bottom: 4px; scrollbar-width: thin; scrollbar-color: rgba(148,64,60,0.38) transparent; }
.industry-company-chart, .industry-achievement-chart { position: relative; padding: 6px 4px 0; }
.industry-company-chart .industry-chart-legend { margin: 0 4px 10px; }
.industry-company-plot { height: 325px; display: grid; grid-template-columns: repeat(auto-fit, minmax(34px, 1fr)); gap: 4px; align-items: end; padding: 0 4px; border-bottom: 1px solid var(--line); background: repeating-linear-gradient(to bottom, transparent 0 66px, rgba(117,111,111,0.1) 67px); }
.company-column { min-width: 0; height: 100%; display: grid; grid-template-rows: 22px 1fr 62px; align-items: end; text-align: center; }
.company-value { overflow: hidden; color: var(--muted); font-size: 10px; font-weight: 850; white-space: nowrap; text-overflow: ellipsis; }
.company-bar-area { position: relative; height: 100%; display: flex; align-items: end; justify-content: center; }
.company-bar-area .industry-stack { width: min(28px, 75%); }
.company-target-marker { position: absolute; z-index: 4; left: 4px; right: 4px; border-top: 2px dashed var(--primary-900); }
.company-column small, .achievement-column small { display: block; overflow: visible; width: 92px; margin: 20px 0 0 10px; transform: rotate(-52deg); transform-origin: left top; color: #5f5655; font-size: 10px; font-weight: 850; white-space: nowrap; text-align: left; }
.company-column.donga .industry-stack { outline: 2px solid #2362a2; outline-offset: 2px; }
.company-column.donga small, .achievement-column.donga small { color: #2362a2; font-weight: 950; }
.industry-achievement-chart { height: 300px; display: grid; grid-template-columns: repeat(auto-fit, minmax(34px, 1fr)); gap: 4px; align-items: end; padding: 8px 8px 0; border-bottom: 1px solid var(--line); background: repeating-linear-gradient(to bottom, transparent 0 59px, rgba(117,111,111,0.1) 60px); }
.achievement-reference { position: absolute; z-index: 1; left: 0; right: 0; border-top: 2px dashed var(--primary-900); }
.achievement-reference span { position: absolute; left: 0; top: -18px; color: var(--primary-900); font-size: 10px; font-weight: 900; }
.achievement-column { position: relative; z-index: 2; min-width: 0; height: 100%; display: grid; grid-template-rows: 22px 1fr 62px; align-items: end; text-align: center; }
.achievement-column > span { color: var(--muted); font-size: 10px; font-weight: 850; }
.achievement-column > i { width: min(24px, 70%); justify-self: center; align-self: end; border-radius: 7px 7px 2px 2px; background: linear-gradient(180deg, var(--primary-500), var(--primary-900)); }
.achievement-column.donga > i { background: linear-gradient(180deg, #5798d6, #2362a2); }
.industry-month-bar small { color: var(--muted); font-size: 11px; font-weight: 800; }
.industry-detail-grid { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr); gap: 18px; }
.industry-overview-grid { display: grid; grid-template-columns: minmax(0, 1.55fr) minmax(280px, .45fr); gap: 18px; align-items: stretch; }
.industry-overview-grid > .panel { min-width: 0; }
.industry-cumulative-panel .panel-inner { height: 100%; display: flex; flex-direction: column; box-sizing: border-box; }
.industry-cumulative-list { display: grid; flex: 1; gap: 4px; overflow: hidden; padding-right: 0; }
.industry-cumulative-row { display: grid; grid-template-columns: minmax(0, 1fr) 86px 54px; gap: 8px; align-items: center; min-height: 0; padding: 5px 8px; border: 1px solid rgba(234,223,221,.82); border-radius: 11px; background: rgba(255,255,255,.7); color: var(--ink); text-align: left; transition: background .18s ease, transform .18s ease; }
.industry-cumulative-row:hover, .industry-cumulative-row:focus-visible { background: var(--primary-50); transform: translateX(2px); outline: none; }
.industry-cumulative-row strong { overflow: hidden; color: var(--primary-900); font-size: 12px; font-weight: 900; white-space: nowrap; text-overflow: ellipsis; }
.industry-cumulative-row span { color: var(--ink); font-size: 12px; font-weight: 900; text-align: right; }
.industry-cumulative-row em { color: var(--muted); font-size: 10px; font-style: normal; font-weight: 850; text-align: right; }
.industry-cumulative-row.donga strong { color: #2f6fb3; }
.industry-cumulative-row.donga { border-color: rgba(53,92,138,.28); background: linear-gradient(90deg, rgba(232,240,250,.76), rgba(255,255,255,.68)); }
.industry-cumulative-row.combined { border-color: rgba(53,92,138,.35); background: linear-gradient(90deg, rgba(232,240,250,.92), rgba(255,255,255,.72)); }
.industry-cumulative-row.combined strong { color: #24466d; }
.industry-segment-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 9px; }
.industry-segment-grid article { min-width: 0; padding: 14px; border: 1px solid rgba(234,223,221,0.8); border-radius: 18px; background: rgba(248,232,231,0.48); }
.industry-segment-grid span { display: block; color: var(--primary-900); font-size: 12px; font-weight: 950; }
.industry-segment-grid strong { display: block; margin-top: 8px; font-size: 17px; font-weight: 950; letter-spacing: -0.04em; }
.industry-segment-grid em { display: block; margin-top: 6px; color: var(--muted); font-size: 11px; font-style: normal; font-weight: 750; }
.industry-note-list { display: grid; gap: 8px; max-height: 250px; overflow: auto; padding-right: 5px; scrollbar-width: thin; scrollbar-color: rgba(148,64,60,0.42) transparent; }
.industry-note-list article { padding: 11px 12px; border: 1px solid rgba(234,223,221,0.82); border-radius: 16px; background: rgba(255,255,255,0.68); }
.industry-note-list article > div { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.industry-note-list strong { color: var(--primary-900); font-size: 13px; }
.industry-note-list span { padding: 4px 7px; border-radius: 999px; background: var(--primary-50); color: var(--primary-900); font-size: 10px; font-weight: 900; }
.industry-note-list p { margin: 7px 0 0; color: #5f5655; font-size: 12px; line-height: 1.55; }
.industry-company-bars-wrap { padding: 12px; border: 1px solid rgba(234,223,221,0.8); border-radius: 24px; background: linear-gradient(180deg, rgba(255,255,255,.82), rgba(248,232,231,.42)); }
.industry-company-bars-wrap .industry-chart-legend { margin: 0 0 10px; }
.industry-company-bars { display: grid; gap: 5px; }
.industry-company-bar { display: grid; grid-template-columns: 156px minmax(0, 1fr) 90px; gap: 12px; align-items: center; min-height: 31px; padding: 5px 8px; border: 0; border-radius: 10px; background: transparent; color: var(--ink); text-align: left; transition: background .18s ease, transform .18s ease; }
.industry-company-bar:hover, .industry-company-bar:focus-visible { background: rgba(248,232,231,.76); transform: translateX(2px); outline: none; }
.industry-company-bar > strong { overflow: hidden; color: var(--primary-900); font-size: 13px; font-weight: 900; white-space: nowrap; text-overflow: ellipsis; }
.industry-company-bar.donga > strong { color: #2f6fb3; }
.industry-company-bar.donga { background: rgba(232,240,250,.62); }
.industry-company-bar.combined { background: rgba(232,240,250,.62); }
.industry-company-bar.combined > strong { color: #24466d; }
.industry-company-bar > span { color: var(--muted); font-size: 12px; font-weight: 850; text-align: right; }
.industry-company-bar-track { height: 15px; overflow: hidden; border-radius: 999px; background: rgba(239,232,231,.9); box-shadow: inset 0 1px 2px rgba(102,71,69,.08); }
.industry-company-bar-fill { display: block; height: 100%; min-width: 2px; border-radius: inherit; transform-origin: left; animation: companyBarGrow .62s cubic-bezier(.2,.8,.2,1) var(--bar-delay, 0ms) both; }
.industry-company-bar-fill.stacked { box-shadow: inset 0 1px rgba(255,255,255,.35); }
@keyframes companyBarGrow { from { transform: scaleX(0); opacity: .35; } to { transform: scaleX(1); opacity: 1; } }
@keyframes stackRise { from { transform: scaleY(0); opacity: .35; } to { transform: scaleY(1); opacity: 1; } }
@keyframes targetLineReveal { to { clip-path: inset(0 0 0 0); } }
.industry-treemap { height: 580px; display: flex; flex-direction: column; gap: 5px; }
.treemap-row { min-height: 0; flex-basis: 0; display: flex; gap: 5px; }
.treemap-tile { position: relative; min-width: 0; min-height: 0; flex-basis: 0; overflow: visible; display: grid; align-content: center; justify-items: start; gap: 3px; padding: 8px; border: 0; border-radius: 13px; color: var(--ink); text-align: left; box-shadow: inset 0 0 0 1px rgba(148,64,60,0.1); transition: transform .2s ease, box-shadow .2s ease, filter .2s ease; }
.treemap-tile:hover, .treemap-tile:focus-visible { z-index: 20; transform: scale(1.025); box-shadow: 0 14px 30px rgba(111,48,45,0.2), inset 0 0 0 2px rgba(148,64,60,0.26); filter: saturate(1.05); outline: none; }
.treemap-tile-content { display: grid; width: 100%; min-width: 0; max-width: 100%; max-height: 100%; gap: 3px; overflow: hidden; align-content: center; }
.treemap-tile-content > strong { display: block; max-width: 100%; max-height: 2.36em; overflow: hidden; color: var(--primary-900); font-size: 15px; font-weight: 950; line-height: 1.18; overflow-wrap: anywhere; word-break: keep-all; }
.treemap-tile-content > span { overflow: hidden; color: #675b5a; font-size: 12px; font-weight: 850; white-space: nowrap; text-overflow: ellipsis; }
.treemap-tile.donga .treemap-tile-content > strong { color: #2f6fb3; }
.treemap-tile.tile-small .treemap-tile-content > strong { font-size: 13px; }
.treemap-tile.tile-small .treemap-tile-content > span { font-size: 11px; }
.treemap-tile.tile-tiny .treemap-tile-content > strong { font-size: 11px; }
.treemap-tile.tile-tiny .treemap-tile-content > span { font-size: 9px; }
.treemap-tile.contrast-light .treemap-tile-content > strong, .treemap-tile.contrast-light .treemap-tile-content > span { color: #fff; text-shadow: 0 1px 2px rgba(72,27,25,.25); }
.treemap-segments { position: absolute; right: 0; bottom: 0; left: 0; height: 10px; border-radius: 0 0 13px 13px; box-shadow: inset 0 1px rgba(255,255,255,0.48); }
.industry-bubble-tooltip { position: absolute; z-index: 50; min-width: 215px; max-width: 260px; padding: 14px; border: 1px solid rgba(148,64,60,0.2); border-radius: 18px; background: rgba(255,255,255,0.98); box-shadow: 0 18px 40px rgba(72,44,42,0.24); pointer-events: none; }
.industry-bubble-tooltip.inline { top: auto; bottom: calc(100% + 12px); }
.industry-bubble-tooltip.inline.tooltip-below { top: calc(100% + 12px); bottom: auto; }
.industry-bubble-tooltip.inline.tooltip-center { left: 50%; transform: translateX(-50%); }
.industry-bubble-tooltip.inline.tooltip-left { left: 0; }
.industry-bubble-tooltip.inline.tooltip-right { right: 0; }
.industry-bubble-tooltip strong { display: block; color: var(--primary-900); font-size: 14px; }
.industry-bubble-tooltip p { margin: 6px 0 0; color: #5f5655; font-size: 12px; font-weight: 750; line-height: 1.5; }
.bubble-tooltip-segments { display: grid; grid-template-columns: 1fr 1fr; gap: 5px; margin-top: 9px; padding-top: 9px; border-top: 1px solid var(--line); }
.bubble-tooltip-segments span { color: var(--muted); font-size: 11px; font-weight: 800; }
.industry-bubble-tooltip em { display: block; margin-top: 10px; color: var(--primary-800); font-size: 10px; font-style: normal; font-weight: 900; }
.industry-company-table { display: grid; gap: 7px; max-height: 560px; overflow: auto; padding-right: 4px; scrollbar-width: thin; scrollbar-color: rgba(148,64,60,0.38) transparent; }
.industry-company-row { display: grid; grid-template-columns: minmax(120px, 1.25fr) repeat(4, minmax(88px, 1fr)); gap: 14px; align-items: center; padding: 12px 14px; border: 1px solid rgba(234,223,221,0.78); border-radius: 16px; background: rgba(255,255,255,0.68); }
.industry-company-row.head { color: var(--primary-900); background: var(--primary-50); border: 0; font-size: 12px; font-weight: 950; }
.industry-company-row strong { font-size: 13px; color: var(--ink); }
.industry-company-row > span { color: var(--muted); font-size: 13px; font-weight: 850; text-align: right; }
.industry-company-row.donga strong { color: #2f6fb3; }
.industry-value-bar { display: grid; grid-template-columns: minmax(0, 1fr) 92px; gap: 9px; align-items: center; }
.industry-value-bar::before { content: ""; grid-area: 1 / 1; height: 9px; border-radius: 999px; background: var(--primary-100); }
.industry-value-bar i { grid-area: 1 / 1; z-index: 1; height: 9px; border-radius: 999px; background: linear-gradient(90deg, var(--primary-500), var(--primary-900)); }
.industry-value-bar span { color: var(--primary-900); font-size: 12px; font-weight: 900; text-align: right; }

.profit-table { display: grid; gap: 8px; }
.finance-empty-state { display: grid; gap: 10px; min-height: 210px; place-content: center; padding: 28px; border-radius: 24px; background: linear-gradient(180deg, rgba(255,255,255,0.78), rgba(248,232,231,0.52)); border: 1px dashed rgba(148,64,60,0.28); text-align: center; }
.finance-empty-title { margin: 0; color: var(--primary-900); font-size: 17px; font-weight: 950; }
.finance-empty-text { max-width: 520px; margin: 0 auto; color: var(--muted); font-size: 13px; line-height: 1.65; }
.finance-empty-guide { display: inline-flex; align-items: center; justify-content: center; gap: 8px; margin: 4px auto 0; padding: 8px 12px; border-radius: 999px; background: #fff; color: var(--muted); font-size: 12px; font-weight: 850; }
.finance-empty-guide strong { color: var(--primary-900); }
.finance-filter-toolbar { display: flex; align-items: flex-end; gap: 10px; flex-wrap: wrap; margin: -4px 0 14px; padding: 12px; border-radius: 20px; background: rgba(255,255,255,0.72); border: 1px solid rgba(234,223,221,0.78); }
.finance-filter-toolbar label { display: grid; gap: 6px; color: var(--primary-900); font-size: 11px; font-weight: 950; }
.finance-summary-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; margin-bottom: 14px; }
.finance-summary-grid article { padding: 14px; border-radius: 20px; background: rgba(248,232,231,0.5); border: 1px solid rgba(234,223,221,0.8); }
.finance-summary-grid span { display: block; color: var(--muted); font-size: 11px; font-weight: 850; }
.finance-summary-grid strong { display: block; margin-top: 6px; color: var(--primary-900); font-size: 18px; font-weight: 950; letter-spacing: -0.04em; }
.finance-summary-grid em { display: block; margin-top: 4px; font-style: normal; font-size: 12px; font-weight: 950; }
.finance-bars { display: grid; gap: 8px; margin-bottom: 14px; padding: 14px; border-radius: 24px; background: linear-gradient(180deg, rgba(255,255,255,0.86), rgba(248,232,231,0.42)); border: 1px solid rgba(234,223,221,0.76); }
.finance-bars.compact { padding: 12px; }
.finance-bars-head, .finance-bar-row { display: grid; grid-template-columns: 92px minmax(120px, 1.2fr) minmax(120px, 1.1fr) 118px; gap: 10px; align-items: center; }
.finance-bars-head { color: var(--muted); font-size: 11px; font-weight: 950; padding: 0 4px 4px; }
.finance-bar-row { padding: 9px 10px; border-radius: 17px; background: rgba(255,255,255,0.72); border: 1px solid rgba(234,223,221,0.62); }
.finance-bar-row.highlight { background: rgba(230,173,170,0.22); border-color: rgba(230,173,170,0.72); }
.finance-bar-company { color: var(--primary-900); font-size: 12px; font-weight: 950; white-space: nowrap; }
.finance-bar-cell { display: grid; grid-template-columns: minmax(70px, 1fr) 62px; gap: 8px; align-items: center; }
.bar-track { height: 10px; border-radius: 999px; background: rgba(234,223,221,0.72); overflow: hidden; }
.bar-fill { display: block; height: 100%; border-radius: 999px; min-width: 2px; }
.bar-fill.revenue { background: linear-gradient(90deg, var(--primary-300), var(--primary-500)); }
.bar-fill.profit { background: linear-gradient(90deg, var(--primary-500), var(--primary-900)); }
.finance-bar-cell b { color: var(--primary-950); font-size: 11px; font-weight: 950; text-align: right; white-space: nowrap; }
.finance-change-pair { display: grid; gap: 3px; font-size: 11px; font-weight: 950; }
.change { font-weight: 950; white-space: nowrap; }
.change.up { color: #146c43; }
.change.down { color: #b42318; }
.change.flat { color: var(--primary-900); }
.change.muted { color: var(--muted); }
.finance-comparison-table .change { font-size: 12px; }
.finance-basis-toolbar { display: flex; align-items: center; gap: 9px; flex-wrap: wrap; margin: -4px 0 12px; padding: 10px 12px; border-radius: 18px; background: rgba(255,255,255,0.72); border: 1px solid rgba(234,223,221,0.78); }
.finance-basis-label { color: var(--primary-900); font-size: 12px; font-weight: 950; }
.finance-basis-select { min-width: 150px; padding: 8px 34px 8px 12px; border-radius: 999px; border: 1px solid rgba(230,173,170,0.82); background: #fff; color: var(--primary-900); font-size: 12px; font-weight: 900; outline: none; }
.finance-basis-select:focus { border-color: var(--primary-500); box-shadow: 0 0 0 3px rgba(230,173,170,0.26); }
.finance-basis-help { color: var(--muted); font-size: 11px; font-weight: 750; }
.finance-line-card { margin-bottom: 14px; padding: 16px; border-radius: 24px; background: linear-gradient(180deg, rgba(255,255,255,0.84), rgba(248,232,231,0.42)); border: 1px solid rgba(234,223,221,0.76); overflow: hidden; }
.finance-line-note { margin: 0 0 10px; color: var(--muted); font-size: 12px; font-weight: 750; }
.finance-line-chart { display: block; width: 100%; height: auto; min-height: 300px; }
.finance-grid-line { stroke: rgba(148,64,60,0.14); stroke-width: 1; }
.finance-axis-text { fill: #8d7876; font-size: 11px; font-weight: 800; }
.finance-company-label { fill: var(--primary-900); font-size: 10px; font-weight: 900; }
.finance-company-label.highlight { fill: var(--primary-950); font-size: 11px; font-weight: 1000; }
.finance-polyline { fill: none; stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; filter: drop-shadow(0 7px 12px rgba(148,64,60,0.16)); }
.finance-polyline.revenue { stroke: var(--primary-500); }
.finance-polyline.profit { stroke: var(--primary-900); }
.finance-dot { stroke: #fff; stroke-width: 2.5; }
.finance-dot.revenue { fill: var(--primary-500); }
.finance-dot.profit { fill: var(--primary-900); }
.finance-point.highlight .finance-dot { stroke-width: 3.5; filter: drop-shadow(0 4px 8px rgba(148,64,60,0.32)); }
.finance-value-label { paint-order: stroke; stroke: rgba(255,255,255,0.92); stroke-width: 4px; fill: var(--primary-950); font-size: 9px; font-weight: 900; }
.finance-value-label.profit { fill: #4c201e; }
.finance-legend { position: static; margin-top: 10px; }
.finance-detail-table-wrap { overflow-x: auto; border: 1px solid rgba(234,223,221,0.86); border-radius: 22px; background: rgba(255,255,255,0.72); }
.finance-detail-table { width: 100%; min-width: 920px; border-collapse: collapse; font-size: 13px; }
.finance-detail-table th, .finance-detail-table td { padding: 13px 14px; border-bottom: 1px solid rgba(234,223,221,0.74); text-align: right; white-space: nowrap; }
.finance-detail-table th:first-child, .finance-detail-table td:first-child { text-align: left; position: sticky; left: 0; background: rgba(255,255,255,0.96); }
.finance-detail-table th { background: var(--primary-50); color: var(--primary-900); font-size: 12px; font-weight: 950; }
.finance-detail-table tbody tr:last-child td { border-bottom: 0; }
.finance-detail-table tbody tr:hover td { background: rgba(248,232,231,0.38); }
.finance-detail-table tr.highlight td { background: rgba(230,173,170,0.22); font-weight: 950; color: var(--primary-950); }
.finance-detail-table .company-cell { color: var(--primary-900); font-weight: 950; }
.finance-table.compact { margin-top: 6px; }
.finance-table { display: grid; gap: 8px; }
.finance-row {
  display: grid;
  grid-template-columns: 1.2fr repeat(3, minmax(90px, 1fr));
  gap: 10px;
  align-items: center;
  padding: 13px 14px;
  border-radius: 18px;
  background: rgba(255,255,255,0.72);
  border: 1px solid var(--line);
}
.finance-row.head { background: var(--primary-50); color: var(--primary-900); font-size: 12px; font-weight: 950; }
.finance-row:not(.head) span { font-size: 13px; font-weight: 800; }
.profit-row {
  display: grid;
  grid-template-columns: 86px 82px repeat(3, minmax(74px, 1fr));
  gap: 10px;
  align-items: center;
  padding: 13px 14px;
  border-radius: 18px;
  background: rgba(255,255,255,0.72);
  border: 1px solid var(--line);
}
.profit-row.head { background: var(--primary-50); color: var(--primary-900); font-size: 12px; font-weight: 950; }
.profit-row:not(.head) span { font-size: 13px; font-weight: 800; }
.profit-name { color: var(--primary-900); font-weight: 950 !important; }
.profit-comment { grid-column: 1 / -1; margin: 2px 0 0; color: var(--muted); font-size: 12px; line-height: 1.5; }
.report-meta { margin: -8px 0 14px; color: var(--muted); font-size: 11px; font-weight: 750; }
.report-actions { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; }
.report-actions .ghost-button { display: inline-flex; align-items: center; justify-content: center; white-space: nowrap; }
.upload-button { position: relative; overflow: hidden; }
.upload-button input { position: absolute; width: 1px; height: 1px; opacity: 0; pointer-events: none; }
.upload-button.disabled { opacity: 0.55; cursor: wait; }
.report-empty { min-height: 150px; display: grid; place-content: center; gap: 7px; padding: 24px; border: 1px dashed rgba(148,64,60,0.28); border-radius: 22px; background: rgba(248,232,231,0.34); text-align: center; }
.report-empty strong { color: var(--primary-900); font-size: 15px; }
.report-empty p { max-width: 420px; margin: 0; color: var(--muted); font-size: 12px; line-height: 1.6; }
.cash-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; margin-bottom: 12px; }
.cash-grid article { padding: 15px; border-radius: 18px; background: rgba(248,232,231,0.52); }
.cash-grid span { display: block; margin-bottom: 8px; color: var(--muted); font-size: 12px; font-weight: 850; }
.cash-grid strong { color: var(--primary-900); font-size: 24px; letter-spacing: -0.04em; }
.cash-table { display: grid; gap: 8px; }
.cash-row { display: grid; grid-template-columns: 100px minmax(130px, 1.5fr) minmax(90px, 1fr) 110px 80px; gap: 10px; align-items: center; padding: 13px 14px; border: 1px solid var(--line); border-radius: 18px; background: rgba(255,255,255,0.72); }
.cash-row.head { background: var(--primary-50); color: var(--primary-900); font-size: 12px; font-weight: 950; }
.cash-row:not(.head) span { min-width: 0; font-size: 13px; font-weight: 800; }

.intel-list, .data-list { display: grid; gap: 12px; }
.news-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; align-items: start; }
.disclosure-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
.disclosure-card { min-width: 0; display: flex; flex-direction: column; gap: 9px; padding: 16px; border-radius: 22px; background: rgba(255,255,255,0.78); border: 1px solid rgba(234,223,221,0.82); box-shadow: 0 14px 32px rgba(91,73,70,0.055); }
.disclosure-card.important { border-color: rgba(148,64,60,0.28); background: linear-gradient(180deg, rgba(255,255,255,0.92), rgba(248,232,231,0.42)); }
.disclosure-card-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.disclosure-category { padding: 5px 8px; border-radius: 999px; background: var(--primary-50); color: var(--primary-900); font-size: 10px; font-weight: 900; white-space: nowrap; }
.disclosure-title { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; min-height: 43px; color: var(--text); text-decoration: none; font-size: 15px; line-height: 1.42; font-weight: 950; letter-spacing: -0.025em; }
.disclosure-title:hover { color: var(--primary-800); text-decoration: underline; }
.disclosure-card .ai-box { max-height: 142px; min-height: 72px; overflow-y: auto; margin-top: 2px; padding-right: 14px; scrollbar-width: thin; scrollbar-color: rgba(148,64,60,0.38) rgba(255,255,255,0.42); }
.disclosure-card .ai-box::-webkit-scrollbar { width: 8px; }
.disclosure-card .ai-box::-webkit-scrollbar-track { background: rgba(255,255,255,0.46); border-radius: 999px; box-shadow: inset 0 0 0 1px rgba(234,223,221,0.62); }
.disclosure-card .ai-box::-webkit-scrollbar-thumb { background: linear-gradient(180deg, rgba(230,173,170,0.92), rgba(148,64,60,0.62)); border: 2px solid rgba(255,255,255,0.72); border-radius: 999px; }
.disclosure-card .ai-box::-webkit-scrollbar-thumb:hover { background: linear-gradient(180deg, rgba(221,127,120,0.98), rgba(111,48,45,0.72)); }
.disclosure-note { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; margin: 0; color: var(--muted); font-size: 12px; line-height: 1.55; }
.intel-card, .data-card {
  padding: 16px;
  border-radius: 22px;
  background: rgba(255,255,255,0.72);
  border: 1px solid rgba(234,223,221,0.78);
}
.company-chip { display: inline-flex; align-items: center; padding: 6px 10px; border-radius: 999px; color: #fff; font-size: 12px; font-weight: 900; }
.item-title { display: block; margin: 10px 0 8px; font-size: 15px; line-height: 1.45; font-weight: 950; letter-spacing: -0.025em; }
.news-card { min-width: 0; padding: 16px; border-radius: 22px; background: rgba(255,255,255,0.76); border: 1px solid rgba(234,223,221,0.82); box-shadow: 0 14px 32px rgba(91,73,70,0.06); }
.news-card-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 10px; }
.news-category { padding: 5px 8px; border-radius: 999px; background: var(--primary-50); color: var(--primary-900); font-size: 10px; font-weight: 900; }
.news-title { display: block; color: var(--text); text-decoration: none; font-size: 18px; line-height: 1.43; font-weight: 950; letter-spacing: -0.025em; overflow-wrap: anywhere; }
.news-title:hover { color: var(--primary-800); text-decoration: underline; }
.news-summary { display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; min-height: 63px; margin: 10px 0 12px; color: #5f5655; font-size: 13px; line-height: 1.6; }
.news-card-actions { display: flex; align-items: center; justify-content: flex-end; gap: 10px; margin-top: 11px; }
.news-company-chips { display: flex; flex-wrap: wrap; gap: 4px; }
.news-agency-badge { padding: 4px 8px; border: 1px solid #c9dcdb; border-radius: 999px; background: #eef7f6; color: #215a55; font-size: 12px; font-weight: 850; }
.news-excerpt-label { color: var(--muted); font-size: 11px; font-weight: 850; }
.news-points { display: grid; gap: 6px; margin: 10px 0; padding-left: 1.25em; color: #5f5655; font-size: 15px; line-height: 1.6; }
.news-card .news-summary { font-size: 15px; min-height: 0; }
.news-card .item-meta { font-size: 13px; }
.news-card .news-category { font-size: 12px; }
.news-related { margin-top: 9px; padding-top: 9px; border-top: 1px solid var(--line); }
.news-related summary { width: fit-content; color: var(--primary-900); cursor: pointer; font-size: 14px; font-weight: 900; }
.news-related ul { display: grid; gap: 7px; margin: 9px 0 0; padding: 0; list-style: none; }
.news-related li { display: grid; gap: 2px; }
.news-related a { color: var(--ink); font-size: 14px; font-weight: 750; text-decoration: none; }
.news-related a:hover { text-decoration: underline; }
.news-view-bar { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; }
.news-view-bar { justify-content: space-between; margin: 4px 0 14px; }
.news-tab-list { display: inline-flex; gap: 3px; padding: 4px; border: 1px solid var(--line); border-radius: 13px; background: var(--primary-50); }
.news-tab-list button { padding: 8px 13px; border: 0; border-radius: 9px; background: transparent; color: var(--primary-900); font-weight: 850; cursor: pointer; }
.news-tab-list button[aria-pressed="true"], .news-category-bar button[aria-pressed="true"], .news-week-days button[aria-pressed="true"], .news-month-dialog button[aria-pressed="true"] { background: var(--primary-800); color: #fff; border-color: var(--primary-800); }
.news-filter-bar { display: grid; grid-template-columns: minmax(0, 340px) auto; justify-content: space-between; gap: 8px; margin: 13px 0; }
.news-filter-bar .field { min-width: 0; font-size: 14px; }
.news-week { display: grid; gap: 8px; min-width: 0; padding: 9px; border: 1px solid var(--line); border-radius: 14px; }
.news-week-heading { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 7px; color: var(--primary-900); font-size: 13px; font-weight: 850; }
.news-week-period { display: flex; align-items: center; justify-content: center; gap: 7px; }
.news-week-period span { text-align: center; }
.news-week-heading button { padding: 3px 10px; font-size: 18px; line-height: 1.15; }
.news-week-heading .news-calendar-icon { display: inline-grid; place-items: center; width: 38px; height: 36px; padding: 0; }
.news-week-days { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 4px; }
.news-week-days button { display: grid; place-items: center; gap: 2px; min-height: 42px; padding: 3px 0; border: 1px solid var(--line); border-radius: 9px; background: #fff; color: var(--ink); cursor: pointer; }
.news-week-days button:hover:not(:disabled):not([aria-pressed="true"]) { background: var(--primary-50); }
.news-week-days button[aria-current="date"]:not([aria-pressed="true"]) { border-color: var(--primary-800); color: var(--primary-800); }
.news-week-days span { font-size: 12px; }
.news-week-days strong { font-size: 15px; }
.news-week-days button:disabled, .news-week-heading button:disabled { opacity: .4; cursor: default; }
.news-chip-panel { display: grid; gap: 10px; margin-top: 12px; padding: 12px; border: 1px solid var(--line); border-radius: 14px; }
.news-chip-row { display: grid; grid-template-columns: 62px minmax(0, 1fr); align-items: start; gap: 7px; }
.news-chip-label { padding-top: 8px; color: var(--muted); font-size: 13px; font-weight: 850; }
.news-category-bar { display: flex; flex-wrap: wrap; gap: 6px; }
.news-category-bar button { padding: 7px 10px; font-size: 13px; white-space: nowrap; }
.news-month-dialog { width: min(345px, calc(100% - 28px)); max-height: 90vh; padding: 16px; border: 1px solid var(--line); border-radius: 18px; background: #fff; color: var(--ink); box-shadow: 0 16px 48px rgba(36,32,32,.22); }
.news-month-dialog::backdrop { background: rgba(36,32,32,.35); }
.news-month-heading, .news-month-actions { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.news-month-heading h3 { margin: 0; font-size: 16px; }
.news-month-grid { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 3px; margin: 10px 0; }
.news-month-grid button, .news-month-weekday { display: grid; place-items: center; min-height: 32px; border-radius: 7px; font-size: 13px; }
.news-month-grid button { border: 1px solid transparent; background: #fff; color: var(--ink); cursor: pointer; }
.news-month-grid button:hover:not(:disabled):not([aria-pressed="true"]) { background: var(--primary-50); }
.news-month-grid button[aria-current="date"]:not([aria-pressed="true"]) { border-color: var(--primary-800); }
.news-month-dialog button:disabled { opacity: .4; cursor: default; }
.news-month-weekday { color: var(--muted); }
.news-more { text-align: center; margin-top: 14px; }
.related-chip { color: var(--primary-900); font-size: 12px; font-weight: 900; }
.related-chip.muted { color: var(--muted); }
.source-link { color: var(--primary-900); font-size: 12px; font-weight: 950; text-decoration: none; }
.source-link:hover { text-decoration: underline; }
.item-meta { color: var(--muted); font-size: 12px; }
.ai-box { margin-top: 10px; padding: 12px; border-radius: 16px; background: var(--primary-50); color: #4b4646; font-size: 13px; line-height: 1.62; }
.ai-box p { margin: 0 0 5px; }
.ai-box p:last-child { margin-bottom: 0; }
.disclosure-ai-list { display: grid; align-content: start; gap: 5px; margin-bottom: 0; list-style: none; }
.disclosure-ai-list li { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 7px; overflow-wrap: anywhere; }
.source-text { margin-top: 10px; color: #5f5655; font-size: 13px; line-height: 1.6; }

.timeline-item, .grant-item { display: flex; gap: 12px; padding: 13px 0; border-top: 1px solid var(--line); }
.timeline-item.active {
  margin: 4px 0;
  padding: 15px;
  border: 1px solid rgba(230, 173, 170, 0.64);
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.72);
}
.time-badge, .dday-badge { flex: 0 0 auto; min-width: 60px; height: 34px; display: grid; place-items: center; border-radius: 999px; background: var(--primary-100); color: var(--primary-900); font-size: 12px; font-weight: 950; }
.mini-title { margin: 0; font-size: 14px; font-weight: 900; }
.mini-text { margin: 4px 0 0; color: var(--muted); font-size: 12px; line-height: 1.5; }
.panel-actions { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 14px; }
.grant-toolbar { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 14px; flex-wrap: wrap; }
.grant-filter-group { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.grant-filter-group .field { width: 150px; }
.grant-search-group { display: flex; align-items: center; justify-content: flex-end; gap: 8px; margin-left: auto; }
.grant-search { width: 240px; }
.check-field { display: inline-flex; align-items: center; gap: 7px; height: 42px; padding: 0 12px; border: 1px solid var(--line); border-radius: 14px; background: rgba(255,255,255,0.72); color: var(--muted); font-size: 12px; font-weight: 900; white-space: nowrap; }
.check-field input { accent-color: var(--primary-800); }
.result-count { color: var(--muted); font-size: 12px; font-weight: 900; white-space: nowrap; }
.grant-grid { display: grid; grid-template-columns: 1fr; gap: 10px; }
.grant-grid.expanded { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
.grant-card { padding: 14px; border-radius: 20px; background: rgba(255,255,255,0.72); border: 1px solid var(--line); }
.pagination { display: flex; align-items: center; justify-content: center; gap: 6px; margin-top: 18px; flex-wrap: wrap; }
.page-button { min-width: 34px; height: 34px; padding: 0 10px; border: 1px solid var(--line); border-radius: 999px; background: rgba(255,255,255,0.84); color: var(--ink); font-size: 12px; font-weight: 900; cursor: pointer; }
.page-button.active { background: var(--primary-800); border-color: var(--primary-800); color: #fff; }
.page-button:disabled { opacity: 0.42; cursor: default; }
.page-ellipsis { color: var(--muted); font-size: 12px; font-weight: 900; padding: 0 2px; }
.grant-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 10px; }
.grant-source { color: var(--primary-900); font-size: 12px; font-weight: 950; }
.grant-summary { margin: 9px 0 0; color: #5f5655; font-size: 13px; line-height: 1.58; }
.rd-filterbar { display: grid; grid-template-columns: 150px 200px 130px minmax(220px, 1fr) auto; gap: 10px; align-items: center; margin-bottom: 14px; }
.trend-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; margin-bottom: 12px; }
.trend-box { padding: 14px; border-radius: 18px; background: linear-gradient(145deg, rgba(248,232,231,0.72), rgba(255,255,255,0.8)); border: 1px solid var(--line); }
.trend-box span { display: block; margin-bottom: 6px; color: var(--muted); font-size: 12px; font-weight: 900; }
.trend-box strong { display: block; color: var(--primary-900); font-size: 15px; line-height: 1.45; letter-spacing: -0.03em; }
.trend-box p { margin: 7px 0 0; color: #8d8584; font-size: 12px; line-height: 1.45; }
.rd-analysis-grid { display: grid; grid-template-columns: 1.25fr 0.85fr; gap: 12px; margin: 14px 0; }
.rd-analysis-grid.focused .matrix-card { grid-row: span 2; }
.analysis-card { padding: 14px; border-radius: 18px; background: rgba(255,255,255,0.72); border: 1px solid var(--line); }
.analysis-card h3 { margin: 0 0 11px; color: var(--primary-900); font-size: 14px; font-weight: 950; letter-spacing: -0.03em; }
.matrix { display: grid; gap: 7px; }
.matrix-head, .matrix-row { display: grid; grid-template-columns: minmax(90px, 1.1fr) repeat(5, minmax(42px, 0.55fr)) minmax(44px, 0.55fr); gap: 6px; align-items: center; }
.matrix-head span { color: var(--muted); font-size: 11px; font-weight: 950; text-align: center; }
.matrix-head span:first-child, .matrix-name { text-align: left; }
.matrix-row { padding: 2px 0; }
.matrix-name { color: #4f4948; font-size: 12px; font-weight: 950; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.matrix-cell { min-height: 28px; display: grid; place-items: center; border-radius: 10px; background: rgba(148,64,60,0.18); color: var(--primary-950); font-size: 12px; font-weight: 950; }
.matrix-row strong { color: var(--primary-900); font-size: 12px; font-weight: 950; text-align: right; }
.rank-list { display: grid; gap: 7px; margin: 0; padding: 0; list-style: none; }
.rank-list li { display: grid; grid-template-columns: 24px minmax(0, 1fr) auto; gap: 7px; align-items: center; padding: 8px 9px; border-radius: 13px; background: rgba(248,232,231,0.48); }
.rank-list.compact li:nth-child(n+7) { display: none; }
.rank-no { display: grid; place-items: center; width: 21px; height: 21px; border-radius: 999px; background: var(--primary-100); color: var(--primary-900); font-size: 11px; font-weight: 950; }
.rank-name { color: #4f4948; font-size: 12px; font-weight: 900; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.rank-list strong { color: var(--primary-900); font-size: 12px; font-weight: 950; white-space: nowrap; }
.strategy-box { margin: 12px 0; padding: 16px 18px; border-radius: 20px; background: linear-gradient(145deg, rgba(111,48,45,0.07), rgba(248,232,231,0.62)); border: 1px solid rgba(230,173,170,0.5); }
.strategy-box.impact { border-left: 5px solid var(--primary-800); }
.strategy-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 9px; }
.strategy-title { margin: 0; color: var(--primary-900); font-size: 15px; font-weight: 950; }
.ai-strategy { display: grid; gap: 10px; color: #4f4948; font-size: 13px; line-height: 1.65; }
.ai-strategy > p { margin: 0; }
.ai-strategy-kicker { color: var(--primary-900); font-weight: 900; }
.ai-strategy-card { padding: 12px 14px; border-radius: 16px; background: rgba(255,255,255,0.72); border: 1px solid rgba(230,173,170,0.45); box-shadow: 0 10px 24px rgba(111,48,45,0.06); }
.ai-strategy-card strong { display: block; margin-bottom: 5px; color: var(--primary-900); font-size: 13px; font-weight: 950; }
.ai-strategy-card p { margin: 0; color: #4f4948; }
.error-text { color: #a33; }
.strategy-box ul { margin: 0; padding-left: 18px; color: #4f4948; font-size: 13px; line-height: 1.65; }
.strategy-box li + li { margin-top: 4px; }
.project-explorer { margin-top: 14px; }
.project-explorer-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 10px; }
.project-explorer-head h3 { margin: 0; color: var(--primary-900); font-size: 15px; font-weight: 950; }
.project-explorer-head span { color: var(--muted); font-size: 12px; font-weight: 900; }
.trend-list { display: grid; gap: 10px; }
.trend-list.expanded { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.trend-card { padding: 14px; border-radius: 18px; background: rgba(255,255,255,0.72); border: 1px solid var(--line); }
.trend-title { margin: 0; color: var(--ink); font-size: 14px; line-height: 1.45; font-weight: 950; letter-spacing: -0.025em; }
.trend-list.expanded .trend-title,
.trend-list.expanded .grant-summary { display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
.grant-card.compact .mini-title,
.grant-card.compact .mini-text,
.grant-card.compact .grant-summary,
.grant-grid.expanded .mini-title,
.grant-grid.expanded .mini-text,
.grant-grid.expanded .grant-summary {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.content-toolbar { display: grid; grid-template-columns: 180px minmax(220px, 1fr); gap: 10px; margin-bottom: 16px; }
.toggle-field { display: inline-flex; align-items: center; gap: 7px; height: 42px; padding: 0 12px; border: 1px solid var(--line); border-radius: 14px; background: rgba(255,255,255,0.78); color: var(--primary-900); font-size: 12px; font-weight: 900; white-space: nowrap; }
.toggle-field input { accent-color: var(--primary-800); }
.disclosure-mail-dialog { width: min(490px, calc(100% - 32px)); max-height: 85vh; overflow: auto; padding: 22px; border: 1px solid var(--line); border-radius: 22px; color: var(--ink); background: #fff; box-shadow: 0 24px 72px rgba(36,32,32,.22); }
.disclosure-mail-dialog::backdrop { background: rgba(36,32,32,.46); }
.disclosure-mail-dialog form { display: grid; gap: 12px; }
.disclosure-mail-dialog h3 { margin: 0; color: var(--primary-900); }
.disclosure-mail-dialog fieldset { min-width: 0; margin: 0; padding: 8px 12px; border: 1px solid var(--line); border-radius: 12px; }
.disclosure-mail-dialog legend, .disclosure-mail-field { font-size: 13px; font-weight: 800; }
.disclosure-mail-file { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; padding: 5px 0; }
.disclosure-mail-file label { display: flex; align-items: baseline; gap: 7px; overflow-wrap: anywhere; }
.disclosure-mail-file input { accent-color: var(--primary-800); }
.disclosure-mail-file a { flex-shrink: 0; }
.disclosure-mail-field { display: grid; gap: 5px; }
.disclosure-mail-actions { display: flex; justify-content: flex-end; gap: 8px; }
.disclosure-mail-dialog [role="alert"] { margin: 0; color: #a32926; font-size: 13px; }
.field { width: 100%; height: 42px; padding: 0 14px; border: 1px solid var(--line); border-radius: 14px; background: rgba(255,255,255,0.78); color: var(--ink); outline: none; }
.field:focus { border-color: var(--primary-500); box-shadow: 0 0 0 4px rgba(230,173,170,0.3); }
.page-section { display: none; }
.page-section.active { display: block; }

.archive-list { display: grid; gap: 10px; }
.archive-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 16px; border-radius: 18px; background: rgba(255,255,255,0.72); border: 1px solid var(--line); }
.ghost-button { padding: 9px 12px; border-radius: 999px; background: var(--primary-50); color: var(--primary-900); font-size: 12px; font-weight: 900; }
.archive-frame { width: 100%; min-height: 72vh; border: 0; border-radius: 22px; background: #fff; }
.archive-modal-backdrop { position: fixed; inset: 0; z-index: 50; display: flex; align-items: center; justify-content: center; padding: 28px; background: rgba(36,32,32,0.42); backdrop-filter: blur(10px); }
.archive-modal { width: min(920px, 100%); max-height: 92vh; display: grid; grid-template-rows: auto minmax(0, 1fr); border-radius: 28px; background: rgba(255,255,255,0.96); border: 1px solid rgba(234,223,221,0.9); box-shadow: 0 28px 80px rgba(36,32,32,0.24); overflow: hidden; }
.archive-modal-head { display: flex; align-items: center; justify-content: space-between; gap: 14px; padding: 16px 18px; border-bottom: 1px solid var(--line); background: linear-gradient(135deg, rgba(248,232,231,0.82), rgba(255,255,255,0.92)); }
.archive-modal-head strong { color: var(--primary-900); font-size: 15px; font-weight: 950; }
.archive-modal .archive-frame { min-height: 0; height: 78vh; border-radius: 0; }

.ticker {
  position: fixed;
  left: 260px;
  right: 0;
  bottom: 0;
  height: 42px;
  overflow: hidden;
  background: rgba(111,48,45,0.94);
  color: #fff;
  display: flex;
  align-items: center;
  z-index: 10;
}
.ticker-track { display: inline-flex; gap: 34px; white-space: nowrap; animation: ticker 200s linear infinite; padding-left: 100%; }
.ticker-item { color: #fff; font-size: 13px; font-weight: 800; opacity: 0.95; text-decoration: none; }
.ticker-item:hover { text-decoration: underline; }
@keyframes ticker { from { transform: translateX(0); } to { transform: translateX(-100%); } }

.empty { padding: 36px; text-align: center; color: var(--muted); border-radius: 22px; background: rgba(255,255,255,0.54); }
.empty.compact { padding: 18px; font-size: 13px; }
.hidden-admin { position: fixed; right: 18px; bottom: 56px; z-index: 20; display: none; gap: 8px; padding: 10px; border-radius: 18px; background: rgba(255,255,255,0.92); box-shadow: var(--shadow); }
.hidden-admin.open { display: flex; }

@media (max-width: 1180px) {
  .news-grid, .disclosure-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .industry-kpi-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .industry-detail-grid { grid-template-columns: 1fr; }

  .app-shell { grid-template-columns: 1fr; }
  .sidebar { position: relative; height: auto; display: block; padding: 18px; }
  .side-note { position: static; margin-top: 14px; }
  .nav-group { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .main { padding: 22px 18px 72px; }
  .dashboard-grid, .kpi-grid { grid-template-columns: 1fr 1fr; }
  .ticker { left: 0; }
}

@media (max-width: 760px) {
  .topbar, .panel-head { display: block; }
  .topbar-actions { justify-content: flex-start; margin-top: 12px; }
  .updated-chip { display: inline-flex; margin-top: 12px; }
  .nav-group, .dashboard-grid, .kpi-grid, .division-grid, .content-toolbar, .cash-grid, .news-grid, .disclosure-grid, .finance-summary-grid, .industry-kpi-grid, .industry-segment-grid, .industry-overview-grid { grid-template-columns: 1fr; }
  .news-filter-bar { grid-template-columns: minmax(0, 1fr) auto; }
  .news-chip-row { grid-template-columns: minmax(0, 1fr); }
  .news-chip-label { padding-top: 0; }
  .finance-bars-head { display: none; }
  .finance-bar-row { grid-template-columns: 1fr; align-items: stretch; }
  .finance-bar-cell { grid-template-columns: minmax(90px, 1fr) 70px; }
  .grant-toolbar { align-items: stretch; }
  .grant-filter-group, .grant-search-group { width: 100%; justify-content: flex-start; margin-left: 0; }
  .grant-grid.expanded, .trend-list.expanded, .trend-grid, .rd-analysis-grid, .rd-filterbar { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .grant-filter-group .field, .grant-search { width: 100%; }
  .profit-row, .cash-row { grid-template-columns: 1fr 1fr; }
  .report-actions { width: 100%; }
  .finance-row { grid-template-columns: 1fr; }
  .industry-toolbar { align-items: stretch; }
  .industry-toolbar label, .industry-toolbar select { width: 100%; }
  .industry-segment-tabs { max-width: 100%; overflow-x: auto; }
  .industry-graph-tabs { justify-content: flex-start; margin-top: 8px; }
  .industry-updated { margin: 0; }
  .industry-monthly-chart { gap: 3px; }
  .industry-chart-with-axis { grid-template-columns: 39px minmax(0, 1fr); gap: 4px; }
  .industry-chart-axis { font-size: 8px; }
  .industry-month-kpis { grid-template-columns: 1fr; }
  .industry-company-bar { grid-template-columns: 104px minmax(0, 1fr) 68px; gap: 7px; padding: 5px; }
  .industry-company-bar > strong { font-size: 11px; }
  .industry-company-bar > span { font-size: 10px; }
  .industry-bubble-tooltip.inline { min-width: 195px; }
  .industry-company-row { grid-template-columns: 1fr; gap: 7px; }
  .industry-company-row.head { display: none; }
  .industry-company-row > span { text-align: left; }
}
`;















