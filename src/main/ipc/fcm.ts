// src/main/ipc/fcm.ts
import { ipcMain } from 'electron'
import { sendFcmMessage } from '../firebase'
import { FcmPayload, FcmSendResult } from '../../shared/types'

export function registerFcmHandlers(): void {
  ipcMain.handle('fcm:send', async (_event, payload: FcmPayload): Promise<FcmSendResult> => {
    try {
      const messageId = await sendFcmMessage(payload)
      return { success: true, messageId }
    } catch (err) {
      return { success: false, error: (err as Error).message }
    }
  })
}
