import { useState } from "react";
import "./NavBar.css";

export interface NavItem {
  label: string;
  href: string;
}

interface NavBarProps {
  brand: string;
  items: NavItem[];
}

/**
 * NavBar
 * ------
 * Below the container's "md" size, collapses into a hamburger-triggered
 * drawer. At and above "md", renders as an inline horizontal nav.
 * Because this responds to container width, the exact same NavBar
 * component correctly collapses when embedded in a narrow modal or
 * split-view pane, even on a large-viewport desktop.
 */
export function NavBar({ brand, items }: NavBarProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="nb-container">
      <div className="nb-bar">
        <span className="nb-brand">{brand}</span>
        <button
          type="button"
          className="nb-hamburger"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav className="nb-links" data-open={open}>
          {items.map((item) => (
            <a key={item.href} href={item.href} className="nb-link">
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
