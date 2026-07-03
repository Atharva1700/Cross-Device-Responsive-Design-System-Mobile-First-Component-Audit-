import { ReactNode } from "react";
import "./DataTable.css";

export interface DataTableColumn<T> {
  key: keyof T;
  header: string;
  /** Render at container widths below --cq-collapse-table (card layout). Falls back to String(value). */
  render?: (row: T) => ReactNode;
  /** Hide entirely below the "sm" container size, e.g. low-priority metadata columns. */
  hideOnCompact?: boolean;
}

interface DataTableProps<T extends { id: string | number }> {
  columns: DataTableColumn<T>[];
  rows: T[];
  caption?: string;
}

/**
 * DataTable
 * ---------
 * Container-query driven. Wrap this component in an element with
 * `container-type: inline-size` (see .dt-container in DataTable.css) —
 * it does not care about the browser viewport, only the width of that
 * wrapper. This lets the same table render as a dense grid inside a
 * wide dashboard panel and as stacked cards inside a narrow sidebar,
 * with no viewport media query involved.
 */
export function DataTable<T extends { id: string | number }>({
  columns,
  rows,
  caption,
}: DataTableProps<T>) {
  return (
    <div className="dt-container">
      <table className="dt-table" role="table" aria-label={caption}>
        {caption && <caption className="dt-caption">{caption}</caption>}
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={String(col.key)}
                scope="col"
                data-compact-hide={col.hideOnCompact ? "true" : undefined}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="dt-row">
              {columns.map((col) => (
                <td
                  key={String(col.key)}
                  data-label={col.header}
                  data-compact-hide={col.hideOnCompact ? "true" : undefined}
                >
                  {col.render ? col.render(row) : String(row[col.key])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
