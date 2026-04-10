// src/renderer/src/components/ServiceAccountPanel.tsx
interface Props {
  path: string | null
  projectId: string | null
  error: string | null
  onLoad: (path: string) => void
}

export function ServiceAccountPanel({ path, projectId, error, onLoad }: Props) {
  const handleClick = async () => {
    const filePath = await window.api.openFile()
    if (filePath) onLoad(filePath)
  }

  const filename = path ? path.split('/').pop() : null

  return (
    <section className="panel">
      <label className="panel-label">Service Account</label>
      <div className="row">
        <span className="file-name">{filename ?? '선택된 파일 없음'}</span>
        <button onClick={handleClick}>파일 선택</button>
      </div>
      {projectId && <p className="hint">프로젝트: {projectId}</p>}
      {error && <p className="error">{error}</p>}
    </section>
  )
}
