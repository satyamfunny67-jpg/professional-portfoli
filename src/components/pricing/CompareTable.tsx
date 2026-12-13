import { comparison, products } from "@/data/site";

const columns = [
  { key: "website", label: products.website.name },
  { key: "catalogue", label: products.catalogue.name },
  { key: "consultation", label: products.consultation.name },
] as const;

export function CompareTable() {
  return (
    <div className="hud-panel mt-10 overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm">
        <caption className="sr-only">
          Comparison of the Custom Website Build, Catalogue Website and 1-on-1
          Consultation
        </caption>
        <thead className="hidden md:table-header-group">
          <tr className="border-b border-line">
            <th scope="col" className="hud-label w-[14rem] px-5 py-4">
              Criterion
            </th>
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className="px-5 py-4 font-display text-base font-semibold"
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
              className="block border-b border-line last:border-b-0 md:table-row"
            >
              <th
                scope="row"
                className="hud-label block px-5 pt-4 text-accent md:table-cell md:py-4"
              >
                {row.criterion}
              </th>
              {columns.map((column) => (
                <td
                  key={column.key}
                  className="block px-5 pb-3 md:table-cell md:py-4"
                >
                  <span className="hud-label mb-1 block md:hidden">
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
