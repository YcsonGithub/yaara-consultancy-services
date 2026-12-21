"use client";
import { useSyncExternalStore, useMemo, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight, Info } from "lucide-react";
// ---- Types ----
type DeadlineType = "GST" | "TDS" | "ITR" | "ROC" | "Advance Tax";

type Deadline = {
  date: Date;
  title: string;
  type: DeadlineType;
  note?: string;
};

const TYPES: DeadlineType[] = ["GST", "TDS", "ITR", "ROC", "Advance Tax"];

// ---- Hydration-safe date hook ----
// Server render returns null; client renders the real Date only after hydration.
function subscribeNoop() {
  return () => {};
}
let clientNow: Date | null = null;
function getClientNow() {
  if (!clientNow) clientNow = new Date();
  return clientNow;
}
function getServerNow(): Date | null {
  return null;
}

// ---- Deadline generation ----
function fyCode(startYear: number) {
  return `FY ${startYear}-${String(startYear + 1).slice(-2)}`;
}

function generateDeadlines(now: Date): Deadline[] {
  const out: Deadline[] = [];
  const windowStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const windowEnd = new Date(
    now.getFullYear(),
    now.getMonth() + 13,
    now.getDate()
  );

  // Current FY start (April of current or previous year)
  const currentFYStart =
    now.getMonth() >= 3 ? now.getFullYear() : now.getFullYear() - 1;

  // 1. Monthly GSTR-3B (20th) and TDS payment (7th) — for each month in window
  for (let i = 0; i < 14; i++) {
    const m = new Date(windowStart.getFullYear(), windowStart.getMonth() + i, 1);
    const yr = m.getFullYear();
    const mo = m.getMonth();
    out.push({
      date: new Date(yr, mo, 20),
      title: "GSTR-3B filing",
      type: "GST",
      note: "Monthly summary return",
    });
    out.push({
      date: new Date(yr, mo, 7),
      title: "TDS payment",
      type: "TDS",
      note: "Monthly tax deposit (challan)",
    });
  }

  // 2. TDS quarterly returns — generate for FY-1, FY, FY+1 (some fall in window)
  for (let fy = currentFYStart - 1; fy <= currentFYStart + 1; fy++) {
    out.push({
      date: new Date(fy, 6, 31),
      title: "TDS Q1 return — Form 24Q",
      type: "TDS",
      note: `${fyCode(fy)} · Apr–Jun`,
    });
    out.push({
      date: new Date(fy, 9, 31),
      title: "TDS Q2 return — Form 24Q",
      type: "TDS",
      note: `${fyCode(fy)} · Jul–Sep`,
    });
    out.push({
      date: new Date(fy + 1, 0, 31),
      title: "TDS Q3 return — Form 24Q",
      type: "TDS",
      note: `${fyCode(fy)} · Oct–Dec`,
    });
    out.push({
      date: new Date(fy + 1, 4, 31),
      title: "TDS Q4 return — Form 24Q",
      type: "TDS",
      note: `${fyCode(fy)} · Jan–Mar`,
    });
  }

  // 3. Advance tax — 4 instalments per FY
  for (let fy = currentFYStart - 1; fy <= currentFYStart + 1; fy++) {
    out.push({
      date: new Date(fy, 5, 15),
      title: "Advance tax — 1st instalment (15%)",
      type: "Advance Tax",
      note: fyCode(fy),
    });
    out.push({
      date: new Date(fy, 8, 15),
      title: "Advance tax — 2nd instalment (45%)",
      type: "Advance Tax",
      note: fyCode(fy),
    });
    out.push({
      date: new Date(fy, 11, 15),
      title: "Advance tax — 3rd instalment (75%)",
      type: "Advance Tax",
      note: fyCode(fy),
    });
    out.push({
      date: new Date(fy + 1, 2, 15),
      title: "Advance tax — 4th instalment (100%)",
      type: "Advance Tax",
      note: fyCode(fy),
    });
  }

  // 4. ITR deadlines (for FY ending previous March) — 31 Jul, 31 Oct, 30 Nov
  for (let yr = now.getFullYear() - 1; yr <= now.getFullYear() + 1; yr++) {
    out.push({
      date: new Date(yr, 6, 31),
      title: "ITR — Individuals (ITR-1 / ITR-2 / ITR-3)",
      type: "ITR",
      note: `For FY ${yr - 1}-${String(yr).slice(-2)}`,
    });
    out.push({
      date: new Date(yr, 9, 31),
      title: "ITR — Businesses (audit cases u/s 44AB)",
      type: "ITR",
      note: `For FY ${yr - 1}-${String(yr).slice(-2)}`,
    });
    out.push({
      date: new Date(yr, 10, 30),
      title: "ITR — Transfer pricing cases",
      type: "ITR",
      note: `For FY ${yr - 1}-${String(yr).slice(-2)}`,
    });
  }

  // 5. GSTR-9 annual — 31 Dec (for previous FY)
  for (let yr = now.getFullYear() - 1; yr <= now.getFullYear() + 1; yr++) {
    out.push({
      date: new Date(yr, 11, 31),
      title: "GSTR-9 — Annual return",
      type: "GST",
      note: `For FY ${yr - 1}-${String(yr).slice(-2)}`,
    });
  }

  // 6. ROC filings — AOC-4 (~30 Sep), MGT-7 (~29 Nov)
  for (let yr = now.getFullYear() - 1; yr <= now.getFullYear() + 1; yr++) {
    out.push({
      date: new Date(yr, 8, 30),
      title: "ROC AOC-4 — Financial statements",
      type: "ROC",
      note: `For FY ${yr - 1}-${String(yr).slice(-2)}`,
    });
    out.push({
      date: new Date(yr, 10, 29),
      title: "ROC MGT-7 — Annual return",
      type: "ROC",
      note: `For FY ${yr - 1}-${String(yr).slice(-2)}`,
    });
  }

  // Dedupe by date+title, filter to window, sort ascending
  const seen = new Set<string>();
  const unique = out.filter((d) => {
    const k = `${d.date.toISOString()}|${d.title}`;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });

  return unique
    .filter((d) => d.date >= windowStart && d.date <= windowEnd)
    .sort((a, b) => a.date.getTime() - b.date.getTime());
}

