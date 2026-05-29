"use client";

import Image from "next/image";
import { useState, useRef, useEffect, useCallback, useMemo } from "react";

// === Motion Tokens ===
const EASING_PRIMARY = "cubic-bezier(.22, .85, .3, 1)";
const DURATION_LOCK = 360;
const DURATION_ENTER = 520;
const STAGGER = 28;
const SNAP_DELAY_WHEEL = 140;

const H_VIS = 5;
const V_VIS = 2;
const CELL_W = 230;
const CELL_H = 300;
const GAP = 18;
const STEP_H = CELL_W + GAP;
const STEP_V = CELL_H + GAP;

const mod = (n: number, m: number) => ((n % m) + m) % m;

// === Data ===
const tabs = [
  "Hospitality Logistics",
  "Industrial Park",
  "Urban Logistic",
  "Pharmaceutical",
  "Retail Replenishment",
];

const allImages = [
  "/images/carousel-1.png", "/images/carousel-2.png",
  "/images/carousel-3.png", "/images/carousel-4.png",
  "/images/carousel-5.png", "/images/carousel-6.png",
  "/images/carousel-7.png", "/images/carousel-8.png",
  "/images/carousel-9.png", "/images/carousel-10.png",
];

// 4 rows x 8 cols per category (infinite scroll pool)
const ROWS = 4;
const COLS = 8;

function getImage(catIdx: number, row: number, col: number) {
  const idx = mod(catIdx * 3 + row * COLS + col, allImages.length);
  return allImages[idx];
}

