import { comparison, products } from "@/data/site";

const columns = [
  { key: "website", label: products.website.name },
  { key: "catalogue", label: products.catalogue.name },
  { key: "consultation", label: products.consultation.name },
] as const;

export function CompareTable() {
  return (
    <div className="mx-auto mt-10 max-w-5xl border-t border-ink lg:mt-14">
      <table className="w-full border-collapse text-left text-sm">
        <caption className="sr-only">
          Comparison of the Custom Website Build, Catalogue Website and 1-on-1
          Consultation
        </caption>
        <thead className="hidden md:table-header-group">
          <tr className="border-b border-ink">
            <th scope="col" className="label w-[14rem] py-4 pr-4 text-ink-3">
              Criterion
            </th>
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className="py-4 pr-4 font-display text-lg font-medium"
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
              className="block border-b border-hairline md:table-row"
            >
              <th
                scope="row"
                className="label block py-3 text-ink-3 md:table-cell md:py-5 md:pr-4"
              >
                {row.criterion}
              </th>
              {columns.map((column) => (
                <td
                  key={column.key}
                  className="block pb-3 md:table-cell md:py-5 md:pr-4"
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
