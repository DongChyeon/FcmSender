// src/main/firebase.ts
import admin from 'firebase-admin'
import { FcmPayload } from '../shared/types'

let currentApp: admin.app.App | null = null

export function buildFcmMessage(payload: FcmPayload): admin.messaging.Message {
  const message: admin.messaging.Message = {
    token: payload.token,
    ...(payload.messageType === 'notification' && payload.notification
      ? { notification: { title: payload.notification.title, body: payload.notification.body } }
      : {}),
    ...(payload.data && Object.keys(payload.data).length > 0
      ? { data: payload.data }
      : {}),
  }
  return message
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

export async function sendFcmMessage(payload: FcmPayload): Promise<string> {
  if (!currentApp) {
    throw new Error('Firebase가 초기화되지 않았습니다. Service Account를 먼저 로드하세요.')
  }
  const message = buildFcmMessage(payload)
  return admin.messaging(currentApp).send(message)
}
