import React, { useEffect, useMemo, useRef, useState } from 'react';
import type { DayEntry, SlotName, ActivityItem } from './calendar.data';

/* ------------------------------ helpers ------------------------------ */
const startTimeStr = (t: string) => (t.includes('-') ? t.split('-')[0] : t);
const compareTime = (a: string, b: string) => startTimeStr(a).localeCompare(startTimeStr(b));
const mergeSlots = (slots: Record<SlotName, ActivityItem[]>) => {
  const order: SlotName[] = ['morning','day','evening','night'];
  let out: ActivityItem[] = [];
  for (const k of order) out = out.concat((slots[k] || []).slice().sort((a,b)=>compareTime(a.time,b.time)));
  return out; // compact build; dedupe omitted by design
};
const shortDate = (iso: string) => {
  const d = new Date(iso + 'T00:00:00');
  return `${d.toLocaleDateString(undefined, { weekday:'short' })} ${d.getDate()}`;
};
const longDate = (iso: string) => {
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString(undefined, { weekday:'long', month:'short', day:'numeric', year:'numeric' });
};

/* ------------------------------ unified image pool ------------------------------ */
/* All Pexels images you shared (retina-friendly width) */
const USER_IMAGES: string[] = [
  "https://images.pexels.com/photos/40815/youth-active-jump-happy-40815.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/296301/pexels-photo-296301.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/1472887/pexels-photo-1472887.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/262524/pexels-photo-262524.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/386024/pexels-photo-386024.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/547116/pexels-photo-547116.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/347135/pexels-photo-347135.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/1543756/pexels-photo-1543756.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/2158963/pexels-photo-2158963.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/294674/pexels-photo-294674.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/445849/pexels-photo-445849.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/1752502/pexels-photo-1752502.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/863926/pexels-photo-863926.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/2270328/pexels-photo-2270328.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/1174746/pexels-photo-1174746.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/172484/pexels-photo-172484.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/33968347/pexels-photo-33968347.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/33971136/pexels-photo-33971136.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/1620416/pexels-photo-1620416.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/33962881/pexels-photo-33962881.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/33962885/pexels-photo-33962885.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/33951897/pexels-photo-33951897.jpeg?auto=compress&cs=tinysrgb&w=800",
];
const dedupe = (arr: string[]) => Array.from(new Set(arr));
const poolFor = (_name: string) => dedupe(USER_IMAGES); // unified pool for all activities

/* deterministic per-day rotation so days look different but stable */
const hashStr = (s: string) => {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
};
function rotate<T>(arr: T[], n: number): T[] {
  if (!arr.length) return arr;
  const r = ((n % arr.length) + arr.length) % arr.length;
  return arr.slice(r).concat(arr.slice(0, r));
}
/** If an activity supplies images, use them; else use the unified pool rotated by date */
const imagesForDay = (name: string, isoDate: string, provided?: string[]) => {
  if (provided && provided.length) return provided;
  const base = poolFor(name);
  const seed = hashStr(`${isoDate}|${name}`);
  return rotate(base, seed % Math.max(1, base.length));
};

