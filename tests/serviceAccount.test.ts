// tests/serviceAccount.test.ts
import { describe, it, expect } from 'vitest'
import { validateServiceAccountJson } from '../src/main/ipc/serviceAccount'

describe('validateServiceAccountJson', () => {
  it('필수 필드가 모두 있으면 projectId를 반환한다', () => {
    const json = {
      project_id: 'my-project',
      private_key: '-----BEGIN RSA PRIVATE KEY-----\n...',
      client_email: 'firebase@my-project.iam.gserviceaccount.com',
    }
    const result = validateServiceAccountJson(json)
    expect(result).toBe('my-project')
  })

  it('project_id가 없으면 오류를 던진다', () => {
    const json = { private_key: 'key', client_email: 'email@test.com' }
    expect(() => validateServiceAccountJson(json)).toThrow('project_id')
  })

  it('private_key가 없으면 오류를 던진다', () => {
    const json = { project_id: 'my-project', client_email: 'email@test.com' }
    expect(() => validateServiceAccountJson(json)).toThrow('private_key')
  })

  it('client_email이 없으면 오류를 던진다', () => {
    const json = { project_id: 'my-project', private_key: 'key' }
    expect(() => validateServiceAccountJson(json)).toThrow('client_email')
  })
})
