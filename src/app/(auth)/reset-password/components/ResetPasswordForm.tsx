'use client'

import { useRouter } from 'next/navigation'
import React from 'react'
import {
  Box,
  Button,
  createTheme,
  CssBaseline,
  FormControl,
  TextField,
  ThemeProvider,
  Typography,
} from '@mui/material'
import Image from 'next/image'
import { resetPassword } from '../actions/resetPassword'

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
  },
})

export default function ResetPasswordForm({ token }: { token: string }) {
  const [isLoading, setIsLoading] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  const [password, setPassword] = React.useState('')
  const [confirmPassword, setConfirmPassword] = React.useState('')
  const router = useRouter()

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsLoading(true)
    setError(null)

    const formData = new FormData(event.currentTarget)

    const password = formData.get('password') as string
    const confirmPassword = formData.get('confirmPassword')

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      setIsLoading(false)
      return
    }

    const result = await resetPassword({ token, password })

    setIsLoading(false)

    if (result.success) {
      router.push(
        `/admin/login?success=true&message=${encodeURIComponent('Password reset successful. Login with your new password')}`,
      )
    } else {
      setError(result.error || 'An error occurred')
    }
  }

  function onChange(event: React.ChangeEvent<HTMLInputElement>) {
    if (event.target.name === 'password') {
      setPassword(event.target.value)
    } else {
      setConfirmPassword(event.target.value)
    }
  }

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
          width: '100%',
          height: {
            xs: 'auto',
            md: '100vh',
          },
        }}
      >
        <Box sx={{ position: 'relative', width: 180, height: 120 }}>
          <Image
            fill
            src={'/static/aeris-logo-bg-white.jpg'}
            alt="aeris-logo"
            sizes="180px"
            objectFit="contain"
          />
        </Box>
        <form
          noValidate
          autoComplete="off"
          onSubmit={handleSubmit}
          // style={{ height: "calc(100vh - 16px)" }}
        >
          <FormControl
            sx={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              margin: 'auto',
              width: {
                xs: 'auto',
                md: '30vw',
              },
              height: '100%',
              maxWidth: 400,
            }}
          >
            <Typography variant="h5">Reset password</Typography>
            <Box sx={{ my: 2 }}>
              <TextField
                required
                fullWidth
                error={!!error}
                sx={{ width: '100%' }}
                type="password"
                label="Password"
                name="password"
                onChange={onChange}
                value={password}
                margin="normal"
                size="small"
                variant="filled"
              />
              <TextField
                required
                fullWidth
                error={!!error}
                sx={{ width: '100%' }}
                type="password"
                label="Confirm Password"
                name="confirmPassword"
                onChange={onChange}
                value={confirmPassword}
                margin="normal"
                size="small"
                variant="filled"
              />
              <Typography sx={{ fontSize: 12 }} color="error">
                {error}
              </Typography>
            </Box>
            <Button variant="contained" type="submit" loading={isLoading} fullWidth>
              Reset Password
            </Button>
          </FormControl>
        </form>
      </Box>
    </ThemeProvider>
  )
}
