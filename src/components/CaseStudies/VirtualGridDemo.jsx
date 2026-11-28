import React, {
  useCallback,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import "./VirtualGridDemo.css";

const ROW_COUNT = 60000;
const ROW_HEIGHT = 40;
const VIEWPORT_HEIGHT = 360;
const OVERSCAN = 6;

const MATERIALS = ["Recycled polyester", "Flyknit", "Leather", "Mesh", "Rubber", "Foam", "Canvas", "Suede"];
const COLORS = ["Black", "White", "Volt", "Crimson", "Navy", "Grey", "Sail", "Olive"];
const STATUSES = ["Draft", "In review", "Approved", "Released"];

// Small deterministic PRNG so the data is the same on every load
function mulberry32(seed) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function generateRows() {
  const rand = mulberry32(42);
  const pick = (arr) => arr[Math.floor(rand() * arr.length)];
  const rows = new Array(ROW_COUNT);
  for (let i = 0; i < ROW_COUNT; i++) {
    rows[i] = {
      id: `BOM-${String(i + 1).padStart(6, "0")}`,
      style: `DV${String(1000 + Math.floor(rand() * 9000))}-${String(Math.floor(rand() * 999)).padStart(3, "0")}`,
      material: pick(MATERIALS),
      color: pick(COLORS),
      status: pick(STATUSES),
    };
  }
  return rows;
}

const fmt = (n) => n.toLocaleString("en-US");

/**
 * Selection is stored as "all except" / "only these" so selecting all
 * 60,000 rows is O(1), and a bulk edit preview is applied at render time
 * to visible rows only: the same ideas behind Nike's Mass BOM Edit.
 */
function VirtualGridDemo() {
  const rows = useMemo(generateRows, []);
  const [scrollTop, setScrollTop] = useState(0);
  const [allSelected, setAllSelected] = useState(false);
  const [toggled, setToggled] = useState(() => new Set()); // exceptions to allSelected
  const [newMaterial, setNewMaterial] = useState(MATERIALS[0]);
  const [preview, setPreview] = useState(null); // material being previewed
  const [lastUpdate, setLastUpdate] = useState(null);

  const actionStart = useRef(0);
  const rafRef = useRef(0);

  const isSelected = useCallback(
    (id) => (allSelected ? !toggled.has(id) : toggled.has(id)),
    [allSelected, toggled]
  );

  const selectedCount = allSelected ? ROW_COUNT - toggled.size : toggled.size;

  // Measure how long each user action takes to reach the screen
  const timed = (fn) => {
    actionStart.current = performance.now();
    fn();
  };

  useLayoutEffect(() => {
    if (actionStart.current) {
      setLastUpdate(performance.now() - actionStart.current);
      actionStart.current = 0;
    }
  }, [allSelected, toggled, preview]);

  const onScroll = (e) => {
    const top = e.currentTarget.scrollTop;
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => setScrollTop(top));
  };

  const start = Math.max(0, Math.floor(scrollTop / ROW_HEIGHT) - OVERSCAN);
  const end = Math.min(
    ROW_COUNT,
    Math.ceil((scrollTop + VIEWPORT_HEIGHT) / ROW_HEIGHT) + OVERSCAN
  );

  const visible = [];
  for (let i = start; i < end; i++) {
    const row = rows[i];
    const selected = isSelected(row.id);
    const changed = preview && selected && row.material !== preview;
    visible.push(
      <div
        key={row.id}
        role="row"
        aria-rowindex={i + 2}
        aria-selected={selected}
        className={`vg-row ${selected ? "vg-row--selected" : ""}`}
        style={{ transform: `translateY(${i * ROW_HEIGHT}px)` }}
      >
        <span role="gridcell" className="vg-cell vg-cell--check">
          <input
            type="checkbox"
            checked={selected}
            onChange={() =>
              timed(() =>
                setToggled((prev) => {
                  const next = new Set(prev);
                  next.has(row.id) ? next.delete(row.id) : next.add(row.id);
                  return next;
                })
              )
            }
            aria-label={`Select ${row.id}`}
          />
        </span>
        <span role="gridcell" className="vg-cell vg-cell--id">{row.id}</span>
        <span role="gridcell" className="vg-cell vg-cell--style">{row.style}</span>
        <span role="gridcell" className="vg-cell">
          {changed ? (
            <>
              <s className="vg-old">{row.material}</s>
              <span className="vg-new">{preview}</span>
            </>
          ) : (
            row.material
          )}
        </span>
        <span role="gridcell" className="vg-cell vg-cell--color">{row.color}</span>
        <span role="gridcell" className="vg-cell vg-cell--status">
          <span className={`vg-status vg-status--${row.status.split(" ")[0].toLowerCase()}`}>
            {row.status}
          </span>
        </span>
      </div>
    );
  }

  const toggleAll = () =>
    timed(() => {
      setAllSelected((a) => !a);
      setToggled(new Set());
    });

  return (
    <div className="vg">
      <div className="vg-toolbar">
        <div className="vg-bulk">
          <label htmlFor="vg-material">Set material for selected</label>
          <div className="vg-bulk-row">
            <select
              id="vg-material"
              value={newMaterial}
              onChange={(e) => setNewMaterial(e.target.value)}
            >
              {MATERIALS.map((m) => (
                <option key={m}>{m}</option>
              ))}
            </select>
            <button
              type="button"
              className="vg-btn vg-btn--primary"
              disabled={selectedCount === 0}
              onClick={() => timed(() => setPreview(newMaterial))}
            >
              Preview
            </button>
            {preview && (
              <button
                type="button"
                className="vg-btn"
                onClick={() => timed(() => setPreview(null))}
              >
                Clear
              </button>
            )}
          </div>
        </div>
        <dl className="vg-stats" aria-live="polite">
          <div>
            <dt>Selected</dt>
            <dd>{fmt(selectedCount)}</dd>
          </div>
          <div>
            <dt>Rows in DOM</dt>
            <dd>
              {end - start} <small>of {fmt(ROW_COUNT)}</small>
            </dd>
          </div>
          <div>
            <dt>Last update</dt>
            <dd>{lastUpdate == null ? "–" : `${lastUpdate.toFixed(1)} ms`}</dd>
          </div>
        </dl>
      </div>

      <div className="vg-table" role="grid" aria-rowcount={ROW_COUNT + 1} aria-label="60,000 sample BOMs">
        <div className="vg-row vg-row--head" role="row" aria-rowindex={1}>
          <span role="columnheader" className="vg-cell vg-cell--check">
            <input
              type="checkbox"
              checked={allSelected && toggled.size === 0}
              ref={(el) => {
                if (el) el.indeterminate = selectedCount > 0 && selectedCount < ROW_COUNT;
              }}
              onChange={toggleAll}
              aria-label="Select all 60,000 rows"
            />
          </span>
          <span role="columnheader" className="vg-cell vg-cell--id">BOM</span>
          <span role="columnheader" className="vg-cell vg-cell--style">Style</span>
          <span role="columnheader" className="vg-cell">Material</span>
          <span role="columnheader" className="vg-cell vg-cell--color">Color</span>
          <span role="columnheader" className="vg-cell vg-cell--status">Status</span>
        </div>
        <div
          className="vg-viewport"
          style={{ height: VIEWPORT_HEIGHT }}
          onScroll={onScroll}
          tabIndex={0}
          aria-label="Scrollable list of sample BOMs"
        >
          <div className="vg-spacer" style={{ height: ROW_COUNT * ROW_HEIGHT }}>
            {visible}
          </div>
        </div>
      </div>

      <p className="vg-hint">
        Try it: tick the header box to select all 60,000 rows, hit Preview, then
        scroll fast. Only ~{end - start} rows ever exist in the page. Sample data,
        not Nike's.
      </p>
    </div>
  );
}

export default VirtualGridDemo;
