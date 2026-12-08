import type { TableData } from "@/types/content";

/** Comparison table on md+; on phones each row becomes a stacked card so nothing is cut off. */
export default function DataTable({ table, caption }: { table: TableData; caption?: string }) {
  return (
    <>
      <ul aria-hidden="true" className="flex flex-col gap-3 md:hidden">
        {table.rows.map((row) => (
          <li key={row[0]} className="rounded-2xl border border-line-light bg-white p-5">
            <p className="text-base font-semibold text-evergreen">{row[0]}</p>
            <dl className="mt-3 flex flex-col gap-3">
              {row.slice(1).map((cell, index) => (
                <div key={`${index}-${cell}`}>
                  <dt className="text-xs font-semibold tracking-wide text-slate-green uppercase">
                    {table.head[index + 1]}
                  </dt>
                  <dd className="mt-0.5 text-sm text-slate-green">{cell}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
      <div className="max-md:sr-only md:overflow-x-auto md:rounded-2xl md:border md:border-line-light md:bg-white">
        <table className="w-full text-left text-sm md:text-base">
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
    </>
  );
}