/* --------------------------- More Dates overlay --------------------------- */
const MoreDatesModal: React.FC<{
  days: DayEntry[];
  onClose: () => void;
  onPick: (iso: string) => void;
}> = ({ days, onClose, onPick }) => {
  const base = days.length
    ? days.map(d => new Date(d.date + 'T00:00:00')).sort((a,b)=>a.getTime()-b.getTime())[0]
    : new Date();
  const start = new Date(Math.max(base.getTime(), Date.now()));

  const grid: string[] = [];
  for (let i=0;i<14;i++){ const d=new Date(start); d.setDate(start.getDate()+i); grid.push(d.toISOString().slice(0,10)); }

  const byISO = new Map(days.map(d=>[d.date, d]));
  const count = (day?: DayEntry) => day
    ? day.slots.morning.length + day.slots.day.length + day.slots.evening.length + day.slots.night.length
    : 0;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-5"
      onClick={(e)=>{ if(e.target===e.currentTarget) onClose(); }}
      role="dialog"
      aria-modal="true"
      aria-label="Choose a date in the next two weeks"
    >
      <div className="w-[760px] max-w-full rounded-[18px] border border-[#ffe0c2] bg-white shadow-[0_30px_80px_rgba(0,0,0,0.25)] overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#ffe0c2] bg-gradient-to-b from-[#fff9f4] to-white">
          <div className="font-mobiletitle">2 Week Calender</div>
          <button
            className="rounded-lg border border-[#ffe0c2] bg-white px-3 py-1.5 text-sm"
            onClick={onClose}
          >
            Close
          </button>
        </div>

        {/* Helper note */}
        <div className="px-5 pt-3 text-sm text-[#667085]">
          We publish activities two weeks ahead—check back later for more ✨
        </div>

        <div className="p-4 grid grid-cols-7 gap-2">
          {grid.map(iso=>{
            const d = new Date(iso+'T00:00:00');
            const day = byISO.get(iso);
            const n = count(day);
            return (
              <button
                key={iso}
                className="rounded-xl border border-[#eee] p-2 text-left hover:border-zostel-600 transition focus:outline-none focus:ring-2 focus:ring-zostel-600"
                onClick={()=>{ onPick(iso); onClose(); }}
                aria-label={`${d.toLocaleDateString(undefined,{weekday:'long', month:'long', day:'numeric'})}: ${n>0 ? `${n} activities available` : 'No activities yet'}`}
              >
                <div className="text-sm font-semibold">
                  {d.toLocaleDateString(undefined,{weekday:'short'})} {d.getDate()}
                </div>
                <div className="text-xs text-[#667085] mt-1">
                  {n>0 ? `${n} activities · tap to view` : 'No activities yet'}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* ------------------------------ Lightbox ------------------------------ */
const Lightbox: React.FC<{ images: string[]; onClose:()=>void }> = ({ images, onClose }) => {
  const [idx,setIdx]=useState(0);
  if(!images.length) return null;
  return (
    <div className="fixed inset-0 z-[60] bg-black/70 flex items-center justify-center"
         onClick={(e)=>{ if(e.target===e.currentTarget) onClose(); }}>
      <div className="relative w-[860px] max-w-[90vw]">
        <img key={idx} src={images[idx]} alt="" className="w-full h-auto rounded-[12px]" />
        <button className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 rounded-full px-3 py-1"
                onClick={()=>setIdx((i)=>(i-1+images.length)%images.length)}>‹</button>
        <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 rounded-full px-3 py-1"
                onClick={()=>setIdx((i)=>(i+1)%images.length)}>›</button>
        <div className="mt-2 flex justify-center gap-1.5">
          {images.map((_,i)=>(<span key={i} className={`w-2 h-2 rounded-full ${i===idx?'bg-white':'bg-white/50'}`} />))}
        </div>
      </div>
    </div>
  );
};

/* ---------------------------- See more modal ---------------------------- */
const SeeMoreModal: React.FC<{ day: DayEntry; onClose:()=>void }> = ({ day, onClose }) => {
  // flat list for preview control
  const flat = useMemo(()=>{
    const out: {grp:SlotName; item:ActivityItem}[] = [];
    (['morning','day','evening','night'] as SlotName[]).forEach(g=>{
      (day.slots[g]||[]).slice().sort((a,b)=>compareTime(a.time,b.time)).forEach(it=>out.push({grp:g,item:it}));
    });
    return out;
  }, [day]);

  const [previewIdx, setPreviewIdx] = useState(0);
  const item = flat[previewIdx]?.item;
  const imgs = imagesForDay(item?.name || '', day.date, item?.images);
  const priceType = item?.priceType;                 // "FREE" | "PAID_ON_SITE" | undefined
  const price = typeof item?.price==='number' ? item!.price : undefined;
  const priceLabel = priceType==='FREE' ? 'Free' :
    (priceType==='PAID_ON_SITE' && typeof price==='number' ? `₹${price.toLocaleString('en-IN')}` : undefined);
  const meetPoint = item?.meetPoint;
  const spotsLeft = typeof item?.spotsLeft==='number' ? item!.spotsLeft : undefined;
  const isSoldOut = spotsLeft===0;

  const [lbOpen,setLbOpen]=useState(false);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-5"
         onClick={(e)=>{ if(e.target===e.currentTarget) onClose(); }}>
      <div className="w-[760px] max-w-full max-h-[84vh] overflow-hidden rounded-[18px] border border-[#ffe0c2] bg-white shadow-[0_30px_80px_rgba(0,0,0,0.25)]">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#ffe0c2] bg-gradient-to-b from-[#fff9f4] to-white">
          <div>
            <div className="font-mobiletitle">{new Date(day.date+'T00:00:00').toLocaleDateString(undefined,{weekday:'long'})}</div>
            <div className="font-caption text-light-text-secondary">{longDate(day.date)}</div>
          </div>
          <button className="rounded-lg border border-[#ffe0c2] bg-white px-3 py-1.5 text-sm" onClick={onClose}>Close</button>
        </div>

        {/* Split-pane: left grouped list, right 4:3 preview */}
        <div className="grid" style={{gridTemplateColumns:'40% 60%'}}>
          {/* Left: grouped list */}
          <div className="p-4 overflow-y-auto" style={{maxHeight:'72vh'}}>
            {(['morning','day','evening','night'] as SlotName[]).map((grp)=>{
              const arr = (day.slots[grp]||[]).slice().sort((a,b)=>compareTime(a.time,b.time));
              if(!arr.length) return null;
              const title = grp[0].toUpperCase()+grp.slice(1);
              return (
                <div key={grp} className="mb-4">
                  <div className="sticky top-0 bg-white/90 backdrop-blur px-2 py-1 rounded-full border border-[#eee] text-xs font-semibold text-gray-600 w-fit mb-2">
                    {title}
                  </div>
                  {arr.map((it, idx)=>{
                    const global = flat.findIndex(x=>x.item===it);
                    const active = global===previewIdx;

                    const rowPriceType = it.priceType;
                    const rowPrice = typeof it.price==='number' ? it.price : undefined;
                    const rowPriceLabel = rowPriceType==='FREE' ? 'Free' :
                      (rowPriceType==='PAID_ON_SITE' && typeof rowPrice==='number' ? `₹${rowPrice.toLocaleString('en-IN')}` : undefined);

                    return (
                      <button key={idx}
                        className={`w-full text-left rounded-lg border ${active?'border-zostel-600':'border-[#f3f4f6]'} hover:border-[#e5e7eb] p-3 mb-2 transition`}
                        onClick={()=>setPreviewIdx(global)}>
                        <div className="text-[11px] text-[#667085]">{it.time}</div>
                        <div className="text-[15px] font-semibold">
                          {it.name}
                          {it.type==='multi-day' && (
                            <span className="ml-2 rounded-full border border-[#ffd9bf] bg-[#fff2e6] px-2 py-[1px] text-[11px] font-extrabold text-zostel-600 align-[1px]">
                              Multi-day
                            </span>
                          )}
                        </div>
                        {it.meetPoint && <div className="mt-1 text-[12px] text-[#667085]">Meet at {it.meetPoint}</div>}
                        {rowPriceLabel && (
                          <div className="mt-1 inline-flex items-center px-2 py-0.5 rounded-full border border-[#eee] text-[11px]">
                            {rowPriceLabel}{rowPriceType==='PAID_ON_SITE' ? ' · Pay at property' : ''}
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>

          {/* Right: preview pane */}
          <div className="p-4">
            <div className="relative w-full overflow-hidden rounded-[12px] border border-[#eee]" style={{aspectRatio:'4 / 3'}}>
              {!!imgs.length && (
                <img key={previewIdx} src={imgs[0]} alt={item?.name || ''} className="absolute inset-0 w-full h-full object-cover" />
              )}
              <button className="absolute right-2 bottom-2 bg-white/90 rounded-md px-2 py-1 text-xs"
                      onClick={()=>setLbOpen(true)}>Open</button>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <div className="text-sm font-semibold">{item?.time} — {item?.name}</div>
              <div className="space-x-2">
                <button className="rounded-lg border border-[#eee] px-2 py-1 text-sm"
                        onClick={()=>setPreviewIdx(Math.max(0, previewIdx-1))}>Prev</button>
                <button className="rounded-lg border border-[#eee] px-2 py-1 text-sm"
                        onClick={()=>setPreviewIdx(Math.min(flat.length-1, previewIdx+1))}>Next</button>
              </div>
            </div>
            <div className="mt-1 text-[12px] text-[#667085]">{meetPoint ? `Meet at ${meetPoint}` : null}</div>
            {priceLabel && (
              <div className="mt-1 inline-flex items-center px-2 py-0.5 rounded-full border border-[#eee] text-[11px]">
                {priceLabel}{priceType==='PAID_ON_SITE' ? ' · Pay at property' : ''}
              </div>
            )}
            <div className="mt-3">
              {isSoldOut ? (
                <button disabled className="rounded-lg px-3 py-2 text-sm bg-gray-100 text-gray-400 border border-gray-200 cursor-not-allowed">
                  Sold Out
                </button>
              ) : (
                <button className="rounded-lg px-3 py-2 text-sm bg-zostel-600 text-white hover:opacity-90">
                  {priceType==='PAID_ON_SITE' ? 'Reserve — Pay at Property' : 'Join Activity'}
                </button>
              )}
            </div>
          </div>
        </div>

        {lbOpen && <Lightbox images={imgs} onClose={()=>setLbOpen(false)} />}
      </div>
    </div>
  );
};

/* ------------------------------ main comp ------------------------------ */
const ActivityCalendar: React.FC<{ week: string; activities: DayEntry[]; }> = ({ week, activities }) => {
  const [sel, setSel] = useState(0);
  const [heroIdx, setHeroIdx] = useState<number[]>(() => activities.map(()=>0));
  const selRef = useRef<HTMLDivElement|null>(null);
  const [inView, setInView] = useState(true);
  const [hoverSel, setHoverSel] = useState(false);

  const [open, setOpen] = useState(false);      // see more (details)
  const [openDates, setOpenDates] = useState(false); // more dates overlay

  // watch selected card visibility
  useEffect(() => {
    const node = selRef.current;
    if (!node) return;
    const obs = new IntersectionObserver((entries) => setInView(entries[0]?.isIntersecting ?? true), { threshold: 0.2 });
    obs.observe(node);
    return () => obs.disconnect();
  }, [selRef.current]);

  // selected-only hero autoscroll (2.8s) with micro-zoom fade
  useEffect(() => {
    const full = mergeSlots(activities[sel].slots);
    if (!inView || hoverSel || full.length===0) return;
    const imgs = imagesForDay(full[0]?.name || '', activities[sel].date, full[0]?.images);
    if (imgs.length <= 1) return;
    const id = setInterval(() => {
      setHeroIdx((arr) => { const next=[...arr]; next[sel] = ((next[sel] ?? 0)+1) % imgs.length; return next; });
    }, 2800);
    return () => clearInterval(id);
  }, [sel, inView, hoverSel, activities]);

  return (
    <section className="w-full">
      <header className="mb-2">
        <h2 className="font-mobiletitle">Weekly Activity Calendar</h2>
        <p className="font-caption text-light-text-secondary">{week} • All times local</p>
      </header>

      <div className="grid" style={{gridTemplateColumns:'repeat(4, minmax(0,1fr))', columnGap:'12px', rowGap:'12px'}}>
        {activities.map((d, i) => {
          const full = mergeSlots(d.slots);
          const vis = full.slice(0,2);
          const isEmpty = full.length===0;
          const keyAct = full[0]?.name || '';
          const imgs = imagesForDay(keyAct, d.date, full[0]?.images);
          const hIdx = heroIdx[i] ?? 0;

          return (
            <div key={d.date}
                 ref={i===sel?selRef:null}
                 className={
                   `group relative flex h-[280px] flex-col overflow-hidden rounded-xxl border bg-white ${i===sel?'outline outline-2 outline-zostel-600':''}
                    transform-gpu will-change-transform transition-transform duration-200 ease-out hover:scale-[1.03] hover:z-10`
                 }
                 style={{borderColor:'#11111129', boxShadow:'0 8px 28px rgba(0,0,0,0.06)'}}
                 onClick={()=>{ setSel(i); if(!isEmpty) setOpen(true); }}>
              {/* HERO */}
              {!isEmpty && (
                <div className="relative w-full" style={{height:'50%'}}
                     onMouseEnter={()=>i===sel&&setHoverSel(true)}
                     onMouseLeave={()=>i===sel&&setHoverSel(false)}>
                  <img key={hIdx} src={imgs[hIdx%imgs.length]} alt={keyAct||shortDate(d.date)}
                       className="absolute inset-0 w-full h-full object-cover"
                       style={{transform:'scale(1.02)', opacity:0, transition:'opacity 220ms ease, transform 220ms ease'}}
                       onLoad={(e)=>{ (e.currentTarget as HTMLImageElement).style.opacity='1'; (e.currentTarget as HTMLImageElement).style.transform='scale(1)'; }} />
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/55 to-transparent"></div>
                  {/* date label bottom-left */}
                  <div className="absolute left-3 bottom-3 text-white font-black text-[13px] [text-shadow:0_1px_1px_rgba(0,0,0,0.45)]">
                    {shortDate(d.date)}
                  </div>
                  {/* selected pill top-right */}
                  {i===sel && (
                    <span className="absolute top-3 right-3 inline-flex items-center px-2.5 py-1 rounded-full bg-white/80 text-zostel-600 border border-[#ffe0c2] text-[10px] font-extrabold shadow-sm backdrop-blur-sm">
                      Selected Date
                    </span>
                  )}
                  {/* muted dots */}
                  {i===sel && (
                    <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex gap-1.5">
                      {imgs.slice(0,3).map((_,dot)=>(<span key={dot} className={`w-1.5 h-1.5 rounded-full ${hIdx%imgs.length===dot?'bg-white/90':'bg-white/50'}`} />))}
                    </div>
                  )}
                </div>
              )}

              {/* thumbnail strip */}
              {!isEmpty && (
                <div className="flex items-center gap-2 px-3 pt-2">
                  {imgs.slice(0,3).map((u,t)=>(
                    <button key={t} className={`w-6 h-6 overflow-hidden rounded-md border ${hIdx%imgs.length===t?'border-zostel-600':'border-[#ddd]'}`}
                            onClick={(e)=>{ e.stopPropagation(); const next=[...heroIdx]; next[i]=t; setHeroIdx(next); }}>
                      <img src={u} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {/* body rows */}
              <div className="relative flex-1 px-3.5 pb-10 pt-2">
                {isEmpty ? (
                  <div className="flex flex-col gap-2">
                    <div className="font-caption text-light-text-secondary">{shortDate(d.date)}</div>
                    {i===sel && <span className="inline-flex w-fit px-2 py-0.5 rounded-full bg-white text-zostel-600 border border-[#ffe0c2] text-[10px] font-extrabold shadow-sm">Selected Date</span>}
                    <div className="font-extrabold text-[15px] leading-snug text-[#9aa1aa]">No activities scheduled — Check back later \z/</div>
                  </div>
                ) : (
                  vis.map((it,k)=>(
                    <div key={k} className="grid" style={{gridTemplateColumns:'36px 1fr', columnGap:'4px', marginBottom:'8px'}}>
                      <span className="text-[11px] text-[#9aa1aa] whitespace-nowrap">{startTimeStr(it.time)}</span>
                      <span
                        className="font-normal"
                        style={{fontSize:'12.5px', display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical', overflow:'hidden'}}
                        title={it.name}
                        aria-label={it.name}
                      >
                        {it.name}
                        {it.type==='Every-day' && <span className="ml-2 rounded-full border border-[#ffd9bf] bg-[#fff2e6] px-1.5 py-[1px] text-[10px] font-semibold text-zostel-600 align-[1px]">Multi-day</span>}
                      </span>
                    </div>
                  ))
                )}
                {!isEmpty && (
                  <button className="absolute right-2 bottom-1 rounded-full border border-[#ffe0c2] bg-white px-3 py-1 font-extrabold text-zostel-600 shadow-[0_2px_8px_rgba(241,86,63,0.12)] transition hover:-translate-y-px hover:bg-[#fffdfb]"
                          style={{fontSize:'11.5px'}} onClick={(e)=>{ e.stopPropagation(); setOpen(true); }}>
                    See more
                  </button>
                )}
              </div>
            </div>
          );
        })}

        {/* 8th tile — behaves like a card in layout, but visually transparent (Option 1 + focus-visible ring) */}
        <button
          type="button"
          aria-label="Next week"
          onClick={() => setOpenDates(true)}
          className="hidden md:flex h-[280px] items-center justify-center rounded-xxl cursor-pointer select-none
                     transform-gpu transition-transform duration-200 ease-out hover:scale-[1.03] hover:z-10
                     focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zostel-600 bg-transparent"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 font-extrabold text-zostel-600 shadow-[0_2px_8px_rgba(241,86,63,0.12)]">
            Next week →
          </span>
        </button>
      </div>

      {/* Mobile fallback button (visible on small screens) */}
      <div className="mt-3 flex justify-end md:hidden">
        <button className="text-sm text-zostel-600 hover:opacity-90 underline" onClick={()=>setOpenDates(true)}>
          Next Week →
        </button>
      </div>

      {openDates && (
        <MoreDatesModal
          days={activities}
          onClose={()=>setOpenDates(false)}
          onPick={(iso)=>{
            const idx=activities.findIndex(d=>d.date===iso);
            if(idx>=0){ setSel(idx); setOpen(true); }
          }}
        />
      )}

      {open && <SeeMoreModal day={activities[sel]} onClose={()=>setOpen(false)} />}
    </section>
  );
};

export default ActivityCalendar;
