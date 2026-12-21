import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, ChartNoAxesCombined,
  ChevronRight, CircleHelp, Clock3, Gauge, LayoutDashboard, Menu,
  Radio, Settings, ShieldCheck, SlidersHorizontal, TrendingUp, WifiOff, X
} from "lucide-react";
import "./styles.css";

const symbols = [
  { symbol: "EURUSD", label: "Euro / US Dollar", group: "FOREX", price: "1.17482", change: "+0.18%", up: true },
  { symbol: "GBPUSD", label: "British Pound / US Dollar", group: "FOREX", price: "1.33841", change: "-0.07%", up: false },
  { symbol: "XAUUSD", label: "Gold / US Dollar", group: "METAL", price: "4,338.20", change: "+0.42%", up: true },
  { symbol: "USOIL", label: "US Crude Oil", group: "ENERGY", price: "58.74", change: "-0.31%", up: false },
  { symbol: "UKOIL", label: "Brent Crude Oil", group: "ENERGY", price: "62.18", change: "+0.11%", up: true }
];

function App() {
  const [tab, setTab] = useState("Overview");
  const [menu, setMenu] = useState(false);
  const [mode, setMode] = useState("Signal only");
  const [watch, setWatch] = useState(symbols.map(s => s.symbol));
  const [alerts, setAlerts] = useState(true);
  const [risk, setRisk] = useState("1.0");
  const [session, setSession] = useState("All sessions");
  const [notice, setNotice] = useState("");

  const activeSymbols = useMemo(() => symbols.filter(s => watch.includes(s.symbol)), [watch]);
  const toggleWatch = (symbol) => setWatch(old => old.includes(symbol) ? old.filter(x => x !== symbol) : [...old, symbol]);
  const notify = (message) => { setNotice(message); window.setTimeout(() => setNotice(""), 2600); };

  const nav = [
    { name: "Overview", icon: LayoutDashboard },
    { name: "Markets", icon: ChartNoAxesCombined },
    { name: "Signals", icon: Radio },
    { name: "Settings", icon: Settings }
  ];

  return <div className="app-shell">
    <header className="topbar">
      <button className="icon-btn menu-btn" onClick={() => setMenu(!menu)} aria-label="Open menu">{menu ? <X/> : <Menu/>}</button>
      <div className="brand-mark">F</div>
      <div className="brand-copy"><b>FBM <span>ROBOT</span></b><small>TRADING COMPANION</small></div>
      <div className="top-status"><i/> DEMO</div>
      <button className="icon-btn bell" onClick={() => notify("Notifications are enabled in this preview.")}><Bell size={19}/></button>
    </header>

    {menu && <div className="mobile-menu">{nav.map(({name,icon:Icon}) => <button key={name} onClick={() => {setTab(name);setMenu(false)}}><Icon size={18}/>{name}<ChevronRight size={16}/></button>)}</div>}

    <div className="layout">
      <aside className="sidebar">
        <div className="side-label">WORKSPACE</div>
        {nav.map(({name,icon:Icon}) => <button key={name} className={tab===name?"nav-item selected":"nav-item"} onClick={() => setTab(name)}><Icon size={18}/>{name}{tab===name && <span/>}</button>)}
        <div className="sidebar-bottom"><ShieldCheck size={17}/><div><b>Risk controls</b><small>Configured locally</small></div></div>
      </aside>

      <main className="main-content">
        <div className="page-heading">
          <div><div className="eyebrow">FBM TRADING SYSTEM / {tab.toUpperCase()}</div><h1>{tab === "Overview" ? "Market overview" : tab}</h1><p>{tab === "Overview" ? "Your trading system at a glance." : tab === "Markets" ? "Manage the instruments monitored by FBM." : tab === "Signals" ? "Review strategy signal activity." : "Configure your companion app preferences."}</p></div>
          <div className="connection-pill"><WifiOff size={14}/> NOT CONNECTED TO MT5</div>
        </div>

        <div className="demo-warning"><div className="warning-icon">!</div><div><b>Preview mode</b><span>Market figures below are illustrative. Live MT5 data and trade controls are not connected yet.</span></div></div>

        {tab === "Overview" && <>
          <section className="stats-grid">
            <Stat icon={Activity} label="EA CONNECTION" value="Offline" sub="MT5 bridge not connected" />
            <Stat icon={Radio} label="ACTIVE SIGNALS" value="0" sub="Waiting for live strategy feed" />
            <Stat icon={Gauge} label="RISK PER TRADE" value={risk + "%"} sub="Local app preference" />
          </section>
          <section className="section-card">
            <div className="section-head"><div><h2>Watchlist</h2><p>Initial FBM instruments</p></div><button className="text-action" onClick={() => setTab("Markets")}>Manage <ChevronRight size={15}/></button></div>
            <div className="market-list">{activeSymbols.map(s => <MarketRow key={s.symbol} item={s}/>)}
              {activeSymbols.length===0 && <div className="empty">No instruments selected. Add symbols in Markets.</div>}
            </div>
          </section>
          <section className="bottom-grid">
            <div className="section-card"><div className="section-head"><div><h2>Strategy status</h2><p>Floor Bounce Method</p></div><span className="tag amber">STANDBY</span></div><div className="strategy-steps"><div><i className="step-dot"/>H1 market structure <span>Awaiting EA feed</span></div><div><i className="step-dot"/>Floor / ceiling retest <span>Awaiting EA feed</span></div><div><i className="step-dot"/>M15 confirmation <span>Awaiting EA feed</span></div></div></div>
            <div className="section-card mode-card"><div className="section-head"><div><h2>Operating mode</h2><p>Choose the intended mode</p></div></div><div className="mode-switch"><button className={mode==="Signal only"?"active":""} onClick={()=>setMode("Signal only")}>Signal only</button><button className={mode==="Automated"?"active":""} onClick={()=>setMode("Automated")}>Automated</button></div><p className="mode-note"><ShieldCheck size={15}/> This is a display preference only. It does not change MT5 execution.</p></div>
          </section>
        </>}

        {tab === "Markets" && <section className="section-card"><div className="section-head"><div><h2>Instrument watchlist</h2><p>Select which instruments the FBM system should monitor.</p></div><span className="count-tag">{watch.length} SELECTED</span></div><div className="market-list">{symbols.map(s=><div className="watch-row" key={s.symbol}><div className="symbol-icon">{s.symbol.slice(0,1)}</div><div className="market-name"><b>{s.symbol}</b><small>{s.label}</small></div><span className="asset-type">{s.group}</span><button className={watch.includes(s.symbol)?"toggle on":"toggle"} onClick={()=>toggleWatch(s.symbol)} aria-label={"Toggle "+s.symbol}><i/></button></div>)}</div><p className="fine-print">Selections are stored only in this app preview. Broker symbol suffixes and live instrument availability must be configured in MT5.</p></section>}

        {tab === "Signals" && <section className="section-card empty-state"><div className="empty-icon"><Radio size={25}/></div><h2>No live signals</h2><p>Signals will appear here after the FBM Expert Advisor is connected to the mobile companion service.</p><span className="tag amber">MT5 BRIDGE REQUIRED</span></section>}

        {tab === "Settings" && <div className="settings-stack">
          <section className="section-card"><div className="section-head"><div><h2>Trading preferences</h2><p>Local display preferences, not live EA settings.</p></div><SlidersHorizontal size={18}/></div>
            <div className="setting-row"><div><b>Default risk per trade</b><small>Initial risk preference, maximum 2%</small></div><select value={risk} onChange={e=>setRisk(e.target.value)}><option value="0.5">0.5%</option><option value="1.0">1.0%</option><option value="1.5">1.5%</option><option value="2.0">2.0%</option></select></div>
            <div className="setting-row"><div><b>Trading session</b><small>Session filter preference</small></div><select value={session} onChange={e=>setSession(e.target.value)}><option>All sessions</option><option>London</option><option>New York</option><option>London + New York</option></select></div>
            <div className="setting-row"><div><b>Signal notifications</b><small>In-app notification preference</small></div><button className={alerts?"toggle on":"toggle"} onClick={()=>setAlerts(!alerts)}><i/></button></div>
          </section>
          <section className="section-card"><div className="section-head"><div><h2>Safety limits</h2><p>Current FBM baseline</p></div><ShieldCheck size={18}/></div><div className="limit-row"><span>Maximum losing trades per day</span><b>2</b></div><div className="limit-row"><span>Minimum reward-to-risk</span><b>1.5 : 1</b></div><div className="limit-row"><span>Concurrent trades per instrument</span><b>1</b></div></section>
        </div>}
        <footer><span>FBM ROBOT <b>v0.1.0 preview</b></span><span><CircleHelp size={13}/> Companion app prototype</span></footer>
      </main>
    </div>
    {notice && <div className="toast">{notice}</div>}
  </div>;
}

function Stat({icon:Icon,label,value,sub}) { return <div className="stat-card"><div className="stat-top"><span>{label}</span><Icon size={17}/></div><strong>{value}</strong><small>{sub}</small></div>; }
function MarketRow({item:s}) { return <div className="market-row"><div className="symbol-icon">{s.symbol.slice(0,1)}</div><div className="market-name"><b>{s.symbol}</b><small>{s.label}</small></div><span className="asset-type">{s.group}</span><div className="market-price"><b>{s.price}</b><small className={s.up?"positive":"negative"}>{s.up?<ArrowUpRight size={12}/>:<ArrowDownRight size={12}/>} {s.change}</small></div></div>; }

createRoot(document.getElementById("root")).render(<App/>);
