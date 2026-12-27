"use client";
import { useState, useSyncExternalStore } from "react";
import { calculatePressure, fromHpa, pressureUnits, type PressureUnit, type Reading, type Point } from "@/lib/pressureCalculator";

const example: Reading[] = [
  { id: 1, value: "1018", unit: "hPa", timestamp: "2026-01-05T08:00" },
  { id: 2, value: "1014", unit: "mbar", timestamp: "2026-01-05T14:00" },
  { id: 3, value: "1010", unit: "hPa", timestamp: "2026-01-05T20:00" },
  { id: 4, value: "1015", unit: "hPa", timestamp: "2026-01-06T08:00" },
];
const blank = (id: number): Reading => ({ id, value: "", unit: "hPa", timestamp: "" });
const inputStyle = "mt-1 w-full min-w-0 rounded-lg border border-[#a5a0be]/60 bg-bg px-3 py-2 text-base text-text focus-visible:outline-2 focus-visible:outline-accent";
const buttonStyle = "rounded-lg border border-[#a5a0be]/60 px-3 py-2 font-semibold text-text focus-visible:outline-2 focus-visible:outline-accent hover:border-accent";
const num = (n: number, digits = 2) => new Intl.NumberFormat("en-US", { maximumFractionDigits: digits }).format(Math.abs(n) < 0.0000001 ? 0 : n);
const signed = (n: number, digits = 2) => `${n > 0.0000001 ? "+" : ""}${num(n,digits)}`;
const direction = (n: number) => Math.abs(n) < 0.0000001 ? "Unchanged" : n > 0 ? "Rising" : "Falling";
const timestampLabel = (p: Point) => p.time === null ? "Not supplied" : p.timestamp.replace("T", " ") + " UTC";

const mobileQuery = "(max-width: 640px)";
function subscribeMobile(callback: () => void) {
  const mq = window.matchMedia(mobileQuery);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}
const isMobile = () => window.matchMedia(mobileQuery).matches;
const desktopServer = () => false;

function PressureGraph({ points, timed, unit, selected, select }: { points: Point[]; timed: boolean; unit: PressureUnit; selected: number; select: (id: number) => void }) {
  const mobile=useSyncExternalStore(subscribeMobile,isMobile,desktopServer);
  const W=mobile?340:720, H=250, L=mobile?57:67, R=mobile?15:25, T=20, B=51;
  const values=points.map(p=>fromHpa(p.hpa,unit));
  const min=Math.min(...values),max=Math.max(...values);
  const pad=Math.max((max-min)*.12,unit==="inHg"?0.03:1);
  const lo=Math.max(0,min-pad),hi=max+pad;
  const first=points[0].time ?? 0,last=points.at(-1)?.time ?? 0;
  const positions=points.map((p,i)=>({
    x:L+((points.length===1?.5:timed?(p.time!-first)/(last-first):i/(points.length-1)))*(W-L-R),
    y:T+(hi-values[i])/(hi-lo)*(H-T-B), p, value:values[i]
  }));
  const active=positions.find(p=>p.p.id===selected) ?? positions.at(-1)!;
  return <figure className="mt-6 rounded-xl border border-[#a5a0be]/35 bg-bg/60 p-3 sm:p-5" aria-labelledby="graph-title">
    <div className="flex flex-wrap items-baseline justify-between gap-2">
      <h3 id="graph-title" className="font-semibold text-text">Pressure over {timed?"time":"reading order"}</h3>
      <span className="text-xs text-text-muted">Auto-scaled vertical axis · {unit}</span>
    </div>
    <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 block h-auto w-full text-text" aria-label="Interactive pressure line graph; equivalent readings in the table below." role="group">
      {[0,.25,.5,.75,1].map(f=>{ const y=T+f*(H-T-B); return <g key={f}><line x1={L} x2={W-R} y1={y} y2={y} stroke="currentColor" opacity=".14"/><text x={L-8} y={y+4} textAnchor="end" fontSize="12" fill="currentColor">{num(hi-f*(hi-lo),unit==="inHg"?3:2)}</text></g>;})}
      <line x1={L} y1={H-B} x2={W-R} y2={H-B} stroke="currentColor" opacity=".4"/>
      <polyline points={positions.map(p=>`${p.x},${p.y}`).join(" ")} fill="none" stroke="#7662df" strokeWidth="3" strokeLinejoin="round"/>
      <line x1={active.x} x2={active.x} y1={active.y} y2={H-B} stroke="#7662df" strokeWidth="1.5" strokeDasharray="4 4"/>
      {positions.map((point,i)=><g key={point.p.id} role="button" tabIndex={0} aria-label={`Reading ${i+1}, ${num(point.value,3)} ${unit}, ${timestampLabel(point.p)}`} aria-pressed={point.p.id===active.p.id} onClick={()=>select(point.p.id)} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();select(point.p.id);}}} className="cursor-pointer focus-visible:outline-2 focus-visible:outline-accent">
        <circle cx={point.x} cy={point.y} r={mobile?22:15} fill="transparent"/>
        <circle cx={point.x} cy={point.y} r={point.p.id===active.p.id?7:4.5} fill={point.p.id===active.p.id?"#7662df":"#ffffff"} stroke="#7662df" strokeWidth="2"/>
      </g>)}
      <text x={L} y={H-24} textAnchor="start" fontSize="12" fill="currentColor">{timed?"0 h":"First reading"}</text>
      <text x={W-R} y={H-24} textAnchor="end" fontSize="12" fill="currentColor">{timed?`${num((last-first)/3600000)} h`:"Last reading"}</text>
      <text x={(L+W-R)/2} y={H-6} textAnchor="middle" fontSize="12" fill="currentColor">{timed?"Hours since first reading (UTC)":"Entry order, not elapsed time"}</text>
    </svg>
    <figcaption className="rounded-lg bg-accent/10 p-3 text-sm text-text" aria-live="polite">
      <strong>Selected reading: {num(active.value,unit==="inHg"?3:2)} {unit}</strong> · {timestampLabel(active.p)}. Lines connect observations; pressure between them is unknown.
    </figcaption>
  </figure>;
}

