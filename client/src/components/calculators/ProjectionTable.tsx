import type { YearlyRow } from "../../types/calculator";
import { formatINR } from "../../utils/formatters";

export default function ProjectionTable({ data, headers }: { data: YearlyRow[]; headers: string[] }) {
  const keys = ["year", "invested", "returns", "balance"];
  return (
    <div tabIndex={0} role="region" aria-label="Schedule" className="max-h-[34rem] overflow-auto border-y border-ink print:max-h-none">
      <table className="w-full text-right text-[0.9375rem] tabular-nums sm:text-base">
        <thead className="sticky top-0 bg-paper">
          <tr>
            {headers.map(title => title && (
              <th key={title} scope="col" className="border-b border-rule px-2 py-3 font-bold leading-tight first:pl-0 first:text-left last:pr-1 sm:px-3">{title}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map(row => (
            <tr key={row.year} className="border-b border-rule last:border-0">
              {keys.map((key, i) => headers[i] && (
                <td key={key} className="whitespace-nowrap px-2 py-2.5 first:pl-0 first:text-left last:pr-1 sm:px-3">
                  {i === 0 ? row.year : formatINR(row[key])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
