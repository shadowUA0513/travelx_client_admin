import { Button, Container, Paper, PasswordInput, Stack, Text, TextInput, Title } from '@mantine/core'
import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import useAuthStore from '../../store/useAuthStore'

function LoginPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const login = useAuthStore((state) => state.login)

  const [identity, setIdentity] = useState<string>('')
  const [password, setPassword] = useState<string>('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    login(identity.trim() || 'Admin')
    navigate('/dashboard', { replace: true })
  }

  return (
    <div className="login-page">
      <div className="login-page__glow login-page__glow--one" />
      <div className="login-page__glow login-page__glow--two" />

      <Container size="sm" className="login-page__container">
        <Paper className="login-page__panel" radius="28" p="xl" shadow="xl">
          <Stack gap="lg">
            <div>
              <Text className="login-page__eyebrow">{t('appName')}</Text>
              <Title order={1} className="login-page__title">
                {t('loginTitle')}
              </Title>
              <Text className="login-page__subtitle">{t('loginSubtitle')}</Text>
            </div>

            <form onSubmit={handleSubmit}>
              <Stack gap="md">
                <TextInput
                  label={t('emailLabel')}
                  placeholder="admin@travelx.local"
                  size="md"
                  value={identity}
                  onChange={(event) => setIdentity(event.currentTarget.value)}
                />
                <PasswordInput
                  label={t('passwordLabel')}
                  placeholder="********"
                  size="md"
                  value={password}
                  onChange={(event) => setPassword(event.currentTarget.value)}
                />

                <Button type="submit" size="md" fullWidth className="login-page__button">
                  {t('signIn')}
                </Button>
              </Stack>
            </form>
          </Stack>
        </Paper>
      </Container>
    </div>
  )
}

export default LoginPage
