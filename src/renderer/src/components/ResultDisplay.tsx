// src/renderer/src/components/ResultDisplay.tsx
import { FcmSendResult } from '../../../shared/types'

interface Props {
  result: FcmSendResult | null
}

export function ResultDisplay({ result }: Props) {
  if (!result) return null

  const total = result.results.length
  const { successCount, failureCount } = result
  const allSuccess = failureCount === 0

  return (
    <div className={`result ${allSuccess ? 'success' : failureCount === total ? 'failure' : 'partial'}`}>
      <p className="result-summary">
        {allSuccess
          ? `✓ 전체 ${total}개 발송 성공`
          : `✓ ${successCount}개 성공 / ✗ ${failureCount}개 실패`}
      </p>
      {total > 1 && (
        <ul className="result-list">
          {result.results.map((r) => (
            <li key={r.token} className={r.success ? 'token-success' : 'token-failure'}>
              <span className="token-preview">{r.token.slice(0, 20)}…</span>
              {r.success ? (
                <span> ✓</span>
              ) : (
                <span> ✗ {r.error}</span>
              )}
            </li>
          ))}
        </ul>
      )}
      {total === 1 && result.results[0].success && (
        <p className="result-detail">messageId: {result.results[0].messageId}</p>
      )}
      {total === 1 && !result.results[0].success && (
        <p className="result-detail">오류: {result.results[0].error}</p>
      )}
    </div>
  )
}
