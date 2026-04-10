// src/renderer/src/components/TokenInput.tsx
import { useState } from 'react'

interface Props {
  tokens: string[]
  onChange: (tokens: string[]) => void
}

export function TokenInput({ tokens, onChange }: Props) {
  const [inputValue, setInputValue] = useState('')

  const addToken = () => {
    const trimmed = inputValue.trim()
    if (!trimmed) return
    onChange([...tokens, trimmed])
    setInputValue('')
  }

  const removeToken = (index: number) => {
    onChange(tokens.filter((_, i) => i !== index))
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      addToken()
    }
  }

  return (
    <section className="panel">
      <label className="panel-label">
        발송 대상 토큰{tokens.length > 0 ? ` (${tokens.length}개)` : ''}
      </label>
      {tokens.length > 0 && (
        <ul className="token-list">
          {tokens.map((token, i) => (
            <li key={i} className="token-item">
              <span className="token-value" title={token}>{token}</span>
              <button className="token-remove" onClick={() => removeToken(i)}>×</button>
            </li>
          ))}
        </ul>
      )}
      <div className="token-add-row">
        <input
          type="text"
          className="full-input"
          placeholder="FCM 디바이스 토큰 입력 후 Enter 또는 추가"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          spellCheck={false}
        />
        <button onClick={addToken} disabled={!inputValue.trim()}>추가</button>
      </div>
    </section>
  )
}
