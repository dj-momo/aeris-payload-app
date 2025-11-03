import React from 'react'
import {
  Body,
  Button,
  Container,
  Head,
  Html,
  Img,
  Preview,
  Section,
  Text,
} from '@react-email/components'
import { getServerSideURL } from '@/utilities/getURL'

interface ResetPasswordProps {
  userFirstname: string
  resetPasswordLink: string
  imageSrc?: string
}

const ResetPassword = ({ userFirstname, resetPasswordLink, imageSrc }: ResetPasswordProps) => {
  return (
    <Html>
      <Head />
      <Body style={main}>
        <Preview>Password Reset Request</Preview>
        <Container style={container}>
          <Img src={retrieveImgUrl(imageSrc)} width="150" height="50" alt="Aeris Insurance" />
          <Section>
            <Text style={text}>Hi {userFirstname},</Text>
            <Text style={text}>
              Someone recently requested a password change on your Aeris Insurance Admin account. If
              this was you, you can set a new password here:
            </Text>
            <Button style={button} href={resetPasswordLink}>
              Reset password
            </Button>
            <Text style={text}>
              If you don&apos;t want to change your password or didn&apos;t request this, just
              ignore and delete this message.
            </Text>
            <Text style={text}>
              This password reset is only valid for the next 30 minutes. To keep your account
              secure, please don&apos;t forward this email to anyone.
            </Text>
            <Text style={text}>
              Thanks,
              <br />
              Aeris Insurance Support Team
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  )
}

const retrieveImgUrl = (imageSrc?: string) => {
  const src = imageSrc || '/static/aeris-logo-bg-white.jpg'
  const path = src.startsWith('/') ? src : `/${src}`

  return `${getServerSideURL()}${path}`
}

const main = {
  backgroundColor: '#f6f9fc',
  padding: '10px 0',
}

const container = {
  backgroundColor: '#ffffff',
  border: '1px solid #f0f0f0',
  padding: '45px',
}

const text = {
  fontSize: '16px',
  fontFamily:
    "'Open Sans', 'HelveticaNeue-Light', 'Helvetica Neue Light', 'Helvetica Neue', Helvetica, Arial, 'Lucida Grande', sans-serif",
  fontWeight: '300',
  color: '#404040',
  lineHeight: '26px',
}

const button = {
  backgroundColor: '#007ee6',
  borderRadius: '4px',
  color: '#fff',
  fontFamily: "'Open Sans', 'Helvetica Neue', Arial",
  fontSize: '15px',
  textDecoration: 'none',
  textAlign: 'center' as const,
  display: 'block',
  width: '210px',
  padding: '14px 7px',
}

export default ResetPassword
