import { comparison, products } from "@/data/site";

const columns = [
  { key: "website", label: products.website.name },
  { key: "catalogue", label: products.catalogue.name },
  { key: "consultation", label: products.consultation.name },
] as const;

export function CompareTable() {
  return (
    <div className="brutal mt-10 overflow-hidden">
      <table className="w-full border-collapse text-left text-sm">
        <caption className="sr-only">
          Comparison of the Custom Website Build, Catalogue Website and 1-on-1
          Consultation
        </caption>
        <thead className="hidden md:table-header-group">
          <tr className="border-b-[3px] border-ink bg-yellow">
            <th scope="col" className="label w-[14rem] p-4 text-ink">
              Criterion
            </th>
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className="p-4 font-sans text-base font-extrabold tracking-tight"
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y-2 divide-ink">
          {comparison.map((row) => (
            <tr key={row.criterion} className="block md:table-row">
              <th
                scope="row"
                className="label block bg-ink px-4 py-3 text-white md:table-cell md:bg-paper-2 md:p-4 md:text-ink"
              >
                {row.criterion}
              </th>
              {columns.map((column) => (
                <td key={column.key} className="block px-4 py-3 md:table-cell md:p-4">
                  <span className="label mb-1 block text-ink-3 md:hidden">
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
