import { useState, type ComponentType } from 'react'
import iconSearchLoupe from '../assets/figma/home/search-loupe.svg'
import logoMark from '../assets/figma/home/sidebar-logo-mark.svg'
import logoWordmark from '../assets/figma/home/sidebar-logo-wordmark.svg'
import {
  NavIconActivity,
  NavIconAsk,
  NavIconC2c,
  NavIconChat,
  NavIconFavorite,
  NavIconHome,
  NavIconLearn,
  NavIconProfile,
} from './HomeNavIcons'
import styles from './homePage.module.css'

export type HomeNavId =
  | 'home'
  | 'ask'
  | 'learn'
  | 'activity'
  | 'c2c'
  | 'favorites'
  | 'chat'
  | 'profile'

type NavEntry =
  | { type: 'item'; id: HomeNavId; label: string }
  | { type: 'divider' }

const NAV_ICONS: Record<HomeNavId, ComponentType> = {
  home: NavIconHome,
  ask: NavIconAsk,
  learn: NavIconLearn,
  activity: NavIconActivity,
  c2c: NavIconC2c,
  favorites: NavIconFavorite,
  chat: NavIconChat,
  profile: NavIconProfile,
}

const NAV_ENTRIES: NavEntry[] = [
  { type: 'item', id: 'home', label: '首页' },
  { type: 'item', id: 'ask', label: '去提问' },
  { type: 'item', id: 'learn', label: '去学习' },
  { type: 'item', id: 'activity', label: '活动' },
  { type: 'divider' },
  { type: 'item', id: 'c2c', label: 'C2C服务' },
  { type: 'item', id: 'favorites', label: '收藏' },
  { type: 'item', id: 'chat', label: '聊天' },
  { type: 'item', id: 'profile', label: '我的' },
]

const PLACEHOLDER_LINE: Record<HomeNavId, string> = {
  home: '这是首页内容占位。',
  ask: '这是去提问内容占位。',
  learn: '这是去学习内容占位。',
  activity: '这是活动内容占位。',
  c2c: '这是 C2C 服务内容占位。',
  favorites: '这是收藏内容占位。',
  chat: '这是聊天内容占位。',
  profile: '这是我的内容占位。',
}

export default function HomePage() {
  const [activeId, setActiveId] = useState<HomeNavId>('home')

  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar} aria-label="主导航">
        <div className={styles.sidebarInner}>
          <div className={styles.header}>
            <div className={styles.brand}>
              <img
                className={styles.logoMark}
                src={logoMark}
                alt=""
                width={48}
                height={48}
              />
              <img
                className={styles.logoWordmark}
                src={logoWordmark}
                alt="VORTEXA"
                height={19}
                width={110}
              />
            </div>
          </div>

          <div className={styles.searchRow}>
            <label className={styles.searchField}>
              <img
                className={styles.searchIcon}
                src={iconSearchLoupe}
                alt=""
                width={24}
                height={24}
              />
              <input
                className={styles.searchInput}
                type="search"
                placeholder="搜索社区内容..."
                autoComplete="off"
              />
            </label>
          </div>

          <ul className={styles.navList}>
            {NAV_ENTRIES.map((entry, index) => {
              if (entry.type === 'divider') {
                return (
                  <li key={`div-${index}`} className={styles.divider} aria-hidden>
                    <span className={styles.dividerLine} />
                  </li>
                )
              }

              const isActive = entry.id === activeId
              const Icon = NAV_ICONS[entry.id]

              return (
                <li key={entry.id} className={styles.navItem}>
                  <button
                    type="button"
                    className={`${styles.navButton} ${isActive ? styles.navButtonActive : ''}`}
                    onClick={() => setActiveId(entry.id)}
                  >
                    <span className={styles.navIcon}>
                      <Icon />
                    </span>
                    {entry.label}
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      </aside>

      <main className={styles.main}>
        <p className={styles.mainPlaceholder}>{PLACEHOLDER_LINE[activeId]}</p>
      </main>
    </div>
  )
}
