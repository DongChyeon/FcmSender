// src/renderer/src/App.tsx
import { useState, useEffect } from 'react'
import { MessageType, Preset, FcmSendResult } from '../../shared/types'
import { ServiceAccountPanel } from './components/ServiceAccountPanel'
import { TokenInput } from './components/TokenInput'
import { MessageTypeSelector } from './components/MessageTypeSelector'
import { NotificationFields } from './components/NotificationFields'
import { PayloadEditor } from './components/PayloadEditor'
import { PresetManager } from './components/PresetManager'
import { SendButton } from './components/SendButton'
import { ResultDisplay } from './components/ResultDisplay'
import './App.css'

export default function App() {
  const [serviceAccountPath, setServiceAccountPath] = useState<string | null>(null)
  const [serviceAccountProjectId, setServiceAccountProjectId] = useState<string | null>(null)
  const [serviceAccountError, setServiceAccountError] = useState<string | null>(null)

  const [tokens, setTokens] = useState<string[]>([])

  const handleTokensChange = (newTokens: string[]) => {
    setTokens(newTokens)
    window.api.setTokens(newTokens)
  }
  const [messageType, setMessageType] = useState<MessageType>('notification')
  const [notificationTitle, setNotificationTitle] = useState('')
  const [notificationBody, setNotificationBody] = useState('')
  const [data, setData] = useState<Record<string, string>>({})
  const [jsonHasError, setJsonHasError] = useState(false)

  const [result, setResult] = useState<FcmSendResult | null>(null)
  const [sending, setSending] = useState(false)

  useEffect(() => {
    window.api.getSavedServiceAccountPath().then((savedPath) => {
      if (savedPath) handleLoadServiceAccount(savedPath)
    })
    window.api.getTokens().then(setTokens)
  }, [])

  const handleLoadServiceAccount = async (path: string) => {
    const res = await window.api.loadServiceAccount(path)
    if (res.success) {
      setServiceAccountPath(path)
      setServiceAccountProjectId(res.projectId ?? null)
      setServiceAccountError(null)
    } else {
      setServiceAccountPath(null)
      setServiceAccountProjectId(null)
      setServiceAccountError(res.error ?? '알 수 없는 오류')
    }
  }

  const handleLoadPreset = (preset: Preset) => {
    setMessageType(preset.messageType)
    setNotificationTitle(preset.notification?.title ?? '')
    setNotificationBody(preset.notification?.body ?? '')
    setData(preset.data ?? {})
    setResult(null)
  }

  const canSend =
    !!serviceAccountPath &&
    !serviceAccountError &&
    tokens.length > 0 &&
    !jsonHasError

  const handleSend = async () => {
    setSending(true)
    setResult(null)
    const res = await window.api.sendFcm({
      tokens,
      messageType,
      ...(messageType === 'notification' && (notificationTitle || notificationBody)
        ? { notification: { title: notificationTitle, body: notificationBody } }
        : {}),
      ...(Object.keys(data).length > 0 ? { data } : {}),
    })
    setResult(res)
    setSending(false)
  }

  const currentConfig: Omit<Preset, 'name'> = {
    messageType,
    ...(messageType === 'notification' ? { notification: { title: notificationTitle, body: notificationBody } } : {}),
    ...(Object.keys(data).length > 0 ? { data } : {}),
  }

  return (
    <div className="app">
      <h1 className="app-title">FCM Sender</h1>
      <ServiceAccountPanel
        path={serviceAccountPath}
        projectId={serviceAccountProjectId}
        error={serviceAccountError}
        onLoad={handleLoadServiceAccount}
      />
      <TokenInput tokens={tokens} onChange={handleTokensChange} />
      <MessageTypeSelector value={messageType} onChange={setMessageType} />
      {messageType === 'notification' && (
        <section className="panel">
          <NotificationFields
            title={notificationTitle}
            body={notificationBody}
            onTitleChange={setNotificationTitle}
            onBodyChange={setNotificationBody}
          />
        </section>
      )}
      <PayloadEditor
        data={data}
        onChange={setData}
        onJsonError={setJsonHasError}
      />
      <PresetManager currentConfig={currentConfig} onLoad={handleLoadPreset} />
      <SendButton disabled={!canSend} loading={sending} onClick={handleSend} />
      <ResultDisplay result={result} />
    </div>
  )
}
