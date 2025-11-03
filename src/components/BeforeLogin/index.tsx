'use client'

import React from 'react'
import { Banner } from '@payloadcms/ui'

const BeforeLogin: React.FC = () => {
  const [message, setMessage] = React.useState('')

  React.useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    const success = urlParams.get('success')
    const resMsg = urlParams.get('message')

    if (!success || success !== 'true') return
    if (!resMsg) return

    setMessage(resMsg)
  }, [])

  // Display default
  if (message) {
    return <>{message && <Banner type="success">{message}</Banner>}</>
  }

  return (
    <div>
      <p>
        <b>Welcome to your dashboard!</b>
        {' This is where site admins will log in to manage your website.'}
      </p>
    </div>
  )
}

export default BeforeLogin
