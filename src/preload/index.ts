// src/preload/index.ts
import { contextBridge, ipcRenderer } from 'electron'
import { FcmPayload, Preset, ServiceAccountLoadResult, FcmSendResult } from '../shared/types'

const api = {
  openFile: (): Promise<string | null> =>
    ipcRenderer.invoke('dialog:open-file'),

  loadServiceAccount: (filePath: string): Promise<ServiceAccountLoadResult> =>
    ipcRenderer.invoke('service-account:load', filePath),

  getSavedServiceAccountPath: (): Promise<string | null> =>
    ipcRenderer.invoke('service-account:get-saved-path'),

  sendFcm: (payload: FcmPayload): Promise<FcmSendResult> =>
    ipcRenderer.invoke('fcm:send', payload),
  // payload.tokens: string[] — 여러 토큰에 동시 발송

  listPresets: (): Promise<Preset[]> =>
    ipcRenderer.invoke('preset:list'),

  savePreset: (preset: Preset): Promise<{ success: boolean }> =>
    ipcRenderer.invoke('preset:save', preset),

  deletePreset: (name: string): Promise<{ success: boolean }> =>
    ipcRenderer.invoke('preset:delete', name),

  getTokens: (): Promise<string[]> =>
    ipcRenderer.invoke('tokens:get'),

  setTokens: (tokens: string[]): Promise<void> =>
    ipcRenderer.invoke('tokens:set', tokens),
}

contextBridge.exposeInMainWorld('api', api)

export type Api = typeof api
