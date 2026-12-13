import { lazy, Suspense, useEffect, useState } from 'react';
import type { ChartDatum } from './ChartImpl';

// recharts is a lazy chunk: it loads only after the island hydrates near the viewport.
const ChartImpl = lazy(() => import('./ChartImpl'));

interface ChartProps {
  readonly type?: 'bar' | 'line';
  readonly title: string;
  readonly data: readonly ChartDatum[];
  readonly x: string;
  readonly y: readonly string[];
}

function label(key: string): string {
  const words = key.replace(/([a-z])([A-Z])/g, '$1 $2').replaceAll('_', ' ');
  return words.charAt(0).toUpperCase() + words.slice(1);
}

export default function ChartView({ type = 'bar', title, data, x, y }: ChartProps) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <figure className="not-prose my-6 rounded-xl border bg-card p-4 text-card-foreground">
      <figcaption className="mb-3 font-medium">{title}</figcaption>
      <div className="h-72 w-full" role="img" aria-label={`Chart: ${title}. The data table follows.`}>
        {mounted ? (
          <Suspense fallback={null}>
            <ChartImpl type={type} data={data} x={x} y={y} labels={y.map(label)} />
          </Suspense>
        ) : null}
      </div>
      <details className="mt-3 text-sm">
        <summary className="cursor-pointer text-muted-foreground hover:text-foreground">
          Show the chart data as a table
        </summary>
        <div className="mt-2 overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr>
                <th className="border-b p-2">{label(x)}</th>
                {y.map((key) => (
                  <th key={key} className="border-b p-2 text-right">
                    {label(key)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((row) => (
                <tr key={String(row[x])}>
                  <td className="border-b p-2">{String(row[x])}</td>
                  {y.map((key) => (
                    <td key={key} className="border-b p-2 text-right tabular-nums">
                      {typeof row[key] === 'number'
                        ? (row[key] as number).toLocaleString('en-IN')
                        : String(row[key] ?? '')}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}
