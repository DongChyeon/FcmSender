// src/main/ipc/fcm.ts
import { ipcMain } from 'electron'
import { sendFcmMessages } from '../firebase'
import { FcmPayload, FcmSendResult } from '../../shared/types'

export function registerFcmHandlers(): void {
  ipcMain.handle('fcm:send', async (_event, payload: FcmPayload): Promise<FcmSendResult> => {
    try {
      return await sendFcmMessages(payload)
    } catch (err) {
      return { results: [], successCount: 0, failureCount: payload.tokens.length }
    }
  })
}
