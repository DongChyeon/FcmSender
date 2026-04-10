// src/renderer/src/components/PresetManager.tsx
import { useState, useEffect } from 'react'
import { Preset } from '../../../shared/types'

interface Props {
  currentConfig: Omit<Preset, 'name'>
  onLoad: (preset: Preset) => void
}

export function PresetManager({ currentConfig, onLoad }: Props) {
  const [presets, setPresets] = useState<Preset[]>([])
  const [presetName, setPresetName] = useState('')
  const [selectedName, setSelectedName] = useState('')
  const [saveMsg, setSaveMsg] = useState<string | null>(null)

  useEffect(() => {
    window.api.listPresets().then(setPresets)
  }, [])

  const handleSave = async () => {
    if (!presetName.trim()) return
    const preset: Preset = { name: presetName.trim(), ...currentConfig }
    await window.api.savePreset(preset)
    const updated = await window.api.listPresets()
    setPresets(updated)
    setSaveMsg(`"${preset.name}" 저장됨`)
    setTimeout(() => setSaveMsg(null), 2000)
  }

  const handleLoad = () => {
    const found = presets.find((p) => p.name === selectedName)
    if (found) onLoad(found)
  }

  const handleDelete = async () => {
    if (!selectedName) return
    await window.api.deletePreset(selectedName)
    const updated = await window.api.listPresets()
    setPresets(updated)
    setSelectedName('')
  }

  return (
    <section className="panel">
      <label className="panel-label">프리셋</label>
      <div className="row">
        <input
          type="text"
          placeholder="프리셋 이름"
          value={presetName}
          onChange={(e) => setPresetName(e.target.value)}
          className="preset-name-input"
        />
        <button onClick={handleSave} disabled={!presetName.trim()}>저장</button>
      </div>
      {saveMsg && <p className="hint">{saveMsg}</p>}
      <div className="row">
        <select
          value={selectedName}
          onChange={(e) => setSelectedName(e.target.value)}
          className="preset-select"
        >
          <option value="">-- 프리셋 선택 --</option>
          {presets.map((p) => (
            <option key={p.name} value={p.name}>{p.name}</option>
          ))}
        </select>
        <button onClick={handleLoad} disabled={!selectedName}>불러오기</button>
        <button onClick={handleDelete} disabled={!selectedName} className="danger-btn">삭제</button>
      </div>
    </section>
  )
}
