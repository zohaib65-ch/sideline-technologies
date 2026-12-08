import type { TableData } from "@/types/content";

/** Simple comparison table; scrolls sideways on small screens. */
export default function DataTable({ table, caption }: { table: TableData; caption?: string }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-line-light bg-white">
      <table className="w-full min-w-[640px] text-left text-sm md:text-base">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr className="border-b border-line-light bg-cloud">
            {table.head.map((cell) => (
              <th
                key={cell}
                scope="col"
                className="px-4 py-3 text-xs font-semibold tracking-wide text-slate-green uppercase md:px-6"
              >
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row[0]} className="border-b border-line-light last:border-0">
              {row.map((cell, index) =>
                index === 0 ? (
                  <th
                    key={cell}
                    scope="row"
                    className="px-4 py-4 align-top font-semibold text-evergreen md:px-6"
                  >
                    {cell}
                  </th>
                ) : (
                  <td key={cell} className="px-4 py-4 align-top text-slate-green md:px-6">
                    {cell}
                  </td>
                )
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
