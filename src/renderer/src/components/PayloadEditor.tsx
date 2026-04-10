// src/renderer/src/components/PayloadEditor.tsx
import { useState } from 'react'
import { KVEditor } from './KVEditor'
import { JsonEditor } from './JsonEditor'

type Tab = 'kv' | 'json'

interface Props {
  data: Record<string, string>
  onChange: (data: Record<string, string>) => void
  onJsonError: (hasError: boolean) => void
}

export function PayloadEditor({ data, onChange, onJsonError }: Props) {
  const [tab, setTab] = useState<Tab>('kv')

  return (
    <section className="panel">
      <div className="panel-header">
        <label className="panel-label">Data Payload</label>
        <div className="tab-buttons">
          <button
            className={`tab-btn ${tab === 'kv' ? 'active' : ''}`}
            onClick={() => setTab('kv')}
          >
            KV
          </button>
          <button
            className={`tab-btn ${tab === 'json' ? 'active' : ''}`}
            onClick={() => setTab('json')}
          >
            JSON
          </button>
        </div>
      </div>
      {tab === 'kv' ? (
        <KVEditor data={data} onChange={onChange} />
      ) : (
        <JsonEditor
          data={data}
          onChange={(parsed, hasError) => {
            if (!hasError) onChange(parsed)
            onJsonError(hasError)
          }}
        />
      )}
    </section>
  )
}
