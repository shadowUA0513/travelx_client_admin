import type { ComponentType } from 'react'
import {
  IconCategory,
  IconLayoutDashboard,
  IconMap2,
  IconMapPin,
  IconMoodSmileBeam,
  IconSparkles,
  IconStack2,
  IconUsers,
} from '@tabler/icons-react'

export type NavigationItem = {
  key: string
  labelKey: string
  titleKey: string
  path: string
  icon: ComponentType<{ size?: number; stroke?: number }>
}

export const navigationItems: NavigationItem[] = [
  {
    key: 'dashboard',
    labelKey: 'navLabels.dashboard',
    titleKey: 'pageTitles.dashboard',
    path: '/dashboard',
    icon: IconLayoutDashboard,
  },
  {
    key: 'products',
    labelKey: 'navLabels.products',
    titleKey: 'pageTitles.products',
    path: '/products',
    icon: IconSparkles,
  },
  {
    key: 'categories',
    labelKey: 'navLabels.categories',
    titleKey: 'pageTitles.categories',
    path: '/categories',
    icon: IconCategory,
  },
  {
    key: 'workspace',
    labelKey: 'navLabels.workspace',
    titleKey: 'pageTitles.workspace',
    path: '/workspace',
    icon: IconStack2,
  },
  {
    key: 'travel',
    labelKey: 'navLabels.travel',
    titleKey: 'pageTitles.travel',
    path: '/travel',
    icon: IconMap2,
  },
  {
    key: 'moments',
    labelKey: 'navLabels.moments',
    titleKey: 'pageTitles.moments',
    path: '/moments',
    icon: IconMoodSmileBeam,
  },
  {
    key: 'userList',
    labelKey: 'navLabels.userList',
    titleKey: 'pageTitles.userList',
    path: '/users',
    icon: IconUsers,
  },
  {
    key: 'titles',
    labelKey: 'navLabels.titles',
    titleKey: 'pageTitles.titles',
    path: '/titles',
    icon: IconMapPin,
  },
]
