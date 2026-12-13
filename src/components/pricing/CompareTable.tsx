import { comparison, products } from "@/data/site";

const columns = [
  { key: "website", label: products.website.name },
  { key: "catalogue", label: products.catalogue.name },
  { key: "consultation", label: products.consultation.name },
] as const;

export function CompareTable() {
  return (
    <div className="mt-10 overflow-hidden border border-line">
      <table className="w-full border-collapse text-left text-sm">
        <caption className="sr-only">
          Comparison of the Custom Website Build, Catalogue Website and 1-on-1
          Consultation
        </caption>
        <thead className="hidden md:table-header-group">
          <tr className="border-b border-line bg-surface">
            <th
              scope="col"
              className="w-[14rem] p-4 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle"
            >
              Criterion
            </th>
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className="p-4 font-display text-base font-bold tracking-tight"
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {comparison.map((row) => (
            <tr key={row.criterion} className="block md:table-row">
              <th
                scope="row"
                className="block bg-surface px-4 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle md:table-cell md:bg-bg md:p-4"
              >
                {row.criterion}
              </th>
              {columns.map((column) => (
                <td key={column.key} className="block px-4 py-3 md:table-cell md:p-4">
                  <span className="mb-1 block font-mono text-[11px] uppercase tracking-[0.08em] text-ink-subtle md:hidden">
                    {column.label}
                  </span>
                  {row[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
