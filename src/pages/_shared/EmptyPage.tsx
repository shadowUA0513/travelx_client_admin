import { Button, Paper, Stack, Text, Title } from '@mantine/core'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import type { en } from '../../locales/en'

type PageTitleKey = keyof typeof en.pageTitles

type EmptyPageProps = {
  titleKey: PageTitleKey
}

function EmptyPage({ titleKey }: EmptyPageProps) {
  const { t } = useTranslation()
  const navigate = useNavigate()

  return (
    <Paper className="page-surface" radius="24" p="xl">
      <Stack gap="md" align="flex-start">
        <div>
          <Title order={2} className="page-heading">
            {t(`pageTitles.${titleKey}`)}
          </Title>
          <Text className="page-description">{t('pagePlaceholderText')}</Text>
        </div>

        <Button variant="light" onClick={() => navigate('/dashboard')}>
          {t('pagePlaceholderAction')}
        </Button>
      </Stack>
    </Paper>
  )
}

export default EmptyPage
