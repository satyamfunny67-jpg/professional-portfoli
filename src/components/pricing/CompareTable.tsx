import { comparison, products } from "@/data/site";

const columns = [
  { key: "website", label: products.website.name },
  { key: "catalogue", label: products.catalogue.name },
  { key: "consultation", label: products.consultation.name },
] as const;

export function CompareTable() {
  return (
    <div className="mt-8 overflow-hidden rounded-[1.25rem] bg-white">
      <table className="w-full border-collapse text-left text-sm">
        <caption className="sr-only">
          Comparison of the Custom Website Build, Catalogue Website and 1-on-1
          Consultation
        </caption>
        <thead className="hidden md:table-header-group">
          <tr className="border-b-2 border-ink/10">
            <th scope="col" className="label w-[14rem] p-4 text-ink-3">
              Criterion
            </th>
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className="p-4 font-display text-lg font-bold"
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {comparison.map((row) => (
            <tr
              key={row.criterion}
              className="block border-b-2 border-ink/10 last:border-b-0 md:table-row"
            >
              <th
                scope="row"
                className="label block px-4 pt-4 text-ink-3 md:table-cell md:p-4"
              >
                {row.criterion}
              </th>
              {columns.map((column) => (
                <td
                  key={column.key}
                  className="block px-4 pb-3 md:table-cell md:p-4"
                >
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
