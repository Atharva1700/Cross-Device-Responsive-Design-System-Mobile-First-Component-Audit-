import { ReactNode, useState } from "react";
import "./FilterPanel.css";

interface FilterPanelProps {
  title?: string;
  children: ReactNode;
}

/**
 * FilterPanel
 * -----------
 * At narrow container widths this renders as a collapsed accordion
 * trigger (common dashboard pattern: filters hidden behind a
 * "Filters (3)" button on phone). At wider container widths the
 * filters are always-visible, laid out in a responsive grid whose
 * column count is driven by container width, not viewport.
 */
export function FilterPanel({ title = "Filters", children }: FilterPanelProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="fp-container">
      <button
        type="button"
        className="fp-toggle"
        aria-expanded={open}
        aria-controls="fp-body"
        onClick={() => setOpen((o) => !o)}
      >
        {title}
        <span className="fp-chevron" data-open={open} aria-hidden="true">
          ▾
        </span>
      </button>
      <div id="fp-body" className="fp-body" data-open={open}>
        {children}
      </div>
    </div>
  );
}
