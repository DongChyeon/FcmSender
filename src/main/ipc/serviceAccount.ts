// src/main/ipc/serviceAccount.ts
import fs from 'fs'
import { ipcMain, dialog } from 'electron'
import { store } from '../store'
import { initializeFirebaseApp } from '../firebase'
import { ServiceAccountLoadResult } from '../../shared/types'

export function validateServiceAccountJson(json: Record<string, unknown>): string {
  if (!json.project_id) throw new Error('Service account에 project_id 필드가 없습니다')
  if (!json.private_key) throw new Error('Service account에 private_key 필드가 없습니다')
  if (!json.client_email) throw new Error('Service account에 client_email 필드가 없습니다')
  return json.project_id as string
}

export function registerServiceAccountHandlers(): void {
  ipcMain.handle('dialog:open-file', async () => {
    const result = await dialog.showOpenDialog({
      properties: ['openFile'],
      filters: [{ name: 'JSON', extensions: ['json'] }],
    })
    if (result.canceled || result.filePaths.length === 0) return null
    return result.filePaths[0]
  })

  ipcMain.handle('service-account:load', async (_event, filePath: string): Promise<ServiceAccountLoadResult> => {
    try {
      const content = fs.readFileSync(filePath, 'utf-8')
      const json = JSON.parse(content)
      const projectId = validateServiceAccountJson(json)
      initializeFirebaseApp(json)
      store.set('serviceAccountPath', filePath)
      return { success: true, projectId }
    } catch (err) {
      return { success: false, error: (err as Error).message }
    }
  })

  ipcMain.handle('service-account:get-saved-path', () => {
    return store.get('serviceAccountPath') || null
  })
}
