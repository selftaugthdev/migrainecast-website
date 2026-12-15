"use client";

import { useState } from "react";

type Row = { id: number; kind: "Migraine day" | "Symptom-free day"; anchor: string; earlier: string; later: string };
const sample: Row[] = [
  { id: 1, kind: "Migraine day", anchor: "Mon 18:00", earlier: "1018", later: "1012" },
  { id: 2, kind: "Symptom-free day", anchor: "Thu 18:00", earlier: "1019", later: "1013" },
  { id: 3, kind: "Symptom-free day", anchor: "Sat 18:00", earlier: "1015", later: "1016" },
];
const blank = (id: number, kind: Row["kind"]): Row => ({ id, kind, anchor: "", earlier: "", later: "" });

function change(row: Row): string {
  if (!row.earlier.trim() || !row.later.trim()) return "Awaiting readings";
  const values = [Number(row.earlier), Number(row.later)];
  if (values.some((n) => !Number.isFinite(n) || n <= 0)) return "Enter valid hPa readings";
  const delta = Number((values[1] - values[0]).toFixed(2));
  if (!Number.isFinite(delta)) return "Enter valid hPa readings";
  if (delta === 0) return "No change at these two times";
  return `${delta < 0 ? "Fell" : "Rose"} ${Math.abs(delta)} hPa`;
}

export default function PressureJournal() {
  const [rows, setRows] = useState(sample);
  const [isSample, setSample] = useState(true);
  const [status, setStatus] = useState("");
  const inputStyle = "mt-1 w-full min-w-0 rounded-lg border border-white/20 bg-slate-950/20 px-3 py-2 text-text focus-visible:outline-2 focus-visible:outline-accent";
  const buttonStyle = "rounded-lg border border-white/20 px-3 py-2 font-semibold text-text focus-visible:outline-2 focus-visible:outline-accent";
  const addRow = () => setRows((current) => [...current, blank(Math.max(0, ...current.map((r) => r.id)) + 1, "Symptom-free day")]);

  function update(id: number, values: Partial<Row>) {
    setRows((current) => current.map((row) => row.id === id ? { ...row, ...values } : row));
    setStatus("");
  }

  async function copy() {
    const header = isSample ? "Pressure journal comparison (fictional example)" : "Pressure journal comparison (personal)";
    const summary = rows.map((row) => `${row.kind} · ${row.anchor || "Time not recorded"} · 12h earlier: ${row.earlier || "not recorded"} hPa · at comparison time: ${row.later || "not recorded"} hPa · ${change(row)}`);
    try {
      await navigator.clipboard.writeText([header, ...summary, "Observations only; a change does not establish a cause."].join("\n"));
      setStatus("Copied. Check what it contains before sharing.");
    } catch {
      setStatus("Could not copy. You can still select and copy the readings manually.");
    }
  }

  return (
    <section className="glass-card rounded-2xl p-4 sm:p-7" aria-labelledby="worksheet">
      <h2 id="worksheet" className="font-display text-2xl text-text">Your comparison worksheet</h2>
      <p className="mt-2 text-sm text-text-muted">No account. Entries stay in this tab, aren’t sent to us, and are cleared on refresh. Use the same 12-hour window for every entry.</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" className={buttonStyle} onClick={() => { setRows(sample); setSample(true); setStatus(""); }}>Load example</button>
        <button type="button" className={buttonStyle} onClick={() => { setRows([blank(1, "Migraine day"), blank(2, "Symptom-free day")]); setSample(false); setStatus(""); }}>Start my comparison</button>
      </div>
      {isSample && <p className="my-4 rounded-lg border border-accent/30 bg-accent/10 p-3 text-sm text-text"><strong>Fictional example.</strong> Pressure fell 6 hPa on Monday and Thursday. Monday had symptoms and Thursday didn’t. The same change showed up on both kinds of days. Select “Start my comparison” to enter your own readings.</p>}
      <div className="mt-5 space-y-4">
        {rows.map((row, i) => (
          <fieldset key={row.id} disabled={isSample} className="rounded-xl border border-white/15 p-3 sm:p-4">
            <legend className="px-1 text-sm font-semibold text-text">Entry {i + 1}</legend>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <label className="text-sm text-text">Day type<select className={inputStyle} value={row.kind} onChange={(e) => update(row.id, { kind: e.target.value as Row["kind"] })}><option>Migraine day</option><option>Symptom-free day</option></select></label>
              <label className="text-sm text-text">Local date and time<input className={inputStyle} value={row.anchor} placeholder="e.g. 15 Dec 18:00" maxLength={40} onChange={(e) => update(row.id, { anchor: e.target.value })} /></label>
              <label className="text-sm text-text">12h earlier (hPa)<input className={inputStyle} type="number" step="any" inputMode="decimal" value={row.earlier} onChange={(e) => update(row.id, { earlier: e.target.value })} /></label>
              <label className="text-sm text-text">At comparison time (hPa)<input className={inputStyle} type="number" step="any" inputMode="decimal" value={row.later} onChange={(e) => update(row.id, { later: e.target.value })} /></label>
            </div>
            <p className="mt-3 text-sm font-semibold text-text" aria-live="polite">{change(row)}</p>
          </fieldset>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {!isSample && rows.length < 20 && <button type="button" className={buttonStyle} onClick={addRow}>Add a day</button>}
        <button type="button" className={buttonStyle} onClick={copy}>Copy comparison</button>
      </div>
      <p className="mt-2 text-sm text-text-muted" role="status">{status}</p>
    </section>
  );
}
