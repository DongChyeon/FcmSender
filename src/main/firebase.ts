// src/main/firebase.ts
import admin from 'firebase-admin'
import { FcmPayload, FcmSendResult } from '../shared/types'

let currentApp: admin.app.App | null = null

export function buildMulticastMessage(payload: FcmPayload): admin.messaging.MulticastMessage {
  return {
    tokens: payload.tokens,
    ...(payload.messageType === 'notification' && payload.notification
      ? { notification: { title: payload.notification.title, body: payload.notification.body } }
      : {}),
    ...(payload.data && Object.keys(payload.data).length > 0
      ? { data: payload.data }
      : {}),
  }
}

// serviceAccount: 파일을 직접 읽은 파싱된 JSON 객체를 받는다 (파일 I/O는 호출자가 담당)
export function initializeFirebaseApp(serviceAccount: Record<string, unknown>): void {
  if (currentApp) {
    currentApp.delete()
    currentApp = null
  }
  currentApp = admin.initializeApp(
    { credential: admin.credential.cert(serviceAccount as admin.ServiceAccount) },
    `fcm-sender-${Date.now()}`
  )
}

export async function sendFcmMessages(payload: FcmPayload): Promise<FcmSendResult> {
  if (!currentApp) {
    throw new Error('Firebase가 초기화되지 않았습니다. Service Account를 먼저 로드하세요.')
  }
  const message = buildMulticastMessage(payload)
  const response = await admin.messaging(currentApp).sendEachForMulticast(message)
  const results = response.responses.map((res, i) => ({
    token: payload.tokens[i],
    success: res.success,
    messageId: res.messageId ?? undefined,
    error: res.error?.message ?? undefined,
  }))
  return {
    results,
    successCount: response.successCount,
    failureCount: response.failureCount,
  }
}
