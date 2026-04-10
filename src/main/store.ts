// src/main/store.ts

import Store from 'electron-store'
import { Preset } from '../shared/types'

interface StoreSchema {
  serviceAccountPath: string
  presets: Preset[]
}

export const store = new Store<StoreSchema>({
  defaults: {
    serviceAccountPath: '',
    presets: [],
  },
})
