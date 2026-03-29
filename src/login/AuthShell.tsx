import type { ReactNode } from 'react'
import loginLogoMark from '../assets/figma/login-logo-mark.svg'
import loginLogoWordmark from '../assets/figma/login-logo-wordmark.svg'
import loginPanelHero from '../assets/login-panel-hero.png'
import styles from './authShell.module.css'

type AuthShellProps = {
  title: string
  dataName?: string
  children: ReactNode
}

export function AuthShell({ title, dataName, children }: AuthShellProps) {
  return (
    <div className={styles.page} data-name={dataName}>
      <div className={styles.left}>
        <div className={styles.leftInner}>
          <header className={styles.logoRow}>
            <img
              className={styles.logoMark}
              src={loginLogoMark}
              alt=""
              width={48}
              height={48}
            />
            <img
              className={styles.logoWordmark}
              src={loginLogoWordmark}
              alt="VORTEXA"
              width={111}
              height={20}
            />
          </header>

          <div className={styles.formBlock}>
            <h1 className={styles.title}>{title}</h1>
            {children}
          </div>
        </div>
      </div>

      <aside className={styles.right} aria-label="品牌展示">
        <div className={styles.rightCard}>
          <img
            className={styles.rightImage}
            src={loginPanelHero}
            alt="VORTEXA"
            width={656}
            height={896}
            decoding="async"
          />
        </div>
      </aside>
    </div>
  )
}
