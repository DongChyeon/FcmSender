// src/renderer/src/components/TokenInput.tsx
interface Props {
  value: string
  onChange: (value: string) => void
}

export function TokenInput({ value, onChange }: Props) {
  return (
    <section className="panel">
      <label className="panel-label">발송 대상 토큰</label>
      <input
        type="text"
        className="full-input"
        placeholder="FCM 디바이스 토큰"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </section>
  )
}
