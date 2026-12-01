import { ExhibitFrame } from "./ExhibitFrame";

type Column = string | { label: string; align?: "left" | "right" | "center" };

type Props = {
  number?: number | string;
  title: string;
  subtitle?: string;
  columns: Column[];
  rows: (string | number)[][];
  /** Zero-based indexes of rows to emphasise. */
  highlight?: number[];
  /** Renders the last row as a bold total row. */
  totalRow?: boolean;
  takeaway?: string;
  source?: string;
};

const ALIGN = { left: "text-left", right: "text-right", center: "text-center" } as const;

export function DataTable({ number, title, subtitle, columns, rows, highlight = [], totalRow, takeaway, source }: Props) {
  const isNumeric = (cell: string | number | undefined) =>
    typeof cell === "number" || /^[-+]?[€$£]?[-+]?[\d.,]+\s?(%|M|B|k|x|×)?$/.test(String(cell ?? "").trim());
  const cols = columns.map((c, j) => {
    const col = typeof c === "string" ? { label: c, align: undefined } : c;
    const filled = rows.map((r) => r[j]).filter((cell) => cell !== undefined && cell !== "");
    const auto = j > 0 && filled.length > 0 && filled.every(isNumeric) ? "right" : "left";
    return { label: col.label, align: col.align ?? auto };
  });

  return (
    <ExhibitFrame number={number} title={title} subtitle={subtitle} takeaway={takeaway} source={source}>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr>
              {cols.map((c) => (
                <th
                  key={c.label}
                  className={`border-b-2 border-ink px-3 py-2 font-semibold whitespace-nowrap text-ink ${ALIGN[c.align]}`}
                >
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => {
              const isTotal = totalRow && i === rows.length - 1;
              const isHi = highlight.includes(i);
              return (
                <tr
                  key={i}
                  className={isHi ? "bg-accent-soft" : isTotal ? "border-t-2 border-ink bg-paper-deep" : "odd:bg-paper/60"}
                >
                  {r.map((cell, j) => (
                    <td
                      key={j}
                      className={`border-b border-ink/10 px-3 py-2 ${ALIGN[cols[j]?.align ?? "left"]} ${
                        j === 0 ? "font-medium text-ink" : "font-mono text-ink-soft"
                      } ${isTotal || isHi ? "font-semibold text-ink" : ""}`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </ExhibitFrame>
  );
}
