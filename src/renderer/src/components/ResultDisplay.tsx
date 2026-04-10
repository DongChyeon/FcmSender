// src/renderer/src/components/ResultDisplay.tsx
import { FcmSendResult } from '../../../shared/types'

interface Props {
  result: FcmSendResult | null
}

export function ResultDisplay({ result }: Props) {
  if (!result) return null
  return (
    <div className={`result ${result.success ? 'success' : 'failure'}`}>
      {result.success ? (
        <span>✓ 발송 성공 — messageId: {result.messageId}</span>
      ) : (
        <span>✗ 오류: {result.error}</span>
      )}
    </div>
  )
}