// === LockTabs Component ===
function LockTabs({ index, setIndex }: { index: number; setIndex: (i: number) => void }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const lockRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const [dragX, setDragX] = useState(0);
  const dragState = useRef({ active: false, startX: 0, startDragX: 0 });

  const TAB_WIDTH = 200;
  const targetX = -index * TAB_WIDTH;

  const onPointerDown = (e: React.PointerEvent) => {
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    dragState.current = { active: true, startX: e.clientX, startDragX: dragX };
    setDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragState.current.active) return;
    setDragX(dragState.current.startDragX + (e.clientX - dragState.current.startX));
  };

  const endDrag = () => {
    if (!dragState.current.active) return;
    dragState.current.active = false;
    setDragging(false);
    // Snap to nearest
    const effective = -(targetX + dragX);
    let best = 0, bestDist = Infinity;
    tabs.forEach((_, i) => {
      const d = Math.abs(i * TAB_WIDTH - effective);
      if (d < bestDist) { bestDist = d; best = i; }
    });
    setDragX(0);
    setIndex(best);
  };

  // Wheel on lock
  useEffect(() => {
    const el = lockRef.current;
    if (!el) return;
    let acc = 0;
    let timer: ReturnType<typeof setTimeout> | null = null;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      acc += delta;
      if (Math.abs(acc) > 40) {
        const dir = acc > 0 ? 1 : -1;
        setIndex(Math.min(tabs.length - 1, Math.max(0, index + dir)));
        acc = 0;
      }
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => { acc = 0; }, 150);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [index, setIndex]);

  const translateX = targetX + dragX;

  return (
    <div className="relative flex items-center" style={{ width: 1240, height: 78 }}>
      <button
        className="absolute left-0 top-1/2 -translate-y-1/2 z-30 w-[32px] h-[32px] rounded-full border border-[rgba(20,30,50,0.08)] bg-white flex items-center justify-center shadow-sm hover:scale-[1.04] active:scale-[0.95] transition-transform duration-150 cursor-pointer"
        onClick={() => setIndex(Math.max(0, index - 1))}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5B6878" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
      </button>

      <div
        ref={lockRef}
        className="absolute left-[52px] w-[1136px] h-[78px] rounded-[89px] bg-[#F5F6F7] shadow-[0px_4px_8px_0px_rgba(0,0,0,0.05)] overflow-hidden cursor-grab active:cursor-grabbing"
        style={{ borderTop: "2px solid rgba(34,41,67,0.6)", borderLeft: "2px solid rgba(34,41,67,0.3)", borderRight: "2px solid rgba(34,41,67,0.3)", borderBottom: "2px solid rgba(34,41,67,0.14)" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div className="absolute inset-[5px] rounded-[89px] bg-white overflow-hidden">
          {/* Left/right fades */}
          <div className="absolute left-0 top-0 bottom-0 w-[120px] z-10 pointer-events-none" style={{ background: "linear-gradient(270deg, transparent 0%, white 90%)" }} />
          <div className="absolute right-0 top-0 bottom-0 w-[120px] z-10 pointer-events-none" style={{ background: "linear-gradient(90deg, transparent 0%, white 90%)" }} />

          {/* Track */}
          <div
            ref={trackRef}
            className="relative z-5 flex items-center h-full select-none"
            style={{
              left: "50%",
              transform: `translateX(${translateX}px)`,
              transition: dragging ? "none" : `transform ${DURATION_LOCK}ms ${EASING_PRIMARY}`,
            }}
          >
            {tabs.map((tab, i) => {
              const d = Math.abs(i * TAB_WIDTH - (-translateX));
              const maxFade = 280;
              const t = Math.min(1, d / maxFade);
              return (
                <div
                  key={tab}
                  className="flex-shrink-0 flex items-center justify-center cursor-pointer"
                  style={{
                    width: TAB_WIDTH,
                    opacity: 1 - t * 0.65,
                    transform: `scale(${1 - t * 0.12})`,
                    filter: `blur(${t * 1}px)`,
                    transition: dragging ? "none" : `all ${DURATION_LOCK}ms ${EASING_PRIMARY}`,
                  }}
                  onClick={() => { if (Math.abs(dragX) < 4) setIndex(i); }}
                >
                  <span className={`text-[16px] leading-[32px] font-medium whitespace-nowrap ${i === index ? "text-[#040B29]" : "text-[#C0C2C9]"}`}>
                    {tab}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <button
        className="absolute right-0 top-1/2 -translate-y-1/2 z-30 w-[32px] h-[32px] rounded-full border border-[rgba(20,30,50,0.08)] bg-white flex items-center justify-center shadow-sm hover:scale-[1.04] active:scale-[0.95] transition-transform duration-150 cursor-pointer"
        onClick={() => setIndex(Math.min(tabs.length - 1, index + 1))}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5B6878" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6"/></svg>
      </button>
    </div>
  );
}

// === ScenarioGrid Component ===
function ScenarioGrid({ catIndex }: { catIndex: number }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const cellRefs = useRef(new Map<string, HTMLDivElement>());

  const [hOff, setHOff] = useState<number[]>(() => Array(V_VIS).fill(0));
  const [vOff, setVOff] = useState<number[]>(() => Array(H_VIS).fill(0));
  const [drag, setDrag] = useState<{ axis: "h" | "v" | null; vr: number; vc: number; dragPx: number } | null>(null);
  const [wheelDrag, setWheelDrag] = useState<{ axis: "h" | "v"; idx: number; dragPx: number } | null>(null);
  const [hoverVR, setHoverVR] = useState<number | null>(null);
  const [hoverVC, setHoverVC] = useState<number | null>(null);

  const dragStart = useRef<{ startX: number; startY: number; vr: number; vc: number } | null>(null);
  const wheelRef = useRef<{ axis: "h" | "v" | null; idx: number | null; dragPx: number; timer: ReturnType<typeof setTimeout> | null }>({ axis: null, idx: null, dragPx: 0, timer: null });

  // Reset on category change
  useEffect(() => {
    setHOff(Array(V_VIS).fill(0));
    setVOff(Array(H_VIS).fill(0));
  }, [catIndex]);

  const cellContent = (vr: number, vc: number) => {
    const cvc = Math.max(0, Math.min(H_VIS - 1, vc));
    const cvr = Math.max(0, Math.min(V_VIS - 1, vr));
    const mr = mod(vr + vOff[cvc], ROWS);
    const mc = mod(vc + hOff[cvr], COLS);
    return getImage(catIndex, mr, mc);
  };

  // WAAPI roll-in animation
  const rollAxis = (axis: "h" | "v", idx: number, residual: number) => {
    if (Math.abs(residual) < 0.5) return;
    requestAnimationFrame(() => {
      const targets: HTMLDivElement[] = [];
      if (axis === "h") {
        for (let v = 0; v < H_VIS; v++) {
          const el = cellRefs.current.get(`${idx}-${v}`);
          if (el) targets.push(el);
        }
      } else {
        for (let v = 0; v < V_VIS; v++) {
          const el = cellRefs.current.get(`${v}-${idx}`);
          if (el) targets.push(el);
        }
      }
      const from = axis === "h" ? `translate(${residual}px, 0)` : `translate(0, ${residual}px)`;
      targets.forEach((el) => {
        el.getAnimations().forEach((a) => a.cancel());
        el.animate([{ transform: from }, { transform: "translate(0,0)" }], { duration: 300, easing: EASING_PRIMARY, fill: "none" as FillMode });
      });
    });
  };

  // Pointer drag handlers
  const onCellDown = (e: React.PointerEvent, vr: number, vc: number) => {
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    dragStart.current = { startX: e.clientX, startY: e.clientY, vr, vc };
    setDrag({ axis: null, vr, vc, dragPx: 0 });
  };

  const onCellMove = (e: React.PointerEvent) => {
    if (!dragStart.current) return;
    const { startX, startY, vr, vc } = dragStart.current;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    let axis = drag?.axis || null;
    if (!axis) {
      if (Math.abs(dx) < 4 && Math.abs(dy) < 4) return;
      axis = Math.abs(dx) > Math.abs(dy) ? "h" : "v";
    }
    setDrag({ axis, vr, vc, dragPx: axis === "h" ? dx : dy });
  };

  const onCellUp = () => {
    if (!dragStart.current) { setDrag(null); return; }
    if (drag && drag.axis) {
      const { axis, vr, vc, dragPx } = drag;
      const STEP = axis === "h" ? STEP_H : STEP_V;
      const steps = Math.round(-dragPx / STEP);
      const residual = dragPx + steps * STEP;
      if (axis === "h") {
        setHOff((prev) => { const n = [...prev]; n[vr] = mod(n[vr] + steps, COLS); return n; });
        rollAxis("h", vr, residual);
      } else {
        setVOff((prev) => { const n = [...prev]; n[vc] = mod(n[vc] + steps, ROWS); return n; });
        rollAxis("v", vc, residual);
      }
    }
    dragStart.current = null;
    setDrag(null);
  };

  // Edge arrow step
  const stepRow = (vr: number, dir: number) => {
    setHOff((prev) => { const n = [...prev]; n[vr] = mod(n[vr] + dir, COLS); return n; });
    rollAxis("h", vr, dir * STEP_H);
  };
  const stepCol = (vc: number, dir: number) => {
    setVOff((prev) => { const n = [...prev]; n[vc] = mod(n[vc] + dir, ROWS); return n; });
    rollAxis("v", vc, dir * STEP_V);
  };

  // Wheel handler
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const commitSnap = () => {
      const w = wheelRef.current;
      if (w.axis === null || w.idx === null) return;
      const STEP = w.axis === "h" ? STEP_H : STEP_V;
      const steps = Math.round(-w.dragPx / STEP);
      const residual = w.dragPx + steps * STEP;
      const axis = w.axis;
      const idx = w.idx;
      w.axis = null; w.idx = null; w.dragPx = 0;
      setWheelDrag(null);
      if (steps !== 0) {
        if (axis === "h") {
          setHOff((prev) => { const n = [...prev]; n[idx] = mod(n[idx] + steps, COLS); return n; });
        } else {
          setVOff((prev) => { const n = [...prev]; n[idx] = mod(n[idx] + steps, ROWS); return n; });
        }
      }
      rollAxis(axis, idx, residual);
    };

    const onWheel = (e: WheelEvent) => {
      if (drag) return;
      const rect = el.getBoundingClientRect();
      const lx = e.clientX - rect.left;
      const ly = e.clientY - rect.top;
      const gridW = H_VIS * STEP_H - GAP;
      const gridH = V_VIS * STEP_V - GAP;
      if (lx < 0 || lx > gridW || ly < 0 || ly > gridH) return;

      const vc = Math.floor(lx / STEP_H);
      const vr = Math.floor(ly / STEP_V);
      if (vc < 0 || vc >= H_VIS || vr < 0 || vr >= V_VIS) return;

      const absX = Math.abs(e.deltaX);
      const absY = Math.abs(e.deltaY);
      if (absX < 0.5 && absY < 0.5) return;
      e.preventDefault();

      let axis = wheelRef.current.axis;
      let idx: number;
      if (!axis) {
        axis = absX > absY ? "h" : "v";
        idx = axis === "h" ? vr : vc;
      } else {
        idx = wheelRef.current.idx!;
        const targetIdx = axis === "h" ? vr : vc;
        if (targetIdx !== idx) { commitSnap(); axis = absX > absY ? "h" : "v"; idx = axis === "h" ? vr : vc; }
      }

      const delta = axis === "h" ? e.deltaX : e.deltaY;
      if (wheelRef.current.axis !== axis || wheelRef.current.idx !== idx) {
        wheelRef.current.axis = axis; wheelRef.current.idx = idx; wheelRef.current.dragPx = 0;
      }
      wheelRef.current.dragPx -= delta;
      setWheelDrag({ axis, idx, dragPx: wheelRef.current.dragPx });

      if (wheelRef.current.timer) clearTimeout(wheelRef.current.timer);
      wheelRef.current.timer = setTimeout(commitSnap, SNAP_DELAY_WHEEL);
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => { el.removeEventListener("wheel", onWheel); if (wheelRef.current.timer) clearTimeout(wheelRef.current.timer); };
  }, [drag]);

  // Hover tracking
  const onWrapMove = (e: React.MouseEvent) => {
    if (!wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setHoverVC(Math.min(H_VIS - 1, Math.max(0, Math.floor(x / STEP_H))));
    setHoverVR(Math.min(V_VIS - 1, Math.max(0, Math.floor(y / STEP_V))));
  };

  // Ghost cells
  const activeAxis = drag?.axis || wheelDrag?.axis;
  let minVr = 0, maxVr = V_VIS - 1, minVc = 0, maxVc = H_VIS - 1;
  if (activeAxis === "h") { minVc = -2; maxVc = H_VIS + 1; }
  if (activeAxis === "v") { minVr = -2; maxVr = V_VIS + 1; }

  const isActiveDrag = !!(drag?.axis) || !!wheelDrag;
  const gridWidth = H_VIS * STEP_H - GAP;
  const gridHeight = V_VIS * STEP_V - GAP;

  return (
    <div
      className="relative mt-[40px]"
      style={{ width: gridWidth + 80, height: gridHeight + 80, padding: 40 }}
      onMouseMove={(e) => {
        // Track hover relative to the grid area (offset by padding 40px)
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left - 40;
        const y = e.clientY - rect.top - 40;
        // Allow a margin around the grid for arrow hover
        if (x >= -40 && x <= gridWidth + 40 && y >= -40 && y <= gridHeight + 40) {
          setHoverVC(Math.min(H_VIS - 1, Math.max(0, Math.floor(Math.max(0, Math.min(x, gridWidth - 1)) / STEP_H))));
          setHoverVR(Math.min(V_VIS - 1, Math.max(0, Math.floor(Math.max(0, Math.min(y, gridHeight - 1)) / STEP_V))));
        } else {
          setHoverVR(null);
          setHoverVC(null);
        }
      }}
      onMouseLeave={() => { setHoverVR(null); setHoverVC(null); }}
    >
      {/* Grid container with overflow hidden */}
      <div
        ref={wrapRef}
        className="relative overflow-hidden rounded-[10px]"
        style={{ width: gridWidth, height: gridHeight }}
      >
        {/* Edge fade gradients - removed */}
      {/* Cells */}
      {Array.from({ length: maxVr - minVr + 1 }).flatMap((_, ri) =>
        Array.from({ length: maxVc - minVc + 1 }).map((_, ci) => {
          const vr = minVr + ri;
          const vc = minVc + ci;
          const isGhost = vr < 0 || vr >= V_VIS || vc < 0 || vc >= H_VIS;
          const src = cellContent(vr, vc);

          let tx = 0, ty = 0;
          if (drag?.axis === "h" && drag.vr === vr) tx = drag.dragPx;
          if (drag?.axis === "v" && drag.vc === vc) ty = drag.dragPx;
          if (wheelDrag?.axis === "h" && wheelDrag.idx === vr) tx = wheelDrag.dragPx;
          if (wheelDrag?.axis === "v" && wheelDrag.idx === vc) ty = wheelDrag.dragPx;

          return (
            <div
              key={`${catIndex}-${vr}-${vc}`}
              ref={(el) => { const k = `${vr}-${vc}`; if (el) cellRefs.current.set(k, el); else cellRefs.current.delete(k); }}
              className={`absolute rounded-[10px] overflow-hidden cursor-grab active:cursor-grabbing select-none ${isGhost ? "pointer-events-none" : ""}`}
              style={{
                left: vc * STEP_H,
                top: vr * STEP_V,
                width: CELL_W,
                height: CELL_H,
                transform: `translate(${tx}px, ${ty}px)`,
                animation: !isGhost ? `gridFadeIn ${DURATION_ENTER}ms cubic-bezier(.2,.8,.2,1) ${(vr * H_VIS + vc) * STAGGER}ms both` : undefined,
                touchAction: "none",
              }}
              onPointerDown={!isGhost ? (e) => onCellDown(e, vr, vc) : undefined}
              onPointerMove={!isGhost ? onCellMove : undefined}
              onPointerUp={!isGhost ? onCellUp : undefined}
              onPointerCancel={!isGhost ? onCellUp : undefined}
            >
              <Image src={src} alt={`Scene ${vr}-${vc}`} fill className="object-cover pointer-events-none" />
            </div>
          );
        })
      )}

      {/* Edge arrows - rows (outside overflow container) */}
      </div>
      {Array.from({ length: V_VIS }).map((_, vr) => {
        const cy = 40 + vr * STEP_V + CELL_H / 2;
        const visible = hoverVR === vr;
        return (
          <div key={`row-${vr}`}>
            <button
              className={`absolute z-20 w-[28px] h-[28px] rounded-full bg-white/95 border border-[rgba(20,30,50,0.08)] flex items-center justify-center shadow-sm cursor-pointer transition-all duration-180 hover:bg-white hover:shadow-md hover:scale-[1.08] active:scale-[0.92] ${visible ? "opacity-100" : "opacity-0 pointer-events-none"}`}
              style={{ top: cy - 14, left: 4 }}
              onClick={() => stepRow(vr, -1)}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#5B6878" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            <button
              className={`absolute z-20 w-[28px] h-[28px] rounded-full bg-white/95 border border-[rgba(20,30,50,0.08)] flex items-center justify-center shadow-sm cursor-pointer transition-all duration-180 hover:bg-white hover:shadow-md hover:scale-[1.08] active:scale-[0.92] ${visible ? "opacity-100" : "opacity-0 pointer-events-none"}`}
              style={{ top: cy - 14, right: 4 }}
              onClick={() => stepRow(vr, 1)}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#5B6878" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6"/></svg>
            </button>
          </div>
        );
      })}

      {/* Edge arrows - columns (outside overflow container) */}
      {Array.from({ length: H_VIS }).map((_, vc) => {
        const cx = 40 + vc * STEP_H + CELL_W / 2;
        const visible = hoverVC === vc;
        return (
          <div key={`col-${vc}`}>
            <button
              className={`absolute z-20 w-[28px] h-[28px] rounded-full bg-white/95 border border-[rgba(20,30,50,0.08)] flex items-center justify-center shadow-sm cursor-pointer transition-all duration-180 hover:bg-white hover:shadow-md hover:scale-[1.08] active:scale-[0.92] ${visible ? "opacity-100" : "opacity-0 pointer-events-none"}`}
              style={{ left: cx - 14, top: 4 }}
              onClick={() => stepCol(vc, -1)}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#5B6878" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M6 15l6-6 6 6"/></svg>
            </button>
            <button
              className={`absolute z-20 w-[28px] h-[28px] rounded-full bg-white/95 border border-[rgba(20,30,50,0.08)] flex items-center justify-center shadow-sm cursor-pointer transition-all duration-180 hover:bg-white hover:shadow-md hover:scale-[1.08] active:scale-[0.92] ${visible ? "opacity-100" : "opacity-0 pointer-events-none"}`}
              style={{ left: cx - 14, bottom: 4 }}
              onClick={() => stepCol(vc, 1)}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#5B6878" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6"/></svg>
            </button>
          </div>
        );
      })}
    </div>
  );
}

// === Main Export ===
export default function GallerySection() {
  const [catIndex, setCatIndex] = useState(2);

  return (
    <section className="relative w-full min-h-screen bg-white flex flex-col items-center sticky top-0 pt-[80px]">
      <div className="z-30">
        <LockTabs index={catIndex} setIndex={setCatIndex} />
      </div>
      <div className="flex-1 flex items-center">
        <ScenarioGrid catIndex={catIndex} />
      </div>

      {/* CSS keyframes */}
      <style jsx>{`
        @keyframes gridFadeIn {
          0% { opacity: 0; transform: translateY(8px) scale(0.99); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </section>
  );
}
