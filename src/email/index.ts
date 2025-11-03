import { ResendAdapterArgs } from '@payloadcms/email-resend'

export const emailAdapterInit: ResendAdapterArgs = {
  defaultFromAddress: process.env.EMAIL_DEFAULT_FROM_ADDRESS || 'onboarding@resend.dev',
  defaultFromName: process.env.EMAIL_DEFAULT_FROM_NAME || 'Aeris Insurance Support Team',
  apiKey: process.env.RESEND_API_KEY || '',
}
