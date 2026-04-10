// src/renderer/src/components/JsonEditor.tsx
import { useState, useEffect } from 'react'

interface Props {
  data: Record<string, string>
  onChange: (data: Record<string, string>, hasError: boolean) => void
}

export function JsonEditor({ data, onChange }: Props) {
  const [text, setText] = useState(() => JSON.stringify(data, null, 2))
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setText(JSON.stringify(data, null, 2))
    setError(null)
  }, [JSON.stringify(data)])

  const handleChange = (val: string) => {
    setText(val)
    try {
      const parsed = JSON.parse(val)
      if (typeof parsed !== 'object' || Array.isArray(parsed)) {
        setError('최상위는 객체({})여야 합니다')
        onChange({}, true)
        return
      }
      for (const [k, v] of Object.entries(parsed)) {
        if (typeof v !== 'string') {
          setError(`값은 문자열이어야 합니다 (key: "${k}")`)
          onChange({}, true)
          return
        }
      }
      setError(null)
      onChange(parsed as Record<string, string>, false)
    } catch {
      setError('JSON 파싱 오류')
      onChange({}, true)
    }
  }

  return (
    <div className="json-editor">
      <textarea
        className="json-textarea"
        value={text}
        onChange={(e) => handleChange(e.target.value)}
        rows={6}
        spellCheck={false}
      />
      {error && <p className="error">{error}</p>}
    </div>
  )
}
