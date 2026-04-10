// src/renderer/src/components/TokenInput.tsx
interface Props {
  value: string
  onChange: (value: string) => void
}

export function TokenInput({ value, onChange }: Props) {
  return (
    <section className="panel">
      <label className="panel-label">발송 대상 토큰</label>
      <textarea
        className="token-textarea"
        placeholder={'FCM 디바이스 토큰 (여러 개는 줄바꿈으로 구분)'}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={3}
        spellCheck={false}
      />
    </section>
  )
}
