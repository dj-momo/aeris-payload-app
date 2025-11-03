'use server'

import config from '@payload-config'
import { getPayload } from 'payload'

export interface ResetPasswordParams {
  token: string
  password: string
}

export async function resetPassword({ token, password }: ResetPasswordParams) {
  const payload = await getPayload({ config })
  try {
    await payload.resetPassword({
      collection: 'users',
      data: { token, password },
      overrideAccess: true,
    })
  } catch (error) {
    console.error('Reset password error: ', error)
    if (error instanceof Error) {
      return { success: false, error: error.message }
    }
    return { success: false, error: 'An error occurred' }
  }
  return { success: true }
}
