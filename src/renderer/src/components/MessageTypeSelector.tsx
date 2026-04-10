// src/renderer/src/components/MessageTypeSelector.tsx
import { MessageType } from '../../../shared/types'

interface Props {
  value: MessageType
  onChange: (value: MessageType) => void
}

export function MessageTypeSelector({ value, onChange }: Props) {
  return (
    <section className="panel">
      <label className="panel-label">메시지 타입</label>
      <div className="row">
        <label className="radio-label">
          <input
            type="radio"
            value="notification"
            checked={value === 'notification'}
            onChange={() => onChange('notification')}
          />
          Notification
        </label>
        <label className="radio-label">
          <input
            type="radio"
            value="data"
            checked={value === 'data'}
            onChange={() => onChange('data')}
          />
          Data
        </label>
      </div>
    </section>
  )
}