export default function PressureCalculator() {
  const [rows,setRows]=useState<Reading[]>(example);
  const [sample,setSample]=useState(true);
  const [displayUnit,setDisplayUnit]=useState<PressureUnit>("hPa");
  const [selected,setSelected]=useState(4);
  const result=calculatePressure(rows);
  const {points,invalidIds,timed,complete,change,hours,meanRate,exact24HourChange}=result;
  const display=(value:number)=>num(fromHpa(value,displayUnit),displayUnit==="inHg"?3:2);
  const update=(id:number,p:Partial<Reading>)=>{setRows(current=>current.map(row=>row.id===id?{...row,...p}:row));setSample(false);};
  const reset=()=>{setRows([blank(1),blank(2)]);setSample(false);setSelected(2);};
  const load=()=>{setRows(example);setSample(true);setSelected(4);setDisplayUnit("hPa");};
  const add=()=>{setRows(current=>[...current,blank(Math.max(...current.map(r=>r.id))+1)]);setSample(false);};
  const remove=(id:number)=>{setRows(current=>current.filter(r=>r.id!==id));setSample(false);};
  return <section className="glass-card rounded-2xl p-4 sm:p-7" aria-labelledby="calculator-title">
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div><h2 id="calculator-title" className="font-display text-2xl text-text">Explore your pressure readings</h2><p className="mt-2 text-sm text-text-muted">Enter 2–12 readings from the same location, altitude, pressure type and source. No symptom or location information needed.</p></div>
      <div className="flex flex-wrap gap-2"><button type="button" className={buttonStyle} onClick={load}>Load example</button><button type="button" className={buttonStyle} onClick={reset}>Clear readings</button></div>
    </div>
    {sample&&<p className="mt-4 rounded-lg border border-accent/30 bg-accent/10 p-3 text-sm text-text"><strong>Worked example · fictional weather data.</strong> Pressure falls 8 hPa, then rises 5 hPa; the first-to-last change is −3 hPa over exactly 24 hours. Edit any reading to try your own.</p>}
    <div className="mt-5 space-y-3">
      {rows.map((r,i)=><fieldset key={r.id} className="rounded-xl border border-[#a5a0be]/35 p-3 sm:p-4">
        <legend className="px-1 text-sm font-semibold text-text">Reading {i+1}</legend>
        <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_105px_minmax(0,1.5fr)_auto] items-end">
          <label className="min-w-0 text-sm text-text">Pressure<input className={inputStyle} type="text" inputMode="decimal" maxLength={14} placeholder="1013.25" value={r.value} aria-invalid={r.value!==""&&invalidIds.includes(r.id)} onChange={e=>update(r.id,{value:e.target.value})}/></label>
          <label className="min-w-0 text-sm text-text">Unit<select className={inputStyle} value={r.unit} onChange={e=>update(r.id,{unit:e.target.value as PressureUnit})}>{pressureUnits.map(u=><option key={u}>{u}</option>)}</select></label>
          <label className="min-w-0 text-sm text-text">Timestamp (UTC, optional)<input className={inputStyle} type="datetime-local" value={r.timestamp} onChange={e=>update(r.id,{timestamp:e.target.value})}/></label>
          <button type="button" disabled={rows.length<=2} className={buttonStyle+" disabled:opacity-40 disabled:cursor-not-allowed"} aria-label={`Remove reading ${i+1}`} onClick={()=>remove(r.id)}>Remove</button>
        </div>
        {r.value!==""&&invalidIds.includes(r.id)&&<p className="mt-2 text-sm font-medium text-text">Enter a positive atmospheric pressure up to 2,000 hPa equivalent. Check the unit.</p>}
      </fieldset>)}
      <button type="button" className={buttonStyle+" disabled:opacity-40"} disabled={rows.length>=12} onClick={add}>+ Add a reading</button>
    </div>
    <div className="mt-6 flex flex-wrap items-end justify-between gap-3"><h3 className="font-display text-xl text-text">Your results</h3><label className="text-sm text-text">Display unit<select className={inputStyle} value={displayUnit} onChange={e=>setDisplayUnit(e.target.value as PressureUnit)}>{pressureUnits.map(u=><option key={u}>{u}</option>)}</select></label></div>
    {!complete?<p role="status" className="mt-3 rounded-lg bg-accent/10 p-3 text-sm text-text">Enter valid values for every reading to compare them. Remove any spare reading you do not need.</p>:<>
      <div className="mt-3 grid gap-3 sm:grid-cols-3" aria-live="polite">
        <div className="rounded-xl border border-[#a5a0be]/35 p-4"><p className="text-sm text-text-muted">First to last</p><p className="mt-1 text-2xl font-bold text-text">{signed(fromHpa(change!,displayUnit),displayUnit==="inHg"?3:2)} <small className="text-sm">{displayUnit}</small></p><p className="mt-1 text-sm text-text">{direction(change!)}{hours!==null?` over ${num(hours)} h`:" in entered order"}</p></div>
        <div className="rounded-xl border border-[#a5a0be]/35 p-4"><p className="text-sm text-text-muted">Average rate</p><p className="mt-1 text-2xl font-bold text-text">{meanRate===null?"—":signed(fromHpa(meanRate,displayUnit),displayUnit==="inHg"?4:3)} {meanRate!==null&&<small className="text-sm">{displayUnit}/h</small>}</p><p className="mt-1 text-sm text-text">Net change divided by elapsed hours</p></div>
        <div className="rounded-xl border border-[#a5a0be]/35 p-4"><p className="text-sm text-text-muted">Latest 24-hour change</p><p className="mt-1 text-2xl font-bold text-text">{exact24HourChange===null?"—":signed(fromHpa(exact24HourChange,displayUnit),displayUnit==="inHg"?3:2)} {exact24HourChange!==null&&<small className="text-sm">{displayUnit}</small>}</p><p className="mt-1 text-sm text-text">{exact24HourChange===null?"Needs a reading exactly 24 h before the latest one.":"Exact 24-hour observation pair."}</p></div>
      </div>
      {!timed&&<p className="mt-3 text-sm text-text-muted">For rates and a true time-scaled chart, give every reading a different, valid UTC timestamp. Until then, values are displayed in entered order; no time interval or 24-hour change is assumed.</p>}
      {timed&&<p className="mt-3 text-sm text-text-muted">Readings are sorted by timestamp for the calculations and graph. Use UTC for all times, rather than mixing time zones.</p>}
      <PressureGraph points={points} timed={timed} unit={displayUnit} selected={selected} select={setSelected}/>
      <p className="mt-4 text-xs text-text-muted sm:hidden">Swipe the table horizontally to see every converted value.</p>
      <div className="mt-2 overflow-x-auto rounded-lg border border-[#a5a0be]/35">
        <table className="w-full min-w-[400px] text-left text-sm text-text">
          <caption className="px-3 py-2 text-left font-semibold">Reading details and equivalent pressures</caption>
          <thead className="bg-accent/10"><tr><th scope="col" className="p-3">Reading</th><th scope="col" className="p-3">Timestamp</th><th scope="col" className="p-3">hPa / mbar</th><th scope="col" className="p-3">inHg</th><th scope="col" className="p-3">Change ({displayUnit})</th></tr></thead>
          <tbody>{points.map((p,i)=><tr key={p.id} className="border-t border-[#a5a0be]/25"><th scope="row" className="p-3"><button type="button" className="font-semibold underline focus-visible:outline-2 focus-visible:outline-accent" onClick={()=>setSelected(p.id)}>{i+1}</button></th><td className="p-3 whitespace-nowrap">{timestampLabel(p)}</td><td className="p-3">{num(p.hpa)}</td><td className="p-3">{num(fromHpa(p.hpa,"inHg"),3)}</td><td className="p-3">{i===0?"—":`${signed(fromHpa(p.hpa-points[i-1].hpa,displayUnit),displayUnit==="inHg"?3:2)} ${displayUnit}`}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-text-muted">Observed range: {display(Math.min(...points.map(p=>p.hpa)))}–{display(Math.max(...points.map(p=>p.hpa)))} {displayUnit}. Numbers are converted before rounding. A pressure change is not a migraine risk score.</p>
    </>}
    <p className="mt-5 text-xs text-text-muted">Calculations run in this browser without an account or weather request. The calculator does not save or submit the readings; clearing or refreshing the page resets them. Existing website analytics are outside this calculator.</p>
  </section>;
}
