/// <reference types="vite/client" />
import { Api } from '../../preload/index'

declare global {
  interface Window {
    api: Api
  }
}
