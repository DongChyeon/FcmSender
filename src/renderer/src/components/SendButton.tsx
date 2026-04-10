// src/renderer/src/components/SendButton.tsx
interface Props {
  disabled: boolean
  loading: boolean
  onClick: () => void
}

export function SendButton({ disabled, loading, onClick }: Props) {
  return (
    <button
      className="send-btn"
      disabled={disabled || loading}
      onClick={onClick}
    >
      {loading ? '전송 중...' : '전송'}
    </button>
  )
}
