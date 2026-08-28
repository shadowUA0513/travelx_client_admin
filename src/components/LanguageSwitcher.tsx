import { SegmentedControl } from '@mantine/core'
import { useTranslation } from 'react-i18next'
import i18n from '../i18n'

function LanguageSwitcher() {
  const { t } = useTranslation()
  const currentLanguage = (i18n.resolvedLanguage || i18n.language || 'en').startsWith('uz')
    ? 'uz'
    : 'en'

  return (
    <SegmentedControl
      value={currentLanguage}
      onChange={(value) => {
        i18n.changeLanguage(value)
        window.localStorage.setItem('travelx-admin-lang', value)
      }}
      data={[
        { label: 'EN', value: 'en' },
        { label: 'UZ', value: 'uz' },
      ]}
      aria-label={t('language')}
      size="sm"
    />
  )
}

export default LanguageSwitcher
