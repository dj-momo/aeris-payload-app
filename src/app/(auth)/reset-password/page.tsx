import React from 'react'
import { redirect } from 'next/navigation'
import { getUser } from './actions/getUser'
import ResetPasswordForm from './components/ResetPasswordForm'

interface SearchParams {
  [key: string]: string | undefined
}

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  const user = await getUser()

  if (user) {
    redirect('/admin')
  }

  const { token } = searchParams

  if (token) {
    return <ResetPasswordForm token={token} />
  } else {
    redirect(`/admin/login?message=${encodeURIComponent('No reset token found.')}`)
  }
}
