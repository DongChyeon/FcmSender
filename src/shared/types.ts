// src/shared/types.ts

export type MessageType = 'notification' | 'data'

export interface Preset {
  name: string
  messageType: MessageType
  notification?: { title: string; body: string }
  data?: Record<string, string>
}

export interface FcmPayload {
  token: string
  messageType: MessageType
  notification?: { title: string; body: string }
  data?: Record<string, string>
}

export interface ServiceAccountLoadResult {
  success: boolean
  projectId?: string
  error?: string
}

export interface FcmSendResult {
  success: boolean
  messageId?: string
  error?: string
}
