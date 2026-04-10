// src/main/ipc/handlers.ts
import { ipcMain } from 'electron'
import { store } from '../store'
import { registerServiceAccountHandlers } from './serviceAccount'
import { registerFcmHandlers } from './fcm'
import { registerPresetHandlers } from './preset'

export function registerAllHandlers(): void {
  registerServiceAccountHandlers()
  registerFcmHandlers()
  registerPresetHandlers(store)

  ipcMain.handle('tokens:get', () => store.get('tokens'))
  ipcMain.handle('tokens:set', (_event, tokens: string[]) => {
    store.set('tokens', tokens)
  })
}
