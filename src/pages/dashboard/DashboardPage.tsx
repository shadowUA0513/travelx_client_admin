import { Paper, Stack, Text, Title } from '@mantine/core'
import { useTranslation } from 'react-i18next'

function DashboardPage() {
  const { t } = useTranslation()

  return (
    <Paper className="page-surface page-surface--empty" radius="24" p="xl">
      <Stack gap="xs">
        <Title order={2} className="page-heading">
          {t('pageTitles.dashboard')}
        </Title>
        <Text className="page-description">{t('dashboardEmptyText')}</Text>
      </Stack>
    </Paper>
  )
}

export default DashboardPage
