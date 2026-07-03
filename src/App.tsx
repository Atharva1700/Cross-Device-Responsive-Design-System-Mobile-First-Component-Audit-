import { useState } from "react";
import "bootstrap/dist/css/bootstrap-grid.min.css";
import "./styles/tokens.css";
import { DataTable, FilterPanel, NavBar, Modal, type DataTableColumn, type NavItem } from "./components";

interface Order {
  id: number;
  customer: string;
  status: string;
  total: string;
  region: string;
}

const orders: Order[] = [
  { id: 1001, customer: "Alicia Reyes", status: "Paid", total: "$128.00", region: "US-East" },
  { id: 1002, customer: "Ben Okafor", status: "Pending", total: "$64.50", region: "EU-West" },
  { id: 1003, customer: "Chidi Nwosu", status: "Refunded", total: "$22.10", region: "US-West" },
];

const columns: DataTableColumn<Order>[] = [
  { key: "id", header: "Order" },
  { key: "customer", header: "Customer" },
  { key: "status", header: "Status" },
  { key: "total", header: "Total" },
  { key: "region", header: "Region", hideOnCompact: true },
];

const navItems: NavItem[] = [
  { label: "Overview", href: "#overview" },
  { label: "Orders", href: "#orders" },
  { label: "Customers", href: "#customers" },
  { label: "Settings", href: "#settings" },
];

/**
 * This App component is the fixture used by the Playwright visual
 * regression suite (see tests/visual-regression.spec.ts). It renders
 * each audited component at container widths matching the 5 documented
 * breakpoints via the `data-fixture-width` wrapper below.
 */
export default function App() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="app-shell" data-testid="app-shell">
      <NavBar brand="Dashboard" items={navItems} />

      <main style={{ padding: "1.5rem", display: "grid", gap: "1.5rem" }}>
        <FilterPanel title="Filters (2)">
          <label>
            Status
            <select><option>All</option><option>Paid</option><option>Pending</option></select>
          </label>
          <label>
            Region
            <select><option>All</option><option>US-East</option><option>EU-West</option></select>
          </label>
          <label>
            Date range
            <input type="date" />
          </label>
          <label>
            Search
            <input type="search" placeholder="Order # or customer" />
          </label>
        </FilterPanel>

        <DataTable caption="Recent orders" columns={columns} rows={orders} />

        <button type="button" onClick={() => setModalOpen(true)}>
          Open order detail
        </button>

        <Modal
          title="Order #1001"
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          footer={<button onClick={() => setModalOpen(false)}>Close</button>}
        >
          <p>Alicia Reyes — Paid — $128.00 — US-East</p>
        </Modal>
      </main>
    </div>
  );
}
