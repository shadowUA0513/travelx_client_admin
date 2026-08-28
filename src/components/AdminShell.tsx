import { Avatar, Burger, Button, Group, NavLink, ScrollArea, Stack, Text } from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { IconLogout2 } from '@tabler/icons-react'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { NavLink as RouterNavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import LanguageSwitcher from './LanguageSwitcher'
import { navigationItems, type NavigationItem } from '../data/navigation'
import useAuthStore from '../store/useAuthStore'
import './AdminShell.css'

function matchNavigationItem(pathname: string) {
  return navigationItems.find((item) => pathname === item.path || pathname.startsWith(`${item.path}/`)) ?? navigationItems[0]
}

function AdminShell() {
  const [mobileOpened, { toggle: toggleMobile, close: closeMobile }] = useDisclosure(false)
  const { t } = useTranslation()
  const location = useLocation()
  const navigate = useNavigate()
  const logout = useAuthStore((state) => state.logout)
  const profileName = useAuthStore((state) => state.profileName)

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  const currentItem: NavigationItem = matchNavigationItem(location.pathname)

  useEffect(() => {
    document.title = `${t(currentItem.titleKey)} | ${t('appName')}`
  }, [currentItem.titleKey, t])

  const sidebar = (
    <div className="admin-shell__sidebar-inner">
      <div className="admin-shell__brand">
        <Text className="admin-shell__eyebrow">{t('appName')}</Text>
        <Text className="admin-shell__tagline">{t('appTagline')}</Text>
      </div>

      <ScrollArea className="admin-shell__nav-scroll" type="auto">
        <Stack gap={6}>
          {navigationItems.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.key}
                component={RouterNavLink}
                to={item.path}
                label={t(item.labelKey)}
                leftSection={<Icon size={18} stroke={1.8} />}
                active={location.pathname === item.path || location.pathname.startsWith(`${item.path}/`)}
                onClick={closeMobile}
                className="admin-shell__nav-link"
              />
            )
          })}
        </Stack>
      </ScrollArea>

      <Text className="admin-shell__sidebar-hint">{t('sidebarHint')}</Text>
    </div>
  )

  return (
    <div className="admin-shell">
      <aside className="admin-shell__desktop-sidebar">{sidebar}</aside>

      <div className="admin-shell__content">
        <header className="admin-shell__header">
          <Group justify="space-between" wrap="nowrap">
            <Group gap="sm" wrap="nowrap">
              <Burger opened={mobileOpened} onClick={toggleMobile} hiddenFrom="sm" size="sm" />
              <div>
                <Text className="admin-shell__page-title">{t(currentItem.titleKey)}</Text>
                <Text className="admin-shell__page-subtitle">{t('appTagline')}</Text>
              </div>
            </Group>

            <Group gap="sm" wrap="nowrap">
              <LanguageSwitcher />
              <Group gap={10} visibleFrom="sm">
                <Avatar radius="xl" color="dark">
                  {profileName.slice(0, 1).toUpperCase()}
                </Avatar>
                <Text className="admin-shell__profile-name">{profileName}</Text>
              </Group>
              <Button
                variant="light"
                color="gray"
                leftSection={<IconLogout2 size={16} />}
                onClick={handleLogout}
                className="admin-shell__logout"
              >
                {t('signOut')}
              </Button>
            </Group>
          </Group>
        </header>

        <main className="admin-shell__main">
          <Outlet />
        </main>
      </div>

      <div className={`admin-shell__mobile-drawer ${mobileOpened ? 'is-open' : ''}`}>
        <div className="admin-shell__mobile-backdrop" onClick={closeMobile} />
        <div className="admin-shell__mobile-panel">{sidebar}</div>
      </div>
    </div>
  )
}

export default AdminShell
