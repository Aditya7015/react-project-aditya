
import React from 'react'

export interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
  width?: string | number;
  render?: (value: any, record: T, index: number) => React.ReactNode;
}

export interface DataTableProps<T extends { id?: string | number }> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
  emptyText?: string;
  className?: string;
}

function classNames(...c: Array<string | false | undefined>) {
  return c.filter(Boolean).join(' ')
}

export function DataTable<T extends { id?: string | number }>({
  data,
  columns,
  loading = false,
  selectable = false,
  onRowSelect,
  emptyText = 'No data available',
  className
}: DataTableProps<T>) {
  const [sortKey, setSortKey] = React.useState<string | null>(null)
  const [sortAsc, setSortAsc] = React.useState(true)
  const [selected, setSelected] = React.useState<Set<number>>(new Set())

  const sortedData = React.useMemo(() => {
    if (!sortKey) return data
    const col = columns.find(c => c.key === sortKey)
    if (!col) return data
    const arr = [...data]
    arr.sort((a, b) => {
      const va = a[col.dataIndex]
      const vb = b[col.dataIndex]
      if (va === vb) return 0
      if (va == null) return sortAsc ? -1 : 1
      if (vb == null) return sortAsc ? 1 : -1
      if (typeof va === 'number' && typeof vb === 'number') {
        return sortAsc ? va - vb : vb - va
      }
      return sortAsc ? String(va).localeCompare(String(vb)) : String(vb).localeCompare(String(va))
    })
    return arr
  }, [data, columns, sortKey, sortAsc])

  function toggleAll() {
    if (selected.size === sortedData.length) {
      setSelected(new Set())
      onRowSelect?.([] as T[])
    } else {
      const all = new Set<number>(sortedData.map((_, i) => i))
      setSelected(all)
      onRowSelect?.(sortedData as T[])
    }
  }

  function toggleRow(i: number) {
  const next = new Set(selected);
  if (next.has(i)) {
    next.delete(i);
  } else {
    next.add(i);
  }
  setSelected(next);
  onRowSelect?.(Array.from(next).map(idx => sortedData[idx]) as T[]);
}


  return (
    <div className={classNames("relative overflow-x-auto card", className)}>
      <table className="w-full text-left">
        <thead className="text-sm text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-700">
          <tr>
            {selectable && (
              <th className="px-4 py-3 w-10">
                <input
                  aria-label="Select all rows"
                  type="checkbox"
                  checked={selected.size === sortedData.length && sortedData.length > 0}
                  onChange={toggleAll}
                />
              </th>
            )}
            {columns.map(col => (
              <th key={col.key} className="px-4 py-3 font-semibold" style={{ width: col.width }}>
                <button
                  className={classNames("inline-flex items-center gap-1", col.sortable ? "cursor-pointer" : "cursor-default")}
                  aria-label={col.sortable ? `Sort by ${col.title}` : undefined}
                  onClick={() => {
                    if (!col.sortable) return
                    if (sortKey === col.key) setSortAsc(a => !a)
                    else {
                      setSortKey(col.key)
                      setSortAsc(true)
                    }
                  }}
                >
                  <span>{col.title}</span>
                  {col.sortable && (
                    <svg className="h-4 w-4" viewBox="0 0 20 20" aria-hidden>
                      <path d="M10 6l-4 4h8l-4-4z" fill={sortKey === col.key && sortAsc ? "currentColor" : "currentColor"} opacity={sortKey === col.key ? 1 : 0.3}/>
                      <path d="M10 14l4-4H6l4 4z" fill={sortKey === col.key && !sortAsc ? "currentColor" : "currentColor"} opacity={sortKey === col.key ? 1 : 0.3}/>
                    </svg>
                  )}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="text-sm">
          {loading ? (
            <tr>
              <td className="px-4 py-6 text-center" colSpan={columns.length + (selectable ? 1 : 0)}>
                Loading...
              </td>
            </tr>
          ) : sortedData.length === 0 ? (
            <tr>
              <td className="px-4 py-6 text-center text-gray-500 dark:text-gray-400" colSpan={columns.length + (selectable ? 1 : 0)}>
                {emptyText}
              </td>
            </tr>
          ) : (
            sortedData.map((row, i) => (
              <tr
                key={(row as any).id ?? i}
                className="border-t border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50"
              >
                {selectable && (
                  <td className="px-4 py-2">
                    <input
                      aria-label={`Select row ${i+1}`}
                      type="checkbox"
                      checked={selected.has(i)}
                      onChange={() => toggleRow(i)}
                    />
                  </td>
                )}
                {columns.map(col => (
                  <td key={col.key} className="px-4 py-2 align-middle">
                    {col.render ? col.render((row as any)[col.dataIndex], row, i) : String((row as any)[col.dataIndex] ?? '')}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default DataTable