// ---- Date helpers ----
const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const MONTH_SHORT = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];
const DOW_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function daysUntil(target: Date, now: Date) {
  const t = startOfDay(target).getTime();
  const n = startOfDay(now).getTime();
  return Math.round((t - n) / 86400000);
}



export function ComplianceCalendarFull() {
  const now = useSyncExternalStore(subscribeNoop, getClientNow, getServerNow);
  const [filter,setFilter] = useState<DeadlineType | "All">("All");
  const [offset,setOffset] = useState(0);
  const [selectedDay,setSelectedDay] = useState<number | null>(null);
  const all = useMemo(() => now ? generateDeadlines(now) : [], [now]);
  if (!now) return <div className="design-wrap editorial-section" role="status">Preparing your planner…</div>;
  const month = new Date(now.getFullYear(),now.getMonth()+offset,1);
  const monthItems = all.filter(d=>d.date.getMonth()===month.getMonth()&&d.date.getFullYear()===month.getFullYear()&&(filter==="All"||d.type===filter));
  const items = selectedDay === null ? monthItems : monthItems.filter(d=>d.date.getDate()===selectedDay);
  const days = new Date(month.getFullYear(),month.getMonth()+1,0).getDate();
  function changeMonth(delta:number){setOffset(o=>Math.max(0,Math.min(11,o+delta)));setSelectedDay(null);}
  return <section className="editorial-section"><div className="design-wrap">
    <div className="calendar-heading"><div><span className="design-kicker">YOUR MONTH, AT A GLANCE</span><h2 aria-live="polite">{MONTH_NAMES[month.getMonth()]} <em>{month.getFullYear()}</em></h2></div><div className="calendar-navigation"><button type="button" onClick={()=>changeMonth(-1)} disabled={offset===0} aria-label="Previous month"><ChevronLeft size={19}/></button><button type="button" onClick={()=>{setOffset(0);setSelectedDay(null);}}>This month</button><button type="button" onClick={()=>changeMonth(1)} disabled={offset===11} aria-label="Next month"><ChevronRight size={19}/></button></div></div>
    <div className="calendar-filters" role="group" aria-label="Filter filing categories">{(["All",...TYPES] as const).map(type=><button type="button" key={type} aria-pressed={filter===type} onClick={()=>{setFilter(type);setSelectedDay(null);}}>{type}</button>)}</div>
    <div className="calendar-board"><div className="calendar-month"><div className="calendar-weekdays">{DOW_SHORT.map(day=><span key={day}>{day}</span>)}</div><div className="calendar-days">{Array.from({length:month.getDay()},(_,i)=><span key={`blank-${i}`} />)}{Array.from({length:days},(_,i)=>{const day=i+1;const count=monthItems.filter(d=>d.date.getDate()===day).length;const today=day===now.getDate()&&offset===0;return <button type="button" key={day} onClick={()=>setSelectedDay(selectedDay===day?null:day)} aria-pressed={selectedDay===day} aria-label={`${MONTH_NAMES[month.getMonth()]} ${day}, ${count} indicative filing dates`} aria-current={today?"date":undefined} className={count?"has-dates":""}><span>{day}</span>{count>0&&<small>{count}<span className="sr-only"> dates</span></small>}</button>;})}</div><p className="design-note mt-6">Select a day to see its entries. Highlighted days have indicative filing dates.</p></div>
    <div className="calendar-agenda"><div className="calendar-agenda-heading"><span className="design-kicker">{selectedDay===null?"THIS MONTH":`${MONTH_SHORT[month.getMonth()]} ${selectedDay}`}</span><p role="status">{items.length} {items.length===1?"entry":"entries"}{filter!=="All"?` / ${filter}`:""}</p>{selectedDay!==null&&<button type="button" onClick={()=>setSelectedDay(null)}>Show whole month</button>}</div>{items.length? <ul>{items.map((d,i)=><li key={`${d.title}-${i}`}><div className="agenda-date"><strong>{String(d.date.getDate()).padStart(2,"0")}</strong><span>{MONTH_SHORT[d.date.getMonth()]}</span></div><div><span className="design-kicker">{d.type}</span><h3>{d.title}</h3>{d.note&&<p>{d.note}</p>}<small>{daysUntil(d.date,now)<0?"Past reference date":daysUntil(d.date,now)===0?"Today":`In ${daysUntil(d.date,now)} days`}</small></div></li>)}</ul>:<div className="calendar-empty"><CalendarDays size={30}/><h3>No entries here.</h3><p>Choose another day or filing category.</p></div>}</div></div>
    <div className="calendar-notice"><Info size={20}/><p>This planner uses indicative dates for common cases, not a live government feed. Extensions, registrations, schemes and business circumstances can change the dates that apply. Confirm the applicable deadline before relying on an entry.</p></div>
  </div></section>;
}
