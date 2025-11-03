import type { CollectionConfig } from 'payload'
import { render } from '@react-email/render'

import { authenticated } from '../../access/authenticated'
import { User } from '@/payload-types'
import { getServerSideURL } from '@/utilities/getURL'
import ResetPassword from './email-templates/ResetPassword'

export const Users: CollectionConfig = {
  slug: 'users',
  access: {
    admin: authenticated,
    create: authenticated,
    delete: authenticated,
    read: authenticated,
    update: authenticated,
  },
  admin: {
    defaultColumns: ['name', 'email'],
    useAsTitle: 'name',
  },
  auth: {
    forgotPassword: {
      expiration: 1800000,
      generateEmailHTML(args) {
        if (!args?.req || !args.req.payload) {
          console.error('Payload instance not found.')
        }

        args?.req?.payload.logger.info('[start]: Generate Forgot Password Email')
        args?.req?.payload.logger.debug(args?.req)

        if (!args?.token) {
          args?.req?.payload.logger.error('Token not found')
        }

        if (!args?.user) {
          args?.req?.payload.logger.error('User not found')
        }

        args?.req?.payload.logger.debug(args?.token)
        args?.req?.payload.logger.debug(args?.user)

        const baseUrl = getServerSideURL()
        const resetPasswordPath = `reset-password?token=${args?.token}`
        const resetPasswordUrl = [baseUrl, resetPasswordPath].join('/')

        //  // Render your React Email component to an HTML string
        const emailHtml = render(
          ResetPassword({
            resetPasswordLink: resetPasswordUrl,
            userFirstname: args?.user?.name ?? args?.user?.email,
          }),
        )

        args?.req?.payload.logger.debug(emailHtml)
        args?.req?.payload.logger.info('[end]: Generate Forgot Password Email')

        return emailHtml
      },
      generateEmailSubject: (args) => `Hey ${(args?.user as User)?.name}, reset your password!`,
    },
  },
  fields: [
    {
      name: 'name',
      type: 'text',
    },
  ],
  timestamps: true,
}
