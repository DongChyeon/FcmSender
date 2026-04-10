// src/renderer/src/components/NotificationFields.tsx
interface Props {
  title: string
  body: string
  onTitleChange: (v: string) => void
  onBodyChange: (v: string) => void
}

export function NotificationFields({ title, body, onTitleChange, onBodyChange }: Props) {
  return (
    <div className="notification-fields">
      <div className="field-row">
        <label>Title</label>
        <input
          type="text"
          className="full-input"
          placeholder="알림 제목"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
        />
      </div>
      <div className="field-row">
        <label>Body</label>
        <input
          type="text"
          className="full-input"
          placeholder="알림 내용"
          value={body}
          onChange={(e) => onBodyChange(e.target.value)}
        />
      </div>
    </div>
  )
}
