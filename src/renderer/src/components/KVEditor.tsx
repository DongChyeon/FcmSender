// src/renderer/src/components/KVEditor.tsx
import { useState, useEffect } from 'react'

interface KVRow {
  id: number
  key: string
  value: string
}

interface Props {
  data: Record<string, string>
  onChange: (data: Record<string, string>) => void
}

let nextId = 1

function dataToRows(data: Record<string, string>): KVRow[] {
  return Object.entries(data).map(([key, value]) => ({ id: nextId++, key, value }))
}

function rowsToData(rows: KVRow[]): Record<string, string> {
  const result: Record<string, string> = {}
  for (const row of rows) {
    if (row.key.trim()) result[row.key.trim()] = row.value
  }
  return result
}

export function KVEditor({ data, onChange }: Props) {
  const [rows, setRows] = useState<KVRow[]>(() =>
    Object.keys(data).length > 0 ? dataToRows(data) : [{ id: nextId++, key: '', value: '' }]
  )

  useEffect(() => {
    onChange(rowsToData(rows))
  }, [rows])

  const updateRow = (id: number, field: 'key' | 'value', val: string) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, [field]: val } : r)))
  }

  const addRow = () => setRows((prev) => [...prev, { id: nextId++, key: '', value: '' }])

  const removeRow = (id: number) => {
    setRows((prev) => (prev.length === 1 ? [{ id: nextId++, key: '', value: '' }] : prev.filter((r) => r.id !== id)))
  }

  return (
    <div className="kv-editor">
      {rows.map((row) => (
        <div key={row.id} className="kv-row">
          <input
            type="text"
            placeholder="Key"
            value={row.key}
            onChange={(e) => updateRow(row.id, 'key', e.target.value)}
          />
          <input
            type="text"
            placeholder="Value"
            value={row.value}
            onChange={(e) => updateRow(row.id, 'value', e.target.value)}
          />
          <button className="icon-btn" onClick={() => removeRow(row.id)}>−</button>
        </div>
      ))}
      <button className="add-row-btn" onClick={addRow}>+ 행 추가</button>
    </div>
  )
}
