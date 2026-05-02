import { cn } from '../../lib/cn.js';

export function DataTable({ columns, rows, rowKey = (r) => r.id, empty, onRowClick, className }) {
  if (!rows?.length) {
    return <div className="py-16 text-center text-fg-muted text-sm">{empty || 'Aucun résultat'}</div>;
  }
  return (
    <div className={cn('overflow-x-auto', className)}>
      <table className="min-w-full">
        <thead>
          <tr className="border-b border-ink-hairline bg-ink-bg/40">
            {columns.map((c) => (
              <th
                key={c.key}
                className={cn(
                  'text-left px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-fg-secondary',
                  c.className
                )}
                style={{ width: c.width }}
              >
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr
              key={rowKey(r)}
              onClick={onRowClick ? () => onRowClick(r) : undefined}
              className={cn(
                'border-b border-ink-hairline/60 transition',
                onRowClick && 'cursor-pointer hover:bg-ink-raised'
              )}
            >
              {columns.map((c) => (
                <td key={c.key} className={cn('px-5 py-3.5 text-sm text-fg-primary', c.cellClassName)}>
                  {c.render ? c.render(r) : r[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
